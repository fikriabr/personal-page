/**
 * Get text length from html string
 * 
 * @param {string} html 
 * @returns {number}
 */
export const textLengthHelper = (html) => {
  if (typeof window === 'undefined') return 0

  const el = document.createElement('div')
  el.innerHTML = html

  return el.textContent?.length ?? 0
}

/**
 * @typedef {import('./typeWriterContent').TypewriterStep} TypewriterStep
 */

/**
 * Build typewriter sequence from declarative steps
 * 
 * @param {import('typewriter-effect').TypewriterClass} typewriter
 * @param {TypewriterStep[]} steps 
 */
export const buildTypewriter = (typewriter, steps) => {
  typewriter.pauseFor(300)

  let stepHtml = ''
  steps.forEach((step, index) => {
    if (index > 0 && steps[index - 1].delete === 'none') {
      stepHtml += step.html
    } else {
      stepHtml = step.html
    }
    const length = textLengthHelper(stepHtml)
    typewriter.typeString(step.html)
    typewriter.pauseFor(step.pause ?? 500)

    deleteStrategies[step.delete]?.({
      typewriter,
      length,
      keepChars: step.keepChars,
    })
  })

  typewriter.start()
}

/**
 * @typedef DeleteContext
 * @property {import('typewriter-effect/dist/core').default} typewriter
 * @property {number} [length]
 * @property {number} [keepChars]
 */

/** @type {Record<string, (ctx: DeleteContext) => void>} */
const deleteStrategies = {
  all: ({ typewriter }) => {
    typewriter.deleteAll()
  },

  full: ({ typewriter, length }) => {
    typewriter.deleteChars(length)
  },

  partial: ({ typewriter, length, keepChars = 0 }) => {
    typewriter.deleteChars(
      Math.max(length - keepChars, 0)
    )
  },
}