import { Link } from 'react-router-dom'
import heroImage from '../assets/little-lemon/hero.webp'

function CallToAction() {
  return (
    <section className="hero-section" aria-labelledby="hero-title" id="home">
      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="hero-heading">
            <h1 id="hero-title">Little Lemon</h1>
            <p className="hero-location sub-title">Chicago</p>
          </div>
          <p className="lead-text">
            We are a family owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist.
          </p>
          <Link className="button-link button-primary" to="/reservations">
            Reserve a Table
          </Link>
        </div>
        <figure className="hero-image">
          <img
            src={heroImage}
            width="900"
            height="900"
            alt="Chef presenting Mediterranean appetizers"
          />
        </figure>
      </div>
    </section>
  )
}

export default CallToAction
