"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line, OrbitControls } from "@react-three/drei";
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

function createArcPoints(start: THREE.Vector3, end: THREE.Vector3, radius: number, segments = 40) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = new THREE.Vector3().lerpVectors(start, end, t).normalize();
    const elevation = Math.sin(t * Math.PI) * 0.28;
    p.multiplyScalar(radius + elevation);
    pts.push(p);
  }
  return pts;
}

function GlobeScene({
  selectedHub,
  onSelectHub,
}: {
  selectedHub: HubKey;
  onSelectHub: (k: HubKey) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const radius = 1.55;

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
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.25, -2.1, 0]}>
      {/* Warm Editorial Core Sphere */}
      <mesh>
        <sphereGeometry args={[radius, 48, 48]} />
        <meshStandardMaterial color="#F3EDE3" roughness={0.85} metalness={0.05} />
      </mesh>

      {/* Subtle Latitude / Longitude Graticule */}
      <mesh>
        <sphereGeometry args={[radius + 0.004, 24, 16]} />
        <meshBasicMaterial color="#D5C8B6" wireframe transparent opacity={0.45} />
      </mesh>

      {/* Connection Arcs */}
      {arcs.map((pts, idx) => (
        <Line key={idx} points={pts} color="#B4532A" lineWidth={2} dashed dashSize={0.08} gapSize={0.05} />
      ))}

      {/* Interactive Hub Markers */}
      {hubPositions.map((hub) => {
        const isSelected = selectedHub === hub.key;
        return (
          <group key={hub.key} position={hub.pos}>
            <mesh onClick={() => onSelectHub(hub.key)}>
              <sphereGeometry args={[isSelected ? 0.068 : 0.05, 16, 16]} />
              <meshStandardMaterial
                color={isSelected ? "#B4532A" : "#3F6A4F"}
                emissive={isSelected ? "#B4532A" : "#3F6A4F"}
                emissiveIntensity={isSelected ? 0.45 : 0.15}
              />
            </mesh>
            <Html distanceFactor={6.5} position={[0, 0.11, 0]} center>
              <button
                type="button"
                onClick={() => onSelectHub(hub.key)}
                className={`whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold shadow-sm transition-all ${
                  isSelected
                    ? "border-[#B4532A] bg-[#B4532A] text-white scale-105"
                    : "border-[#171412]/15 bg-white/95 text-[#171412] hover:border-[#B4532A]"
                }`}
              >
                {hub.label}
              </button>
            </Html>
          </group>
        );
      })}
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
    <div className="relative h-[250px] w-full sm:h-[275px]">
      <Canvas camera={{ position: [0, 0.4, 4.15], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={1.15} />
        <directionalLight position={[5, 5, 5]} intensity={1.1} color="#FFF8F0" />
        <directionalLight position={[-4, -2, -4]} intensity={0.4} color="#E6D5C3" />
        <GlobeScene selectedHub={selectedHub} onSelectHub={onSelectHub} />
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.55} />
      </Canvas>
    </div>
  );
}
