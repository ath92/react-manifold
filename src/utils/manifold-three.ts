import { Mesh } from "manifold-3d";
import { BufferAttribute, BufferGeometry } from "three";

// Convert Manifold Mesh to Three.js BufferGeometry
export function mesh2geometry(mesh: Mesh) {
  const geometry = new BufferGeometry();
  // Assign buffers
  geometry.setAttribute(
    "position",
    new BufferAttribute(mesh.vertProperties, 3),
  );
  geometry.setIndex(new BufferAttribute(mesh.triVerts, 1));
  return geometry;
}
