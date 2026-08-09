import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, ArrowRight, Sparkles, Navigation } from 'lucide-react';

export interface DestinationPoint {
  id: string;
  name: string;
  flag: string;
  lat: number;
  lng: number;
  universities: string;
  courses: string;
  scholarships: string;
  visaSuccess: string;
  popularFor: string;
}

export const DESTINATIONS: DestinationPoint[] = [
  {
    id: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    lat: 51.5074,
    lng: -0.1278,
    universities: '150+ Top Universities',
    courses: '2,000+ STEM & Mgmt Courses',
    scholarships: 'Up to £10,000 Aid',
    visaSuccess: '99.2% Visa Success',
    popularFor: '1-Year Masters & PSW Visa',
  },
  {
    id: 'usa',
    name: 'United States',
    flag: '🇺🇸',
    lat: 40.7128,
    lng: -74.006,
    universities: '300+ Ivy & State Unis',
    courses: '5,000+ Specializations',
    scholarships: 'Merit & TA/RA Grants',
    visaSuccess: '98.5% Visa Success',
    popularFor: '3-Year OPT & High ROI',
  },
  {
    id: 'canada',
    name: 'Canada',
    flag: '🇨🇦',
    lat: 43.6532,
    lng: -79.3832,
    universities: '90+ Designated Inst.',
    courses: '1,500+ Co-op Programs',
    scholarships: 'Provincial & Entrance Grants',
    visaSuccess: '98.9% Visa Success',
    popularFor: '3-Year PGWP & Easy PR Pathway',
  },
  {
    id: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    lat: -33.8688,
    lng: 151.2093,
    universities: '40+ Group of Eight & Unis',
    courses: '1,800+ CRICOS Courses',
    scholarships: '20% to 50% Tuition Fee Waiver',
    visaSuccess: '99.0% Visa Success',
    popularFor: 'Post-Study Work Rights',
  },
  {
    id: 'germany',
    name: 'Germany',
    flag: '🇩🇪',
    lat: 52.52,
    lng: 13.405,
    universities: '80+ TU9 & Public Unis',
    courses: '1,000+ English Taught',
    scholarships: 'Zero Tuition Fees at Public Unis',
    visaSuccess: '99.4% Visa Success',
    popularFor: '18-Month Job Seeker Visa',
  },
  {
    id: 'ireland',
    name: 'Ireland',
    flag: '🇮🇪',
    lat: 53.3498,
    lng: -6.2603,
    universities: '30+ Top Universities',
    courses: '800+ Tech & Pharma Degrees',
    scholarships: 'Government & College Aid',
    visaSuccess: '98.8% Visa Success',
    popularFor: 'Europe Silicon Valley Tech Hub',
  },
  {
    id: 'nz',
    name: 'New Zealand',
    flag: '🇳🇿',
    lat: -36.8485,
    lng: 174.7633,
    universities: '8 World-Class Unis',
    courses: '600+ Accredited Degrees',
    scholarships: 'NZ Excellence Awards',
    visaSuccess: '98.7% Visa Success',
    popularFor: '3-Year Post Study Visa & Safety',
  },
];

const INDIA_COORDS = { lat: 20.5937, lng: 78.9629 };
const GLOBE_RADIUS = 2.6;

// Convert Lat/Lng to 3D Sphere Vector3
function latLngToVector3(lat: number, lng: number, radius: number = GLOBE_RADIUS, alt: number = 0): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const r = radius + alt;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

