import React, { useRef, useState, useEffect, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { View, Preload, OrbitControls } from '@react-three/drei'
import { SectionWrapper } from '../hoc'
import { technologies } from '../constants'
import { motion } from 'framer-motion'
import { styles } from '../style'
import { textVariant } from '../utils/motion'
import { Ball } from './canvas/Ball'

const Tech = () => {
  const containerRef = useRef()
  const [isVisible, setIsVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 768px)').matches : false
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)')
    const handleMediaChange = (e) => setIsMobile(e.matches)
    mediaQuery.addEventListener('change', handleMediaChange)
    return () => mediaQuery.removeEventListener('change', handleMediaChange)
  }, [])

  useEffect(() => {
    const node = containerRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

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
            {isMobile ? (
              <div className="w-24 h-24 rounded-full bg-tertiary border border-white/10 shadow-lg flex items-center justify-center p-5">
                <img
                  src={technology.icon}
                  alt={technology.name}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>
            ) : isVisible ? (
              <View className="w-full h-full cursor-grab active:cursor-grabbing">
                <Suspense fallback={null}>
                  <OrbitControls enableZoom={false} />
                  <Ball imgUrl={technology.icon} />
                </Suspense>
              </View>
            ) : null}
            <div className="absolute -bottom-7 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1.5 group-hover:translate-y-0 z-20 px-3 py-1 bg-tertiary text-white text-xs font-semibold rounded-lg shadow-lg border border-white/10 backdrop-blur-md whitespace-nowrap">
              {technology.name}
            </div>
          </div>
        ))}
      </div>
      {!isMobile && isVisible && (
        <Canvas
          dpr={[1, 1.5]}
          eventSource={containerRef}
          className="!fixed !top-0 !left-0 !w-full !h-full !pointer-events-none !z-10"
        >
          <View.Port />
          <Preload all />
        </Canvas>
      )}
    </div>
  )
}

export default SectionWrapper(Tech, "")