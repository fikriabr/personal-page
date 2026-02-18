import classNames from 'classnames'
import React from 'react'
import ProjectSlider from './ProjectSlider'

/**
 * @typedef {object} ProjectsProp
 * @property {string} projectName
 * @property {string} description
 * @property {string} techStack
 * @property {string} screenshot
 */

/**
 * @typedef {object} ExperienceCardProps
 * @property {string} year - The time period or year(s) of the experience.
 * @property {string} company - The name of the company or organization.
 * @property {string} jobTitle - The title of the role or position held.
 * @property {string} description - A detailed description of the responsibilities and achievements.
 * @property {ProjectsProp[]} projects - List of project
 * @property
 */

/**
 * ExperienceCard component displays a single work or educational experience
 * in a card format, including the year, company, job title, description,
 * and a list of technologies used.
 *
 * @param {ExperienceCardProps} props - The component's props.
 * @returns {JSX.Element} The rendered ExperienceCard component.
 */

const ExperienceCard = ({ year, company, jobTitle, description, projects }) => {
  return (
    <div className="relative group pb-8 pl-0">
      {/* Card Content */}
      <div
        className={classNames(
          'bg-white dark:bg-gray-800 shadow-lg rounded-3xl p-6 md:p-12 border border-neutral-200 dark:border-gray-700',
          'transition-shadow duration-300 border border-gray-200 dark:ring-indigo-900 ml-0'
        )}
      >
        <p className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
          {year}
        </p>

        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
          {jobTitle}
        </h3>

        <p className="text-md font-semibold text-indigo-700 dark:text-indigo-300 mb-3">
          {company}
        </p>

        <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
          {description}
        </p>
        {/* <div className="mt-4">
          <span className="text-sm font-normal text-gray-900 dark:text-white mr-2 block sm:inline pb-3">
            Projects:
          </span>
          <div className="pt-3">
            <ProjectSlider projects={projects} />
          </div>
        </div> */}
      </div>
    </div>
  )
}

export default ExperienceCard
