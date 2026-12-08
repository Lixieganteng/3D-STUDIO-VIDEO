import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };
const mat = (color, roughness = 0.72, metalness = 0) => (
  <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
);

function Cloud({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      {[[0,0,0,0.7],[0.65,0.12,0,0.55],[-0.62,0.02,0,0.48],[0.2,0.35,0,0.48]].map(([x,y,z,s],i) => (
        <mesh key={i} position={[x,y,z]} scale={s}>
          <sphereGeometry args={[1,24,18]} />
          {mat("#ffffff", 1)}
        </mesh>
      ))}
    </group>
  );
}

function Tree({ x, z, scale = 1, color = "#4c9b55" }) {
  return (
    <group position={[x,0,z]} scale={scale}>
      <mesh position={[0,0.72,0]} castShadow>
        <cylinderGeometry args={[0.13,0.2,1.45,16]} />
        {mat("#805234")}
      </mesh>
      {[[0,1.65,0,0.72],[0.35,2.05,0,0.56],[-0.32,2.0,0,0.55],[0,2.35,0,0.52]].map(([a,b,c,s],i)=>(
        <mesh key={i} position={[a,b,c]} scale={s} castShadow>
          <sphereGeometry args={[1,28,22]} />
          {mat(i===1 ? "#69b95e" : color)}
        </mesh>
      ))}
    </group>
  );
}

function Flower({ x, z, color }) {
  return (
    <group position={[x,0,z]}>
      <mesh position={[0,0.16,0]}>
        <cylinderGeometry args={[0.018,0.025,0.32,8]} />
        {mat("#39834b")}
      </mesh>
      <mesh position={[0,0.34,0]}>
        <sphereGeometry args={[0.09,14,10]} />
        {mat(color)}
      </mesh>
      <mesh position={[0,0.4,0]}>
        <sphereGeometry args={[0.035,12,10]} />
        {mat("#f8d45c")}
      </mesh>
    </group>
  );
}

function Landscape() {
  return (
    <group>
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.12,0]} receiveShadow>
        <planeGeometry args={[80,80]} />
        {mat("#78b957")}
      </mesh>
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.055,-5.8]}>
        <planeGeometry args={[13,26]} />
        {mat("#d8bd88")}
      </mesh>
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.04,-16]}>
        <planeGeometry args={[42,7]} />
        {mat("#39b6cc",0.24,0.08)}
      </mesh>
      {[-1,1].map((side)=>(
        <group key={side} position={[side*8,0,-19]}>
          <mesh position={[0,2.0,0]} scale={[3.5,4.6,1]}>
            <coneGeometry args={[1,1,7]} />
            {mat(side===1 ? "#91b99d" : "#a4c7a9")}
          </mesh>
          <mesh position={[side*2,1.5,-1]} scale={[2.5,3.5,1]}>
            <coneGeometry args={[1,1,7]} />
            {mat("#b5cdb0")}
          </mesh>
        </group>
      ))}
      <Tree x={-6.0} z={-6.5} scale={1.5} color="#438e4f" />
      <Tree x={-4.3} z={-9} scale={1.0} color="#58a553" />
      <Tree x={6.1} z={-7} scale={1.45} color="#438e4f" />
      <Tree x={4.5} z={-10} scale={0.95} color="#5aa957" />
      <Tree x={-8} z={-2} scale={0.85} color="#4e9b50" />
      <Tree x={8} z={-3} scale={0.9} color="#4e9b50" />
      {[-3.5,-2.5,2.8,3.7].map((x,i)=>(
        <Flower key={i} x={x} z={-2.2-(i%2)*1.3} color={i%2 ? "#f4e28a" : "#f4a6a1"} />
      ))}
      <Cloud position={[-5.8,7.2,-18]} scale={1.2} />
      <Cloud position={[5.5,6.6,-20]} scale={0.9} />
      <mesh position={[7,7,-24]}>
        <sphereGeometry args={[0.85,24,18]} />
        {mat("#ffe49a",0.5)}
      </mesh>
    </group>
  );
}

function Capsule({ position, radius=0.14, length=0.45, color, rotation=[0,0,0] }) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <capsuleGeometry args={[radius,length,8,24]} />
      {mat(color)}
    </mesh>
  );
}

