"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { HUB_DATA, HubKey } from "../lib/data";
import globeDots from "../lib/globe-dots.json";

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
  const peak = Math.min(0.45, 0.16 + angle * 0.15);
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = new THREE.Vector3().lerpVectors(start, end, t).normalize();
    const elevation = Math.sin(t * Math.PI) * peak;
    p.multiplyScalar(radius + elevation);
    pts.push(p);
  }
  return pts;
}

function ContinentDots({ radius }: { radius: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = globeDots.length / 3;

  useEffect(() => {
    if (!meshRef.current) return;
    const dummy = new THREE.Object3D();
    const up = new THREE.Vector3(0, 0, 1);
    const normal = new THREE.Vector3();

    for (let i = 0; i < count; i++) {
      const x = globeDots[i * 3];
      const y = globeDots[i * 3 + 1];
      const z = globeDots[i * 3 + 2];

      normal.set(x, y, z).normalize();
      dummy.position.copy(normal).multiplyScalar(radius);
      dummy.quaternion.setFromUnitVectors(up, normal);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [count, radius]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <circleGeometry args={[0.022, 8]} />
      <meshBasicMaterial color="#CA9A04" side={THREE.DoubleSide} />
    </instancedMesh>
  );
}

function SignalPulse({
  points,
  speed = 0.28,
  offset = 0,
  color = "#EAB308",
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
      <sphereGeometry args={[0.042, 16, 16]} />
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
    const t = (clock.getElapsedTime() * 0.85) % 1;
    const scale = 1 + t * 1.65;
    ringRef.current.scale.set(scale, scale, 1);
    const mat = ringRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = (1 - t) * (isSelected ? 0.75 : 0.4);
  });

  return (
    <group position={position} quaternion={quat}>
      <mesh ref={ringRef}>
        <ringGeometry args={[0.05, 0.075, 32]} />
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
          uColor: { value: new THREE.Color("#FACC15") },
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
            float intensity = pow(0.64 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
            gl_FragColor = vec4(uColor, clamp(intensity, 0.0, 0.32));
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
    <mesh scale={1.07} material={shaderMat}>
      <sphereGeometry args={[radius, 48, 48]} />
    </mesh>
  );
}

function DottedGlobeScene({
  selectedHub,
  onSelectHub,
}: {
  selectedHub: HubKey;
  onSelectHub: (k: HubKey) => void;
}) {
  const spinRef = useRef<THREE.Group>(null);
  const orbitRingRef = useRef<THREE.Mesh>(null);
  const radius = 2.05;

  const hubPositions = useMemo(() => {
    return (Object.keys(HUB_DATA) as HubKey[]).map((key) => ({
      key,
      ...HUB_DATA[key],
      pos: latLonToVector3(HUB_DATA[key].lat, HUB_DATA[key].lon, radius + 0.02),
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
    if (spinRef.current) {
      spinRef.current.rotation.y += delta * 0.095;
    }
    if (orbitRingRef.current) {
      orbitRingRef.current.rotation.z += delta * 0.04;
    }
  });

  return (
    /* Tilted axis so the big dotted globe feels cinematic */
    <group rotation={[0.24, 0, -0.3]}>
      <AtmosphereHalo radius={radius} />

      {/* Subtle Outer Orbital Ring */}
      <mesh ref={orbitRingRef} rotation={[1.3, 0.2, 0]}>
        <torusGeometry args={[radius + 0.24, 0.0045, 12, 120]} />
        <meshBasicMaterial color="#EAB308" transparent opacity={0.35} />
      </mesh>

      <group ref={spinRef} rotation={[0, -2.25, 0]}>
        {/* Clean White Inner Sphere (occludes back hemisphere dots cleanly) */}
        <mesh>
          <sphereGeometry args={[radius - 0.012, 64, 64]} />
          <meshStandardMaterial color="#FFFEF7" roughness={0.92} metalness={0.02} />
        </mesh>

        {/* Faint Latitude / Longitude Graticule */}
        <mesh>
          <sphereGeometry args={[radius - 0.004, 24, 14]} />
          <meshBasicMaterial color="#EFE7B8" wireframe transparent opacity={0.35} />
        </mesh>

        {/* 2,711 Dotted Continent Points */}
        <ContinentDots radius={radius + 0.006} />

        {/* Great-Circle Arcs + Animated Signal Pulses */}
        {arcs.map((pts, idx) => (
          <React.Fragment key={idx}>
            <Line
              points={pts}
              color="#B58900"
              lineWidth={2.4}
              transparent
              opacity={0.85}
            />
            <SignalPulse
              points={pts}
              speed={idx === 0 ? 0.24 : 0.32}
              offset={idx * 0.45}
              color="#FACC15"
            />
          </React.Fragment>
        ))}

        {/* Interactive Hub Markers */}
        {hubPositions.map((hub) => {
          const isSelected = selectedHub === hub.key;
          const color = isSelected ? "#B58900" : "#141712";
          const labelPos = hub.pos.clone().normalize().multiplyScalar(radius + 0.2);

          return (
            <React.Fragment key={hub.key}>
              <PulsingBeacon position={hub.pos} isSelected={isSelected} color="#EAB308" />
              <mesh position={hub.pos} onClick={() => onSelectHub(hub.key)}>
                <sphereGeometry args={[isSelected ? 0.062 : 0.048, 20, 20]} />
                <meshStandardMaterial
                  color={color}
                  emissive={isSelected ? "#EAB308" : "#000000"}
                  emissiveIntensity={isSelected ? 0.55 : 0}
                />
              </mesh>
              <Html distanceFactor={7.2} position={labelPos} center zIndexRange={[10, 0]}>
                <button
                  type="button"
                  onClick={() => onSelectHub(hub.key)}
                  className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold shadow-sm transition-all ${
                    isSelected
                      ? "scale-105 border-[#B58900] bg-[#B58900] text-white"
                      : "border-[#141712]/15 bg-white/95 text-[#141712] hover:border-[#B58900]"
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
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0.2, 5.2], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.9} color="#FFFFFF" />
        <directionalLight position={[-5, -3, -4]} intensity={0.4} color="#FEF08A" />
        <DottedGlobeScene selectedHub={selectedHub} onSelectHub={onSelectHub} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
