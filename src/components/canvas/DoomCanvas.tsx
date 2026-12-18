"use client";

import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { DoomAtmosphere } from "./DoomAtmosphere";
import { DoomCenterpiece } from "./DoomCenterpiece";

interface DoomCanvasProps {
  onReady?: () => void;
}

export function DoomCanvas({ onReady }: DoomCanvasProps): React.ReactElement {
  const [dpr, setDpr] = useState<[number, number]>([1, 1.75]);

  return (
    <div
      className="fixed inset-0 z-10 pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        dpr={dpr}
        onCreated={() => onReady?.()}
        camera={{ position: [0, 0, 6.2], fov: 36, near: 0.1, far: 45 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <PerformanceMonitor
          onDecline={() => setDpr([1, 1.15])}
          onIncline={() => setDpr([1, 1.75])}
        />
        <DoomAtmosphere />
        <Suspense fallback={null}>
          <DoomCenterpiece />
        </Suspense>
      </Canvas>
    </div>
  );
}
