import { Link } from 'react-router-dom'
import logo from './assets/little-lemon/logo.svg'

function Header() {
  return (
    <header>
      <Link to="/" aria-label="Little Lemon home">
        <img src={logo} alt="Little Lemon logo" />
      </Link>
    </header>
  )
}

export default Header
