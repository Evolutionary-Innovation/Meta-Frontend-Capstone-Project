const navigationItems = [
  'Home',
  'About',
  'Menu',
  'Reservations',
  'Order Online',
  'Login',
]

function Nav() {
  return (
    <nav aria-label="Main navigation">
      <ul>
        {navigationItems.map((item) => (
          <li key={item}>
            <a href="#">{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Nav
