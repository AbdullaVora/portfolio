import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

const Computers = ({ isMobile }) => {
  const { scene } = useGLTF("./desktop_pc/scene.glb");

  return (
    <mesh>

      {/* Ambient light for overall scene illumination */}
      <ambientLight intensity={2.5} /> {/* Increase this value for more overall light */}

      {/* Point light to illuminate from a specific position */}
      <pointLight intensity={1.5} position={[5, 5, 5]} />

      {/* Spotlight to highlight the computer */}
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={2}
        target={scene}
        castShadow={!isMobile}
        shadow-mapSize={512}
      />

      {/* The computer model */}
      <primitive
        object={scene}
        scale={isMobile ? 0.42 : 0.70}
        position={isMobile ? [0, -2.2, -1.0] : [0, -2.75, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
        castShadow={!isMobile}
        receiveShadow={!isMobile}
      />
    </mesh>
  );
};

const ComputerCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 500px)');
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    }

    mediaQuery.addEventListener('change', handleMediaQueryChange);

    return () => {
      mediaQuery.removeEventListener('change', handleMediaQueryChange);
    }

  }, [])
  return (
    <Canvas
      frameloop="demand"
      shadows={!isMobile}
      dpr={[1, 1.5]}
      camera={{ position: [20, 3, 5], fov: 25 }}
    >
      <Suspense fallback={null}>
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
          autoRotate={true}
          autoRotateSpeed={1}
        />
        <Computers isMobile={isMobile} />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

export default ComputerCanvas;