function Character({ frame }) {
  const walk = 1-interpolate(frame,[48,72],[0,1],clamp);
  const wave = interpolate(frame,[86,112,220,250],[0,1,1,0],clamp);
  const stride = Math.sin(frame*0.31)*0.48*walk;
  const bob = Math.abs(Math.sin(frame*0.31))*0.065*walk;
  const armWave = -0.2-wave*1.72 + Math.sin(frame*0.43)*0.22*wave;
  const rootX = interpolate(frame,[0,72],[0,0.18],clamp);

  return (
    <group position={[rootX,bob,0.35]} scale={1.08}>
      {[-0.23,0.23].map((x,i)=>(
        <group key={i} position={[x,0.9,0]} rotation={[i===0 ? stride : -stride,0,0]}>
          <Capsule position={[0,-0.32,0]} radius={0.16} length={0.48} color="#24364f" />
          <mesh position={[0,-0.68,0.14]} scale={[0.23,0.12,0.34]} castShadow>
            <sphereGeometry args={[1,28,20]} />
            {mat("#171d28",0.38)}
          </mesh>
          <mesh position={[0,-0.68,0.39]} scale={[0.15,0.035,0.035]}>
            <boxGeometry args={[1,1,1]} />
            {mat("#c8a45d",0.35,0.35)}
          </mesh>
        </group>
      ))}
      <mesh position={[0,1.48,0]} scale={[0.59,0.74,0.38]} castShadow>
        <sphereGeometry args={[1,48,36]} />
        {mat("#173b68",0.58)}
      </mesh>
      <mesh position={[0,1.12,0.06]} scale={[0.56,0.25,0.37]}>
        <sphereGeometry args={[1,32,24]} />
        {mat("#173b68")}
      </mesh>
      <mesh position={[0,1.91,0.31]} scale={[0.22,0.3,0.08]}>
        <sphereGeometry args={[1,28,20]} />
        {mat("#f5f1e8")}
      </mesh>
      {[-1,1].map(s=>(
        <mesh key={s} position={[s*0.105,1.87,0.37]} rotation={[0,0,s*0.25]}>
          <coneGeometry args={[0.12,0.28,4]} />
          {mat("#ffffff")}
        </mesh>
      ))}
      <mesh position={[0.015,1.56,0.39]} rotation={[0,0,-0.45]}>
        <capsuleGeometry args={[0.09,0.7,6,22]} />
        {mat("#d43b40",0.42)}
      </mesh>
      <mesh position={[0.015,1.24,0.40]} rotation={[0,0,-0.45]}>
        <coneGeometry args={[0.11,0.2,4]} />
        {mat("#d43b40",0.42)}
      </mesh>
      <mesh position={[0.05,1.48,0.43]} rotation={[0,0,-0.48]}>
        <capsuleGeometry args={[0.12,0.78,6,24]} />
        {mat("#e8b72e",0.42,0.12)}
      </mesh>
      <mesh position={[0.05,1.48,0.49]} rotation={[0,0,-0.48]} scale={[0.62,1,0.5]}>
        <capsuleGeometry args={[0.075,0.78,6,20]} />
        {mat("#c9363e",0.45)}
      </mesh>
      <group position={[-0.53,1.82,0]} rotation={[0,0,0.18+stride*0.45]}>
        <Capsule position={[-0.12,-0.34,0]} radius={0.16} length={0.52} color="#173b68" rotation={[0,0,-0.18]} />
        <mesh position={[-0.2,-0.67,0.06]}>
          <sphereGeometry args={[0.16,28,22]} />
          {mat("#c98f6b")}
        </mesh>
      </group>
      <group position={[0.53,1.82,0]} rotation={[0,0,armWave]}>
        <Capsule position={[0.12,-0.31,0]} radius={0.16} length={0.52} color="#173b68" rotation={[0,0,0.18]} />
        <mesh position={[0.2,-0.65,0.06]}>
          <sphereGeometry args={[0.17,28,22]} />
          {mat("#c98f6b")}
        </mesh>
        {[0,1,2,3].map(i=>(
          <Capsule key={i} position={[0.12+i*0.055,-0.81,0.08]} radius={0.035} length={0.13} color="#c98f6b" rotation={[0,0,(i-1.5)*0.18]} />
        ))}
      </group>
      <mesh position={[0,2.13,0]} scale={[0.2,0.25,0.19]}>
        <sphereGeometry args={[1,28,22]} />
        {mat("#c98f6b")}
      </mesh>
      <group position={[0,2.83+Math.sin(frame/12)*0.018,0.02]}>
        <mesh scale={[0.59,0.61,0.49]} castShadow>
          <sphereGeometry args={[1,56,40]} />
          {mat("#d9a783",0.68)}
        </mesh>
        {[-0.57,0.57].map(x=>(
          <mesh key={x} position={[x,-0.03,0]} scale={[0.15,0.19,0.12]}>
            <sphereGeometry args={[1,24,18]} />
            {mat("#c98f6c")}
          </mesh>
        ))}
        <mesh position={[0,0.48,0]} scale={[0.57,0.13,0.47]} castShadow>
          <cylinderGeometry args={[0.94,1,0.2,48]} />
          {mat("#101722",0.42)}
        </mesh>
        <mesh position={[0,0.64,-0.015]} scale={[0.49,0.22,0.41]} castShadow>
          <cylinderGeometry args={[0.84,0.95,0.3,48]} />
          {mat("#151c28",0.42)}
        </mesh>
        <mesh position={[0,0.52,0.42]} scale={[0.22,0.035,0.025]}>
          <boxGeometry args={[1,1,1]} />
          {mat("#c5a35b",0.4,0.4)}
        </mesh>
        {[-0.22,0.22].map(x=>(
          <group key={x} position={[x,-0.06,0.43]}>
            <mesh scale={[0.11,0.145,0.06]}>
              <sphereGeometry args={[1,28,20]} />
              {mat("#fffaf0",0.25)}
            </mesh>
            <mesh position={[0.015,-0.005,0.052]} scale={[0.057,0.085,0.035]}>
              <sphereGeometry args={[1,24,18]} />
              {mat("#30251f",0.2)}
            </mesh>
            <mesh position={[0.03,0.03,0.08]} scale={0.022}>
              <sphereGeometry args={[1,16,12]} />
              {mat("#ffffff",0.1)}
            </mesh>
            <mesh position={[0,0.18,0]} rotation={[0,0,x>0 ? -0.12 : 0.12]}>
              <capsuleGeometry args={[0.035,0.13,4,12]} />
              {mat("#51372b")}
            </mesh>
          </group>
        ))}
        <mesh position={[0,-0.19,0.49]} scale={[0.075,0.09,0.07]}>
          <sphereGeometry args={[1,20,16]} />
          {mat("#c98d6b")}
        </mesh>
        {[-0.36,0.36].map(x=>(
          <mesh key={x} position={[x,-0.28,0.39]} scale={[0.13,0.065,0.035]}>
            <sphereGeometry args={[1,20,16]} />
            {mat("#e99b8f")}
          </mesh>
        ))}
        <mesh position={[0,-0.34,0.445]} rotation={[0,0,Math.PI]} scale={[0.12,0.05,0.025]}>
          <torusGeometry args={[0.7,0.25,8,28,Math.PI]} />
          {mat("#713d36")}
        </mesh>
      </group>
    </group>
  );
}

