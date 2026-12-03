"use client";

import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line, OrbitControls, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { HUB_DATA, HubKey } from "../lib/data";

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function createArcPoints(start: THREE.Vector3, end: THREE.Vector3, radius: number, segments = 56) {
  const pts: THREE.Vector3[] = [];
  const angle = start.angleTo(end);
  const peak = Math.min(0.42, 0.16 + angle * 0.14);
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = new THREE.Vector3().lerpVectors(start, end, t).normalize();
    const elevation = Math.sin(t * Math.PI) * peak;
    p.multiplyScalar(radius + elevation);
    pts.push(p);
  }
  return pts;
}

function SignalPulse({
  points,
  speed = 0.28,
  offset = 0,
  color = "#B4532A",
}: {
  points: THREE.Vector3[];
  speed?: number;
  offset?: number;
  color?: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = (clock.getElapsedTime() * speed + offset) % 1;
    const pos = curve.getPointAt(t);
    meshRef.current.position.copy(pos);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.036, 16, 16]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function PulsingBeacon({
  position,
  isSelected,
  color,
}: {
  position: THREE.Vector3;
  isSelected: boolean;
  color: string;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const normal = useMemo(() => position.clone().normalize(), [position]);
  const quat = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    return q;
  }, [normal]);

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const t = (clock.getElapsedTime() * 0.9) % 1;
    const scale = 1 + t * 1.4;
    ringRef.current.scale.set(scale, scale, 1);
    const mat = ringRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = (1 - t) * (isSelected ? 0.65 : 0.35);
  });

  return (
    <group position={position} quaternion={quat}>
      <mesh ref={ringRef}>
        <ringGeometry args={[0.045, 0.068, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function AtmosphereHalo({ radius }: { radius: number }) {
  const shaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color("#D98A6C") },
        },
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          varying vec3 vNormal;
          void main() {
            float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
            gl_FragColor = vec4(uColor, clamp(intensity, 0.0, 0.35));
          }
        `,
        blending: THREE.NormalBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  return (
    <mesh scale={1.08} material={shaderMat}>
      <sphereGeometry args={[radius, 48, 48]} />
    </mesh>
  );
}

function TexturedGlobe({
  selectedHub,
  onSelectHub,
}: {
  selectedHub: HubKey;
  onSelectHub: (k: HubKey) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const orbitRingRef = useRef<THREE.Mesh>(null);
  const radius = 1.56;

  const earthTexture = useTexture("/assets/globe-earth.png");
  useEffect(() => {
    earthTexture.colorSpace = THREE.SRGBColorSpace;
    earthTexture.anisotropy = 8;
    earthTexture.needsUpdate = true;
  }, [earthTexture]);

  const hubPositions = useMemo(() => {
    return (Object.keys(HUB_DATA) as HubKey[]).map((key) => ({
      key,
      ...HUB_DATA[key],
      pos: latLonToVector3(HUB_DATA[key].lat, HUB_DATA[key].lon, radius + 0.015),
    }));
  }, []);

  const arcs = useMemo(() => {
    const blr = latLonToVector3(HUB_DATA.bengaluru.lat, HUB_DATA.bengaluru.lon, radius);
    const cam = latLonToVector3(HUB_DATA.cambridge.lat, HUB_DATA.cambridge.lon, radius);
    const nbo = latLonToVector3(HUB_DATA.nairobi.lat, HUB_DATA.nairobi.lon, radius);
    return [
      createArcPoints(blr, cam, radius),
      createArcPoints(blr, nbo, radius),
    ];
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.11;
    }
    if (orbitRingRef.current) {
      orbitRingRef.current.rotation.z += delta * 0.06;
    }
  });

  return (
    <group>
      <AtmosphereHalo radius={radius} />

      {/* Subtle Orbital Ring */}
      <mesh ref={orbitRingRef} rotation={[1.25, 0.35, 0]}>
        <torusGeometry args={[radius + 0.24, 0.004, 12, 120]} />
        <meshBasicMaterial color="#B4532A" transparent opacity={0.22} />
      </mesh>

      <group ref={groupRef} rotation={[0.22, -2.35, 0]}>
        {/* High-Res Textured Earth */}
        <mesh>
          <sphereGeometry args={[radius, 64, 64]} />
          <meshStandardMaterial
            map={earthTexture}
            roughness={0.82}
            metalness={0.03}
          />
        </mesh>

        {/* Great-Circle Arcs + Animated Signal Pulses */}
        {arcs.map((pts, idx) => (
          <React.Fragment key={idx}>
            <Line
              points={pts}
              color="#B4532A"
              lineWidth={2.2}
              transparent
              opacity={0.78}
            />
            <SignalPulse
              points={pts}
              speed={idx === 0 ? 0.26 : 0.34}
              offset={idx * 0.45}
              color="#B4532A"
            />
          </React.Fragment>
        ))}

        {/* Interactive Hub Markers */}
        {hubPositions.map((hub) => {
          const isSelected = selectedHub === hub.key;
          const color = isSelected ? "#B4532A" : "#3F6A4F";
          const labelPos = hub.pos.clone().normalize().multiplyScalar(radius + 0.17);

          return (
            <React.Fragment key={hub.key}>
              <PulsingBeacon position={hub.pos} isSelected={isSelected} color={color} />
              <mesh position={hub.pos} onClick={() => onSelectHub(hub.key)}>
                <sphereGeometry args={[isSelected ? 0.056 : 0.042, 20, 20]} />
                <meshStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={isSelected ? 0.5 : 0.2}
                />
              </mesh>
              <Html distanceFactor={6.2} position={labelPos} center zIndexRange={[10, 0]}>
                <button
                  type="button"
                  onClick={() => onSelectHub(hub.key)}
                  className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold shadow-sm transition-all ${
                    isSelected
                      ? "scale-105 border-[#B4532A] bg-[#B4532A] text-white"
                      : "border-[#171412]/15 bg-white/95 text-[#171412] hover:border-[#B4532A]"
                  }`}
                >
                  {hub.label}
                </button>
              </Html>
            </React.Fragment>
          );
        })}
      </group>
    </group>
  );
}

export default function GlobalFootprintGlobe({
  selectedHub,
  onSelectHub,
}: {
  selectedHub: HubKey;
  onSelectHub: (k: HubKey) => void;
}) {
  return (
    <div className="relative h-[270px] w-full sm:h-[300px]">
      <Canvas
        camera={{ position: [0, 0.35, 4.2], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.35} />
        <directionalLight position={[5, 4, 5]} intensity={0.95} color="#FFFDF9" />
        <directionalLight position={[-5, -3, -4]} intensity={0.45} color="#EADBC8" />
        <Suspense fallback={null}>
          <TexturedGlobe selectedHub={selectedHub} onSelectHub={onSelectHub} />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          rotateSpeed={0.55}
        />
      </Canvas>
    </div>
  );
}
