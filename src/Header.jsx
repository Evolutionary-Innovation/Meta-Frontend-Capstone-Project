import logo from './assets/little-lemon/logo.svg'

function Header() {
  return (
    <header>
      <a href="#" aria-label="Little Lemon home">
        <img src={logo} alt="Little Lemon logo" />
      </a>
    </header>
  )
}

export default Header