function Suitcase({ frame }) {
  const swing = Math.sin(frame*0.31)*0.12;
  return (
    <group position={[-1.45,0.06,0.25]} rotation={[0,0,swing]}>
      <mesh position={[0,0.48,0]} scale={[0.43,0.47,0.24]} castShadow>
        <boxGeometry args={[1,1,1,3,3,2]} />
        {mat("#e87927",0.38)}
      </mesh>
      <mesh position={[0,0.49,0.245]} scale={[0.32,0.36,0.018]}>
        <boxGeometry args={[1,1,1]} />
        {mat("#f69a3f",0.45)}
      </mesh>
      <mesh position={[0,0.99,0]} scale={[0.22,0.05,0.06]}>
        <boxGeometry args={[1,1,1]} />
        {mat("#5d3927",0.5)}
      </mesh>
      <mesh position={[0,1.12,0]}>
        <torusGeometry args={[0.15,0.035,8,20,Math.PI]} />
        {mat("#4a3428",0.45,0.2)}
      </mesh>
      {[-0.27,0.27].map(x=>(
        <mesh key={x} position={[x,0.05,0]}>
          <cylinderGeometry args={[0.065,0.065,0.08,20]} />
          {mat("#333a43",0.35,0.3)}
        </mesh>
      ))}
      <mesh position={[0,0.5,0.27]}>
        <boxGeometry args={[0.09,0.1,0.025]} />
        {mat("#d6b35e",0.35,0.45)}
      </mesh>
    </group>
  );
}

const Scene = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cameraZ = interpolate(frame,[0,75],[12.8,11.9],clamp);
  const cameraY = interpolate(frame,[0,75],[4.0,3.85],clamp);

  return (
    <AbsoluteFill style={{backgroundColor:"#91d9f4"}}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{fov:35,near:0.1,far:120,position:[0,cameraY,cameraZ],rotation:[-0.12,0,0]}}
        gl={{antialias:true,alpha:false}}
        dpr={1}
        shadows
        style={{width:"100%",height:"100%"}}
      >
        <color attach="background" args={["#91d9f4"]} />
        <fog attach="fog" args={["#91d9f4",26,52]} />
        <ambientLight intensity={0.58} />
        <hemisphereLight args={["#eaf8ff","#718e59",1.05]} />
        <directionalLight position={[-5,10,7]} intensity={2.25} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
        <directionalLight position={[5,5,-5]} intensity={0.8} />
        <Landscape />
        <Suitcase frame={frame} />
        <Character frame={frame} />
      </ThreeCanvas>
      <div style={{
        position:"absolute",top:52,left:38,padding:"12px 20px",borderRadius:16,
        background:"rgba(18,35,48,.72)",color:"white",fontFamily:"Arial,sans-serif",
        fontWeight:800,fontSize:25,letterSpacing:1,
        boxShadow:"0 8px 24px rgba(0,0,0,.16)",border:"1px solid rgba(255,255,255,.22)"
      }}>
        HARI 1 <span style={{fontSize:17,fontWeight:600}}>/ DAY ONE</span>
      </div>
      <div style={{
        position:"absolute",bottom:48,left:0,right:0,textAlign:"center",
        color:"white",fontFamily:"Arial,sans-serif",fontSize:18,fontWeight:700,
        letterSpacing:2,textShadow:"0 2px 8px rgba(0,0,0,.38)"
      }}>
        PETUALANGAN BARU DIMULAI
      </div>
    </AbsoluteFill>
  );
};

export default Scene;
