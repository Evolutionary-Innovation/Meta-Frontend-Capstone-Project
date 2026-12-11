import { Link } from 'react-router-dom'
import { navigationItems } from './navigation.js'

function Nav() {
  return (
    <nav aria-label="Main navigation">
      <ul>
        {navigationItems.map(({ label, to }) => (
          <li key={to}>
            <Link to={to}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Nav
