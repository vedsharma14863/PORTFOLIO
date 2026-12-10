import { Canvas } from "@react-three/fiber";
import type { MutableRefObject } from "react";
import { ACESFilmicToneMapping, SRGBColorSpace } from "three";
import IndustrialRobotArm from "./IndustrialRobotArm";
import type { CursorPosition } from "./robotArmTypes";

type Props = {
  cursor: MutableRefObject<CursorPosition>;
};

export default function RobotArmScene({ cursor }: Props) {
  return (
    <Canvas
      aria-hidden="true"
      style={{ position: "absolute", inset: 0 }}
      frameloop="always"
      dpr={[1, 1.5]}
      camera={{ position: [4.4, 3.1, 5.6], fov: 40, near: 0.1, far: 80 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl, camera }) => {
        camera.lookAt(-1.4, 1.3, 0);
        camera.updateProjectionMatrix();
        gl.toneMapping = ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        gl.outputColorSpace = SRGBColorSpace;
        gl.setClearColor(0x000000, 0);
      }}
    >
      <ambientLight intensity={0.8} />
      <hemisphereLight args={["#ffffff", "#8290a0", 1.25]} />
      <directionalLight position={[5, 8, 5]} intensity={3} />
      <directionalLight position={[-4, 3, -3]} intensity={1.2} color="#9edaf0" />
      <pointLight position={[1.5, 3.5, 2.5]} intensity={16} distance={9} color="#dceeff" />
      <IndustrialRobotArm cursor={cursor} />
    </Canvas>
  );
}