// Generate 3D Jet Mesh procedurally
function createAirplaneMesh(): THREE.Group {
  const airplaneGroup = new THREE.Group();

  // Fuselage (Body)
  const bodyGeo = new THREE.ConeGeometry(0.08, 0.45, 12);
  bodyGeo.rotateX(Math.PI / 2);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0.8,
    roughness: 0.2,
    emissive: 0x5825da,
    emissiveIntensity: 0.15,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  airplaneGroup.add(body);

  // Main Wings
  const wingGeo = new THREE.BoxGeometry(0.55, 0.015, 0.14);
  const wingMat = new THREE.MeshStandardMaterial({ color: 0x5825da, metalness: 0.5, roughness: 0.3 });
  const wings = new THREE.Mesh(wingGeo, wingMat);
  wings.position.set(0, 0, -0.05);
  airplaneGroup.add(wings);

  // Tail Fin
  const tailGeo = new THREE.BoxGeometry(0.015, 0.12, 0.08);
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x6c3ce9 });
  const tail = new THREE.Mesh(tailGeo, tailMat);
  tail.position.set(0, 0.07, -0.18);
  airplaneGroup.add(tail);

  // Tail Wing
  const tailWingGeo = new THREE.BoxGeometry(0.2, 0.01, 0.06);
  const tailWing = new THREE.Mesh(tailWingGeo, wingMat);
  tailWing.position.set(0, 0.02, -0.18);
  airplaneGroup.add(tailWing);

  // Engine Thruster Glow
  const engineGeo = new THREE.SphereGeometry(0.04, 8, 8);
  const engineMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
  const engine = new THREE.Mesh(engineGeo, engineMat);
  engine.position.set(0, 0, -0.22);
  airplaneGroup.add(engine);

  airplaneGroup.scale.set(0.7, 0.7, 0.7);
  return airplaneGroup;
}

