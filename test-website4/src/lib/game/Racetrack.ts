import * as THREE from 'three';

export interface TrackConfig {
  width: number;
  kerbWidth: number;
  barrierOffset: number;
  samples: number;
}

export const TRACK_CONFIG: TrackConfig = {
  width: 14.0, // 14 meters wide track
  kerbWidth: 1.2,
  barrierOffset: 1.8,
  samples: 240,
};

export interface TrackBoundsResult {
  onTrack: boolean;
  onKerb: boolean;
  barrierCollision: boolean;
  distanceToCenter: number;
  closestPoint: THREE.Vector3;
  tangent: THREE.Vector3;
  surfaceGrip: number;
  normalToCenter: THREE.Vector3;
}

export interface Floodlight {
  light: THREE.SpotLight | THREE.PointLight;
  pole: THREE.Group;
  position: THREE.Vector3;
}

export interface RacetrackInstance {
  group: THREE.Group;
  spline: THREE.CatmullRomCurve3;
  trackWidth: number;
  floodlights: Floodlight[];
  checkBounds(pos: THREE.Vector3): TrackBoundsResult;
  getStartPosition(): { position: THREE.Vector3; rotationY: number };
}

// Grand Prix style midnight circuit waypoints
const CIRCUIT_WAYPOINTS = [
  new THREE.Vector3(0, 0, 0), // Start/Finish straight
  new THREE.Vector3(0, 0, -70),
  new THREE.Vector3(10, 0, -140),
  new THREE.Vector3(35, 0, -200), // Braking zone into Turn 1 Hairpin
  new THREE.Vector3(80, 0, -230),
  new THREE.Vector3(125, 0, -200),
  new THREE.Vector3(130, 0, -140), // Exit Turn 1
  new THREE.Vector3(110, 0, -80), // S-curves (Esses)
  new THREE.Vector3(140, 0, -20),
  new THREE.Vector3(120, 0, 50),
  new THREE.Vector3(60, 0, 110), // Back straight
  new THREE.Vector3(-20, 0, 150),
  new THREE.Vector3(-100, 0, 160),
  new THREE.Vector3(-160, 0, 120), // High-speed sweeping carousel
  new THREE.Vector3(-190, 0, 50),
  new THREE.Vector3(-170, 0, -30),
  new THREE.Vector3(-120, 0, -90), // Technical chicane
  new THREE.Vector3(-70, 0, -80),
  new THREE.Vector3(-40, 0, -40), // Turn into main straight
  new THREE.Vector3(-15, 0, -10),
];

