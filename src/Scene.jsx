
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
const mat = (color) => <meshStandardMaterial color={color} roughness={1} flatShading />;

function Tree({ x, z, scale = 1 }) {
  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.1, 0.15, 1.2, 5]} />
        {mat("#76502f")}
      </mesh>
      <mesh position={[0, 1.55, 0]}>
        <dodecahedronGeometry args={[0.85, 0]} />
        {mat("#238b43")}
      </mesh>
      <mesh position={[0.35, 1.85, 0.1]}>
        <dodecahedronGeometry args={[0.55, 0]} />
        {mat("#36a94c")}
      </mesh>
    </group>
  );
}

function Grass({ x, z }) {
  return (
    <group position={[x, 0, z]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[(i - 1) * 0.12, 0.2, 0]} rotation={[0, 0, (i - 1) * 0.3]}>
          <coneGeometry args={[0.07, 0.45, 4]} />
          {mat("#23833a")}
        </mesh>
      ))}
    </group>
  );
}

function Landscape() {
  const grass = [
    [-4, 1], [-3, -1], [3, 1], [4, -1],
    [-2, -3], [2, -3], [-4, -4], [4, -4],
    [-1, 2], [1, 2], [0, -4], [-3, -4]
  ];

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]}>
        <planeGeometry args={[40, 40]} />
        {mat("#91cf61")}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, -9]}>
        <planeGeometry args={[40, 5]} />
        {mat("#e8d9a4")}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -12]}>
        <planeGeometry args={[40, 8]} />
        {mat("#35b7c7")}
      </mesh>
      <mesh position={[0, 3, -17]} scale={[6, 4, 1]}>
        <coneGeometry args={[1, 1, 5]} />
        {mat("#8fc77a")}
      </mesh>
      <Tree x={-5} z={-7} scale={1.5} />
      <Tree x={-3.5} z={-7.5} scale={1.2} />
      <Tree x={5} z={-7} scale={1.5} />
      <Tree x={6} z={-8} scale={1.1} />
      {grass.map(([x, z], i) => <Grass key={i} x={x} z={z} />)}
    </group>
  );
}

