import { useEffect, useState } from 'react'
import SectionHeader from '../../ui/SectionHeader'
import { projectData } from './projectData'
import classNames from 'classnames'

function ProjectSection() {
  const [displayedProject, setDisplayedProject] = useState([...projectData])

  useEffect(() => {
    setDisplayedProject([...projectData])
  }, [])

  return (
    <section
      id="projects"
      className="w-screen h-fit flex flex-col items-center justify-center bg-white dark:bg-gray-900 py-16 px-4"
    >
      <SectionHeader
        sectionTag={'Projects'}
        sectionTitle={'Featured Projects and Solutions'}
      />
      <div className="pt-3 max-w-6xl w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayedProject.map(p => {
            return (
              <div
                key={p.projectName}
                className={classNames(
                  'h-74 rounded-lg overflow-clip relative group',
                  'shadow-lg hover:shadow-2xl p-2 '
                )}
              >
                <img
                  src={p.screenshot}
                  className="h-full w-full object-cover object-center"
                />
                <div className="opacity-100 absolute top-0 left-0 w-full h-full bg-black/50 group-hover:bg-black/20"></div>
                <div
                  className={classNames(
                    'block absolute bottom-0 left-0',
                    'p-8 transform-gpu duration-150 z-10 text-white w-full h-full',
                    'flex flex-col justify-end group-hover:opacity-0'
                  )}
                >
                  <div className="text-xl font-bold md:text-2xl">
                    {p.projectName}
                  </div>
                  <div className="block text-xs md:text-md pt-4">
                    {p.description}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        {/* <div className="w-full pt-9 flex justify-center">
          <button
            className="border-2 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded inline-flex items-center"
            onClick={() => setShowAll(prev => !prev)}
          >
            Show {showAll ? 'Featured' : 'All'} Project
          </button>
        </div> */}
        {/* <ProjectSlider projects={displayedProject} /> */}
      </div>
    </section>
  )
}

export default ProjectSection
