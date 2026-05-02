/* eslint-disable react/no-unknown-property */
import { Canvas, useFrame } from '@react-three/fiber';
import { Preload } from '@react-three/drei/core/Preload.js';
import { motion } from 'framer-motion';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Gradient rim shader gives the rings a holographic cyan/purple glow.
const ringVertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ringFragmentShader = `
  precision highp float;

  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    float rim = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 1.7);
    float pulse = 0.72 + 0.28 * sin(uTime * 1.35 + vUv.x * 6.283);
    vec3 color = mix(uColorA, uColorB, smoothstep(0.08, 0.92, vUv.x));
    float alpha = clamp((0.22 + rim * 0.72) * pulse * uIntensity, 0.0, 1.0);
    gl_FragColor = vec4(color, alpha);
  }
`;

function GlowRing({ scale = 1, rotation = [0, 0, 0], speed = 1, hover, reducedMotion }) {
  const mesh = useRef(null);
  const material = useRef(null);

  useFrame(({ clock }) => {
    const time = reducedMotion ? 0 : clock.elapsedTime;
    const hoverSpeed = hover ? 1.55 : 1;
    if (mesh.current) {
      mesh.current.rotation.x = rotation[0] + time * 0.045 * speed * hoverSpeed;
      mesh.current.rotation.y = rotation[1] + time * 0.065 * speed * hoverSpeed;
      mesh.current.rotation.z = rotation[2] + time * 0.085 * speed * hoverSpeed;
    }
    if (material.current) {
      material.current.uniforms.uTime.value = time;
      material.current.uniforms.uIntensity.value = THREE.MathUtils.lerp(
        material.current.uniforms.uIntensity.value,
        hover ? 1.28 : 0.92,
        0.07,
      );
    }
  });

  return (
    <mesh ref={mesh} scale={scale}>
      <torusGeometry args={[1.72, 0.013, 16, 192]} />
      <shaderMaterial
        ref={material}
        vertexShader={ringVertexShader}
        fragmentShader={ringFragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={{
          uTime: { value: 0 },
          uIntensity: { value: 0.92 },
          uColorA: { value: new THREE.Color('#22d3ee') },
          uColorB: { value: new THREE.Color('#a855f7') },
        }}
      />
    </mesh>
  );
}

function OrbitNode({ radius, offset, color, speed, hover, reducedMotion }) {
  const group = useRef(null);
  const mesh = useRef(null);

  useFrame(({ clock }) => {
    const time = reducedMotion ? 0 : clock.elapsedTime;
    const hoverSpeed = hover ? 1.45 : 1;
    if (group.current) group.current.rotation.z = offset + time * speed * hoverSpeed;
    if (mesh.current) {
      const pulse = hover ? 1.16 : 1 + Math.sin(time * 1.7 + offset) * 0.06;
      mesh.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={group}>
      <mesh ref={mesh} position={[radius, 0, 0.12]}>
        <sphereGeometry args={[0.045, 18, 18]} />
        <meshBasicMaterial color={color} transparent opacity={0.92} />
      </mesh>
    </group>
  );
}

function OrbScene({ hover, reducedMotion }) {
  const root = useRef(null);
  const ringConfig = useMemo(
    () => [
      { scale: 1, rotation: [0.12, 0.16, 0], speed: 0.76 },
      { scale: 0.84, rotation: [0.85, -0.4, 0.18], speed: -0.58 },
      { scale: 1.15, rotation: [-0.52, 0.74, -0.22], speed: 0.42 },
      { scale: 0.62, rotation: [1.18, 0.3, 0.66], speed: 0.9 },
    ],
    [],
  );

  useFrame(({ clock }) => {
    const time = reducedMotion ? 0 : clock.elapsedTime;
    if (!root.current) return;
    root.current.rotation.z = time * (hover ? 0.075 : 0.035);
    root.current.scale.setScalar(
      THREE.MathUtils.lerp(root.current.scale.x, hover ? 1.035 : 1, 0.06),
    );
  });

  return (
    <group ref={root}>
      {/* The subtle base halo anchors the image without adding extra layout. */}
      <mesh scale={1.03}>
        <torusGeometry args={[1.72, 0.023, 18, 220]} />
        <meshBasicMaterial
          color="#67e8f9"
          transparent
          opacity={hover ? 0.48 : 0.32}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {ringConfig.map((ring) => (
        <GlowRing
          key={`${ring.scale}-${ring.speed}`}
          hover={hover}
          reducedMotion={reducedMotion}
          {...ring}
        />
      ))}

      <OrbitNode
        radius={1.72}
        offset={0.2}
        color="#67e8f9"
        speed={0.34}
        hover={hover}
        reducedMotion={reducedMotion}
      />
      <OrbitNode
        radius={1.44}
        offset={2.3}
        color="#a78bfa"
        speed={-0.29}
        hover={hover}
        reducedMotion={reducedMotion}
      />
      <OrbitNode
        radius={1.92}
        offset={4.1}
        color="#2dd4bf"
        speed={0.22}
        hover={hover}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}

export default function ProfileOrb({ imageSrc, imageAlt }) {
  const [hover, setHover] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className="profile-orbit profile-orbit-3d"
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      whileHover={{ scale: 1.025 }}
      transition={{ type: 'spring', stiffness: 180, damping: 22 }}
    >
      <div className="profile-orb-canvas" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 0, 4.7], fov: 45 }}
          dpr={[1, 1.6]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <OrbScene hover={hover} reducedMotion={reducedMotion} />
          <Preload all />
        </Canvas>
      </div>

      <div className="profile-dock profile-dock-top">Python</div>
      <div className="profile-dock profile-dock-right">AI/ML</div>
      <div className="profile-dock profile-dock-left">DSA</div>

      <div className="profile-photo-shell">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="profile-photo"
          fetchPriority="high"
          decoding="async"
        />
        <div className="profile-photo-shade" aria-hidden="true" />
        <div className="profile-scan" aria-hidden="true" />
      </div>
    </motion.div>
  );
}
