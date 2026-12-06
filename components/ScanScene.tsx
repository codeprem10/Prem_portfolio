"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const RADIUS = 1.65;
const CHALK = new THREE.Color("#6B3FF5");
const DIM = new THREE.Color("#B9A6FF");
const RED = new THREE.Color("#FF5B14");
const FLAG_COUNT = 9;
const HIDDEN = [0, 0, 100]; // behind the camera, so it is culled

type Props = { onFindings?: (n: number) => void; still?: boolean };

function Lattice({ onFindings, still }: Props) {
  const spin = useRef<THREE.Group>(null);
  const ring = useRef<THREE.LineLoop>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const flagsRef = useRef<THREE.Points>(null);
  const state = useRef({ found: new Set<number>(), lastY: 2, reported: -1 });

  const data = useMemo(() => {
    // Point cloud: unique vertices of a subdivided icosahedron
    const ico = new THREE.IcosahedronGeometry(RADIUS, 4);
    ico.deleteAttribute("normal");
    ico.deleteAttribute("uv");
    const merged = mergeVertices(ico);
    const pos = merged.getAttribute("position") as THREE.BufferAttribute;
    const count = pos.count;
    const positions = new Float32Array(pos.array as Float32Array);
    const colors = new Float32Array(count * 3);
    const heat = new Float32Array(count);
    for (let i = 0; i < count; i++) DIM.toArray(colors, i * 3);

    // Deterministic "findings" hidden in the structure
    const flags: number[] = [];
    let seed = 7;
    while (flags.length < FLAG_COUNT) {
      seed = (seed * 9301 + 49297) % 233280;
      const idx = Math.floor((seed / 233280) * count);
      if (!flags.includes(idx)) flags.push(idx);
    }
    const flagPos = new Float32Array(FLAG_COUNT * 3);
    const flagCol = new Float32Array(FLAG_COUNT * 3);
    flags.forEach((idx, k) => {
      flagPos.set(still ? positions.subarray(idx * 3, idx * 3 + 3) : HIDDEN, k * 3);
      RED.toArray(flagCol, k * 3);
    });

    const wire = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(RADIUS * 0.995, 2));
    const circle = new THREE.BufferGeometry().setFromPoints(
      Array.from({ length: 96 }, (_, i) => {
        const a = (i / 96) * Math.PI * 2;
        return new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
      })
    );
    return { positions, colors, heat, count, flags, flagPos, flagCol, wire, circle };
  }, [still]);

  useFrame(({ clock, pointer }, delta) => {
    const t = clock.getElapsedTime();
    if (spin.current) {
      const target = pointer.x * 0.6;
      spin.current.rotation.y = still ? 0.6 : t * 0.12 + target;
      spin.current.rotation.x = THREE.MathUtils.lerp(spin.current.rotation.x, -pointer.y * 0.25, 0.05);
    }
    if (still) return;

    // Scan plane sweeps top to bottom, then restarts
    const period = 7;
    const phase = (t % period) / period;
    const scanY = RADIUS * (1.05 - 2.1 * phase);
    const s = state.current;
    if (scanY > s.lastY) s.found.clear(); // new sweep
    s.lastY = scanY;

    if (ring.current) {
      const r = Math.sqrt(Math.max(RADIUS * RADIUS - scanY * scanY, 0.0001)) * 1.04;
      ring.current.position.y = scanY;
      ring.current.scale.set(r, 1, r);
      (ring.current.material as THREE.LineBasicMaterial).opacity = Math.min(1, r / RADIUS + 0.15);
    }

    const { positions, colors, heat, count, flags } = data;
    const decay = Math.pow(0.08, delta);
    const tmp = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const y = positions[i * 3 + 1];
      if (Math.abs(y - scanY) < 0.05) heat[i] = 1;
      else heat[i] *= decay;
      tmp.copy(DIM).lerp(CHALK, Math.min(1, heat[i] * 1.4));
      if (heat[i] > 0.6) tmp.lerp(RED, (heat[i] - 0.6) * 1.6);
      tmp.toArray(colors, i * 3);
    }
    if (pointsRef.current) pointsRef.current.geometry.attributes.color.needsUpdate = true;

    flags.forEach((idx, k) => {
      if (positions[idx * 3 + 1] > scanY) s.found.add(k);
      if (s.found.has(k)) data.flagPos.set(positions.subarray(idx * 3, idx * 3 + 3), k * 3);
      else data.flagPos.set(HIDDEN, k * 3);
    });
    if (flagsRef.current) flagsRef.current.geometry.attributes.position.needsUpdate = true;
    if (onFindings && s.found.size !== s.reported) {
      s.reported = s.found.size;
      onFindings(s.found.size);
    }
  });

  return (
    <group rotation={[0.35, 0, -0.12]}>
      <group ref={spin}>
        <lineSegments geometry={data.wire}>
          <lineBasicMaterial color="#6B3FF5" transparent opacity={0.3} />
        </lineSegments>
        <points ref={pointsRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
            <bufferAttribute attach="attributes-color" args={[data.colors, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.036} vertexColors sizeAttenuation />
        </points>
        <points ref={flagsRef} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[data.flagPos, 3]} />
            <bufferAttribute attach="attributes-color" args={[data.flagCol, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.11} vertexColors sizeAttenuation />
        </points>
      </group>
      {!still && (
        <lineLoop ref={ring} geometry={data.circle}>
          <lineBasicMaterial color="#FF5B14" transparent opacity={0.95} />
        </lineLoop>
      )}
    </group>
  );
}

export default function ScanScene(props: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      frameloop={props.still ? "demand" : "always"}
      aria-hidden
    >
      <Lattice {...props} />
    </Canvas>
  );
}
