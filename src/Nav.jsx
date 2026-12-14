import { NavLink } from 'react-router-dom'
import { navigationItems } from './navigation.js'

function Nav() {
  return (
    <nav aria-label="Main navigation">
      <ul>
        {navigationItems.map(({ label, to }) => (
          <li key={to}>
            <NavLink
              className={({ isActive }) =>
                isActive ? 'nav-link--active' : undefined
              }
              end
              to={to}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Nav
