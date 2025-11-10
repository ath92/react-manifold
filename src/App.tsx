import { useState } from "react";
import "./App.css";
import { ThreeScene } from "./ThreeScene";
import { Lights } from "./Lights";
import { ManifoldContext } from "./Manifold";

function App() {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);

  return (
    <>
      {canvas && (
        <ThreeScene canvas={canvas}>
          <Lights />
          <ManifoldContext />
        </ThreeScene>
      )}
      <canvas ref={setCanvas}></canvas>
    </>
  );
}

export default App;
