import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Html, OrbitControls, RoundedBox } from '@react-three/drei';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Compass,
  Eye,
  Info,
  MapPin,
  Maximize2,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import * as THREE from 'three';
import { TOUR_HOTSPOTS, type TourHotspot } from '../data/tourHotspots';
import { useLanguage } from '../i18n/LanguageContext';
import { LUXURY_EASE } from './MotionPrimitives';
import { LuxuryImage } from './LuxuryImage';

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };
  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/* Lightweight sculpted coastal tree */
function Tree({
  position,
  scale = 1,
  variant = 'canopy',
}: {
  position: [number, number, number];
  scale?: number;
  variant?: 'canopy' | 'palm' | 'cypress';
}) {
  return (
    <group position={position} scale={scale}>
      {variant === 'canopy' && (
        <>
          <mesh position={[0, 0.52, 0]}>
            <cylinderGeometry args={[0.08, 0.13, 1.05, 6]} />
            <meshStandardMaterial color="#8A7660" roughness={0.95} />
          </mesh>
          <mesh position={[0, 1.32, 0]} castShadow>
            <dodecahedronGeometry args={[0.7, 0]} />
            <meshStandardMaterial color="#7B96B2" roughness={0.88} />
          </mesh>
          <mesh position={[0.36, 1.12, 0.18]}>
            <dodecahedronGeometry args={[0.45, 0]} />
            <meshStandardMaterial color="#9BB2CA" roughness={0.88} />
          </mesh>
        </>
      )}
      {variant === 'palm' && (
        <>
          <mesh position={[0, 1.05, 0]} rotation={[0.04, 0, 0.03]}>
            <cylinderGeometry args={[0.06, 0.1, 2.1, 6]} />
            <meshStandardMaterial color="#9A846B" roughness={0.95} />
          </mesh>
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh
              key={i}
              position={[Math.cos((i * Math.PI * 2) / 5) * 0.44, 2.08, Math.sin((i * Math.PI * 2) / 5) * 0.44]}
              rotation={[Math.sin((i * Math.PI * 2) / 5) * 0.45, (i * Math.PI * 2) / 5, -0.5]}
            >
              <boxGeometry args={[0.9, 0.05, 0.22]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#6E8EB0' : '#8AA7C5'} roughness={0.82} />
            </mesh>
          ))}
        </>
      )}
      {variant === 'cypress' && (
        <>
          <mesh position={[0, 0.26, 0]}>
            <cylinderGeometry args={[0.06, 0.08, 0.52, 5]} />
            <meshStandardMaterial color="#7C6956" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.0, 0]}>
            <coneGeometry args={[0.3, 1.4, 7]} />
            <meshStandardMaterial color="#5B7A99" roughness={0.86} />
          </mesh>
        </>
      )}
    </group>
  );
}

/* Fast crisp coastal white & aqua-glass floor band (NO heavy transmission FBO!) */
function GlassFloorBand({
  width,
  height,
  depth,
  y,
  x = 0,
  z = 0,
  radius = 0.22,
}: {
  width: number;
  height: number;
  depth: number;
  y: number;
  x?: number;
  z?: number;
  radius?: number;
}) {
  return (
    <group position={[x, y, z]}>
      {/* Warm white limestone slab */}
      <RoundedBox args={[width + 0.3, 0.16, depth + 0.3]} radius={0.05} smoothness={2} position={[0, -height / 2, 0]} receiveShadow>
        <meshStandardMaterial color="#FAF8F4" roughness={0.58} metalness={0.04} />
      </RoundedBox>
      {/* Slim warm sand-gold architectural trim */}
      <mesh position={[0, -height / 2 + 0.06, 0]}>
        <boxGeometry args={[width + 0.34, 0.045, depth + 0.34]} />
        <meshStandardMaterial color="#C29D5C" roughness={0.35} metalness={0.68} />
      </mesh>
      {/* Soft warm interior core */}
      <RoundedBox args={[width - 0.18, height - 0.12, depth - 0.18]} radius={radius * 0.8} smoothness={2}>
        <meshStandardMaterial color="#F2ECE0" roughness={0.75} />
      </RoundedBox>
      {/* High-FPS coastal aqua-teal reflective glazing (no transmission pass!) */}
      <RoundedBox args={[width, height - 0.06, depth]} radius={radius} smoothness={2} castShadow receiveShadow>
        <meshStandardMaterial
          color="#6A9CD6"
          transparent
          opacity={0.78}
          roughness={0.14}
          metalness={0.38}
        />
      </RoundedBox>
      {/* Crisp white roof fascia */}
      <RoundedBox args={[width + 0.32, 0.15, depth + 0.32]} radius={0.05} smoothness={2} position={[0, height / 2, 0]} receiveShadow>
        <meshStandardMaterial color="#FFFFFF" roughness={0.45} metalness={0.04} />
      </RoundedBox>
    </group>
  );
}

