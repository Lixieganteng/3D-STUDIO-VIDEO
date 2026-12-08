
import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate
} from "remotion";

export const Scene = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const wave = Math.sin(frame * 0.3) * 0.28;
  const bounce = Math.sin(frame * 0.12) * 0.08;
  const headTurn = Math.sin(frame * 0.045) * 0.12;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{position: [0, 0, 9], fov: 35}}
      style={{backgroundColor: "#10182e"}}
    >
      <ambientLight intensity={1.1} />
      <directionalLight
        position={[4, 6, 7]}
        intensity={2.2}
      />
      <pointLight
        position={[-4, 2, 3]}
        intensity={35}
        color="#42d9ff"
      />
      <pointLight
        position={[4, -1, 2]}
        intensity={25}
        color="#a855f7"
      />

      {/* Background decoration */}
      <mesh position={[0, 0, -3]}>
        <circleGeometry args={[3.5, 64]} />
        <meshBasicMaterial color="#182746" />
      </mesh>

      <mesh position={[0, -2.7, -1]}>
        <boxGeometry args={[20, 0.1, 2]} />
        <meshStandardMaterial color="#243754" />
      </mesh>

      {/* Robot character */}
      <group position={[0, bounce, 0]}>

        {/* Head */}
        <group
          position={[0, 1.15, 0]}
          rotation={[0, headTurn, 0]}
        >
          <mesh>
            <sphereGeometry args={[0.88, 48, 48]} />
            <meshStandardMaterial
              color="#39c9dc"
              metalness={0.35}
              roughness={0.28}
            />
          </mesh>

          {/* Eyes */}
          <mesh position={[-0.3, 0.08, 0.72]}>
            <sphereGeometry args={[0.12, 24, 24]} />
            <meshBasicMaterial color="white" />
          </mesh>
          <mesh position={[0.3, 0.08, 0.72]}>
            <sphereGeometry args={[0.12, 24, 24]} />
            <meshBasicMaterial color="white" />
          </mesh>

          {/* Eye pupils */}
          <mesh position={[-0.3, 0.08, 0.82]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color="#10203d" />
          </mesh>
          <mesh position={[0.3, 0.08, 0.82]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color="#10203d" />
          </mesh>

          {/* Smile */}
          <mesh
            position={[0, -0.27, 0.79]}
            rotation={[0, 0, Math.PI]}
          >
            <torusGeometry args={[0.19, 0.035, 12, 32, Math.PI]} />
            <meshBasicMaterial color="#10203d" />
          </mesh>

          {/* Antenna */}
          <mesh position={[0, 0.95, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 0.35, 16]} />
            <meshStandardMaterial color="#d5eaff" />
          </mesh>
          <mesh position={[0, 1.16, 0]}>
            <sphereGeometry args={[0.12, 20, 20]} />
            <meshStandardMaterial
              color="#ffcf55"
              emissive="#ff9d00"
              emissiveIntensity={1.5}
            />
          </mesh>
        </group>

        {/* Body */}
        <mesh position={[0, -0.25, 0]}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color="#3479ed"
            metalness={0.3}
            roughness={0.35}
          />
        </mesh>

        {/* Chest light */}
        <mesh position={[0, -0.2, 0.9]}>
          <sphereGeometry args={[0.19, 24, 24]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#39e5ff"
            emissiveIntensity={2}
          />
        </mesh>

        {/* Left arm */}
        <group position={[-0.82, 0.25, 0]}>
          <group rotation={[0, 0, -0.45]}>
            <mesh position={[0, -0.48, 0]}>
              <capsuleGeometry args={[0.16, 0.7, 8, 16]} />
              <meshStandardMaterial color="#39c9dc" />
            </mesh>
            <mesh position={[0, -0.98, 0]}>
              <sphereGeometry args={[0.19, 24, 24]} />
              <meshStandardMaterial color="#ffca85" />
            </mesh>
          </group>
        </group>

        {/* Waving right arm */}
        <group
          position={[0.82, 0.25, 0]}
          rotation={[0, 0, 2.15 + wave]}
        >
          <mesh position={[0, -0.48, 0]}>
            <capsuleGeometry args={[0.16, 0.7, 8, 16]} />
            <meshStandardMaterial color="#39c9dc" />
          </mesh>
          <mesh position={[0, -0.98, 0]}>
            <sphereGeometry args={[0.2, 24, 24]} />
            <meshStandardMaterial color="#ffca85" />
          </mesh>
        </group>

        {/* Legs */}
        {[-0.42, 0.42].map((x) => (
          <group key={x} position={[x, -1.25, 0]}>
            <mesh position={[0, -0.35, 0]}>
              <capsuleGeometry args={[0.17, 0.5, 8, 16]} />
              <meshStandardMaterial color="#d5eaff" />
            </mesh>
            <mesh position={[0, -0.72, 0.1]}>
              <sphereGeometry args={[0.25, 24, 24]} />
              <meshStandardMaterial color="#263d65" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Floating decorative rings */}
      <mesh
        position={[0, 0, -1.5]}
        rotation={[0.4, 0.2, frame * 0.01]}
      >
        <torusGeometry args={[2.1, 0.025, 12, 100]} />
        <meshBasicMaterial color="#43d9ff" />
      </mesh>
    </ThreeCanvas>
  );
};
