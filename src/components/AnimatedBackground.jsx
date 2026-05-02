/* eslint-disable react/no-unknown-property */
import { Canvas, useFrame } from '@react-three/fiber';
import { Preload } from '@react-three/drei/core/Preload.js';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

const particleCount = 150;
const connectionCount = 76;

// Full-screen shader plane keeps the base gradient GPU-driven and cheap.
const backgroundVertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const backgroundFragmentShader = `
  precision highp float;

  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;

  float glow(vec2 point, vec2 center, float size) {
    float distanceToCenter = distance(point, center);
    return exp(-distanceToCenter * distanceToCenter / size);
  }

  void main() {
    vec2 uv = vUv;
    vec2 drift = uPointer * 0.035;
    float slowWave = sin(uTime * 0.11) * 0.025;

    vec3 base = vec3(0.006, 0.016, 0.055);
    vec3 cyan = vec3(0.0, 0.83, 1.0);
    vec3 purple = vec3(0.48, 0.22, 0.93);
    vec3 navy = vec3(0.02, 0.06, 0.18);

    float g1 = glow(uv + drift, vec2(0.78 + slowWave, 0.76), 0.11);
    float g2 = glow(uv - drift, vec2(0.2, 0.18 - slowWave), 0.13);
    float g3 = glow(uv + vec2(drift.y, drift.x), vec2(0.66, 0.42), 0.16);

    vec3 color = base;
    color += cyan * g1 * 0.18;
    color += purple * g2 * 0.16;
    color += navy * g3 * 0.28;
    color += vec3(0.02, 0.08, 0.11) * smoothstep(0.0, 1.0, uv.y) * 0.22;

    gl_FragColor = vec4(color, 1.0);
  }
`;

function GradientSpace({ reducedMotion }) {
  const material = useRef(null);

  useFrame(({ clock, pointer }) => {
    if (!material.current) return;
    material.current.uniforms.uTime.value = reducedMotion ? 0 : clock.elapsedTime;
    material.current.uniforms.uPointer.value.lerp(pointer, reducedMotion ? 0 : 0.035);
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={backgroundVertexShader}
        fragmentShader={backgroundFragmentShader}
        depthWrite={false}
        depthTest={false}
        uniforms={{
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2() },
        }}
      />
    </mesh>
  );
}

function ParticleField({ reducedMotion }) {
  const points = useRef(null);
  const connections = useRef(null);

  const { particles, velocities, linePairs, linePositions } = useMemo(() => {
    const particleData = Array.from({ length: particleCount }, (_, index) => {
      const lane = index / particleCount;
      return {
        base: new THREE.Vector3(
          (Math.random() - 0.5) * 11,
          (Math.random() - 0.5) * 6.2,
          (Math.random() - 0.5) * 3.5,
        ),
        phase: Math.random() * Math.PI * 2,
        lane,
      };
    });

    const velocityData = particleData.map(() => ({
      x: 0.08 + Math.random() * 0.12,
      y: 0.05 + Math.random() * 0.1,
    }));

    const pairs = Array.from({ length: connectionCount }, (_, index) => {
      const a = (index * 7) % particleCount;
      const b = (a + 9 + (index % 17)) % particleCount;
      return [a, b];
    });

    return {
      particles: particleData,
      velocities: velocityData,
      linePairs: pairs,
      linePositions: new Float32Array(pairs.length * 6),
    };
  }, []);

  const particlePositions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    particles.forEach((particle, index) => {
      positions[index * 3] = particle.base.x;
      positions[index * 3 + 1] = particle.base.y;
      positions[index * 3 + 2] = particle.base.z;
    });
    return positions;
  }, [particles]);

  useFrame(({ clock, pointer }) => {
    const time = reducedMotion ? 0 : clock.elapsedTime;
    const positions = points.current?.geometry.attributes.position.array;
    const connectionGeometry = connections.current?.geometry;
    const connectionArray = connectionGeometry?.attributes.position.array;
    if (!positions || !connectionArray) return;

    particles.forEach((particle, index) => {
      const offset = index * 3;
      const swayX = Math.sin(time * velocities[index].x + particle.phase) * 0.16;
      const swayY = Math.cos(time * velocities[index].y + particle.phase) * 0.1;
      positions[offset] = particle.base.x + swayX + pointer.x * (0.35 + particle.lane * 0.3);
      positions[offset + 1] = particle.base.y + swayY + pointer.y * (0.18 + particle.lane * 0.18);
      positions[offset + 2] = particle.base.z;
    });

    // Reuse one dynamic buffer for the neural connection lines instead of remounting geometry.
    linePairs.forEach(([a, b], index) => {
      const lineOffset = index * 6;
      const aOffset = a * 3;
      const bOffset = b * 3;
      connectionArray[lineOffset] = positions[aOffset];
      connectionArray[lineOffset + 1] = positions[aOffset + 1];
      connectionArray[lineOffset + 2] = positions[aOffset + 2];
      connectionArray[lineOffset + 3] = positions[bOffset];
      connectionArray[lineOffset + 4] = positions[bOffset + 1];
      connectionArray[lineOffset + 5] = positions[bOffset + 2];
    });

    points.current.geometry.attributes.position.needsUpdate = true;
    connectionGeometry.attributes.position.needsUpdate = true;
    points.current.rotation.y = pointer.x * 0.045;
    points.current.rotation.x = -pointer.y * 0.035;
    connections.current.rotation.copy(points.current.rotation);
  });

  return (
    <group position={[0, 0, -0.4]}>
      <lineSegments ref={connections}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
            usage={THREE.DynamicDrawUsage}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.11}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#dff9ff"
          size={0.032}
          transparent
          opacity={0.64}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function Scene({ reducedMotion }) {
  return (
    <>
      <GradientSpace reducedMotion={reducedMotion} />
      <ParticleField reducedMotion={reducedMotion} />
      <Preload all />
    </>
  );
}

export default function AnimatedBackground() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="hero-background-3d" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 48 }}
        dpr={[1, 1.5]}
        gl={{ alpha: false, antialias: false, powerPreference: 'high-performance' }}
      >
        <Scene reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
