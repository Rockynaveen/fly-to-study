import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, Line } from '@react-three/drei';
import * as THREE from 'three';

const GLOBE_RADIUS = 2.4;

interface RouteData {
  id: string;
  name: string;
  lat: number;
  lon: number;
}

const DESTINATIONS: RouteData[] = [
  { id: 'uk', name: 'UK', lat: 54.0, lon: -2.5 },
  { id: 'usa', name: 'USA', lat: 39.8, lon: -98.5 },
  { id: 'canada', name: 'Canada', lat: 56.1, lon: -106.3 },
  { id: 'australia', name: 'Australia', lat: -25.3, lon: 133.8 },
  { id: 'germany', name: 'Germany', lat: 51.2, lon: 10.4 },
];

const INDIA_COORDS = { lat: 20.5, lon: 78.9 };

// Lat/Lon to 3D Sphere Vector3
function latLonToVector3(lat: number, lon: number, radius = GLOBE_RADIUS, alt = 0): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const r = radius + alt;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

// 1. Fibonacci Dotted Globe (~2,600 points)
function DottedGlobe() {
  const count = 2600;

  const [positions, colors] = useMemo(() => {
    const posArr = new Float32Array(count * 3);
    const colArr = new Float32Array(count * 3);

    const teal = new THREE.Color('#3ED9C5');
    const dotCol = new THREE.Color('#3A4C7A');
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;

      posArr[i * 3] = x * GLOBE_RADIUS;
      posArr[i * 3 + 1] = y * GLOBE_RADIUS;
      posArr[i * 3 + 2] = z * GLOBE_RADIUS;

      // Color gradient: Higher points & random variance get teal highlights
      const mixRatio = Math.max(0, Math.min(1, (y + 1) / 2 + (Math.random() * 0.3 - 0.15)));
      const c = dotCol.clone().lerp(teal, mixRatio * 0.7);

      colArr[i * 3] = c.r;
      colArr[i * 3 + 1] = c.g;
      colArr[i * 3 + 2] = c.b;
    }

    return [posArr, colArr];
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
      />
    </points>
  );
}

// 2. Additive Teal Fresnel Atmosphere Glow Rim
function AtmosphereGlow() {
  return (
    <mesh>
      <sphereGeometry args={[GLOBE_RADIUS * 1.05, 32, 32]} />
      <meshBasicMaterial
        color="#3ED9C5"
        side={THREE.BackSide}
        transparent
        opacity={0.15}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

// 3. Gold Origin Marker on India & Teal Destination Markers
function Markers() {
  const indiaPos = useMemo(() => latLonToVector3(INDIA_COORDS.lat, INDIA_COORDS.lon, GLOBE_RADIUS, 0.04), []);
  const destPositions = useMemo(
    () => DESTINATIONS.map((d) => latLonToVector3(d.lat, d.lon, GLOBE_RADIUS, 0.04)),
    []
  );

  return (
    <group>
      {/* India Gold Origin Marker */}
      <mesh position={indiaPos}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#F4B942" />
      </mesh>

      {/* India Outer Gold Glow Ring */}
      <mesh position={indiaPos}>
        <ringGeometry args={[0.08, 0.13, 32]} />
        <meshBasicMaterial color="#F4B942" side={THREE.DoubleSide} transparent opacity={0.6} />
      </mesh>

      {/* Teal Destination Markers */}
      {destPositions.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshBasicMaterial color="#3ED9C5" />
          </mesh>
          <mesh>
            <ringGeometry args={[0.06, 0.09, 32]} />
            <meshBasicMaterial color="#3ED9C5" side={THREE.DoubleSide} transparent opacity={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// 4. Great Circle Flight Arcs & Continuously Traveling Gold Plane Sprites
function FlightRoutes({ reducedMotion }: { reducedMotion: boolean }) {
  const indiaPos = useMemo(() => latLonToVector3(INDIA_COORDS.lat, INDIA_COORDS.lon, GLOBE_RADIUS, 0.04), []);

  const routeCurves = useMemo(() => {
    return DESTINATIONS.map((dest) => {
      const destPos = latLonToVector3(dest.lat, dest.lon, GLOBE_RADIUS, 0.04);
      const mid = new THREE.Vector3().addVectors(indiaPos, destPos).multiplyScalar(0.5);
      const distance = indiaPos.distanceTo(destPos);
      mid.normalize().multiplyScalar(GLOBE_RADIUS + distance * 0.45);

      const curve = new THREE.QuadraticBezierCurve3(indiaPos, mid, destPos);
      const points = curve.getPoints(50);
      return { curve, points };
    });
  }, [indiaPos]);

  // Plane Sprite Refs
  const planeRefs = useRef<THREE.Mesh[]>([]);
  const progresses = useRef<number[]>([0.0, 0.2, 0.4, 0.6, 0.8]);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    routeCurves.forEach((item, idx) => {
      const planeMesh = planeRefs.current[idx];
      if (!planeMesh) return;

      progresses.current[idx] = (progresses.current[idx] + delta * 0.18) % 1;
      const t = progresses.current[idx];

      const p = item.curve.getPoint(t);
      planeMesh.position.copy(p);

      // Pulsing scale effect
      const scale = 0.05 + Math.sin(t * Math.PI * 4) * 0.015;
      planeMesh.scale.set(scale, scale, scale);
    });
  });

  return (
    <group>
      {/* 5 Semi-Transparent Gold Line Arcs */}
      {routeCurves.map((route, i) => (
        <Line
          key={i}
          points={route.points}
          color="#F4B942"
          lineWidth={1.5}
          transparent
          opacity={0.4}
        />
      ))}

      {/* 5 Traveling Gold Plane Sprites */}
      {routeCurves.map((_, i) => (
        <mesh
          key={`plane-${i}`}
          ref={(el) => {
            if (el) planeRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial color="#F4B942" transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  );
}

// 5. Globe Group Container with Auto-Rotation & Parallax Pointer Drift
function GlobeScene({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    if (!reducedMotion) {
      groupRef.current.rotation.y += delta * 0.08;
    }

    // Pointer Parallax Camera Drift
    const targetX = pointer.y * 0.15;
    const targetY = pointer.x * 0.25;

    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
    groupRef.current.rotation.y += (targetY * 0.05);
  });

  return (
    <group ref={groupRef} rotation={[0.2, -1.2, 0]}>
      <DottedGlobe />
      <AtmosphereGlow />
      <Markers />
      <FlightRoutes reducedMotion={reducedMotion} />
    </group>
  );
}

export function GlobeCanvas() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(query.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    query.addEventListener('change', handler);
    return () => query.removeEventListener('change', handler);
  }, []);

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#3ED9C5" />
        <pointLight position={[-10, -10, -10]} intensity={1.0} color="#F4B942" />

        {/* ~1,400 Faint Background Stars */}
        <Stars radius={100} depth={50} count={1400} factor={3} saturation={0} fade speed={1} />

        <GlobeScene reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
