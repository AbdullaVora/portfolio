import React, { useRef, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { View, Preload, OrbitControls } from '@react-three/drei'
import CanvasLoader from './Loader'
import { SectionWrapper } from '../hoc'
import { technologies } from '../constants'
import { motion } from 'framer-motion'
import { styles } from '../style'
import { textVariant } from '../utils/motion'
import { Ball } from './canvas/Ball'

const Tech = () => {
  const containerRef = useRef()

  return (
    <div ref={containerRef} className="relative">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What things do I know</p>
        <h2 className={styles.sectionHeadText}>Skills and Tools.</h2>
      </motion.div>
      <div className="flex flex-row flex-wrap justify-center mt-20 gap-10">
        {technologies.map((technology) => (
          <div
            className="w-28 h-28 relative group flex items-center justify-center"
            key={technology.name}
          >
            <View className="w-full h-full cursor-grab active:cursor-grabbing">
              <Suspense fallback={<CanvasLoader />}>
                <OrbitControls enableZoom={false} />
                <Ball imgUrl={technology.icon} />
              </Suspense>
            </View>
            <div className="absolute -bottom-7 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1.5 group-hover:translate-y-0 z-20 px-3 py-1 bg-tertiary text-white text-xs font-semibold rounded-lg shadow-lg border border-white/10 backdrop-blur-md whitespace-nowrap">
              {technology.name}
            </div>
          </div>
        ))}
      </div>
      <Canvas
        eventSource={containerRef}
        className="!fixed !top-0 !left-0 !w-full !h-full !pointer-events-none !z-10"
      >
        <View.Port />
        <Preload all />
      </Canvas>
    </div>
  )
}

export default SectionWrapper(Tech, "")