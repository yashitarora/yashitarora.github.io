"use client";

import { Points, PointMaterial } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as random from "maath/random";
import { useEffect, useRef, useState } from "react";
import type { Points as ThreePoints } from "three";
import { usePortfolioMotion } from "@/components/sub/motion-provider";

export function StarBackground() {
  const points = useRef<ThreePoints | null>(null);
  const [sphere] = useState(() => new Float32Array(random.inSphere(new Float32Array(4800), { radius: 1.2 })));

  useFrame((_state, delta) => {
    if (!points.current) return;
    points.current.rotation.x -= delta / 10;
    points.current.rotation.y -= delta / 15;
    const scroll = Math.min(window.scrollY, 1200);
    points.current.rotation.z = scroll * 0.00015;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={points} stride={3} positions={sphere} frustumCulled>
        <PointMaterial transparent color="#fff" size={0.002} sizeAttenuation depthWrite={false} />
      </Points>
    </group>
  );
}

export function StarsCanvas() {
  const { enabled, reduced } = usePortfolioMotion();
  const [hasWebGL, setHasWebGL] = useState(false);
  useEffect(() => {
    try {
      const probe = document.createElement("canvas").getContext("webgl2");
      setHasWebGL(Boolean(probe));
      probe?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      setHasWebGL(false);
    }
  }, []);

  return (
    <div className="stars-backdrop" aria-hidden="true">
      {hasWebGL && !reduced && (
        <Canvas dpr={[1, 1.4]} camera={{ position: [0, 0, 1] }} frameloop={enabled ? "always" : "demand"} fallback={null}>
          <StarBackground />
        </Canvas>
      )}
    </div>
  );
}
