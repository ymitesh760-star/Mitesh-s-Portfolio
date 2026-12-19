import React, { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_VERTEX = `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.y += sin(pos.x * 0.5 + uTime * 0.5 + aPhase) * 0.35;
    pos.x += uMouse.x * 0.65 * sin(aPhase + uTime * 0.2);
    pos.y += uMouse.y * 0.45 * cos(aPhase + uTime * 0.2);
    pos.z += uScroll * 5.0 - 2.5;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * (160.0 / -mvPosition.z);

    float shutdownFade = 1.0 - smoothstep(0.85, 1.0, uScroll) * 0.7;
    vAlpha = smoothstep(22.0, 2.0, -mvPosition.z) * 0.65 * shutdownFade;
  }
`;

const PARTICLE_FRAGMENT = `
  varying float vAlpha;
  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float glow = pow(1.0 - dist * 2.0, 2.2);
    gl_FragColor = vec4(vec3(0.141, 0.482, 1.0), glow * vAlpha);
  }
`;

function MachineParticles({ scrollProgressRef, mouseRef }) {
  const pointsRef = useRef();
  const count = 800;

  const { positions, scales, phases } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const scl = new Float32Array(count);
    const phs = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 4.0 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16 - 2;
      scl[i] = 0.6 + Math.random() * 1.6;
      phs[i] = Math.random() * Math.PI * 2;
    }
    return { positions: pos, scales: scl, phases: phs };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uScroll.value = THREE.MathUtils.lerp(
      uniforms.uScroll.value,
      scrollProgressRef.current,
      0.06
    );
    uniforms.uMouse.value.x = THREE.MathUtils.lerp(
      uniforms.uMouse.value.x,
      mouseRef.current.x,
      0.06
    );
    uniforms.uMouse.value.y = THREE.MathUtils.lerp(
      uniforms.uMouse.value.y,
      mouseRef.current.y,
      0.06
    );
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02 + uniforms.uScroll.value * 0.4;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aScale" count={count} array={scales} itemSize={1} />
        <bufferAttribute attach="attributes-aPhase" count={count} array={phases} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={PARTICLE_VERTEX}
        fragmentShader={PARTICLE_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function MechanicalCore({ scrollProgressRef, mouseRef }) {
  const machineRef = useRef();
  const coreRef = useRef();
  const ringOuterRef = useRef();
  const ringMidRef = useRef();
  const ringInnerRef = useRef();
  const coreLightRef = useRef();
  const { camera } = useThree();

  const armAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const scroll = scrollProgressRef.current;
    // Power-down factor in the final shutdown chamber
    const power = 1 - THREE.MathUtils.smoothstep(scroll, 0.85, 1.0) * 0.75;

    // Camera travels through machine chambers
    const targetCamX = mouseRef.current.x * 0.65 + Math.sin(scroll * Math.PI * 2) * 0.9;
    const targetCamY = mouseRef.current.y * 0.4 - scroll * 0.8;
    const targetCamZ = 6.8 - Math.sin(scroll * Math.PI) * 2.4;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.05);
    camera.lookAt(0, -scroll * 0.4, 0);

    if (machineRef.current) {
      machineRef.current.position.x = THREE.MathUtils.lerp(
        machineRef.current.position.x,
        1.5 - scroll * 2.8,
        0.04
      );
      machineRef.current.rotation.y = t * 0.12 * power + scroll * Math.PI * 1.4;
      machineRef.current.rotation.x = Math.sin(t * 0.25) * 0.12 + scroll * 0.5;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = -t * 0.35 * power;
      coreRef.current.rotation.z = t * 0.2 * power;
      const pulse = 1 + Math.sin(t * 1.8) * 0.045 * power;
      coreRef.current.scale.setScalar(pulse);
    }

    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.x = t * 0.22 * power + scroll * 1.6;
      ringOuterRef.current.rotation.y = t * 0.14 * power;
    }
    if (ringMidRef.current) {
      ringMidRef.current.rotation.y = -t * 0.3 * power - scroll * 1.8;
      ringMidRef.current.rotation.z = t * 0.18 * power;
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z = -t * 0.4 * power + scroll * 2.2;
      ringInnerRef.current.rotation.x = Math.cos(t * 0.3) * 0.35;
    }

    if (coreLightRef.current) {
      coreLightRef.current.intensity = 4.2 * power;
    }
  });

  return (
    <group ref={machineRef} position={[1.5, 0, 0]}>
      <pointLight ref={coreLightRef} position={[0, 0, 0]} intensity={4.2} color="#247BFF" distance={10} />

      {/* Central Glowing Energy Core */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.78, 1]} />
        <meshStandardMaterial
          color="#0a1630"
          metalness={0.95}
          roughness={0.12}
          emissive="#145CFF"
          emissiveIntensity={1.15}
        />
      </mesh>

      {/* Inner Precision Gimbal Ring */}
      <group ref={ringInnerRef}>
        <mesh>
          <torusGeometry args={[1.35, 0.045, 16, 84]} />
          <meshStandardMaterial color="#1a2234" metalness={0.92} roughness={0.22} />
        </mesh>
        <mesh>
          <torusGeometry args={[1.42, 0.012, 8, 84]} />
          <meshBasicMaterial color="#247BFF" transparent opacity={0.65} />
        </mesh>
      </group>

      {/* Mid Mechanical Ring with Articulated Arms */}
      <group ref={ringMidRef}>
        <mesh>
          <torusGeometry args={[1.95, 0.06, 16, 96]} />
          <meshStandardMaterial color="#121826" metalness={0.9} roughness={0.28} />
        </mesh>
        {armAngles.map((angle, idx) => (
          <group key={idx} rotation={[0, 0, angle]}>
            <mesh position={[1.95, 0, 0]}>
              <boxGeometry args={[0.38, 0.12, 0.14]} />
              <meshStandardMaterial color="#263147" metalness={0.95} roughness={0.2} />
            </mesh>
            <mesh position={[2.22, 0, 0]}>
              <sphereGeometry args={[0.055, 12, 12]} />
              <meshBasicMaterial color="#247BFF" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Outer Industrial Structural Ring */}
      <group ref={ringOuterRef}>
        <mesh>
          <torusGeometry args={[2.65, 0.05, 16, 108]} />
          <meshStandardMaterial color="#0e131f" metalness={0.88} roughness={0.32} />
        </mesh>
        <mesh>
          <torusGeometry args={[2.75, 0.01, 8, 108]} />
          <meshBasicMaterial color="#145CFF" transparent opacity={0.4} />
        </mesh>
      </group>
    </group>
  );
}

export default function CinematicScene({ scrollProgressRef }) {
  const mouseRef = useRef({ x: 0, y: 0 });
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }

    const handleMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!webglSupported) {
    return (
      <div className="webgl-fallback" aria-hidden="true">
        <div className="webgl-fallback-glow" />
      </div>
    );
  }

  return (
    <div className="cinematic-canvas-wrap" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.8], fov: 48, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#030303"]} />
        <fog attach="fog" args={["#030303", 7, 22]} />
        <ambientLight intensity={0.35} />
        <pointLight position={[5, 4, 4]} intensity={2.8} color="#145CFF" />
        <pointLight position={[-5, -3, 3]} intensity={1.8} color="#247BFF" />
        <directionalLight position={[0, 6, 5]} intensity={0.9} color="#ffffff" />
        <MechanicalCore scrollProgressRef={scrollProgressRef} mouseRef={mouseRef} />
        <MachineParticles scrollProgressRef={scrollProgressRef} mouseRef={mouseRef} />
      </Canvas>
    </div>
  );
}
