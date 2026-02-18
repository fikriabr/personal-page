/**
 * @typedef {'all' | 'full' | 'partial' | 'none'} DeleteStrategy
 */

/**
 * @typedef TypewriterStep
 * @property {string} html
 * @property {number} [pause]
 * @property {DeleteStrategy} delete
 * @property {number} [keepChars]
 */

/** @type {TypewriterStep[]} */
export const TYPEWRITER_STEPS = [
  {
    html: 'A <span class="font-light dark:text-lime-300 text-blue-500">Senior Software Engineer</span>.',
    pause: 700,
    delete: 'partial',
    keepChars: 2,
  },
  {
    html: '<span class="font-light text-blue-500 dark:text-lime-400">Frontend</span> <span class="font-light text-orange-500">Engineer</span>.',
    pause: 700,
    delete: 'full',
  },
  {
    html: '<span class="font-light text-blue-500 dark:text-lime-400">Fullstack</span> <span class="font-light text-orange-500">Engineer</span>.',
    pause: 900,
    delete: 'all',
  },
  {
    html: 'I build <span class="font-light text-blue-500 dark:text-lime-400">digital products</span>. ',
    pause: 700,
    delete: 'full',
  },
  {
    html: 'I love exploring new technologies.',
    pause: 700,
    delete: 'full',
  },
  {
    html: 'I build. <span class="font-light text-blue-500 dark:text-lime-400">I learn.</span> <span class="font-light text-orange-500">I iterate.</span>',
    pause: 700,
    delete: 'none',
  },
]
