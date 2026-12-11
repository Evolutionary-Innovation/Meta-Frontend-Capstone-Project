import { Link } from 'react-router-dom'
import greekSaladImage from '../assets/little-lemon/greek-salad.webp'
import bruschettaImage from '../assets/little-lemon/bruschetta.webp'
import lemonDessertImage from '../assets/little-lemon/lemon-dessert.webp'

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
          <li>
            <article className="special-card">
              <figure className="dish-image">
                <img
                  src={greekSaladImage}
                  width="1060"
                  height="760"
                  alt="Greek salad with tomatoes, cucumber, olives, and feta"
                  loading="lazy"
                />
              </figure>
              <div className="special-card-heading">
                <h3 className="card-title">Greek salad</h3>
                <p className="highlight-text">$12.99</p>
              </div>
              <p className="paragraph-text">
                The famous greek salad of crispy lettuce, peppers, olives and
                our Chicago style feta cheese, garnished with crunchy garlic and
                rosemary croutons.
              </p>
              <Link className="text-link highlight-text" to="/order-online">
                Order a delivery
              </Link>
            </article>
          </li>
          <li>
            <article className="special-card">
              <figure className="dish-image">
                <img
                  src={bruschettaImage}
                  width="760"
                  height="545"
                  alt="Bruschetta topped with tomatoes and herbs"
                  loading="lazy"
                />
              </figure>
              <div className="special-card-heading">
                <h3 className="card-title">Bruschetta</h3>
                <p className="highlight-text">$5.89</p>
              </div>
              <p className="paragraph-text">
                Our Bruschetta is made from grilled bread that has been smeared
                with garlic and seasoned with salt and olive oil.
              </p>
              <Link className="text-link highlight-text" to="/order-online">
                Order a delivery
              </Link>
            </article>
          </li>
          <li>
            <article className="special-card">
              <figure className="dish-image">
                <img
                  src={lemonDessertImage}
                  width="522"
                  height="375"
                  alt="Slice of lemon dessert with fresh lemons"
                  loading="lazy"
                />
              </figure>
              <div className="special-card-heading">
                <h3 className="card-title">Lemon Dessert</h3>
                <p className="highlight-text">$5.00</p>
              </div>
              <p className="paragraph-text">
                This comes straight from grandma’s recipe book, every last
                ingredient has been sourced and is as authentic as can be
                imagined.
              </p>
              <Link className="text-link highlight-text" to="/order-online">
                Order a delivery
              </Link>
            </article>
          </li>
        </ul>
      </div>
    </section>
  )
}

export default Specials
