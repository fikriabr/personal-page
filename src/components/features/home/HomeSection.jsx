import classNames from 'classnames'
import Typewriter from 'typewriter-effect'
import { TYPEWRITER_STEPS } from './typeWriterContent'
import { buildTypewriter } from './utils'
import { profileLink } from './profileLink'

/**
 * @typedef {object} HomeSectionProps
 * @property {string} [className] - Additional CSS classes applied to the outermost <section> element.
 */

/**
 * HomeSection Component
 *
 * This component serves as the homepage or primary hero section of the website.
 * It displays the user's name and a dynamic bio using a Typewriter effect.
 *
 * Core Responsibilities:
 * 1. Set up the full-screen layout (h-screen, w-full).
 * 2. Display the static header (name).
 * 3. Render the dynamic typing effect using Typewriter, initializing it with predefined steps (TYPEWRITER_STEPS).
 * 4. Provide a subtle gradient background visual element.
 *
 * @param {HomeSectionProps} props - The properties passed to the component.
 * @returns {JSX.Element} An HTML <section> element containing the home content.
 */

const HomeSection = ({ className }) => {
  return (
    <section
      id="home"
      className={classNames(
        className,
        'h-full min-h-screen w-screen flex flex-col items-center justify-center'
      )}
    >
      <div className="bg-radial/shorter from-transparent to-white dark:to-gray-900 w-screen h-screen absolute left-0 top-0 right-0"></div>
      <div className="container flex flex-col gap-8 items-center z-1">
        <div className="size-50 rounded-full border-4 border-lime-700 overflow-clip flex justify-center bg-gray-300">
          <img src="/assets/profile.webp" className="h-55 w-auto" />
        </div>
        <h1 className="text-2xl md:text-5xl font-thin mx-4">
          <span className="text-gray-900 dark:text-gray-200"> I am </span>
          <span className="font-semibold text-green-600 dark:text-green-400">
            Fikri Abdul Rahman
          </span>
        </h1>
        <div className="px-4 flex justify-center bg-neutral-200/30 dark:bg-gray-700 rounded-xl w-[calc(100vw-2rem)] md:max-w-2xl xl:max-w-3xl">
          <div className={classNames('px-4 py-2')}>
            <div
              className={classNames(
                'flex justify-center',
                'text-base md:text-3xl text-center font-thin',
                'text-gray-900 dark:text-neutral-300'
              )}
            >
              <Typewriter
                onInit={typewriter => {
                  buildTypewriter(typewriter, TYPEWRITER_STEPS)
                }}
                options={{
                  delay: 50,
                  deleteSpeed: 1,
                  loop: true,
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex gap-4 mt-4">
          {profileLink.map(profile => {
            return (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                className="border-2 border-gray-500 px-6 py-2 bg-white text-black rounded-md text-lg hover:bg-gray-200"
              >
                {profile.name}
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default HomeSection
