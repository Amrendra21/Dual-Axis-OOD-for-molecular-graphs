"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface AtomDef {
  pos: [number, number, number];
  r: number;
  color: string;
}

const ATOMS: AtomDef[] = [
  // Core ring (slate + validity blue)
  { pos: [-1.4, 0.5, 0.15], r: 0.24, color: "#64748B" },
  { pos: [-0.65, 1.15, -0.1], r: 0.24, color: "#64748B" },
  { pos: [0.15, 0.55, 0.12], r: 0.27, color: "#2563EB" },
  { pos: [0.1, -0.45, 0.22], r: 0.24, color: "#64748B" },
  { pos: [-0.72, -0.95, 0.05], r: 0.24, color: "#64748B" },
  { pos: [-1.45, -0.42, -0.08], r: 0.24, color: "#64748B" },
  // Second ring (novelty violet)
  { pos: [1.05, 0.92, -0.25], r: 0.27, color: "#7C3AED" },
  { pos: [1.9, 0.42, -0.02], r: 0.24, color: "#7C3AED" },
  { pos: [1.82, -0.58, 0.26], r: 0.24, color: "#64748B" },
  { pos: [0.95, -0.98, 0.18], r: 0.24, color: "#64748B" },
  // Third fused/pendant ring cluster
  { pos: [-2.28, 0.92, -0.18], r: 0.2, color: "#94A3B8" },
  { pos: [-2.95, 0.42, 0.22], r: 0.17, color: "#CBD5E1" },
  { pos: [-2.25, -0.92, 0.28], r: 0.2, color: "#94A3B8" },
  { pos: [-0.65, 2.02, 0.28], r: 0.22, color: "#2563EB" },
  { pos: [-0.15, 2.52, -0.22], r: 0.16, color: "#CBD5E1" },
  { pos: [-0.78, -1.85, -0.26], r: 0.19, color: "#94A3B8" },
  { pos: [-1.52, -2.25, 0.08], r: 0.15, color: "#CBD5E1" },
  { pos: [1.18, 1.82, 0.18], r: 0.21, color: "#7C3AED" },
  { pos: [2.75, 0.85, -0.28], r: 0.2, color: "#94A3B8" },
  { pos: [3.38, 0.35, 0.15], r: 0.16, color: "#CBD5E1" },
  { pos: [2.58, -1.15, -0.14], r: 0.19, color: "#94A3B8" },
  { pos: [0.92, -1.88, -0.16], r: 0.18, color: "#94A3B8" },
  { pos: [0.35, -2.42, 0.25], r: 0.14, color: "#CBD5E1" },
  // Outer hydrogens/substituents for ~27 atoms
  { pos: [-1.95, 1.65, -0.45], r: 0.14, color: "#CBD5E1" },
  { pos: [1.95, 2.15, -0.28], r: 0.14, color: "#CBD5E1" },
  { pos: [0.22, 0.92, 1.05], r: 0.19, color: "#2563EB" },
  { pos: [-1.35, 0.45, -0.82], r: 0.16, color: "#94A3B8" },
];

// [atomA, atomB, isBrokenCandidate]
const BONDS: [number, number, boolean?][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
  [2, 6, true], // Valence-violation bond breaks subtly on scroll
  [6, 7], [7, 8], [8, 9], [9, 3],
  [0, 10], [10, 11], [5, 12], [1, 13], [13, 14],
  [4, 15], [15, 16], [6, 17], [7, 18], [18, 19],
  [8, 20], [9, 21], [21, 22], [10, 23], [17, 24],
  [2, 25], [0, 26],
];

function Bond({
  a,
  b,
  color = "#94A3B8",
  radius = 0.055,
}: {
  a: [number, number, number];
  b: [number, number, number];
  color?: string;
  radius?: number;
}) {
  const { mid, quat, len } = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const dir = new THREE.Vector3().subVectors(vb, va);
    const length = dir.length();
    const midpoint = new THREE.Vector3().addVectors(va, vb).multiplyScalar(0.5);
    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );
    return { mid: midpoint, quat: q, len: length };
  }, [a, b]);

  return (
    <mesh position={mid} quaternion={quat}>
      <cylinderGeometry args={[radius, radius, len, 10]} />
      <meshStandardMaterial color={color} roughness={0.62} metalness={0.05} />
    </mesh>
  );
}

