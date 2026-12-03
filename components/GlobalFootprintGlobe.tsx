"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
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

function createArcPoints(start: THREE.Vector3, end: THREE.Vector3, radius: number, segments = 64) {
  const pts: THREE.Vector3[] = [];
  const angle = start.angleTo(end);
  const peak = Math.min(0.32, 0.1 + angle * 0.11);
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = new THREE.Vector3().lerpVectors(start, end, t).normalize();
    const elevation = Math.sin(t * Math.PI) * peak;
    p.multiplyScalar(radius + elevation);
    pts.push(p);
  }
  return pts;
}

function AppleDottedContinents({ radius }: { radius: number }) {
  const { gl } = useThree();
  const dpr = gl.getPixelRatio();

  const geometry = useMemo(() => {
    const count = globeDots.length / 3;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = globeDots[i * 3] * radius;
      positions[i * 3 + 1] = globeDots[i * 3 + 1] * radius;
      positions[i * 3 + 2] = globeDots[i * 3 + 2] * radius;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [radius]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uPixelRatio: { value: dpr },
          uColorCore: { value: new THREE.Color("#B88B14") },
          uColorLight: { value: new THREE.Color("#E5C13A") },
        },
        vertexShader: `
          uniform float uPixelRatio;
          varying float vFacing;
          varying float vLight;
          void main() {
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            vec3 worldNormal = normalize(mat3(modelMatrix) * normalize(position));
            vec3 viewDir = normalize(cameraPosition - worldPos.xyz);
            vFacing = dot(worldNormal, viewDir);
            vec3 lightDir = normalize(vec3(-0.6, 0.7, 0.8));
            vLight = clamp(dot(worldNormal, lightDir) * 0.5 + 0.5, 0.0, 1.0);

            vec4 mvPosition = viewMatrix * worldPos;
            gl_Position = projectionMatrix * mvPosition;
            gl_PointSize = (2.7 * uPixelRatio) * (5.2 / -mvPosition.z);
          }
        `,
        fragmentShader: `
          uniform vec3 uColorCore;
          uniform vec3 uColorLight;
          varying float vFacing;
          varying float vLight;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;

            float circle = 1.0 - smoothstep(0.32, 0.5, d);
            // Smooth Apple-style fade into white on the back & limb
            float alpha = smoothstep(-0.05, 0.58, vFacing) * circle * 0.92;
            if (alpha < 0.01) discard;

            vec3 col = mix(uColorCore, uColorLight, vLight);
            gl_FragColor = vec4(col, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
      }),
    [dpr]
  );

  return <points geometry={geometry} material={material} />;
}

function SignalPulse({
  points,
  speed = 0.25,
  offset = 0,
}: {
  points: THREE.Vector3[];
  speed?: number;
  offset?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = (clock.getElapsedTime() * speed + offset) % 1;
    meshRef.current.position.copy(curve.getPointAt(t));
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.028, 14, 14]} />
      <meshBasicMaterial color="#EAB308" />
    </mesh>
  );
}

function PulsingBeacon({
  position,
  isSelected,
}: {
  position: THREE.Vector3;
  isSelected: boolean;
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
    const t = (clock.getElapsedTime() * 0.75) % 1;
    const scale = 1 + t * 1.8;
    ringRef.current.scale.set(scale, scale, 1);
    const mat = ringRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = (1 - t) * (isSelected ? 0.75 : 0.35);
  });

  return (
    <group position={position} quaternion={quat}>
      <mesh ref={ringRef}>
        <ringGeometry args={[0.036, 0.055, 32]} />
        <meshBasicMaterial
          color={isSelected ? "#B58900" : "#D4AF37"}
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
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
  const radius = 1.68;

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
    if (spinRef.current) {
      spinRef.current.rotation.y += delta * 0.085;
    }
  });

  return (
    /* Tilted axis matching Apple editorial globe aesthetic */
    <group rotation={[0.22, 0, -0.26]}>
      {/* Delicate sweeping golden orbital hairline */}
      <mesh rotation={[1.38, 0.25, 0]}>
        <torusGeometry args={[radius + 0.16, 0.0032, 12, 140]} />
        <meshBasicMaterial color="#D4AF37" transparent opacity={0.42} />
      </mesh>

      <group ref={spinRef} rotation={[0, -2.35, 0]}>
        {/* Pure white soft-lit inner sphere for crisp contrast & depth */}
        <mesh>
          <sphereGeometry args={[radius - 0.015, 64, 64]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.96} metalness={0.0} />
        </mesh>

        {/* 6,628 Anti-Aliased Fading Continent Micro-Dots */}
        <AppleDottedContinents radius={radius} />

        {/* Subtle Great-Circle Arcs + Animated Pulses */}
        {arcs.map((pts, idx) => (
          <React.Fragment key={idx}>
            <Line
              points={pts}
              color="#CA9A04"
              lineWidth={1.6}
              transparent
              opacity={0.65}
            />
            <SignalPulse points={pts} speed={idx === 0 ? 0.22 : 0.28} offset={idx * 0.45} />
          </React.Fragment>
        ))}

        {/* Clean Pulsing Beacons (clickable) */}
        {hubPositions.map((hub) => {
          const isSelected = selectedHub === hub.key;
          return (
            <React.Fragment key={hub.key}>
              <PulsingBeacon position={hub.pos} isSelected={isSelected} />
              <mesh position={hub.pos} onClick={() => onSelectHub(hub.key)}>
                <sphereGeometry args={[isSelected ? 0.048 : 0.036, 16, 16]} />
                <meshBasicMaterial color={isSelected ? "#B58900" : "#141712"} />
              </mesh>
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
    <div className="aspect-square h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 5.4], fov: 38 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.6} />
        <directionalLight position={[-4, 5, 5]} intensity={0.7} color="#FFFBEB" />
        <DottedGlobeScene selectedHub={selectedHub} onSelectHub={onSelectHub} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          rotateSpeed={0.45}
        />
      </Canvas>
    </div>
  );
}
