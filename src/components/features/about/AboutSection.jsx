import { aboutData } from './aboutData'
import SectionHeader from '@/components/ui/SectionHeader'
import SkillCard from '@/components/ui/SkillCard'

/**
 * AboutSection Component
 *
 * The main component representing the "About Me" section of a portfolio or website.
 * This component is responsible for:
 * 1. Importing content data from the external aboutData.js file.
 * 2. Managing the main layout and Tailwind CSS styling for the section.
 * 3. Utilizing modular sub-components like SectionHeader and SkillCard.
 *
 * @returns {JSX.Element} An HTML5 <section> element containing the entire 'About Me' content.
 */

const AboutSection = () => {
  const {
    sectionTag,
    sectionTitle,
    mainDescription,
    subSectionTitle,
    skills,
    footerQuote,
  } = aboutData

  return (
    <section
      id="about"
      className="w-screen h-full min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 py-16 px-4"
    >
      <div className="container max-w-6xl">
        <SectionHeader sectionTag={sectionTag} sectionTitle={sectionTitle} />

        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-3xl p-8 md:p-12 border border-neutral-200 dark:border-gray-700">
          <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
            <span dangerouslySetInnerHTML={{ __html: mainDescription }} />
          </p>

          <h2 className="text-xl md:text-2xl font-bold text-green-600 dark:text-green-400 mb-6 border-b border-indigo-100 dark:border-green-700 pb-2">
            {subSectionTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => {
              return (
                <SkillCard
                  key={index}
                  icon={skill.icon}
                  title={skill.title}
                  description={skill.description}
                />
              )
            })}
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-md font-medium text-gray-600 dark:text-gray-400">
            <span dangerouslySetInnerHTML={{ __html: footerQuote }}></span>
          </p>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
