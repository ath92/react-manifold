import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { Camera, PerspectiveCamera, Scene, WebGLRenderer } from "three";

type Props = {
  canvas: HTMLCanvasElement;
  children?: ReactNode;
};

type SceneContext = {
  scene: Scene;
  camera: Camera;
  renderer: WebGLRenderer;
  render: () => void;
};

const sceneContext = createContext<SceneContext | null>(null);

export function ThreeScene({ canvas, children }: Props) {
  const shouldRender = useRef(false);

  const sceneContextValue = useMemo(() => {
    const scene = new Scene();
    const renderer = new WebGLRenderer({ canvas });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    const camera = new PerspectiveCamera();

    camera.position.z = 200;

    const render = () => {
      shouldRender.current = true;
    };

    return {
      scene,
      camera,
      renderer,
      render,
    };
  }, [canvas]);

  useEffect(() => {
    const { scene, camera, renderer } = sceneContextValue;
    let cancel = requestAnimationFrame(loop);
    function loop() {
      if (shouldRender.current) renderer.render(scene, camera);
      cancel = requestAnimationFrame(loop);
    }
    return () => cancelAnimationFrame(cancel);
  }, [sceneContextValue]);

  return (
    <sceneContext.Provider value={sceneContextValue}>
      {children}
    </sceneContext.Provider>
  );
}

export function useSceneContext() {
  const value = useContext(sceneContext);
  if (!value)
    throw new Error(
      "SceneContext can only be used by components that are children of ThreeScene.",
    );
  return value;
}
