import { createContext } from 'react'

/**
 * @typedef {Object} MenuContextType
 * @property {boolean} isOpen
 * @property {() => void} toggle
 * @property {() => void} open
 * @property {() => void} close
 */

/** @type {import("react").Context<MenuContextType | null>} */
export const MenuContext = createContext(null)
