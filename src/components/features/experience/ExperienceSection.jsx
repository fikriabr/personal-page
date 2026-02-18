import { experienceData } from './experienceData'
import SectionHeader from '@/components/ui/SectionHeader'
import ExperienceCard from '@/components/ui/ExperienceCard'

/**
 * ExperienceSection component renders a dedicated section for showcasing
 * professional work experience.
 *
 * It retrieves the experience data from the local 'experienceData' file
 * and maps over it to render an 'ExperienceCard' for each entry,
 * presenting them in a chronological layout.
 *
 * @returns {JSX.Element} The rendered ExperienceSection component, which includes
 * a SectionHeader and list of ExperienceCards.
 */

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="py-12 md:py-20 bg-gray-50 dark:bg-gray-900 antialiased px-4"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          sectionTag={'Work Experience'}
          sectionTitle={'Professional Career Path and Roles'}
        />
        {/* Timeline Container */}
        <div className="relative">
          {experienceData.map((exp, index) => (
            <ExperienceCard key={index} {...exp} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
