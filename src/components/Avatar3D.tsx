import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface Avatar3DProps {
  isSpeaking: boolean;
  isListening: boolean;
}

function AvatarMesh({ isSpeaking, isListening }: Avatar3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const eyeLeftRef = useRef<THREE.Mesh>(null);
  const eyeRightRef = useRef<THREE.Mesh>(null);

  // Animated properties based on speaking state
  const distort = isSpeaking ? 0.6 : 0.2;
  const speed = isSpeaking ? 4 : 1;

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      meshRef.current.rotation.y += 0.005;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    }

    // Eye blinking animation
    if (eyeLeftRef.current && eyeRightRef.current) {
      const blinkTime = Math.sin(state.clock.elapsedTime * 3) * 0.5 + 0.5;
      const blink = blinkTime > 0.95 ? 0.1 : 1;
      eyeLeftRef.current.scale.y = blink;
      eyeRightRef.current.scale.y = blink;
    }
  });

  const eyeMaterial = useMemo(
    () => new THREE.MeshBasicMaterial({ color: isListening ? '#00ffff' : '#8a2be2' }),
    [isListening]
  );

  return (
    <group>
      {/* Main head */}
      <Sphere ref={meshRef} args={[1, 32, 32]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color={isSpeaking ? '#8a2be2' : '#4c1d95'}
          attach="material"
          distort={distort}
          speed={speed}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>

      {/* Eyes */}
      <Sphere ref={eyeLeftRef} args={[0.08, 16, 16]} position={[-0.3, 0.2, 0.8]}>
        <primitive object={eyeMaterial} attach="material" />
      </Sphere>
      <Sphere ref={eyeRightRef} args={[0.08, 16, 16]} position={[0.3, 0.2, 0.8]}>
        <primitive object={eyeMaterial} attach="material" />
      </Sphere>

      {/* Mouth indicator when speaking */}
      {isSpeaking && (
        <Sphere args={[0.15, 16, 16]} position={[0, -0.2, 0.8]}>
          <MeshDistortMaterial
            color="#00ffff"
            attach="material"
            distort={0.8}
            speed={6}
            roughness={0}
            metalness={1}
          />
        </Sphere>
      )}
    </group>
  );
}

export default function Avatar3D({ isSpeaking, isListening }: Avatar3DProps) {
  return (
    <div className={`w-full h-96 rounded-xl overflow-hidden glass-morphism ${isSpeaking ? 'avatar-speaking' : ''}`}>
      <Canvas
        camera={{ position: [0, 0, 3], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#8a2be2" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00ffff" />
        
        <AvatarMesh isSpeaking={isSpeaking} isListening={isListening} />
        
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}