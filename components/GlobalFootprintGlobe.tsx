"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, ThreeEvent, useFrame, useThree } from "@react-three/fiber";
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
  const peak = Math.min(0.34, 0.12 + angle * 0.12);
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = new THREE.Vector3().lerpVectors(start, end, t).normalize();
    const elevation = Math.sin(t * Math.PI) * peak;
    p.multiplyScalar(radius + elevation);
    pts.push(p);
  }
  return pts;
}

function HollowDottedContinents({
  radius,
  hoverPointRef,
  isDark,
}: {
  radius: number;
  hoverPointRef: React.MutableRefObject<THREE.Vector3>;
  isDark: boolean;
}) {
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
          uHover: { value: new THREE.Vector3(99, 99, 99) },
          uColorFront: { value: new THREE.Color(isDark ? "#FACC15" : "#B8890A") },
          uColorBright: { value: new THREE.Color(isDark ? "#FEF08A" : "#FACC15") },
          uColorBack: { value: new THREE.Color(isDark ? "#5C4B12" : "#E5D59B") },
        },
        vertexShader: `
          uniform float uPixelRatio;
          uniform vec3 uHover;
          varying float vFacing;
          varying float vHoverGlow;
          void main() {
            vec4 worldPos = modelMatrix * vec4(position, 1.0);
            vec3 worldNormal = normalize(mat3(modelMatrix) * normalize(position));
            vec3 viewDir = normalize(cameraPosition - worldPos.xyz);
            vFacing = dot(worldNormal, viewDir);

            float distToHover = distance(worldPos.xyz, uHover);
            vHoverGlow = smoothstep(0.65, 0.0, distToHover);

            // Front dots are larger; back-hemisphere hollow dots are smaller & delicate
            float baseSize = mix(1.75, 2.95, smoothstep(-0.2, 0.5, vFacing));
            float hoverBoost = vHoverGlow * 1.9;

            vec4 mvPosition = viewMatrix * worldPos;
            gl_Position = projectionMatrix * mvPosition;
            gl_PointSize = ((baseSize + hoverBoost) * uPixelRatio) * (5.2 / -mvPosition.z);
          }
        `,
        fragmentShader: `
          uniform vec3 uColorFront;
          uniform vec3 uColorBright;
          uniform vec3 uColorBack;
          varying float vFacing;
          varying float vHoverGlow;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;

            float circle = 1.0 - smoothstep(0.30, 0.5, d);

            // Hollow Earth effect: front dots crisp (0.95), back dots faintly visible through hollow center (0.18)
            float frontMask = smoothstep(-0.15, 0.35, vFacing);
            float alpha = mix(0.18, 0.94, frontMask) * circle;

            vec3 baseCol = mix(uColorBack, uColorFront, frontMask);
            vec3 finalCol = mix(baseCol, uColorBright, clamp(vHoverGlow * 0.9, 0.0, 1.0));

            gl_FragColor = vec4(finalCol, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
      }),
    [dpr]
  );

  useFrame(() => {
    material.uniforms.uHover.value.lerp(hoverPointRef.current, 0.2);
    material.uniforms.uColorFront.value.set(isDark ? "#FACC15" : "#B8890A");
    material.uniforms.uColorBright.value.set(isDark ? "#FEF08A" : "#FACC15");
    material.uniforms.uColorBack.value.set(isDark ? "#5C4B12" : "#E5D59B");
  });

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
      <sphereGeometry args={[0.032, 14, 14]} />
      <meshBasicMaterial color="#FACC15" />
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
    const t = (clock.getElapsedTime() * 0.8) % 1;
    const scale = 1 + t * 1.9;
    ringRef.current.scale.set(scale, scale, 1);
    const mat = ringRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = (1 - t) * (isSelected ? 0.85 : 0.4);
  });

  return (
    <group position={position} quaternion={quat}>
      <mesh ref={ringRef}>
        <ringGeometry args={[0.04, 0.062, 32]} />
        <meshBasicMaterial
          color={isSelected ? "#B58900" : "#EAB308"}
          transparent
          opacity={0.55}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function HollowGlobeScene({
  selectedHub,
  onSelectHub,
  isDark,
}: {
  selectedHub: HubKey;
  onSelectHub: (k: HubKey) => void;
  isDark: boolean;
}) {
  const spinRef = useRef<THREE.Group>(null);
  const hoverPointRef = useRef(new THREE.Vector3(99, 99, 99));
  const radius = 1.72;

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
      spinRef.current.rotation.y += delta * 0.09;
    }
  });

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    hoverPointRef.current.copy(e.point);
  };

  const handlePointerOut = () => {
    hoverPointRef.current.set(99, 99, 99);
  };

  return (
    <group rotation={[0.2, 0, -0.25]}>
      {/* Sweeping golden orbital hairline */}
      <mesh rotation={[1.38, 0.25, 0]}>
        <torusGeometry args={[radius + 0.18, 0.0035, 12, 140]} />
        <meshBasicMaterial color="#D4AF37" transparent opacity={0.45} />
      </mesh>

      <group ref={spinRef} rotation={[0, -2.3, 0]}>
        {/* Invisible raycast sphere so pointer hover ripples across the hollow globe */}
        <mesh onPointerMove={handlePointerMove} onPointerOut={handlePointerOut}>
          <sphereGeometry args={[radius, 32, 32]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>

        {/* Hollow Dotted Continents (NO solid sphere inside!) */}
        <HollowDottedContinents radius={radius} hoverPointRef={hoverPointRef} isDark={isDark} />

        {/* Great-Circle Arcs + Animated Pulses */}
        {arcs.map((pts, idx) => (
          <React.Fragment key={idx}>
            <Line
              points={pts}
              color={isDark ? "#FACC15" : "#CA9A04"}
              lineWidth={1.8}
              transparent
              opacity={0.75}
            />
            <SignalPulse points={pts} speed={idx === 0 ? 0.24 : 0.3} offset={idx * 0.45} />
          </React.Fragment>
        ))}

        {/* Interactive Hub Beacons (click to select hub) */}
        {hubPositions.map((hub) => {
          const isSelected = selectedHub === hub.key;
          return (
            <React.Fragment key={hub.key}>
              <PulsingBeacon position={hub.pos} isSelected={isSelected} />
              <mesh
                position={hub.pos}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectHub(hub.key);
                }}
              >
                <sphereGeometry args={[isSelected ? 0.055 : 0.04, 16, 16]} />
                <meshBasicMaterial
                  color={isSelected ? "#FACC15" : isDark ? "#FFFFFF" : "#141712"}
                />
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
  isDark = false,
}: {
  selectedHub: HubKey;
  onSelectHub: (k: HubKey) => void;
  isDark?: boolean;
}) {
  return (
    <div className="aspect-square h-full w-full cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 5.4], fov: 38 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <HollowGlobeScene selectedHub={selectedHub} onSelectHub={onSelectHub} isDark={isDark} />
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
