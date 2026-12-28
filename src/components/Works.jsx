import React from 'react'
import { Tilt } from 'react-tilt'
import { motion } from 'framer-motion'
import { styles } from '../style'
import { github } from '../assets'
import live from "../assets/live.png"
import { SectionWrapper } from '../hoc'
import { projects } from '../constants'
import { fadeIn, textVariant } from '../utils/motion'

const ProjectCard = ({ index, name, description, tags, image, source_code_link, live_link }) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.2, 0.75)}>
      <Tilt options={{ max: 45, scale: 1, speed: 300 }} className="bg-tertiary p-4 rounded-2xl w-full h-full flex flex-col">
        <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl bg-black/20">
          <img src={image} alt={name} loading="lazy" className='w-full h-full object-cover object-top' />
        </div>
        <div className="mt-4">
          <h3 className='text-white font-bold text-[24px]'>{name}</h3>
          <p className='mt-2 text-secondary text-[14px]'>{description}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p key={tag.name} className={`text-[14px] ${tag.color}`}>#{tag.name}</p>
          ))}
        </div>
        <div className="mt-auto pt-5">
          <div className="pt-4 border-t border-white/10 flex items-center gap-3">
            {source_code_link && (
              <a
                href={source_code_link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-black/40 border border-white/15 hover:border-[#915EFF] hover:bg-[#915EFF]/20 text-white text-[13px] font-medium transition-all duration-200"
              >
                <img src={github} alt="GitHub" loading="lazy" className="w-4 h-4 object-contain" />
                <span>GitHub</span>
              </a>
            )}
            {live_link && (
              <a
                href={live_link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#915EFF]/20 border border-[#915EFF]/60 hover:bg-[#915EFF] text-white text-[13px] font-medium transition-all duration-200"
              >
                <img src={live} alt="Live View" loading="lazy" className="w-4 h-4 object-contain" />
                <span>Live View</span>
              </a>
            )}
            {!source_code_link && !live_link && (
              <span className="px-3.5 py-2 rounded-lg bg-white/5 border border-white/10 text-secondary text-[13px] font-medium">
                Enterprise Client Project
              </span>
            )}
          </div>
        </div>
      </Tilt>

    </motion.div>
  )
}

const Works = () => {


  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My Work</p>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
      </motion.div>

      <div className="flex w-full">
        <motion.p variants={fadeIn("", "", 0.1)} className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'>
          Following projects showcase my skills and experience through my work. Each project is briefly described with links to code repositories and live demos. It reflects my ability to solve complex problems, work with different technologies, and manage projects effectively.
        </motion.p>
      </div>

      <div className="mt-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-7">
          {projects.map((project, index) => (
            <ProjectCard key={`project-${index}`} index={index} {...project} />
          ))}
        </div>
      </div>

    </>
  )
}

export default SectionWrapper(Works, "work")