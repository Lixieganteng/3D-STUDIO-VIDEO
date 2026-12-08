
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
const material = (color, roughness = 0.72) => (
  <meshStandardMaterial color={color} roughness={roughness} />
);

function Tree({ x, z, scale = 1 }) {
  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.23, 1.6, 20]} />
        {material("#805333")}
      </mesh>
      {[[-0.35, 2.0, 0, "#65b85c"], [0.35, 2.05, 0, "#348d4c"], [0, 2.35, 0, "#4ca653"]].map(([x, y, z, color], i) => (
        <mesh key={i} position={[x, y, z]} scale={i === 2 ? [0.78, 0.9, 0.78] : [0.72, 0.82, 0.72]} castShadow>
          <sphereGeometry args={[0.8, 28, 22]} />
          {material(color)}
        </mesh>
      ))}
    </group>
  );
}

function Landscape() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} receiveShadow>
        <planeGeometry args={[70, 70]} />
        {material("#83bd59")}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.07, -9]}>
        <planeGeometry args={[45, 5]} />
        {material("#e7d4a0")}
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, -13]}>
        <planeGeometry args={[45, 8]} />
        {material("#39b8c9", 0.3)}
      </mesh>
      {[
        [-7, -19, 1.5, "#91b7a0"], [-2, -21, 1.9, "#aac9ae"], [5, -20, 2.1, "#7fa88d"]
      ].map(([x, z, s, color], i) => (
        <mesh key={i} position={[x, 2.5, z]} scale={[s, s * 1.4, 1]}>
          <coneGeometry args={[2.4, 5.2, 8]} />
          {material(color)}
        </mesh>
      ))}
      <Tree x={-5.4} z={-7} scale={1.4} />
      <Tree x={-3.6} z={-8} scale={1.0} />
      <Tree x={5.2} z={-7.5} scale={1.4} />
      <Tree x={6.8} z={-8} scale={1.0} />
    </group>
  );
}

function Capsule({ position, radius = 0.15, length = 0.5, color, rotation = [0, 0, 0] }) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <capsuleGeometry args={[radius, length, 8, 24]} />
      {material(color)}
    </mesh>
  );
}

