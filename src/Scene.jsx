
import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {useCurrentFrame, useVideoConfig} from "remotion";

export const Scene = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const wave = Math.sin(frame * 0.25) * 0.6;
  const bounce = Math.sin(frame * 0.12) * 0.08;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{position: [0, 0, 9], fov: 35}}
      style={{backgroundColor: "#10182e"}}
    >
      <ambientLight intensity={1.2}/>
      <directionalLight position={[4, 6, 8]} intensity={2}/>
      <pointLight position={[-4, 3, 4]} intensity={30} color="#00ccff"/>

      <group position={[0, bounce, 0]}>
        {/* Head */}
        <mesh position={[0, 1.3, 0]}>
          <sphereGeometry args={[0.85, 48, 48]}/>
          <meshStandardMaterial color="#39c9dc" metalness={0.3} roughness={0.3}/>
        </mesh>

        {/* Eyes */}
        {[-0.3, 0.3].map((x) => (
          <mesh key={x} position={[x, 1.4, 0.73]}>
            <sphereGeometry args={[0.13, 24, 24]}/>
            <meshStandardMaterial color="white"/>
          </mesh>
        ))}

        {/* Smile */}
        <mesh position={[0, 1.05, 0.77]}>
          <torusGeometry args={[0.2, 0.035, 12, 32, Math.PI]}/>
          <meshStandardMaterial color="#10203d"/>
        </mesh>

        {/* Body */}
        <mesh position={[0, -0.2, 0]}>
          <capsuleGeometry args={[0.58, 1.1, 8, 24]}/>
          <meshStandardMaterial color="#3479ed" metalness={0.3}/>
        </mesh>

        {/* Chest light */}
        <mesh position={[0, -0.1, 0.55]}>
          <sphereGeometry args={[0.17, 24, 24]}/>
          <meshStandardMaterial color="#ffffff" emissive="#00ddff" emissiveIntensity={2}/>
        </mesh>

        {/* Left arm */}
        <group position={[-0.7, 0.2, 0]}>
          <mesh position={[-0.2, -0.35, 0]} rotation={[0, 0, -0.5]}>
            <capsuleGeometry args={[0.14, 0.7, 8, 16]}/>
            <meshStandardMaterial color="#39c9dc"/>
          </mesh>
        </group>

        {/* Waving arm */}
        <group position={[0.7, 0.3, 0]} rotation={[0, 0, 2.2 + wave]}>
          <mesh position={[0, -0.45, 0]}>
            <capsuleGeometry args={[0.14, 0.75, 8, 16]}/>
            <meshStandardMaterial color="#39c9dc"/>
          </mesh>
          <mesh position={[0, -0.9, 0]}>
            <sphereGeometry args={[0.2, 24, 24]}/>
            <meshStandardMaterial color="#ffca85"/>
          </mesh>
        </group>

        {/* Legs */}
        {[-0.35, 0.35].map((x) => (
          <mesh key={x} position={[x, -1.3, 0]}>
            <capsuleGeometry args={[0.16, 0.65, 8, 16]}/>
            <meshStandardMaterial color="#d5eaff"/>
          </mesh>
        ))}
      </group>

      {/* Background ring */}
      <mesh position={[0, 0, -2]} rotation={[0.5, 0, frame * 0.01]}>
        <torusGeometry args={[2.4, 0.025, 12, 100]}/>
        <meshBasicMaterial color="#36cfff"/>
      </mesh>
    </ThreeCanvas>
  );
};
