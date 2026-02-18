/**
 * @typedef {object} SectionHeaderProps
 * @property {string} sectionTag - The tag with small size for the section header.
 * @property {string} sectionTitle - The section title.
 */

/**
 * SectionHeader Component
 *
 * This component is used to display the section header that contain section tag and section title
 *
 * @param {SectionHeaderProps} props - The properties passed to the component.
 * @returns {JSX.Element} A div element containing the header of section.
 */
const SectionHeader = ({ sectionTag, sectionTitle }) => {
  return (
    <div className="text-center mb-8">
      <h2 className="inline-block text-xs md:text-sm font-semibold uppercase tracking-widest text-green-600 dark:text-green-400 mb-2">
        {sectionTag}
      </h2>
      <p className="text-3xl md:text-4xl font-semibold text-gray-900 dark:text-white leading-tight">
        <span dangerouslySetInnerHTML={{ __html: sectionTitle }}></span>
      </p>
    </div>
  )
}

export default SectionHeader
