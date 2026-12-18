"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { scrollRig } from "@/lib/scrollRig";

const DOOM_RELIEF_VERTEX = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uDepthScale;
  varying vec2 vUv;
  varying float vRelief;

  void main() {
    vUv = uv;
    vec4 tex = texture2D(uMap, uv);
    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));

    vec2 centered = (uv - vec2(0.5, 0.48)) * vec2(1.65, 1.25);
    float subjectMask = exp(-dot(centered, centered) * 2.1);
    float zLift = (subjectMask * 0.65 + luma * subjectMask * 0.55) * uDepthScale;
    vRelief = subjectMask;

    vec3 displaced = position + normal * zLift;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

const DOOM_RELIEF_FRAGMENT = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying float vRelief;

  void main() {
    if (uOpacity <= 0.01) discard;

    vec2 parallaxUv = vUv + uPointer * (vRelief * 0.016);
    vec4 tex = texture2D(uMap, clamp(parallaxUv, 0.002, 0.998));

    vec2 p = (vUv - vec2(0.5, 0.49)) * vec2(2.15, 1.75);
    float dist = length(p);
    float edgeAlpha = 1.0 - smoothstep(0.46, 0.94, dist);
    float bottomFade = smoothstep(0.02, 0.24, vUv.y);
    float topFade = 1.0 - smoothstep(0.84, 0.99, vUv.y);

    float rim = smoothstep(0.32, 0.68, dist) * (1.0 - smoothstep(0.68, 0.92, dist));
    float breath = 0.85 + 0.15 * sin(uTime * 1.6);
    vec3 graded = tex.rgb * 1.12;
    graded += vec3(0.05, 0.34, 0.22) * rim * 0.38 * breath;

    float finalAlpha = clamp(edgeAlpha * bottomFade * topFade * uOpacity, 0.0, 1.0);
    if (finalAlpha < 0.01) discard;
    gl_FragColor = vec4(graded, finalAlpha);
  }
`;

export function DoomCenterpiece(): React.ReactElement {
  const groupRef = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  const doomTex = useTexture("/images/doom-sovereign-real.webp");

  useEffect(() => {
    doomTex.colorSpace = THREE.SRGBColorSpace;
    doomTex.anisotropy = 4;
    doomTex.needsUpdate = true;
  }, [doomTex]);

  const uniforms = useMemo(
    () => ({
      uMap: { value: doomTex },
      uDepthScale: { value: 0.72 },
      uOpacity: { value: 0 },
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    [doomTex]
  );

  const pose = useRef({
    ry: 0,
    rx: 0,
    scale: 1,
    opacity: 0,
  });

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const damp = 1 - Math.exp(-7 * dt);
    const t = state.clock.elapsedTime;

    const targetRy = scrollRig.doomRy + scrollRig.pointerX * 0.16;
    const targetRx = scrollRig.doomRx - scrollRig.pointerY * 0.09;

    pose.current.ry += (targetRy - pose.current.ry) * damp;
    pose.current.rx += (targetRx - pose.current.rx) * damp;
    pose.current.scale += (scrollRig.doomScale - pose.current.scale) * damp;
    pose.current.opacity += (scrollRig.doomOpacity - pose.current.opacity) * damp;

    if (matRef.current) {
      matRef.current.uniforms.uTime.value = scrollRig.ambientPaused ? 0 : t;
      matRef.current.uniforms.uOpacity.value = pose.current.opacity;
      matRef.current.uniforms.uPointer.value.set(scrollRig.pointerX, scrollRig.pointerY);
    }

    if (groupRef.current) {
      groupRef.current.visible = pose.current.opacity > 0.015;
      const isPortrait = viewport.width / Math.max(1, viewport.height) < 0.8;
      const baseW = isPortrait
        ? Math.min(viewport.width * 1.15, 4.2)
        : Math.min(viewport.width * 0.64, 6.2);
      const baseH = baseW / 2.35;
      const liftY = isPortrait ? viewport.height * 0.08 : viewport.height * 0.02;
      const idle = scrollRig.ambientPaused ? 0 : Math.sin(t * 1.1) * 0.04;

      groupRef.current.position.set(0, liftY + idle, 0);
      groupRef.current.scale.set(
        baseW * pose.current.scale,
        baseH * 1.38 * pose.current.scale,
        1
      );
      groupRef.current.rotation.set(pose.current.rx, pose.current.ry, 0);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <planeGeometry args={[1, 1, 72, 48]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={DOOM_RELIEF_VERTEX}
          fragmentShader={DOOM_RELIEF_FRAGMENT}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
