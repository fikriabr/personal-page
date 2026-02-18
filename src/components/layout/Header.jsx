import { Bars2Icon, XMarkIcon } from '@heroicons/react/24/outline'
import classNames from 'classnames'
import { useCallback, useState } from 'react'
import { useMediaQuery } from 'react-responsive'
import navbarData from './sidebarData'
import { useMenu } from '@/hooks/useMenu'
import Logo from '../icons/Logo'
import NavigationList from '@/components/ui/NavigationList'

const Header = () => {
  const { sideTitle, listMenu } = navbarData

  const [curMenu, setCurMenu] = useState(listMenu[0])
  const { toggle, isOpen } = useMenu()

  const isDesktopOrLaptop = useMediaQuery({
    query: '(min-width: 1224px)',
  })

  const headerClasses = classNames(
    'fixed top-0 left-0 right-0 line-b inset-x-0 z-20 mr-[calc(100%-100vw)]',
    'flex h-14 items-center justify-between bg-white text-black after:-bottom-px',
    'dark:bg-gray-900 dark:text-white',
    'border-b-1 border-b-gray-200 dark:border-b-gray-700'
  )

  const listMenuClasses = classNames(
    'p-3.5 py-1.5 rounded-full text-sm font-normal w-full',
    'flex items-center gap-2 justify-end'
  )

  const doSetActiveMenu = useCallback(menu => {
    setCurMenu(menu)
  }, [])

  const MenuIcon = isOpen ? XMarkIcon : Bars2Icon

  return (
    <header className={headerClasses}>
      <div className="flex container mx-auto max-w-6xl">
        <div className="flex items-center">
          {!isDesktopOrLaptop && (
            <a className="py-2 items-center pl-4 pr-2" onClick={toggle}>
              <MenuIcon
                width={24}
                height={24}
                className="text-gray-900 dark:text-neutral-200"
              />
            </a>
          )}

          <a className={classNames('flex items-center gap-2 w-max')}>
            <span className="p-2 bg-green-200 dark:bg-lime-600 dark:text-gray-200 rounded-md font-bold">
              FAR
            </span>
            <span
              className={classNames(
                'hidden md:block font-semibold text-lg md:text-2xl text-green-800 dark:text-gray-200'
              )}
            >
              {sideTitle.title}
            </span>
          </a>
        </div>
        <div
          className={classNames('flex justify-end items-center flex-3', {
            hidden: !isDesktopOrLaptop,
          })}
        >
          <ul className="list-none flex gap-1 flex-wrap">
            {listMenu.map((menu, keyIndex) => {
              return (
                <NavigationList
                  key={keyIndex}
                  classes={classNames(listMenuClasses, {
                    'hover:bg-gray-200 dark:text-neutral-400 dark:hover:bg-gray-700 dark:hover:text-neutral-200':
                      menu.title !== curMenu.title,
                    'bg-gray-200 text-neutral-600 dark:bg-gray-700 dark:text-neutral-200':
                      menu.title === curMenu.title,
                  })}
                  menu={menu}
                  doSetActiveMenu={doSetActiveMenu}
                />
              )
            })}
          </ul>
        </div>
      </div>
    </header>
  )
}

export default Header
