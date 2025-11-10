import { useEffect, useMemo } from "react";
import { useSceneContext } from "./ThreeScene";
import Module from "manifold-3d";
import { mesh2geometry } from "./utils/manifold-three";
import { Mesh, MeshStandardMaterial } from "three";

const wasm = await Module();
wasm.setup();
const { Manifold } = wasm;

const material = new MeshStandardMaterial({ color: 0x0099ff });

export function ManifoldContext() {
  const { scene, render } = useSceneContext();

  const manifoldMesh = useMemo(() => {
    const { cube, sphere } = Manifold;
    const box = cube([100, 100, 100], true);
    const ball = sphere(60, 100);
    const result = box.subtract(ball);

    // Get the mesh data
    const mesh = result.getMesh();

    return mesh;
  }, []);

  const mesh = useMemo(() => {
    const geometry = mesh2geometry(manifoldMesh);
    return new Mesh(geometry, material);
  }, [manifoldMesh]);

  useEffect(() => {
    scene.add(mesh);
    render();
    return () => {
      scene.remove(mesh);
      render();
    };
  }, [mesh, render, scene]);

  useEffect(() => {
    let raf = requestAnimationFrame(function loop() {
      mesh.rotation.y += 0.01;
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
    };
  }, [mesh.rotation]);

  return null;
}
