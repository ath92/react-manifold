import { useEffect } from "react";
import { useSceneContext } from "./ThreeScene";
import { AmbientLight, DirectionalLight } from "three";

export function Lights() {
  const { scene } = useSceneContext();

  useEffect(() => {
    const ambientLight = new AmbientLight(0xffffff, 2);
    const directionalLight = new DirectionalLight(0xffffff, 2);

    scene.add(ambientLight);
    scene.add(directionalLight);
    return () => {
      scene.remove(ambientLight);
      scene.remove(ambientLight);
    };
  }, [scene]);

  return null;
}
