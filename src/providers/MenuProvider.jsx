import { useState } from 'react'
import { MenuContext } from '../contexts/MenuContext'

export const MenuProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false)

  const toggle = () => setIsOpen(prev => !prev)
  const open = () => setIsOpen(true)
  const close = () => setIsOpen(false)

  return (
    <MenuContext.Provider
      value={{
        isOpen,
        open,
        close,
        toggle,
      }}
    >
      {children}
    </MenuContext.Provider>
  )
}
