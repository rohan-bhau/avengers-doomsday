"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { scrollRig } from "@/lib/scrollRig";
import {
  PORTAL_BEAM_FRAGMENT_SHADER,
  PORTAL_BEAM_VERTEX_SHADER,
  STARFIELD_FRAGMENT_SHADER,
  STARFIELD_VERTEX_SHADER,
} from "@/lib/three/doomShaders";

const PARTICLE_COUNT = 950;

function seeded(index: number, salt: number): number {
  const value = Math.sin(index * 91.7 + salt * 241.3) * 43758.5453123;
  return value - Math.floor(value);
}

export function DoomAtmosphere(): React.ReactElement {
  const starMatRef = useRef<THREE.ShaderMaterial>(null);
  const portalMatRef = useRef<THREE.ShaderMaterial>(null);
  const { gl, viewport } = useThree();

  const starGeo = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const seeds = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      positions[i * 3] = (seeded(i, 1) - 0.5) * 24;
      positions[i * 3 + 1] = (seeded(i, 2) - 0.5) * 18;
      positions[i * 3 + 2] = -2.2 - seeded(i, 3) * 11;
      sizes[i] = 1.4 + seeded(i, 4) * 3.8;
      seeds[i] = seeded(i, 5);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    return geometry;
  }, []);

  const starUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uVelocity: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
    }),
    [gl]
  );

  const portalUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uOpen: { value: 0 },
    }),
    []
  );

  useEffect(() => {
    return () => {
      starGeo.dispose();
    };
  }, [starGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (starMatRef.current) {
      if (!scrollRig.ambientPaused) {
        starMatRef.current.uniforms.uTime.value += dt;
      }
      starMatRef.current.uniforms.uVelocity.value +=
        (scrollRig.vel - starMatRef.current.uniforms.uVelocity.value) * (1 - Math.exp(-6 * dt));
      starMatRef.current.uniforms.uPixelRatio.value = Math.min(gl.getPixelRatio(), 2);
    }

    if (portalMatRef.current) {
      if (!scrollRig.ambientPaused) {
        portalMatRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      }
      portalMatRef.current.uniforms.uOpen.value +=
        (scrollRig.portalOpen - portalMatRef.current.uniforms.uOpen.value) *
        (1 - Math.exp(-6 * dt));
    }
  });

  return (
    <group>
      <points geometry={starGeo}>
        <shaderMaterial
          ref={starMatRef}
          vertexShader={STARFIELD_VERTEX_SHADER}
          fragmentShader={STARFIELD_FRAGMENT_SHADER}
          uniforms={starUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <mesh position={[0, 0.25, -2.8]} scale={[viewport.width * 1.18, viewport.height * 1.15, 1]}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial
          ref={portalMatRef}
          vertexShader={PORTAL_BEAM_VERTEX_SHADER}
          fragmentShader={PORTAL_BEAM_FRAGMENT_SHADER}
          uniforms={portalUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