export function InteractiveGlobe() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeDestination, setActiveDestination] = useState<DestinationPoint>(DESTINATIONS[0]);

  const activeDestRef = useRef<DestinationPoint>(DESTINATIONS[0]);
  activeDestRef.current = activeDestination;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    // SCENE, CAMERA, RENDERER
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // LIGHTS
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const mainDirLight = new THREE.DirectionalLight(0xffffff, 2.5);
    mainDirLight.position.set(5, 5, 5);
    scene.add(mainDirLight);

    const purpleLight = new THREE.PointLight(0x5825da, 3, 20);
    purpleLight.position.set(-5, 3, 4);
    scene.add(purpleLight);

    const blueLight = new THREE.PointLight(0x4319b8, 2, 20);
    blueLight.position.set(5, -3, 3);
    scene.add(blueLight);

    // GLOBE GROUP
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // 1. EARTH SPHERE MESH
    const sphereGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64);
    
    // Canvas texture with lat/long grid lines & stylized continents
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d')!;

    // Base background (Deep Navy / Violet Gradient)
    const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    bgGrad.addColorStop(0, '#0d0628');
    bgGrad.addColorStop(0.5, '#170b44');
    bgGrad.addColorStop(1, '#0e072b');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid lines
    ctx.strokeStyle = 'rgba(88, 37, 218, 0.25)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i <= canvas.width; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let j = 0; j <= canvas.height; j += 64) {
      ctx.beginPath();
      ctx.moveTo(0, j);
      ctx.lineTo(canvas.width, j);
      ctx.stroke();
    }

    // Glowing equator & tropics
    ctx.strokeStyle = 'rgba(108, 60, 233, 0.4)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();

    // Random landmass dot matrix simulation for continent depth
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    for (let i = 0; i < 4000; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = Math.random() * 2 + 0.8;
      ctx.fillRect(x, y, size, size);
    }

    const globeTexture = new THREE.CanvasTexture(canvas);
    const globeMat = new THREE.MeshStandardMaterial({
      map: globeTexture,
      roughness: 0.6,
      metalness: 0.2,
      emissive: 0x140a3c,
      emissiveIntensity: 0.4,
    });
    const globeMesh = new THREE.Mesh(sphereGeo, globeMat);
    globeGroup.add(globeMesh);

    // 2. ATMOSPHERE GLOW SPHERE
    const atmosGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.04, 48, 48);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0x6c3ce9,
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide,
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    globeGroup.add(atmosMesh);

    // 3. ORBITAL RINGS
    const ringGeo = new THREE.RingGeometry(GLOBE_RADIUS * 1.15, GLOBE_RADIUS * 1.16, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x5825da,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.3;
    ringMesh.rotation.y = Math.PI / 6;
    globeGroup.add(ringMesh);

    // 4. INDIA ORIGIN MARKER
    const indiaVec = latLngToVector3(INDIA_COORDS.lat, INDIA_COORDS.lng, GLOBE_RADIUS);
    const indiaGeo = new THREE.SphereGeometry(0.06, 16, 16);
    const indiaMat = new THREE.MeshBasicMaterial({ color: 0xff9900 });
    const indiaMesh = new THREE.Mesh(indiaGeo, indiaMat);
    indiaMesh.position.copy(indiaVec);
    globeGroup.add(indiaMesh);

    // India Pulse Ring
    const pulseRingGeo = new THREE.RingGeometry(0.08, 0.12, 32);
    const pulseRingMat = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8,
    });
    const pulseRing = new THREE.Mesh(pulseRingGeo, pulseRingMat);
    pulseRing.position.copy(indiaVec);
    pulseRing.lookAt(new THREE.Vector3(0, 0, 0));
    globeGroup.add(pulseRing);

    // 5. DESTINATION MARKERS
    const destinationMeshes: { id: string; mesh: THREE.Mesh; pos: THREE.Vector3 }[] = [];
    DESTINATIONS.forEach((dest) => {
      const pos = latLngToVector3(dest.lat, dest.lng, GLOBE_RADIUS);

      const destGeo = new THREE.SphereGeometry(0.05, 16, 16);
      const destMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
      const destMesh = new THREE.Mesh(destGeo, destMat);
      destMesh.position.copy(pos);
      globeGroup.add(destMesh);

      const destRingGeo = new THREE.RingGeometry(0.07, 0.1, 32);
      const destRingMat = new THREE.MeshBasicMaterial({
        color: 0x5825da,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6,
      });
      const destRing = new THREE.Mesh(destRingGeo, destRingMat);
      destRing.position.copy(pos);
      destRing.lookAt(new THREE.Vector3(0, 0, 0));
      globeGroup.add(destRing);

      destinationMeshes.push({ id: dest.id, mesh: destMesh, pos });
    });

    // 6. 3D FLIGHT ARCS & AIRPLANE
    const flightArcLines: THREE.Line[] = [];
    const arcCurves: { id: string; curve: THREE.QuadraticBezierCurve3 }[] = [];

    DESTINATIONS.forEach((dest) => {
      const destVec = latLngToVector3(dest.lat, dest.lng, GLOBE_RADIUS);

      // Mid control point floating above sphere
      const midVec = new THREE.Vector3().addVectors(indiaVec, destVec).multiplyScalar(0.5);
      const dist = indiaVec.distanceTo(destVec);
      midVec.normalize().multiplyScalar(GLOBE_RADIUS + dist * 0.45);

      const curve = new THREE.QuadraticBezierCurve3(indiaVec, midVec, destVec);
      arcCurves.push({ id: dest.id, curve });

      const points = curve.getPoints(50);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(points);
      const arcMat = new THREE.LineBasicMaterial({
        color: 0x6c3ce9,
        transparent: true,
        opacity: dest.id === activeDestRef.current.id ? 0.9 : 0.25,
      });
      const line = new THREE.Line(arcGeo, arcMat);
      globeGroup.add(line);
      flightArcLines.push(line);
    });

    // 7. AIRPLANE INSTANCE
    const airplane = createAirplaneMesh();
    globeGroup.add(airplane);

    // Initial position: Orient globe so India / active country is visible
    globeGroup.rotation.y = -Math.PI / 1.6;
    globeGroup.rotation.x = Math.PI / 8;

    // MOUSE PARALLAX & ROTATION CONTROL
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = Math.PI / 8;
    let targetRotY = -Math.PI / 1.6;

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      mouseX = x * 0.4;
      mouseY = y * 0.3;
    };

    window.addEventListener('mousemove', onMouseMove);

    // ANIMATION LOOP
    let flightProgress = 0;
    let animId: number;
    let pulseFactor = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Auto-rotation + Mouse Parallax
      targetRotY += 0.0018;
      globeGroup.rotation.y += (targetRotY + mouseX - globeGroup.rotation.y) * 0.05;
      globeGroup.rotation.x += (targetRotX + mouseY - globeGroup.rotation.x) * 0.05;

      // Pulse ring animation
      pulseFactor += 0.04;
      const scale = 1 + Math.sin(pulseFactor) * 0.25;
      pulseRing.scale.set(scale, scale, scale);

      // Update active flight line opacity & airplane progress along active curve
      const activeArc = arcCurves.find((a) => a.id === activeDestRef.current.id) || arcCurves[0];
      
      flightProgress += 0.005;
      if (flightProgress > 1) flightProgress = 0;

      if (activeArc) {
        const pointOnCurve = activeArc.curve.getPoint(flightProgress);
        const tangent = activeArc.curve.getTangent(flightProgress);

        airplane.position.copy(pointOnCurve);
        
        // Orient airplane forward along tangent
        const lookTarget = pointOnCurve.clone().add(tangent);
        airplane.lookAt(lookTarget);
      }

      // Smoothly highlight arc lines
      arcCurves.forEach((arc, idx) => {
        const line = flightArcLines[idx];
        if (line) {
          const mat = line.material as THREE.LineBasicMaterial;
          const isCurrent = arc.id === activeDestRef.current.id;
          mat.opacity += ((isCurrent ? 0.95 : 0.2) - mat.opacity) * 0.1;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // RESIZE HANDLER
    const handleContainerResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleContainerResize);

    // CLEANUP
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleContainerResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className="relative w-full h-[450px] sm:h-[550px] lg:h-[620px] flex items-center justify-center select-none overflow-hidden"
    >
      {/* 3D WebGL Canvas Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Floating Interactive Country Selector Pills (Overlay) */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 flex flex-wrap items-center justify-center gap-1.5 px-3 py-2 bg-white/90 backdrop-blur-md border border-[#5825da]/20 rounded-full shadow-lg z-20 max-w-[95%]">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider px-2 hidden sm:inline-flex items-center gap-1">
          <Navigation className="w-3 h-3 text-[#5825da]" /> Destinations:
        </span>
        {DESTINATIONS.map((dest) => {
          const isActive = dest.id === activeDestination.id;
          return (
            <button
              key={dest.id}
              onClick={() => setActiveDestination(dest)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-300 ${
                isActive
                  ? 'bg-[#5825da] text-white shadow-md shadow-[#5825da]/30 scale-105'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <span>{dest.flag}</span>
              <span>{dest.name}</span>
            </button>
          );
        })}
      </div>

      {/* Floating 3D Interactive Destination Card (Bottom Right / Center Overlay) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeDestination.id}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -15, scale: 0.95 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 w-[90%] sm:w-80 bg-white/95 backdrop-blur-xl border border-[#5825da]/25 p-4 rounded-2xl shadow-2xl shadow-[#5825da]/15"
        >
          {/* Top Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2.5">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{activeDestination.flag}</span>
              <div>
                <h4 className="font-extrabold text-slate-900 text-base leading-tight">
                  {activeDestination.name}
                </h4>
                <p className="text-[10px] font-bold text-[#5825da] uppercase tracking-wider flex items-center gap-1">
                  <Plane className="w-3 h-3 text-[#5825da]" /> Active Flight Route
                </p>
              </div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
              {activeDestination.visaSuccess}
            </span>
          </div>

          {/* Body Info Grid */}
          <div className="space-y-1.5 text-xs text-slate-600 mb-3">
            <div className="flex items-center justify-between bg-slate-50 p-1.5 rounded-lg">
              <span className="text-slate-500 font-medium">Universities:</span>
              <span className="font-bold text-slate-900">{activeDestination.universities}</span>
            </div>
            <div className="flex items-center justify-between bg-slate-50 p-1.5 rounded-lg">
              <span className="text-slate-500 font-medium">Scholarship:</span>
              <span className="font-bold text-[#5825da]">{activeDestination.scholarships}</span>
            </div>
            <div className="flex items-center justify-between bg-slate-50 p-1.5 rounded-lg">
              <span className="text-slate-500 font-medium">Popular For:</span>
              <span className="font-semibold text-slate-700">{activeDestination.popularFor}</span>
            </div>
          </div>

          {/* Action Button */}
          <a
            href="#destinations"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#5825da] hover:bg-[#4319b8] text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow-md hover:shadow-lg"
          >
            <span>Explore {activeDestination.name} Programs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </AnimatePresence>

      {/* Decorative Interactive Hint */}
      <div className="absolute bottom-4 left-4 z-10 hidden sm:flex items-center gap-2 bg-slate-900/60 backdrop-blur-md px-3 py-1.5 rounded-full text-[11px] font-semibold text-white/90">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
        <span>3D Globe Interactive • Hover & Click destinations</span>
      </div>
    </div>
  );
}