function BreakingBond({
  a,
  b,
  scrollRef,
}: {
  a: [number, number, number];
  b: [number, number, number];
  scrollRef: React.MutableRefObject<number>;
}) {
  const leftRef = useRef<THREE.Mesh>(null);
  const rightRef = useRef<THREE.Mesh>(null);
  const leftMat = useRef<THREE.MeshStandardMaterial>(null);
  const rightMat = useRef<THREE.MeshStandardMaterial>(null);

  const geom = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const dir = new THREE.Vector3().subVectors(vb, va);
    const len = dir.length();
    const u = dir.clone().normalize();
    const mid = new THREE.Vector3().addVectors(va, vb).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), u);
    const leftBase = new THREE.Vector3().addVectors(va, mid).multiplyScalar(0.5);
    const rightBase = new THREE.Vector3().addVectors(mid, vb).multiplyScalar(0.5);
    return { len, u, quat, leftBase, rightBase };
  }, [a, b]);

  const baseColor = useMemo(() => new THREE.Color("#94A3B8"), []);
  const breakColor = useMemo(() => new THREE.Color("#B91C1C"), []);
  const tmpColor = useMemo(() => new THREE.Color(), []);

  useFrame(() => {
    const p = scrollRef.current; // 0 -> 1 over hero scroll
    const gap = 0.015 + p * 0.16;
    const colorT = Math.min(1, Math.max(0.25, p * 1.4));
    tmpColor.copy(baseColor).lerp(breakColor, colorT);

    if (leftRef.current) {
      leftRef.current.position.copy(geom.leftBase).addScaledVector(geom.u, -gap);
    }
    if (rightRef.current) {
      rightRef.current.position.copy(geom.rightBase).addScaledVector(geom.u, gap);
    }
    if (leftMat.current) leftMat.current.color.copy(tmpColor);
    if (rightMat.current) rightMat.current.color.copy(tmpColor);
  });

  const halfLen = geom.len * 0.48;
  return (
    <>
      <mesh ref={leftRef} quaternion={geom.quat}>
        <cylinderGeometry args={[0.072, 0.072, halfLen, 12]} />
        <meshStandardMaterial ref={leftMat} color="#B91C1C" roughness={0.5} metalness={0.05} />
      </mesh>
      <mesh ref={rightRef} quaternion={geom.quat}>
        <cylinderGeometry args={[0.072, 0.072, halfLen, 12]} />
        <meshStandardMaterial ref={rightMat} color="#B91C1C" roughness={0.5} metalness={0.05} />
      </mesh>
    </>
  );
}

function MoleculeRig({
  pointerRef,
  scrollRef,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const targetX = 0.12 + pointerRef.current.y * 0.18 + Math.sin(t * 0.35) * 0.04;
    const targetY = t * 0.18 + pointerRef.current.x * 0.25;
    group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, dt * 3);
    group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, dt * 3);
    group.current.position.y = Math.sin(t * 0.5) * 0.08;
  });

  return (
    <group ref={group} scale={0.68} position={[-0.08, 0.14, 0]}>
      {BONDS.map(([ai, bi, isBreak], idx) =>
        isBreak ? (
          <BreakingBond key={idx} a={ATOMS[ai].pos} b={ATOMS[bi].pos} scrollRef={scrollRef} />
        ) : (
          <Bond key={idx} a={ATOMS[ai].pos} b={ATOMS[bi].pos} />
        )
      )}
      {ATOMS.map((atom, idx) => (
        <mesh key={idx} position={atom.pos}>
          <sphereGeometry args={[atom.r, 24, 24]} />
          <meshStandardMaterial color={atom.color} roughness={0.58} metalness={0.04} />
        </mesh>
      ))}
    </group>
  );
}

export default function MoleculeScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      scrollRef.current = Math.min(1, Math.max(0, y / 420));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    pointerRef.current.x = (e.clientX - rect.left) / rect.width - 0.5;
    pointerRef.current.y = (e.clientY - rect.top) / rect.height - 0.5;
  };

  const onLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="h-full w-full"
      aria-label="Interactive 3D molecular graph with subtle valence-violation bond break on scroll"
      role="img"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.85} />
        <hemisphereLight args={["#ffffff", "#94a3b8", 0.65]} />
        <directionalLight position={[5, 6, 5]} intensity={1.1} />
        <directionalLight position={[-5, -3, 3]} intensity={0.45} />
        <MoleculeRig pointerRef={pointerRef} scrollRef={scrollRef} />
      </Canvas>
    </div>
  );
}
