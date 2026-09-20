import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { getSharedFont } from './fontDefinition.ts';

export interface VolumetricTextOptions {
  size?: number;
  depth?: number;
  bevelThickness?: number;
  bevelSize?: number;
  bevelSegments?: number;
  material?: THREE.Material;
  center?: boolean;
  color?: number | string;
  roughness?: number;
  metalness?: number;
  emissive?: number | string;
  emissiveIntensity?: number;
}

export function createVolumetricMesh(
  text: string,
  options: VolumetricTextOptions = {}
): THREE.Mesh {
  const font = getSharedFont();

  const size = options.size ?? 1.0;
  const depth = options.depth ?? 0.25;
  const bevelThickness = options.bevelThickness ?? 0.035;
  const bevelSize = options.bevelSize ?? 0.02;
  const bevelSegments = options.bevelSegments ?? 3;

  const geometry = new TextGeometry(text, {
    font,
    size,
    depth,
    curveSegments: 6,
    bevelEnabled: true,
    bevelThickness,
    bevelSize,
    bevelOffset: 0,
    bevelSegments,
  });

  if (options.center !== false) {
    geometry.computeBoundingBox();
    if (geometry.boundingBox) {
      const centerOffset = -0.5 * (geometry.boundingBox.max.x - geometry.boundingBox.min.x);
      const heightOffset = -0.5 * (geometry.boundingBox.max.y - geometry.boundingBox.min.y);
      const depthOffset = -0.5 * (geometry.boundingBox.max.z - geometry.boundingBox.min.z);
      geometry.translate(centerOffset, heightOffset, depthOffset);
    }
  }

  geometry.computeVertexNormals();

  const material =
    options.material ??
    new THREE.MeshStandardMaterial({
      color: options.color ?? 0x222226,
      roughness: options.roughness ?? 0.35,
      metalness: options.metalness ?? 0.82,
      emissive: options.emissive ?? 0x000000,
      emissiveIntensity: options.emissiveIntensity ?? 0.0,
    });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  return mesh;
}