/* Crisp White, Coastal Teal & Warm Sand Hospital Model */
function HospitalCampusModel({
  activeId,
  onSelect,
  showPins,
  lang,
}: {
  activeId: string | null;
  onSelect: (h: TourHotspot) => void;
  showPins: boolean;
  lang: 'en' | 'ta';
}) {
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (pulseRef.current) {
      const s = 1 + Math.sin(clock.getElapsedTime() * 1.8) * 0.045;
      pulseRef.current.scale.set(s, s, 1);
    }
  });

  const trees = useMemo(
    () => [
      { pos: [-9.0, 0, 5.0] as [number, number, number], s: 1.0, v: 'canopy' as const },
      { pos: [-8.5, 0, -2.8] as [number, number, number], s: 1.2, v: 'canopy' as const },
      { pos: [-6.8, 0, -5.8] as [number, number, number], s: 1.1, v: 'canopy' as const },
      { pos: [3.2, 0, -6.5] as [number, number, number], s: 1.15, v: 'canopy' as const },
      { pos: [7.8, 0, -5.0] as [number, number, number], s: 1.2, v: 'canopy' as const },
      { pos: [9.2, 0, 1.0] as [number, number, number], s: 1.05, v: 'canopy' as const },
      { pos: [-4.5, 0, 6.2] as [number, number, number], s: 0.92, v: 'palm' as const },
      { pos: [4.5, 0, 6.2] as [number, number, number], s: 0.92, v: 'palm' as const },
      { pos: [-5.6, 0, 4.8] as [number, number, number], s: 0.85, v: 'cypress' as const },
      { pos: [5.6, 0, 4.8] as [number, number, number], s: 0.85, v: 'cypress' as const },
    ],
    []
  );

  return (
    <group>
      {/* Crisp platinum-blue architectural plaza */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[21, 48]} />
        <meshStandardMaterial color="#EAF0F7" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0, 0]} receiveShadow>
        <cylinderGeometry args={[12.4, 12.9, 0.14, 48]} />
        <meshStandardMaterial color="#D6E2F0" roughness={0.92} />
      </mesh>

      {/* Warm limestone driveway plaza */}
      <mesh position={[0, 0.08, 6.4]} receiveShadow>
        <cylinderGeometry args={[5.7, 5.7, 0.04, 36, 1, false, -Math.PI * 0.5, Math.PI]} />
        <meshStandardMaterial color="#F2EFEA" roughness={0.86} />
      </mesh>
      {/* Sapphire blue reflecting pool */}
      <mesh position={[0, 0.13, 5.9]} receiveShadow>
        <cylinderGeometry args={[1.85, 1.85, 0.05, 32]} />
        <meshStandardMaterial color="#2D74D0" roughness={0.12} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.16, 5.9]} rotation={[-Math.PI / 2, 0, 0]} ref={pulseRef}>
        <ringGeometry args={[1.82, 1.95, 36]} />
        <meshStandardMaterial color="#C29D5C" roughness={0.35} metalness={0.7} />
      </mesh>

      {/* Warm sand plinth */}
      <RoundedBox args={[16.2, 0.3, 9.8]} radius={0.3} smoothness={2} position={[0, 0.15, 0.4]} receiveShadow>
        <meshStandardMaterial color="#F3F6FA" roughness={0.72} />
      </RoundedBox>

      {/* Ground Floor Atrium */}
      <GlassFloorBand width={7.2} height={1.85} depth={5.6} y={1.25} z={1.0} radius={0.35} />
      <RoundedBox args={[5.4, 0.22, 2.7]} radius={0.22} smoothness={2} position={[0, 2.02, 4.35]}>
        <meshStandardMaterial color="#FFFFFF" roughness={0.45} />
      </RoundedBox>
      <mesh position={[0, 2.13, 4.35]}>
        <boxGeometry args={[5.46, 0.05, 2.76]} />
        <meshStandardMaterial color="#C29D5C" roughness={0.32} metalness={0.75} />
      </mesh>
      {[-1.9, 1.9].map((cx) => (
        <mesh key={cx} position={[cx, 1.05, 5.15]}>
          <cylinderGeometry args={[0.14, 0.17, 1.85, 12]} />
          <meshStandardMaterial color="#103468" roughness={0.32} metalness={0.2} />
        </mesh>
      ))}
      <mesh position={[0, 0.9, 3.82]}>
        <boxGeometry args={[2.2, 0.55, 0.22]} />
        <meshStandardMaterial color="#103468" roughness={0.35} />
      </mesh>

      {/* West Wing: Emergency */}
      <GlassFloorBand width={4.8} height={1.65} depth={5.4} x={-5.6} y={1.15} z={0.8} radius={0.24} />
      <RoundedBox args={[2.8, 0.18, 2.1]} radius={0.1} smoothness={2} position={[-6.4, 1.92, 3.6]}>
        <meshStandardMaterial color="#103468" roughness={0.4} />
      </RoundedBox>
      <mesh position={[-6.4, 2.02, 4.62]}>
        <boxGeometry args={[1.6, 0.09, 0.06]} />
        <meshStandardMaterial color="#D65A4F" emissive="#D65A4F" emissiveIntensity={0.5} />
      </mesh>
      {/* Stylized white ambulance */}
      <group position={[-6.4, 0.5, 3.7]}>
        <RoundedBox args={[0.85, 0.65, 1.55]} radius={0.08}>
          <meshStandardMaterial color="#FFFFFF" roughness={0.38} />
        </RoundedBox>
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[0.87, 0.1, 1.4]} />
          <meshStandardMaterial color="#2160B5" />
        </mesh>
      </group>

      {/* East Wing: Diagnostics & Pharmacy */}
      <GlassFloorBand width={4.8} height={1.65} depth={5.4} x={5.6} y={1.15} z={0.8} radius={0.24} />
      <GlassFloorBand width={3.2} height={1.35} depth={2.2} x={3.2} y={0.98} z={4.1} radius={0.2} />

      {/* Upper Floors */}
      <GlassFloorBand width={12.8} height={1.45} depth={5.2} y={2.72} z={0.6} radius={0.3} />
      <GlassFloorBand width={10.4} height={1.48} depth={4.8} y={4.22} z={0.2} radius={0.28} />
      {[-3.6, -1.8, 0, 1.8, 3.6].map((fx) => (
        <mesh key={fx} position={[fx, 4.22, 2.66]}>
          <boxGeometry args={[0.07, 1.38, 0.2]} />
          <meshStandardMaterial color="#C29D5C" roughness={0.35} metalness={0.72} />
        </mesh>
      ))}
      <GlassFloorBand width={5.2} height={1.42} depth={4.4} x={-3.6} y={4.22} z={-0.6} radius={0.24} />
      <GlassFloorBand width={8.6} height={1.45} depth={4.3} x={1.2} y={5.72} z={0.2} radius={0.28} />
      <GlassFloorBand width={6.8} height={1.42} depth={3.8} x={-0.8} y={7.18} z={-0.2} radius={0.3} />

      {/* Skylight dome & coastal teal tower accent */}
      <mesh position={[-0.8, 8.05, -0.2]}>
        <cylinderGeometry args={[1.85, 2.2, 0.4, 24]} />
        <meshStandardMaterial color="#87B3E6" transparent opacity={0.72} roughness={0.14} metalness={0.3} />
      </mesh>
      <mesh position={[-0.8, 8.25, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.85, 0.055, 10, 32]} />
        <meshStandardMaterial color="#C29D5C" roughness={0.3} metalness={0.78} />
      </mesh>
      <RoundedBox args={[1.1, 8.2, 1.3]} radius={0.14} smoothness={2} position={[-4.5, 4.1, -1.6]}>
        <meshStandardMaterial color="#103468" roughness={0.42} />
      </RoundedBox>

      {/* Architectural planter strips */}
      {[-4.2, 4.2].map((hx) => (
        <RoundedBox key={hx} args={[1.7, 0.28, 0.38]} radius={0.08} position={[hx, 2.15, 3.25]}>
          <meshStandardMaterial color="#6E8EB0" roughness={0.88} />
        </RoundedBox>
      ))}
      {[-0.8, 2.4].map((mx) => (
        <RoundedBox key={mx} args={[1.6, 0.26, 0.36]} radius={0.08} position={[mx, 5.1, 2.42]}>
          <meshStandardMaterial color="#6E8EB0" roughness={0.88} />
        </RoundedBox>
      ))}

      {trees.map((tree, idx) => (
        <Tree key={idx} position={tree.pos} scale={tree.s} variant={tree.v} />
      ))}

      {/* Interactive Hotspot Pins */}
      {showPins &&
        TOUR_HOTSPOTS.map((spot) => {
          const isActive = activeId === spot.id;
          return (
            <Html key={spot.id} position={spot.position} center distanceFactor={17} zIndexRange={[10, 0]}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(spot);
                }}
                aria-label={`Inspect ${spot.label}`}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold shadow-soft transition-transform duration-200 sm:text-[11px] ${isActive
                  ? 'scale-110 border-gold-light bg-emerald-950 text-white ring-2 ring-gold'
                  : 'border-emerald-700/35 bg-white/95 text-emerald-950 hover:scale-105 hover:bg-emerald-900 hover:text-white'
                  }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-gold-light' : 'bg-emerald-600'}`} />
                <span>{lang === 'en' ? spot.label : spot.labelTa}</span>
              </button>
            </Html>
          );
        })}
    </group>
  );
}

