import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { MutableRefObject } from "react";
import { MathUtils, type Group } from "three";
import type { CursorPosition, RobotAngles } from "./robotArmTypes";

const UPPER_ARM_LENGTH = 1.72;
const FOREARM_LENGTH = 1.34;

function JointHousing({ size = 0.34 }: { size?: number }) {
  return (
    <group>
      <mesh castShadow scale={[size * 1.08, size, size * 1.22]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshPhysicalMaterial color="#242d39" metalness={0.72} roughness={0.3} clearcoat={0.45} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[0, 0, side * size * 0.82]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[size * 0.72, size * 0.72, size * 0.42, 40]} />
            <meshPhysicalMaterial color="#778596" metalness={0.78} roughness={0.24} />
          </mesh>
          <mesh position={[0, 0, side * size * 0.23]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[size * 0.42, size * 0.42, size * 0.08, 32]} />
            <meshStandardMaterial color="#263648" metalness={0.72} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, side * size * 0.28]}>
            <circleGeometry args={[size * 0.12, 24]} />
            <meshStandardMaterial color="#55c8e8" emissive="#167aa2" emissiveIntensity={0.45} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function ArmLink({ length }: { length: number }) {
  return (
    <group>
      <RoundedBox
        args={[length, 0.3, 0.46]}
        radius={0.09}
        smoothness={3}
        position={[length / 2, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial color="#aebbc8" metalness={0.72} roughness={0.27} clearcoat={0.52} />
      </RoundedBox>
      <RoundedBox
        args={[length * 0.68, 0.075, 0.49]}
        radius={0.035}
        smoothness={3}
        position={[length * 0.48, 0.17, 0]}
        castShadow
      >
        <meshStandardMaterial color="#e1e7ec" metalness={0.68} roughness={0.24} />
      </RoundedBox>
      <RoundedBox
        args={[length * 0.4, 0.025, 0.018]}
        radius={0.008}
        smoothness={2}
        position={[length * 0.48, 0.214, 0.252]}
      >
        <meshStandardMaterial color="#56c7e6" emissive="#087caa" emissiveIntensity={0.32} />
      </RoundedBox>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[length * 0.5, -0.145, side * 0.2]} castShadow>
          <boxGeometry args={[length * 0.72, 0.045, 0.035]} />
          <meshStandardMaterial color="#455363" metalness={0.62} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function RobotBase() {
  return (
    <group>
      <mesh position={[0, 0.08, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.98, 1.08, 0.16, 64]} />
        <meshPhysicalMaterial color="#343e4a" metalness={0.68} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0.17, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.86, 0.035, 12, 64]} />
        <meshStandardMaterial color="#55c8e8" metalness={0.45} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.36, 0]} castShadow>
        <cylinderGeometry args={[0.67, 0.78, 0.38, 48]} />
        <meshPhysicalMaterial color="#8998a7" metalness={0.76} roughness={0.28} clearcoat={0.35} />
      </mesh>
      <mesh position={[0, 0.57, 0]} castShadow>
        <cylinderGeometry args={[0.48, 0.56, 0.12, 48]} />
        <meshStandardMaterial color="#293442" metalness={0.72} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.82, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.43, 0.44, 40]} />
        <meshPhysicalMaterial color="#9ba8b5" metalness={0.72} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.94, 0.36]} castShadow>
        <boxGeometry args={[0.28, 0.1, 0.025]} />
        <meshStandardMaterial color="#55c8e8" emissive="#167aa2" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

type Props = {
  cursor: MutableRefObject<CursorPosition>;
};

