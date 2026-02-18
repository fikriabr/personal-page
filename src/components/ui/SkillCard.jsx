import React from 'react'

/**
 * @typedef {object} SkillCardProps
 * @property {SVGSVGElement} icon - The SVG Element icon representing the skill icon.
 * @property {string} title - The main title of the skill (e.g., "Frontend Performance").
 * @property {string} description - A brief description of the expertise.
 */

/**
 * SkillCard Component
 *
 * This component is used to display a single core skill point or strength.
 * It is designed to be reusable and visually appealing with a clear hover effect.
 *
 * @param {SkillCardProps} props - The properties passed to the component.
 * @returns {JSX.Element} A div element containing the skill details.
 */
const SkillCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="group flex items-start gap-4 p-4 rounded-xl bg-blue-100/60 dark:bg-gray-700/70 transition duration-300 hover:shadow-md">
      <div className="hidden sm:block shrink-0 text-3xl text-blue-400 group-hover:text-blue-600 dark:group-hover:text-blue-200 transition-all duration-200">
        <Icon className="w-12 h-12 " />
      </div>
      <div>
        <h3 className="flex flex-col gap-2 items-center sm:items-start text-lg md:text-xl font-semibold text-gray-900 dark:text-white">
          <Icon className="w-6 h-6 sm:hidden text-blue-400" />
          {title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 text-center md:text-left">
          <span dangerouslySetInnerHTML={{ __html: description }} />
        </p>
      </div>
    </div>
  )
}

export default SkillCard