function Character({ frame }) {
  const walking = 1 - interpolate(frame, [42, 62], [0, 1], clamp);
  const wave = interpolate(frame, [100, 124, 205, 230], [0, 1, 1, 0], clamp);
  const swing = Math.sin(frame * 0.34) * 0.42 * walking;
  const bob = Math.abs(Math.sin(frame * 0.34)) * 0.05 * walking;
  const raisedArm = -0.25 - wave * 1.9 + Math.sin(frame * 0.42) * 0.15 * wave;

  return (
    <group position={[0, bob, 0.2]}>
      {[-0.24, 0.24].map((x, i) => (
        <group key={i} position={[x, 0.86, 0]} rotation={[i ? -swing : swing, 0, 0]}>
          <Capsule position={[0, -0.34, 0]} radius={0.16} length={0.48} color="#263449" />
          <mesh position={[0, -0.68, 0.12]} scale={[0.22, 0.12, 0.31]} castShadow>
            <sphereGeometry args={[1, 24, 18]} />
            {material("#20242b", 0.4)}
          </mesh>
        </group>
      ))}

      <mesh position={[0, 1.48, 0]} scale={[0.57, 0.73, 0.36]} castShadow>
        <sphereGeometry args={[1, 40, 32]} />
        {material("#183967")}
      </mesh>
      <mesh position={[0, 1.05, 0]} scale={[0.53, 0.23, 0.34]}>
        <sphereGeometry args={[1, 32, 24]} />
        {material("#183967")}
      </mesh>
      <mesh position={[0, 1.87, 0.29]} scale={[0.2, 0.28, 0.08]}>
        <sphereGeometry args={[1, 24, 20]} />
        {material("#f4eee0")}
      </mesh>
      <mesh position={[0, 1.68, 0.36]} rotation={[0, 0, Math.PI]} scale={[0.09, 0.25, 0.05]}>
        <coneGeometry args={[1, 1, 5]} />
        {material("#c9363d")}
      </mesh>
      <mesh position={[0.02, 1.48, 0.34]} rotation={[0, 0, -0.48]}>
        <capsuleGeometry args={[0.105, 0.68, 6, 20]} />
        {material("#e6b72e", 0.48)}
      </mesh>
      <mesh position={[0.02, 1.48, 0.395]} rotation={[0, 0, -0.48]} scale={[0.42, 1, 0.45]}>
        <capsuleGeometry args={[0.035, 0.68, 6, 16]} />
        {material("#c83239")}
      </mesh>

      <group position={[-0.52, 1.82, 0]} rotation={[0, 0, 0.22]}>
        <Capsule position={[-0.12, -0.35, 0]} radius={0.16} length={0.52} color="#183967" rotation={[0, 0, -0.12]} />
        <mesh position={[-0.2, -0.68, 0.04]}>
          <sphereGeometry args={[0.16, 24, 20]} />
          {material("#c98f68")}
        </mesh>
      </group>

      <group position={[0.52, 1.82, 0]} rotation={[0, 0, raisedArm]}>
        <Capsule position={[0.12, -0.32, 0]} radius={0.16} length={0.52} color="#183967" rotation={[0, 0, 0.18]} />
        <mesh position={[0.2, -0.66, 0.04]}>
          <sphereGeometry args={[0.17, 24, 20]} />
          {material("#c98f68")}
        </mesh>
        {wave > 0.25 && [0, 1, 2, 3].map(i => (
          <mesh key={i} position={[0.2 + (i - 1.5) * 0.055, -0.81, 0.05]} rotation={[0, 0, (i - 1.5) * 0.18]}>
            <capsuleGeometry args={[0.035, 0.12, 4, 12]} />
            {material("#c98f68")}
          </mesh>
        ))}
      </group>

      <mesh position={[0, 2.13, 0]} scale={[0.19, 0.24, 0.18]}>
        <sphereGeometry args={[1, 28, 22]} />
        {material("#c98f68")}
      </mesh>

      <group position={[0, 2.82 + Math.sin(frame / 12) * 0.018, 0.02]}>
        <mesh scale={[0.57, 0.58, 0.48]} castShadow>
          <sphereGeometry args={[1, 48, 36]} />
          {material("#d5a17d")}
        </mesh>

        {[-0.55, 0.55].map(x => (
          <mesh key={x} position={[x, -0.02, 0]} scale={[0.15, 0.18, 0.12]}>
            <sphereGeometry args={[1, 24, 18]} />
            {material("#c98f6c")}
          </mesh>
        ))}

        <mesh position={[0, 0.48, 0]} scale={[0.52, 0.16, 0.44]} castShadow>
          <cylinderGeometry args={[0.9, 1, 0.27, 40]} />
          {material("#10151c", 0.48)}
        </mesh>
        <mesh position={[0, 0.61, 0]} scale={[0.48, 0.12, 0.4]}>
          <sphereGeometry args={[1, 32, 20]} />
          {material("#151a21", 0.48)}
        </mesh>

        {[-0.21, 0.21].map(x => (
          <group key={x} position={[x, -0.06, 0.435]}>
            <mesh scale={[0.105, 0.14, 0.055]}>
              <sphereGeometry args={[1, 24, 20]} />
              {material("#241b18", 0.2)}
            </mesh>
            <mesh position={[0.025, 0.045, 0.05]} scale={0.032}>
              <sphereGeometry args={[1, 16, 12]} />
              {material("#ffffff", 0.12)}
            </mesh>
          </group>
        ))}

        {[-0.22, 0.22].map(x => (
          <mesh key={x} position={[x, 0.13, 0.45]} rotation={[0, 0, x > 0 ? -0.12 : 0.12]}>
            <capsuleGeometry args={[0.035, 0.12, 4, 12]} />
            {material("#51372b")}
          </mesh>
        ))}

        {[-0.34, 0.34].map(x => (
          <mesh key={x} position={[x, -0.28, 0.39]} scale={[0.12, 0.065, 0.035]}>
            <sphereGeometry args={[1, 20, 16]} />
            {material("#e99a8c")}
          </mesh>
        ))}

        <mesh position={[0, -0.3, 0.448]} rotation={[0, 0, Math.PI]} scale={[0.12, 0.045, 0.025]}>
          <torusGeometry args={[0.7, 0.25, 8, 24, Math.PI]} />
          {material("#713d36")}
        </mesh>

        {[-0.075, 0.075].map(x => (
          <mesh key={x} position={[x, -0.22, 0.46]} rotation={[0, 0, x < 0 ? 0.2 : -0.2]} scale={[0.1, 0.045, 0.035]}>
            <sphereGeometry args={[1, 20, 16]} />
            {material("#382920")}
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Suitcase({ frame }) {
  return (
    <group position={[-1.35, 0.05, 0.12]} rotation={[0, 0, Math.sin(frame / 10) * 0.025]}>
      <mesh position={[0, 0.38, 0]} scale={[0.43, 0.32, 0.22]} castShadow>
        <sphereGeometry args={[1, 32, 24]} />
        {material("#e87927", 0.42)}
      </mesh>
      <mesh position={[0, 0.72, 0]} scale={[0.22, 0.055, 0.055]}>
        <capsuleGeometry args={[0.1, 0.22, 5, 14]} />
        {material("#5d3927")}
      </mesh>
    </group>
  );
}

const Scene = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cameraZ = interpolate(frame, [0, 75], [14.2, 13.2], clamp);
  const cameraY = interpolate(frame, [0, 75], [4.0, 3.8], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "#8bd4f4" }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ fov: 36, near: 0.1, far: 120, position: [0, cameraY, cameraZ], rotation: [-0.12, 0, 0] }}
        gl={{ antialias: true, alpha: false }}
        dpr={1}
        shadows
        style={{ width: "100%", height: "100%" }}
      >
        <color attach="background" args={["#8bd4f4"]} />
        <fog attach="fog" args={["#8bd4f4", 24, 48]} />
        <ambientLight intensity={0.72} />
        <hemisphereLight args={["#e7f7ff", "#78945d", 0.9]} />
        <directionalLight position={[-5, 10, 7]} intensity={2.1} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
        <directionalLight position={[5, 5, -5]} intensity={0.65} />
        <Landscape />
        <Suitcase frame={frame} />
        <Character frame={frame} />
      </ThreeCanvas>

      <div style={{
        position: "absolute",
        top: 54,
        left: 42,
        padding: "12px 20px",
        borderRadius: 14,
        background: "rgba(22,39,43,0.72)",
        color: "white",
        fontFamily: "Arial, sans-serif",
        fontWeight: 800,
        fontSize: 27,
        letterSpacing: 1,
        boxShadow: "0 8px 24px rgba(0,0,0,.14)"
      }}>
        HARI 1 <span style={{ fontSize: 18 }}>/ DAY ONE</span>
      </div>
    </AbsoluteFill>
  );
};

export default Scene;