function CameraRig({
  activeSpot,
  resetSignal,
}: {
  activeSpot: TourHotspot | null;
  resetSignal: number;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const desiredPos = useRef(new THREE.Vector3(14, 9.5, 17));
  const desiredTarget = useRef(new THREE.Vector3(0, 2.8, 0.5));
  const animating = useRef(false);

  useEffect(() => {
    if (activeSpot) {
      desiredPos.current.set(...activeSpot.cameraPos);
      desiredTarget.current.set(...activeSpot.cameraTarget);
      animating.current = true;
    }
  }, [activeSpot]);

  useEffect(() => {
    if (resetSignal > 0) {
      desiredPos.current.set(14, 9.5, 17);
      desiredTarget.current.set(0, 2.8, 0.5);
      animating.current = true;
    }
  }, [resetSignal]);

  useFrame((_, delta) => {
    if (!animating.current || !controlsRef.current) return;
    const step = 1 - Math.exp(-4.5 * Math.min(delta, 0.05));
    camera.position.lerp(desiredPos.current, step);
    controlsRef.current.target.lerp(desiredTarget.current, step);
    controlsRef.current.update();
    if (camera.position.distanceTo(desiredPos.current) < 0.08) {
      animating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      minDistance={7.5}
      maxDistance={27}
      maxPolarAngle={Math.PI / 2.08}
      minPolarAngle={0.28}
      target={[0, 2.8, 0.5]}
      onStart={() => {
        animating.current = false;
      }}
    />
  );
}

function SchematicFallback({
  activeSpot,
  onSelect,
  lang,
}: {
  activeSpot: TourHotspot | null;
  onSelect: (h: TourHotspot) => void;
  lang: 'en' | 'ta';
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-ivory-warm p-6 text-emerald-950">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-700">
        Interactive Campus Map
      </p>
      <p className="mb-6 max-w-md text-center text-sm text-ink-soft">
        Tap any wing below to inspect Sri Rajalaksmi Hospital’s conceptual layout.
      </p>
      <div className="grid w-full max-w-2xl gap-2.5 sm:grid-cols-3">
        {TOUR_HOTSPOTS.map((spot) => (
          <button
            key={spot.id}
            type="button"
            onClick={() => onSelect(spot)}
            className={`rounded-2xl border p-3.5 text-left transition-all ${activeSpot?.id === spot.id
              ? 'border-emerald-900 bg-emerald-900 text-white'
              : 'border-emerald-900/15 bg-white text-emerald-950 hover:border-emerald-700'
              }`}
          >
            <p className="font-serif text-sm font-medium">{lang === 'en' ? spot.label : spot.labelTa}</p>
            <p className={`mt-0.5 text-[11px] ${activeSpot?.id === spot.id ? 'text-gold-light' : 'text-ink-muted'}`}>
              {spot.floor}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

export function HospitalTour3D({
  compact = false,
  className = '',
}: {
  compact?: boolean;
  className?: string;
}) {
  const { lang, t } = useLanguage();
  const [activeSpot, setActiveSpot] = useState<TourHotspot | null>(null);
  const [showPins, setShowPins] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const [isVisible, setIsVisible] = useState(!compact);
  const containerRef = useRef<HTMLDivElement>(null);

  // Lazy-mount WebGL only when scrolled near viewport so initial page paint is instant!
  useEffect(() => {
    if (!compact || isVisible || !containerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px' }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [compact, isVisible]);

  const handleReset = () => {
    setActiveSpot(null);
    setResetSignal((n) => n + 1);
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-[1.75rem] border border-emerald-900/15 bg-gradient-to-b from-[#EDF3FB] via-[#F5F9FE] to-[#EFF2F7] shadow-luxury ${
        compact ? 'h-[480px] sm:h-[540px]' : 'h-[560px] sm:h-[660px]'
      } ${className}`}
    >
      {/* Top Floating Badge & Controls */}
      <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex flex-wrap items-center justify-between gap-2 sm:inset-x-5 sm:top-4">
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-emerald-900/15 bg-white/95 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-900 shadow-soft sm:text-[11px]">
          <Sparkles className="h-3.5 w-3.5 text-gold-deep" />
          <span>{t.sections.tourBadge}</span>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowPins((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/15 bg-white/95 px-3 py-1.5 text-xs font-medium text-emerald-950 shadow-soft hover:bg-emerald-900 hover:text-white"
          >
            <Eye className="h-3.5 w-3.5 text-emerald-700" />
            <span className="hidden sm:inline">{showPins ? 'Hide Labels' : 'Show Labels'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset camera view"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/15 bg-white/95 px-3 py-1.5 text-xs font-medium text-emerald-950 shadow-soft hover:bg-emerald-900 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5 text-emerald-700" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          {compact && (
            <Link
              to="/virtual-tour"
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900 px-3 py-1.5 text-xs font-medium text-white shadow-soft hover:bg-emerald-800"
            >
              <Maximize2 className="h-3.5 w-3.5 text-gold-light" />
              <span className="hidden sm:inline">Full Tour</span>
            </Link>
          )}
        </div>
      </div>

      {/* WebGL Canvas (lazy-mounted) */}
      {isVisible ? (
        <CanvasErrorBoundary
          fallback={<SchematicFallback activeSpot={activeSpot} onSelect={setActiveSpot} lang={lang} />}
        >
          <Suspense
            fallback={
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-emerald-900">
                <Compass className="h-7 w-7 animate-spin text-emerald-600" />
                <p className="font-serif text-base">Loading 3D campus…</p>
              </div>
            }
          >
            <Canvas
              shadows="percentage"
              dpr={[1, 1.5]}
              camera={{ position: [14, 9.5, 17], fov: 36, near: 0.1, far: 100 }}
              gl={{
                antialias: true,
                powerPreference: 'high-performance',
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.05,
              }}
            >
              <color attach="background" args={['#EDF3FB']} />
              <fog attach="fog" args={['#EDF3FB', 25, 52]} />

              <hemisphereLight args={['#FFFFFF', '#CFDDEE', 1.25]} />
              <directionalLight
                position={[12, 20, 14]}
                intensity={1.55}
                color="#FFF8EC"
                castShadow
                shadow-mapSize={[1024, 1024]}
                shadow-camera-near={2}
                shadow-camera-far={48}
                shadow-camera-left={-15}
                shadow-camera-right={15}
                shadow-camera-top={15}
                shadow-camera-bottom={-15}
              />
              <directionalLight position={[-10, 8, -8]} intensity={0.45} color="#CBE0F7" />

              <HospitalCampusModel
                activeId={activeSpot?.id ?? null}
                onSelect={setActiveSpot}
                showPins={showPins}
                lang={lang}
              />
              <ContactShadows
                frames={1}
                resolution={256}
                position={[0, 0.02, 0]}
                opacity={0.28}
                scale={28}
                blur={2.2}
                far={10}
                color="#103468"
              />
              <CameraRig activeSpot={activeSpot} resetSignal={resetSignal} />
            </Canvas>
          </Suspense>
        </CanvasErrorBoundary>
      ) : (
        <SchematicFallback activeSpot={activeSpot} onSelect={setActiveSpot} lang={lang} />
      )}

      {/* Bottom Interactive Zone Selector Strip */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex flex-col gap-1.5 sm:inset-x-5 sm:bottom-4">
        <div className="pointer-events-auto flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-emerald-900/12 bg-white/95 p-1.5 shadow-soft">
          {TOUR_HOTSPOTS.map((spot) => {
            const active = activeSpot?.id === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveSpot(spot)}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${active ? 'bg-emerald-900 text-white' : 'text-ink-soft hover:bg-emerald-50 hover:text-emerald-950'
                  }`}
              >
                {lang === 'en' ? spot.label : spot.labelTa}
              </button>
            );
          })}
        </div>
        <div className="flex items-center justify-between px-1 text-[10px] tracking-[0.12em] text-emerald-900/75">
          <span className="inline-flex items-center gap-1 uppercase">
            <Info className="h-3 w-3 text-emerald-700" />
            Drag to rotate · Scroll to zoom · Tap any zone
          </span>
          <span className="hidden uppercase sm:inline">Illustrative Concept Model</span>
        </div>
      </div>

      {/* Animated Detail Drawer */}
      <AnimatePresence>
        {activeSpot && (
          <motion.aside
            key={activeSpot.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            aria-label={activeSpot.label}
            className="absolute right-3 top-14 z-30 w-[calc(100%-1.5rem)] max-w-[340px] overflow-hidden rounded-3xl border border-emerald-900/15 bg-white/98 shadow-luxury-lg sm:right-5 sm:top-14"
          >
            <div className="relative h-36 w-full">
              <LuxuryImage src={activeSpot.image} alt={activeSpot.label} className="h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-emerald-950/15 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveSpot(null)}
                aria-label={t.common.close}
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-950/75 text-white hover:bg-gold hover:text-emerald-950"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold-light">{activeSpot.zone}</p>
                <h3 className="font-serif text-xl font-medium">
                  {lang === 'en' ? activeSpot.label : activeSpot.labelTa}
                </h3>
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <div className="mb-2.5 flex flex-wrap gap-2.5 text-[11px] text-ink-muted">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                  {activeSpot.floor}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-emerald-700" />
                  {activeSpot.timings}
                </span>
              </div>
              <p className="mb-3 text-xs leading-relaxed text-ink-soft">{activeSpot.summary}</p>
              <ul className="mb-4 space-y-1">
                {activeSpot.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-ink">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <Link to={activeSpot.routeLink} className="btn-primary w-full py-2.5 text-xs">
                <span>{activeSpot.routeLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
