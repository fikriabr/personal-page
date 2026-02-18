import classNames from 'classnames'

const NavigationList = ({ menu, doSetActiveMenu, classes }) => {
  return (
    <li className="flex">
      <a
        className={classNames(classes)}
        href={menu.href}
        onClick={() => doSetActiveMenu(menu)}
      >
        {menu.icon && <menu.icon width={16} height={16} />}
        {menu.title}
      </a>
    </li>
  )
}

export default NavigationList