function Character({ frame }) {
  const stop = interpolate(frame, [40, 58], [0, 1], clamp);
  const wave = interpolate(frame, [105, 125, 205, 225], [0, 1, 1, 0], clamp);
  const step = Math.sin(frame * 0.42) * 0.34 * (1 - stop);
  const bob = Math.sin(frame * 0.42) * 0.035 * (1 - stop);
  const arm = interpolate(wave, [0, 1], [-0.12, -2.55]);

  return (
    <group position={[0, bob, 0.25]}>
      {/* Kaki */}
      {[-0.25, 0.25].map((x, i) => (
        <group key={i} position={[x, 0.78, 0]} rotation={[i === 0 ? step : -step, 0, 0]}>
          <mesh position={[0, -0.34, 0]}>
            <boxGeometry args={[0.36, 0.76, 0.38]} />
            {mat("#202326")}
          </mesh>
          <mesh position={[0, -0.72, 0.08]}>
            <boxGeometry args={[0.42, 0.16, 0.56]} />
            {mat("#111315")}
          </mesh>
        </group>
      ))}

      {/* Badan jas biru */}
      <mesh position={[0, 1.45, 0]}>
        <boxGeometry args={[1.05, 1.22, 0.58]} />
        {mat("#142d55")}
      </mesh>
      <mesh position={[0, 1.98, 0.31]}>
        <coneGeometry args={[0.3, 0.42, 4]} />
        {mat("#f1eee6")}
      </mesh>
      <mesh position={[0, 1.78, 0.34]} rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.12, 0.48, 3]} />
        {mat("#c83237")}
      </mesh>

      {/* Selempang */}
      <mesh position={[0, 1.52, 0.365]} rotation={[0, 0, -0.72]}>
        <boxGeometry args={[0.17, 1.55, 0.045]} />
        {mat("#e2b72f")}
      </mesh>
      <mesh position={[0, 1.52, 0.394]} rotation={[0, 0, -0.72]}>
        <boxGeometry args={[0.075, 1.55, 0.025]} />
        {mat("#c52f35")}
      </mesh>

      {/* Tangan kiri */}
      <group position={[-0.62, 1.77, 0]} rotation={[0, 0, 0.12]}>
        <mesh position={[0, -0.38, 0]}>
          <boxGeometry args={[0.34, 0.82, 0.42]} />
          {mat("#142d55")}
        </mesh>
        <mesh position={[0, -0.83, 0.02]}>
          <sphereGeometry args={[0.19, 8, 6]} />
          {mat("#d8aa7b")}
        </mesh>
      </group>

      {/* Tangan kanan melambai */}
      <group position={[0.62, 1.78, 0]} rotation={[0, 0, arm]}>
        <mesh position={[0, -0.36, 0]}>
          <boxGeometry args={[0.34, 0.78, 0.42]} />
          {mat("#142d55")}
        </mesh>
        <mesh position={[0, -0.8, 0.02]}>
          <sphereGeometry args={[0.19, 8, 6]} />
          {mat("#d8aa7b")}
        </mesh>
      </group>

      {/* Leher */}
      <mesh position={[0, 2.12, 0]}>
        <cylinderGeometry args={[0.19, 0.2, 0.3, 8]} />
        {mat("#b77f59")}
      </mesh>

      {/* Kepala */}
      <group position={[0, 2.78 + Math.sin(frame / 11) * 0.025, 0.02]}>
        <mesh>
          <boxGeometry args={[1.12, 1.08, 0.88]} />
          {mat("#bd8967")}
        </mesh>
        {/* Telinga */}
        {[-0.59, 0.59].map((x) => (
          <mesh key={x} position={[x, -0.02, 0]}>
            <sphereGeometry args={[0.15, 8, 6]} />
            {mat("#a96f50")}
          </mesh>
        ))}
        {/* Peci */}
        <mesh position={[0, 0.58, 0]}>
          <boxGeometry args={[1.16, 0.25, 0.92]} />
          {mat("#101010")}
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[1.12, 0.08, 0.9]} />
          {mat("#080808")}
        </mesh>
        {/* Alis */}
        {[-0.25, 0.25].map((x) => (
          <mesh key={x} position={[x, 0.13, 0.455]}>
            <boxGeometry args={[0.28, 0.075, 0.06]} />
            {mat("#241a16")}
          </mesh>
        ))}
        {/* Mata */}
        {[-0.24, 0.24].map((x) => (
          <mesh key={x} position={[x, -0.08, 0.47]}>
            <sphereGeometry args={[0.13, 12, 8]} />
            {mat("#111111")}
          </mesh>
        ))}
        {/* Kilau mata */}
        {[-0.28, 0.2].map((x) => (
          <mesh key={x} position={[x, -0.035, 0.58]}>
            <sphereGeometry args={[0.035, 8, 6]} />
            {mat("#ffffff")}
          </mesh>
        ))}
        {/* Kumis */}
        {[-0.11, 0.11].map((x) => (
          <mesh key={x} position={[x, -0.36, 0.47]}>
            <boxGeometry args={[0.25, 0.075, 0.06]} />
            {mat("#2b211c")}
          </mesh>
        ))}
        {/* Pipi */}
        {[-0.36, 0.36].map((x) => (
          <mesh key={x} position={[x, -0.38, 0.43]}>
            <sphereGeometry args={[0.09, 8, 6]} />
            {mat("#eaa19a")}
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Suitcase({ frame }) {
  const bob = Math.sin(frame / 8) * 0.025;
  return (
    <group position={[-1.45, 0.04 + bob, 0.15]}>
      <mesh position={[0, 0.34, 0]}>
        <boxGeometry args={[0.82, 0.58, 0.42]} />
        {mat("#d96d20")}
      </mesh>
      <mesh position={[0, 0.66, 0]}>
        <boxGeometry args={[0.76, 0.09, 0.4]} />
        {mat("#f08a2d")}
      </mesh>
      <mesh position={[0, 0.78, 0]}>
        <boxGeometry args={[0.25, 0.08, 0.1]} />
        {mat("#63391f")}
      </mesh>
    </group>
  );
}

const Scene = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cameraZ = interpolate(frame, [0, 70], [14.5, 13.4], clamp);
  const cameraY = interpolate(frame, [0, 70], [4.2, 3.9], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "#86d2f2" }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{
          fov: 36,
          near: 0.1,
          far: 100,
          position: [0, cameraY, cameraZ],
          rotation: [-0.12, 0, 0],
        }}
        gl={{ antialias: true, alpha: false }}
        dpr={1}
        style={{ width: "100%", height: "100%" }}
      >
        <color attach="background" args={["#86d2f2"]} />
        <ambientLight intensity={1.05} />
        <directionalLight position={[-5, 9, 7]} intensity={1.55} />
        <directionalLight position={[5, 5, -5]} intensity={0.45} />
        <Landscape />
        <Suitcase frame={frame} />
        <Character frame={frame} />
      </ThreeCanvas>

      <div style={{
        position: "absolute", top: 54, left: 42,
        padding: "12px 20px", borderRadius: 12,
        background: "rgba(22,39,43,0.82)", color: "white",
        fontFamily: "Arial", fontWeight: 800, fontSize: 27,
        letterSpacing: 1
      }}>
        HARI 1 <span style={{ fontSize: 18 }}>/ DAY ONE</span>
      </div>
    </AbsoluteFill>
  );
};

export default Scene;
