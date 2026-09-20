import * as THREE from 'three';

export interface BlueprintMonolithOptions {
  width?: number;
  height?: number;
  anchorPoint?: THREE.Vector3;
  themeColor?: string;
}

export function createBlueprintCanvasTexture(
  title: string,
  specs: [string, string][],
  themeColor: string = '#d4a373'
): THREE.Texture | null {
  if (typeof document === 'undefined') {
    return null;
  }

  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1365;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Background - dark optical smoked finish
  ctx.fillStyle = '#08080a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Border hairline
  ctx.strokeStyle = '#22252a';
  ctx.lineWidth = 4;
  ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

  // Corner crosshair reticles
  const drawCross = (x: number, y: number) => {
    ctx.strokeStyle = themeColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 20, y);
    ctx.lineTo(x + 20, y);
    ctx.moveTo(x, y - 20);
    ctx.lineTo(x, y + 20);
    ctx.stroke();
  };
  drawCross(80, 80);
  drawCross(canvas.width - 80, 80);
  drawCross(80, canvas.height - 80);
  drawCross(canvas.width - 80, canvas.height - 80);

  // Header Title
  ctx.fillStyle = '#f0f6fc';
  ctx.font = 'bold 72px monospace';
  ctx.letterSpacing = '6px';
  ctx.fillText(title.toUpperCase(), 120, 160);

  // Subtitle
  ctx.fillStyle = '#8b949e';
  ctx.font = '36px monospace';
  ctx.letterSpacing = '4px';
  ctx.fillText('MORPH 01 // ARCHITECTURAL SYSTEM SCHEMATIC', 120, 220);

  // Divider line
  ctx.strokeStyle = '#30363d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(120, 260);
  ctx.lineTo(canvas.width - 120, 260);
  ctx.stroke();

  // Specification Table Rows
  let startY = 360;
  const rowHeight = 130;

  specs.forEach(([label, value], idx) => {
    const y = startY + idx * rowHeight;

    // Index & Label
    ctx.fillStyle = '#8b949e';
    ctx.font = '36px monospace';
    ctx.fillText(`0${idx + 1} / ${label.toUpperCase()}`, 120, y);

    // Value
    ctx.fillStyle = '#f0f6fc';
    ctx.font = 'bold 44px monospace';
    ctx.fillText(value.toUpperCase(), 760, y);

    // Subtle row divider hairline
    ctx.strokeStyle = '#1b1f24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(120, y + 35);
    ctx.lineTo(canvas.width - 120, y + 35);
    ctx.stroke();
  });

  // Footer notes & calibration coordinates
  ctx.fillStyle = themeColor;
  ctx.font = '30px monospace';
  ctx.fillText('SYSTEM CALIBRATION: ±0.02MM // ATELIER MILANO // CONFIDENTIAL', 120, canvas.height - 100);

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 16;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}

export function createBlueprintMonolith(
  title: string,
  specs: [string, string][],
  options: BlueprintMonolithOptions = {}
): THREE.Group {
  const group = new THREE.Group();
  group.name = `BlueprintMonolith_${title}`;

  const width = options.width ?? 2.4;
  const height = options.height ?? 1.6;
  const themeColor = options.themeColor ?? '#d4a373';

  // 1. Tablet Plate
  const tabletGeo = new THREE.BoxGeometry(width, height, 0.04);
  const texture = createBlueprintCanvasTexture(title, specs, themeColor);

  const tabletMat = new THREE.MeshStandardMaterial({
    color: 0x111317,
    roughness: 0.25,
    metalness: 0.6,
    map: texture,
    emissive: 0x111317,
    emissiveMap: texture,
    emissiveIntensity: 0.6,
  });

  const tabletMesh = new THREE.Mesh(tabletGeo, tabletMat);
  tabletMesh.castShadow = true;
  tabletMesh.receiveShadow = true;
  tabletMesh.name = 'tablet';
  group.add(tabletMesh);

  // 2. Anodized Aluminium Rim Frame
  const frameGeo = new THREE.BoxGeometry(width + 0.04, height + 0.04, 0.045);
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x1a1c22,
    roughness: 0.35,
    metalness: 0.88,
  });
  const frameMesh = new THREE.Mesh(frameGeo, frameMat);
  frameMesh.castShadow = true;
  frameMesh.name = 'frame';
  group.add(frameMesh);

  // 3. Stanchion Support Post & Base Foot
  const postGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.2, 16);
  const postMat = new THREE.MeshStandardMaterial({
    color: 0x181a1f,
    roughness: 0.3,
    metalness: 0.9,
  });
  const postMesh = new THREE.Mesh(postGeo, postMat);
  postMesh.position.y = -height / 2 - 0.6;
  postMesh.castShadow = true;
  group.add(postMesh);

  const footGeo = new THREE.CylinderGeometry(0.35, 0.4, 0.08, 32);
  const footMesh = new THREE.Mesh(footGeo, postMat);
  footMesh.position.y = -height / 2 - 1.2;
  footMesh.castShadow = true;
  footMesh.receiveShadow = true;
  group.add(footMesh);

  // 4. Vector Reticle Line (if anchorPoint supplied)
  if (options.anchorPoint) {
    const points = [
      new THREE.Vector3(-width / 2, 0, 0),
      options.anchorPoint.clone().sub(group.position),
    ];
    const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xd4a373,
      transparent: true,
      opacity: 0.65,
    });
    const line = new THREE.Line(lineGeo, lineMat);
    line.name = 'reticleLine';
    group.add(line);
  }

  return group;
}
