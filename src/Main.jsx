import heroImage from './assets/little-lemon/hero.webp'
import greekSaladImage from './assets/little-lemon/greek-salad.webp'
import bruschettaImage from './assets/little-lemon/bruschetta.webp'
import lemonDessertImage from './assets/little-lemon/lemon-dessert.webp'
import aboutImageOne from './assets/little-lemon/about-owners-a.webp'
import aboutImageTwo from './assets/little-lemon/about-owners-b.webp'

const testimonials = [
  {
    name: 'Jon Do',
    handle: 'Johnny_Utah',
    quote: 'We had such a great time celebrating my grandmothers bitthday!',
  },
  {
    name: 'Sara Lopez',
    handle: 'Sara72',
    quote: 'Seriously cannot stop thinking about the Turkish Mac n’ Cheese!!',
  },
  {
    name: 'Sara Lopez',
    handle: 'Sara72',
    quote: 'Best Feta Salad in town. Flawless everytime!',
  },
  {
    name: 'Sara Lopez',
    handle: 'Sara72',
    quote: 'Such a chilled out atmosphere - love it!',
  },
]

function Main() {
  return (
    <main>
      <section className="hero-section" aria-labelledby="hero-title" id="home">
        <div className="container hero-layout">
          <div className="hero-copy">
            <h1 id="hero-title">Little Lemon</h1>
            <p className="hero-location sub-title">Chicago</p>
            <p className="lead-text">
              We are a family owned Mediterranean restaurant, focused on
              traditional recipes served with a modern twist.
            </p>
            <a className="button-link button-primary" href="#">
              Reserve a Table
            </a>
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
            <a className="button-link button-secondary" href="#">
              Online Menu
            </a>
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
                  our Chicago style feta cheese, garnished with crunchy garlic
                  and rosemary croutons.
                </p>
                <a className="text-link highlight-text" href="#">
                  Order a delivery
                </a>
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
                  Our Bruschetta is made from grilled bread that has been
                  smeared with garlic and seasoned with salt and olive oil.
                </p>
                <a className="text-link highlight-text" href="#">
                  Order a delivery
                </a>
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
                <a className="text-link highlight-text" href="#">
                  Order a delivery
                </a>
              </article>
            </li>
          </ul>
        </div>
      </section>

      <section
        className="testimonials-section"
        aria-labelledby="testimonials-title"
        id="testimonials"
      >
        <div className="container">
          <h2 className="section-title" id="testimonials-title">
            Testimonials
          </h2>
          <ul className="testimonial-grid">
            {testimonials.map(({ name, handle, quote }) => (
              <li key={quote}>
                <article className="testimonial-card">
                  <div className="testimonial-rating">
                    <span>Rating</span>
                    <span className="testimonial-stars" aria-label="5 out of 5 stars">
                      ★★★★★
                    </span>
                  </div>
                  <div className="reviewer">
                    <span
                      className="reviewer-avatar"
                      aria-label="Reviewer avatar placeholder"
                      role="img"
                    />
                    <div className="reviewer-details">
                      <p className="reviewer-name">{name}</p>
                      <p className="reviewer-handle">{handle}</p>
                    </div>
                  </div>
                  <blockquote>
                    <p className="paragraph-text">{quote}</p>
                  </blockquote>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="about-section"
        aria-labelledby="about-title"
        id="about"
      >
        <div className="container about-layout">
          <div className="about-copy">
            <h2 className="display-title" id="about-title">
              Little Lemon
            </h2>
            <h3 className="sub-title">Chicago</h3>
            <p className="paragraph-text">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do
              amet sint. Velit officia consequat duis enim velit mollit.
              Exercitation veniam consequat sunt nostrud amet.
            </p>
            <p className="paragraph-text">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do
              amet sint. Velit officia consequat duis enim velit mollit.
            </p>
          </div>
          <div className="about-images">
            <figure className="about-image about-image-one">
              <img
                src={aboutImageOne}
                width="1000"
                height="1235"
                alt="Little Lemon chefs Mario and Adrian preparing a meal"
                loading="lazy"
              />
            </figure>
            <figure className="about-image about-image-two">
              <img
                src={aboutImageTwo}
                width="1000"
                height="1235"
                alt="Mario and Adrian working together in the restaurant kitchen"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Main
