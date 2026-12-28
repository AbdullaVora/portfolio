import React, { Suspense, lazy, useEffect, useState } from 'react'
import { motion } from "framer-motion"
import { styles } from "../style"

const ComputersCanvas = lazy(() => import("./canvas/Computers"))

const Hero = () => {
  const [showCanvas, setShowCanvas] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => setShowCanvas(true), { timeout: 1000 })
      return () => window.cancelIdleCallback(id)
    }

    const timer = window.setTimeout(() => setShowCanvas(true), 150)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <section className='relative w-full h-screen mx-auto'>
        <div className={`${styles.paddingX} absolute inset-0 top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-5`}>
          <div className="flex flex-col justify-center items-center mt-5">
            <div className="w-5 h-5 rounded-full bg-[#915eff]"></div>
            <div className="w-1 sm:h-80 h-40 violet-gradient"></div>
          </div>
          <div>
            <h1 className={`${styles.heroHeadText}`}>Hi, I am <span className='text-[#915eff]'>Abdulla Vora</span></h1>
            <p className={`${styles.heroSubText} text-white-100 w-[80%]`}>
              Full Stack Developer with expertise in building dynamic and scalable web applications. Proficient in both front-end and back-end technologies.
            </p>
          </div>
        </div>
        {showCanvas && (
          <Suspense fallback={null}>
            <ComputersCanvas />
          </Suspense>
        )}

        <div className="absolute bottom-8 xs:bottom-5 w-full flex justify-center items-center">
          <a href="#about">
            <div className="w-[30px] h-[55px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
              <motion.div
                animate={{ y: [0, 24, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatType: 'loop' }}
                className="w-3 h-3 rounded-full bg-secondary mb-1"
              />
            </div>
          </a>
        </div>
      </section>
    </>
  )
}

export default Hero