import classNames from 'classnames'
import { useState } from 'react'
import { useMediaQuery } from 'react-responsive'
import navbarData from './sidebarData'
import { useMenu } from '@/hooks/useMenu'

const Sidebar = () => {
  const { listMenu } = navbarData

  const [curMenu, setCurMenu] = useState(listMenu[0])
  const { toggle, isOpen } = useMenu()

  const isDesktopOrLaptop = useMediaQuery({
    query: '(min-width: 1224px)',
  })

  const sideClasses = classNames(
    'fixed top-0 left-0 bottom-0 transition-transform bg-white dark:bg-gray-800 z-19',
    'border-r-1 border-r-gray-200 dark:border-r-gray-700',
    {
      '-translate-x-full': !isOpen || isDesktopOrLaptop,
      'w-[240px]': isOpen,
    }
  )

  return (
    <>
      <div
        onClick={toggle}
        className={classNames(
          'fixed inset-x-0 top-0 bottom-0 bg-gray-300/20 dark:bg-gray-900/20',
          'ease-in backdrop-blur-xs z-18',
          { hidden: !isOpen }
        )}
      />
      <aside className={sideClasses}>
        <div className="flex flex-col h-full">
          <div className="block h-20" />
          <div className="flex flex-col items-center px-2 flex-3">
            <ul className="list-none flex flex-col gap-y-1 flex-wrap w-full">
              {listMenu.map((menu, keyIndex) => {
                return (
                  <li key={keyIndex} className="flex">
                    <a
                      className={classNames(
                        'p-3 py-2 rounded-md text-sm font-normal w-full',
                        'flex items-center gap-2 text-neutral-700 dark:text-gray-300',
                        {
                          'bg-white dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700':
                            menu.title !== curMenu.title,
                          'bg-gray-300 dark:bg-gray-700':
                            menu.title === curMenu.title,
                        }
                      )}
                      href={menu.href}
                      onClick={() => {
                        setCurMenu(menu)
                        toggle()
                      }}
                    >
                      {menu.icon && (
                        <menu.icon
                          width={24}
                          height={24}
                          className="text-neutral-700 dark:text-gray-300"
                        />
                      )}
                      {menu.title}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
