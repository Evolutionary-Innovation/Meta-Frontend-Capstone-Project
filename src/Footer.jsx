import logo from './assets/little-lemon/logo.svg'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <a className="footer-logo" href="#" aria-label="Little Lemon home">
          <img src={logo} alt="Little Lemon logo" />
        </a>

        <nav aria-label="Footer navigation">
          <h2>Doormat Navigation</h2>
          <ul>
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Menu</a>
            </li>
            <li>
              <a href="#">Reservations</a>
            </li>
            <li>
              <a href="#">Order Online</a>
            </li>
            <li>
              <a href="#">Login</a>
            </li>
          </ul>
        </nav>

        <section aria-labelledby="contact-title">
          <h2 id="contact-title">Contact</h2>
          <address>
            <p>Address</p>
            <p>Phone number</p>
            <p>Email</p>
          </address>
        </section>

        <section aria-labelledby="social-title">
          <h2 id="social-title">Social Media Links</h2>
          <ul>
            <li>
              <a href="#">Social media link</a>
            </li>
          </ul>
        </section>
      </div>
    </footer>
  )
}

export default Footer