export function createRacetrack(): RacetrackInstance {
  const group = new THREE.Group();
  group.name = 'Racetrack';

  // 1. Spline definition
  const spline = new THREE.CatmullRomCurve3(CIRCUIT_WAYPOINTS, true, 'catmullrom', 0.15);

  const sampleCount = TRACK_CONFIG.samples;
  const points = spline.getSpacedPoints(sampleCount);

  // Pre-calculate cached frames (position, tangent, binormal)
  const frames: { pos: THREE.Vector3; tangent: THREE.Vector3; binormal: THREE.Vector3 }[] = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= sampleCount; i++) {
    const t = i / sampleCount;
    const pos = spline.getPointAt(t);
    const tangent = spline.getTangentAt(t).normalize();
    const binormal = new THREE.Vector3().crossVectors(tangent, up).normalize();
    frames.push({ pos, tangent, binormal });
  }

  const halfWidth = TRACK_CONFIG.width / 2;

  // 2. Road Ribbon Geometry
  const roadGeom = new THREE.BufferGeometry();
  const roadPositions: number[] = [];
  const roadNormals: number[] = [];
  const roadUvs: number[] = [];
  const roadIndices: number[] = [];

  for (let i = 0; i <= sampleCount; i++) {
    const frame = frames[i];
    const left = frame.pos.clone().sub(frame.binormal.clone().multiplyScalar(halfWidth));
    const right = frame.pos.clone().add(frame.binormal.clone().multiplyScalar(halfWidth));

    roadPositions.push(left.x, left.y, left.z);
    roadPositions.push(right.x, right.y, right.z);

    roadNormals.push(0, 1, 0, 0, 1, 0);

    const v = (i / sampleCount) * 40;
    roadUvs.push(0, v, 1, v);

    if (i < sampleCount) {
      const v0 = i * 2;
      const v1 = i * 2 + 1;
      const v2 = (i + 1) * 2;
      const v3 = (i + 1) * 2 + 1;

      roadIndices.push(v0, v1, v2);
      roadIndices.push(v1, v3, v2);
    }
  }

  roadGeom.setAttribute('position', new THREE.Float32BufferAttribute(roadPositions, 3));
  roadGeom.setAttribute('normal', new THREE.Float32BufferAttribute(roadNormals, 3));
  roadGeom.setAttribute('uv', new THREE.Float32BufferAttribute(roadUvs, 2));
  roadGeom.setIndex(roadIndices);

  // Wet Asphalt Material (High specular sheen, puddle feel)
  const roadMaterial = new THREE.MeshStandardMaterial({
    color: 0x14161a,
    roughness: 0.18,
    metalness: 0.25,
    roughnessMap: null,
  });

  const roadMesh = new THREE.Mesh(roadGeom, roadMaterial);
  roadMesh.receiveShadow = true;
  roadMesh.name = 'Wet_Asphalt_Road';
  group.add(roadMesh);

  // 3. Track Markings (White Edge Lines & Start/Finish Grid)
  const lineMaterial = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.55,
    metalness: 0.1,
  });
  const startGridMaterial = new THREE.MeshStandardMaterial({
    color: 0x8899ac,
    roughness: 0.5,
    metalness: 0.15,
  });

  // White edge lines on Left and Right borders
  const edgeLineGeom = new THREE.BufferGeometry();
  const edgePositions: number[] = [];
  const lineWidth = 0.25;

  for (let i = 0; i <= sampleCount; i++) {
    const frame = frames[i];
    const leftOuter = frame.pos.clone().sub(frame.binormal.clone().multiplyScalar(halfWidth - 0.1));
    const leftInner = frame.pos.clone().sub(frame.binormal.clone().multiplyScalar(halfWidth - 0.1 - lineWidth));
    const rightInner = frame.pos.clone().add(frame.binormal.clone().multiplyScalar(halfWidth - 0.1 - lineWidth));
    const rightOuter = frame.pos.clone().add(frame.binormal.clone().multiplyScalar(halfWidth - 0.1));

    // Left line
    edgePositions.push(leftOuter.x, leftOuter.y + 0.005, leftOuter.z);
    edgePositions.push(leftInner.x, leftInner.y + 0.005, leftInner.z);
    // Right line
    edgePositions.push(rightInner.x, rightInner.y + 0.005, rightInner.z);
    edgePositions.push(rightOuter.x, rightOuter.y + 0.005, rightOuter.z);
  }

  const edgeIndices: number[] = [];
  for (let i = 0; i < sampleCount; i++) {
    const base = i * 4;
    const next = (i + 1) * 4;
    // left quad
    edgeIndices.push(base, base + 1, next);
    edgeIndices.push(base + 1, next + 1, next);
    // right quad
    edgeIndices.push(base + 2, base + 3, next + 2);
    edgeIndices.push(base + 3, next + 3, next + 2);
  }

  edgeLineGeom.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3));
  edgeLineGeom.setIndex(edgeIndices);
  edgeLineGeom.computeVertexNormals();
  const edgeMesh = new THREE.Mesh(edgeLineGeom, lineMaterial);
  group.add(edgeMesh);

  // Start/Finish Line Ribbon (Slim authentic 0.8m FIA start line)
  const startFrame = frames[0];
  const sfGeom = new THREE.PlaneGeometry(TRACK_CONFIG.width - 0.6, 0.8);
  const sfMesh = new THREE.Mesh(sfGeom, startGridMaterial);
  sfMesh.rotation.x = -Math.PI / 2;
  sfMesh.position.copy(startFrame.pos).setY(0.008);
  const startAngle = Math.atan2(startFrame.tangent.x, startFrame.tangent.z);
  sfMesh.rotation.z = -startAngle + Math.PI / 2;
  group.add(sfMesh);

  // 4. FIA Red/White Apex Kerbs
  const kerbRedMat = new THREE.MeshStandardMaterial({ color: 0xd81c15, roughness: 0.4 });
  const kerbWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.4 });

  // Place kerbs along high-curvature segments
  const kerbGroup = new THREE.Group();
  kerbGroup.name = 'FIA_Kerbs';

  for (let i = 0; i < sampleCount; i++) {
    const nextIdx = (i + 1) % sampleCount;
    const tCurrent = frames[i].tangent;
    const tNext = frames[nextIdx].tangent;
    const angleDiff = tCurrent.angleTo(tNext);

    // If curvature is noticeable (curve/apex)
    if (angleDiff > 0.015) {
      const isRed = Math.floor(i / 2) % 2 === 0;
      const mat = isRed ? kerbRedMat : kerbWhiteMat;

      // Determine curve direction (turning left or right)
      const cross = new THREE.Vector3().crossVectors(tCurrent, tNext);
      const isTurnLeft = cross.y > 0;

      const frame = frames[i];
      const nextFrame = frames[nextIdx];
      const sideSign = isTurnLeft ? -1 : 1; // inside of the curve gets kerb

      const kGeom = new THREE.BufferGeometry();
      const kInner1 = frame.pos.clone().add(frame.binormal.clone().multiplyScalar(sideSign * halfWidth));
      const kOuter1 = frame.pos.clone().add(frame.binormal.clone().multiplyScalar(sideSign * (halfWidth + TRACK_CONFIG.kerbWidth)));
      const kInner2 = nextFrame.pos.clone().add(nextFrame.binormal.clone().multiplyScalar(sideSign * halfWidth));
      const kOuter2 = nextFrame.pos.clone().add(nextFrame.binormal.clone().multiplyScalar(sideSign * (halfWidth + TRACK_CONFIG.kerbWidth)));

      const kPos = [
        kInner1.x, kInner1.y + 0.03, kInner1.z,
        kOuter1.x, kOuter1.y + 0.03, kOuter1.z,
        kInner2.x, kInner2.y + 0.03, kInner2.z,
        kOuter2.x, kOuter2.y + 0.03, kOuter2.z,
      ];
      kGeom.setAttribute('position', new THREE.Float32BufferAttribute(kPos, 3));
      kGeom.setIndex([0, 1, 2, 1, 3, 2]);
      kGeom.computeVertexNormals();

      const kMesh = new THREE.Mesh(kGeom, mat);
      kMesh.receiveShadow = true;
      kerbGroup.add(kMesh);
    }
  }
  group.add(kerbGroup);

  // 5. Armco Barriers & Guardrails
  const barrierGroup = new THREE.Group();
  barrierGroup.name = 'Armco_Barriers';
  const barrierMat = new THREE.MeshStandardMaterial({
    color: 0x8a9ba8,
    metalness: 0.85,
    roughness: 0.28,
  });

  const barrierGeom = new THREE.BufferGeometry();
  const bPositions: number[] = [];
  const bIndices: number[] = [];
  const bOffset = halfWidth + TRACK_CONFIG.barrierOffset;
  const bHeight = 0.9;

  for (let i = 0; i <= sampleCount; i++) {
    const frame = frames[i];
    // Left barrier points
    const blBottom = frame.pos.clone().sub(frame.binormal.clone().multiplyScalar(bOffset));
    const blTop = blBottom.clone().setY(bHeight);
    // Right barrier points
    const brBottom = frame.pos.clone().add(frame.binormal.clone().multiplyScalar(bOffset));
    const brTop = brBottom.clone().setY(bHeight);

    bPositions.push(blBottom.x, blBottom.y, blBottom.z); // 0
    bPositions.push(blTop.x, blTop.y, blTop.z); // 1
    bPositions.push(brBottom.x, brBottom.y, brBottom.z); // 2
    bPositions.push(brTop.x, brTop.y, brTop.z); // 3

    if (i < sampleCount) {
      const idx = i * 4;
      const nIdx = (i + 1) * 4;
      // Left barrier quad
      bIndices.push(idx, idx + 1, nIdx);
      bIndices.push(idx + 1, nIdx + 1, nIdx);
      // Right barrier quad
      bIndices.push(idx + 2, nIdx + 2, idx + 3);
      bIndices.push(idx + 3, nIdx + 2, nIdx + 3);
    }
  }

  barrierGeom.setAttribute('position', new THREE.Float32BufferAttribute(bPositions, 3));
  barrierGeom.setIndex(bIndices);
  barrierGeom.computeVertexNormals();
  const barrierMesh = new THREE.Mesh(barrierGeom, barrierMat);
  barrierMesh.castShadow = true;
  barrierMesh.receiveShadow = true;
  barrierGroup.add(barrierMesh);
  group.add(barrierGroup);

  // 6. Infield / Ground Plane (Dark Wet Midnight Turf)
  const groundGeom = new THREE.PlaneGeometry(800, 800, 20, 20);
  const groundMat = new THREE.MeshStandardMaterial({
    color: 0x05080b,
    roughness: 0.9,
    metalness: 0.1,
  });
  const groundMesh = new THREE.Mesh(groundGeom, groundMat);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.y = -0.05;
  groundMesh.receiveShadow = true;
  group.add(groundMesh);

  // 7. Floodlight Towers (Cool White Night Stadium Lights)
  const floodlights: Floodlight[] = [];
  const towerMat = new THREE.MeshStandardMaterial({ color: 0x22262c, metalness: 0.6, roughness: 0.4 });
  const lampHousingMat = new THREE.MeshStandardMaterial({ color: 0x111317, metalness: 0.7, roughness: 0.3 });
  const lampLensMat = new THREE.MeshBasicMaterial({ color: 0xd6eaff });

  // Place 8 floodlight towers at strategic track intervals
  const floodlightIntervals = [0, 30, 60, 90, 120, 150, 180, 210];

  floodlightIntervals.forEach((stepIdx, idx) => {
    const frame = frames[stepIdx % sampleCount];
    const side = idx % 2 === 0 ? 1 : -1;
    const towerDist = halfWidth + 5.5;
    const towerPos = frame.pos.clone().add(frame.binormal.clone().multiplyScalar(side * towerDist));

    const towerGroup = new THREE.Group();
    towerGroup.position.copy(towerPos);

    // Mast pole
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 14, 8), towerMat);
    mast.position.y = 7;
    mast.castShadow = true;
    towerGroup.add(mast);

    // Crossbar
    const crossbar = new THREE.Mesh(new THREE.BoxGeometry(3, 0.4, 0.6), towerMat);
    crossbar.position.y = 13.8;
    towerGroup.add(crossbar);

    // Lamp heads
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.4, 0.4), lampHousingMat);
    lamp.position.set(0, 13.5, 0);
    const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.3), lampLensMat);
    lens.position.set(0, 13.3, 0);
    lens.rotation.x = Math.PI / 3;
    towerGroup.add(lamp);
    towerGroup.add(lens);

    // Actual Spotlight aimed at track
    const spot = new THREE.SpotLight(0xd4e7ff, 280, 75, Math.PI / 4, 0.5, 1.8);
    spot.position.set(towerPos.x, 14, towerPos.z);
    spot.target.position.copy(frame.pos);
    spot.castShadow = true;
    spot.shadow.mapSize.width = 1024;
    spot.shadow.mapSize.height = 1024;
    spot.shadow.bias = -0.0005;

    group.add(spot.target);
    group.add(spot);
    group.add(towerGroup);

    floodlights.push({
      light: spot,
      pole: towerGroup,
      position: towerPos,
    });
  });

  // 8. Boundary Detection helper
  function checkBounds(pos: THREE.Vector3): TrackBoundsResult {
    let minDistSq = Infinity;
    let closestIdx = 0;

    // Fast check over pre-sampled points
    for (let i = 0; i < sampleCount; i++) {
      const dSq = pos.distanceToSquared(points[i]);
      if (dSq < minDistSq) {
        minDistSq = dSq;
        closestIdx = i;
      }
    }

    const closestPoint = points[closestIdx];
    const frame = frames[closestIdx];
    const dist = Math.sqrt(minDistSq);

    const onTrack = dist <= halfWidth;
    const onKerb = dist > halfWidth && dist <= halfWidth + TRACK_CONFIG.kerbWidth;
    const barrierCollision = dist >= halfWidth + TRACK_CONFIG.barrierOffset - 0.2;

    let surfaceGrip = 1.0;
    if (onKerb) surfaceGrip = 0.75;
    else if (!onTrack) surfaceGrip = 0.35;

    // Vector pointing from pos back toward track center
    const toCenter = new THREE.Vector3().subVectors(closestPoint, pos).setY(0);
    const normalToCenter = toCenter.lengthSq() > 0.0001 ? toCenter.normalize() : frame.binormal.clone();

    return {
      onTrack,
      onKerb,
      barrierCollision,
      distanceToCenter: dist,
      closestPoint: closestPoint.clone(),
      tangent: frame.tangent.clone(),
      surfaceGrip,
      normalToCenter,
    };
  }

  function getStartPosition(): { position: THREE.Vector3; rotationY: number } {
    const p0 = frames[0].pos.clone();
    const t0 = frames[0].tangent;
    const rotY = Math.atan2(t0.x, t0.z);
    return {
      position: new THREE.Vector3(p0.x, 0, p0.z),
      rotationY: rotY,
    };
  }

  return {
    group,
    spline,
    trackWidth: TRACK_CONFIG.width,
    floodlights,
    checkBounds,
    getStartPosition,
  };
}
