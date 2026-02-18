import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import classNames from 'classnames'
import React, { useState } from 'react'
import { Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-cards'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

/**
 * @typedef {object} ProjectsProp
 * @property {string} projectName
 * @property {string} description
 * @property {string} techStack
 * @property {string} screenshot
 */

/**
 * @typedef {object} ProjectSliderProps
 * @property {string} classes - string of classes
 * @property {ProjectsProp[]} projects - List of project
 * @property
 */

/**
 * ProjectSlider component displays a slider of projects
 *
 * @param {ProjectSliderProps} props - The component's props.
 * @returns {JSX.Element} The rendered ProjectSlider component.
 */

const ProjectSlider = ({ classes, projects }) => {
  const bordererClass = classNames(
    classes,
    'relative group lg:px-0 flex justify-between separator items-center h-[300px]'
  )
  const navItemClasses = classNames(
    'absolute flex p-3 rounded-full z-100 cursor-pointer hidden md:block'
  )

  /**
   * The prev Element
   * @type {[HTMLElement | null, React.Dispatch<React.SetStateAction<HTMLElement | null>>]}
   */
  const [prevEl, setPrevEl] = useState(null)

  /**
   * The next Element
   * @type {[HTMLElement | null, React.Dispatch<React.SetStateAction<HTMLElement | null>>]}
   */
  const [nextEl, setNextEl] = useState(null)

  return (
    <div className={bordererClass}>
      <button
        className={classNames(navItemClasses, 'left-0 md:-ml-11')}
        ref={node => setPrevEl(node)}
        aria-label="prev"
      >
        <ArrowLeftIcon
          className="text-black dark:text-gray-200"
          width={24}
          height={24}
        />
      </button>
      <Swiper
        enabled={true}
        effect="fade"
        className="h-full"
        slidesPerView={1}
        spaceBetween={30}
        modules={[Navigation, Pagination]}
        speed={800}
        loop={true}
        pagination={true}
        navigation={{
          prevEl,
          nextEl,
          disabledClass: 'disabled group-hover:!opacity-0 !cursor-default',
        }}
        breakpoints={{
          640: { slidesPerView: 1.5 },
          768: { slidesPerView: 2.2 },
          1024: { slidesPerView: 2 },
        }}
      >
        {projects.map((project, _index) => {
          return (
            <SwiperSlide key={_index} className="flex pb-5">
              <div className="bg-white dark:bg-emerald-950/20 border border-neutral-200 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden h-full!">
                {/* 1. The Image/Placeholder Section */}
                {/* <div className="w-full h-32 object-cover rounded-t-xl bg-gray-800 dark:bg-gray-900 flex justify-center items-center group/banner-1 blur-sm hover:blur-xs duration-300 transition-all">
                  <CodeBracketIcon className="w-12 h-12 dark:text-gray-500" />
                </div> */}

                {/* 2. Content Section */}
                <div className="p-5 flex flex-col grow justify-center">
                  <h4 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-2 leading-tight">
                    {project.projectName}
                  </h4>

                  <p className="text-gray-600 dark:text-gray-200 text-sm mb-4 line-clamp-3">
                    {project.description ||
                      'Internal enterprise application developed to streamline workflow efficiency and data management.'}
                  </p>

                  {/* 3. Tech Tags at bottom */}
                  <div className="pt-2 flex flex-wrap">
                    <span className="text-sm text-gray-600 dark:text-gray-200">
                      Tech Stacks:
                    </span>

                    <TechStack tags={project.techStack} />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          )
        })}
      </Swiper>
      <button
        className={classNames(navItemClasses, 'right-0 md:-mr-11')}
        ref={node => setNextEl(node)}
        role={'button'}
        aria-label="next"
      >
        <ArrowRightIcon
          className="text-black dark:text-gray-200"
          width={24}
          height={24}
        />
      </button>
    </div>
  )
}

/**
 * @typedef {object} TechStackProp
 * @property {string} tags
 */

/**
 * TechStack component displays a tags of tech stacks
 *
 * @param {TechStackProp} props - The component's props.
 * @returns {JSX.Element} The rendered TechStack component.
 */
const TechStack = ({ tags }) => {
  const allTags = tags.split(',').map(t => t.trim())

  return (
    <div className="mt-auto pt-2 border-t border-gray-100 dark:border-gray-700 w-full">
      <div className="flex flex-wrap gap-1.5 transition-all duration-300 mb-4">
        {allTags.map((tech, idx) => (
          <span
            key={idx}
            className={classNames(
              'px-2 py-0.5 bg-blue-50 text-blue-600 dark:bg-blue-900 dark:text-blue-200 text-[10px]',
              'rounded-full font-semibold border border-blue-100 dark:border-blue-800'
            )}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}

export default ProjectSlider
