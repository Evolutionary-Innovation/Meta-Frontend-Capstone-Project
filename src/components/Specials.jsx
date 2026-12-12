import { Link } from 'react-router-dom'
import SpecialCard from './SpecialCard.jsx'
import specials from '../data/specials.js'

function Specials() {
  return (
    <section
      className="specials-section"
      aria-labelledby="specials-title"
      id="specials"
    >
      <div className="container">
        <div className="section-heading">
          <h2 className="section-title" id="specials-title">
            This week’s specials!
          </h2>
          <Link className="button-link button-secondary" to="/menu">
            Online Menu
          </Link>
        </div>
        <ul className="specials-grid">
          {specials.map((special) => (
            <li key={special.id}>
              <SpecialCard special={special} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Specials