export default function IndustrialRobotArm({ cursor }: Props) {
  const base = useRef<Group>(null);
  const shoulder = useRef<Group>(null);
  const elbow = useRef<Group>(null);
  const wrist = useRef<Group>(null);
  const leftFinger = useRef<Group>(null);
  const rightFinger = useRef<Group>(null);
  const current = useRef<RobotAngles>({
    base: 0,
    shoulder: 28,
    elbow: -55,
    wrist: 27,
    gripper: 35,
  });

  useFrame((_, delta) => {
    const targetShoulder = MathUtils.clamp(28 + cursor.current.y * 35, -20, 68);
    const targetElbow = MathUtils.clamp(-55 - cursor.current.y * 20, -95, -20);
    const target: RobotAngles = {
      base: MathUtils.clamp(-cursor.current.x * 105, -115, 115),
      shoulder: targetShoulder,
      elbow: targetElbow,
      wrist: MathUtils.clamp(-(targetShoulder + targetElbow), -75, 100),
      gripper: 35,
    };
    const blend = 1 - Math.exp(-7 * Math.min(delta, 0.08));
    for (const key of ["base", "shoulder", "elbow", "wrist", "gripper"] as const) {
      current.current[key] += (target[key] - current.current[key]) * blend;
    }

    if (base.current) base.current.rotation.y = MathUtils.degToRad(current.current.base);
    if (shoulder.current) shoulder.current.rotation.z = MathUtils.degToRad(current.current.shoulder);
    if (elbow.current) elbow.current.rotation.z = MathUtils.degToRad(current.current.elbow);
    if (wrist.current) wrist.current.rotation.z = MathUtils.degToRad(current.current.wrist);

    const jawGap = 0.07 + (current.current.gripper / 100) * 0.2;
    if (leftFinger.current) leftFinger.current.position.y = jawGap;
    if (rightFinger.current) rightFinger.current.position.y = -jawGap;
  });

  return (
    <group position={[0, 0, 0]} rotation={[0, Math.PI - 0.18, 0]}>
      <group ref={base}>
        <RobotBase />
        <group ref={shoulder} position={[0, 1.02, 0]}>
          <JointHousing size={0.39} />
          <ArmLink length={UPPER_ARM_LENGTH} />
          <group ref={elbow} position={[UPPER_ARM_LENGTH, 0, 0]}>
            <JointHousing size={0.31} />
            <ArmLink length={FOREARM_LENGTH} />
            <group ref={wrist} position={[FOREARM_LENGTH, 0, 0]}>
              <JointHousing size={0.23} />
              <group position={[0.28, 0, 0]}>
                <mesh position={[0, 0, 0]} castShadow>
                  <boxGeometry args={[0.34, 0.26, 0.33]} />
                  <meshStandardMaterial color="#354251" metalness={0.7} roughness={0.32} />
                </mesh>
                <mesh position={[0.19, 0, 0]} castShadow>
                  <boxGeometry args={[0.12, 0.36, 0.29]} />
                  <meshPhysicalMaterial color="#bdc8d2" metalness={0.74} roughness={0.25} />
                </mesh>
                <group ref={leftFinger} position={[0, 0.12, 0]}>
                  <RoundedBox args={[0.52, 0.075, 0.13]} radius={0.025} smoothness={2} position={[0.43, 0, 0]} castShadow>
                    <meshPhysicalMaterial color="#a8b5c1" metalness={0.74} roughness={0.25} />
                  </RoundedBox>
                  <mesh position={[0.68, 0, 0]} castShadow>
                    <boxGeometry args={[0.08, 0.11, 0.14]} />
                    <meshStandardMaterial color="#354251" metalness={0.62} roughness={0.35} />
                  </mesh>
                </group>
                <group ref={rightFinger} position={[0, -0.12, 0]}>
                  <RoundedBox args={[0.52, 0.075, 0.13]} radius={0.025} smoothness={2} position={[0.43, 0, 0]} castShadow>
                    <meshPhysicalMaterial color="#a8b5c1" metalness={0.74} roughness={0.25} />
                  </RoundedBox>
                  <mesh position={[0.68, 0, 0]} castShadow>
                    <boxGeometry args={[0.08, 0.11, 0.14]} />
                    <meshStandardMaterial color="#354251" metalness={0.62} roughness={0.35} />
                  </mesh>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
