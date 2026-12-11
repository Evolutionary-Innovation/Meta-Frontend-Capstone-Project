function Main() {
  return (
    <main>
      <section className="hero-section" aria-labelledby="hero-title" id="home">
        <div className="container hero-layout">
          <div className="hero-copy">
            <h1 id="hero-title">Little Lemon</h1>
            <p className="hero-location">Chicago</p>
            <p>
              We are a family owned Mediterranean restaurant, focused on
              traditional recipes served with a modern twist.
            </p>
            <a className="button-link" href="#">
              Reserve a Table
            </a>
          </div>
          <figure className="image-placeholder hero-image">
            <figcaption>Restaurant image placeholder</figcaption>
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
            <h2 id="specials-title">This week’s specials!</h2>
            <a className="button-link" href="#">
              Online Menu
            </a>
          </div>
          <ul className="specials-grid">
          <li>
            <article className="special-card">
              <figure className="image-placeholder dish-image">
                <figcaption>Greek salad image placeholder</figcaption>
              </figure>
              <h3>Greek salad</h3>
              <p>
                The famous greek salad of crispy lettuce, peppers, olives and
                our Chicago style feta cheese, garnished with crunchy garlic and
                rosemary croutons.
              </p>
              <p className="special-price">$12.99</p>
              <a className="text-link" href="#">
                Order a delivery
              </a>
            </article>
          </li>
          <li>
            <article className="special-card">
              <figure className="image-placeholder dish-image">
                <figcaption>Bruschetta image placeholder</figcaption>
              </figure>
              <h3>Bruschetta</h3>
              <p>
                Our Bruschetta is made from grilled bread that has been smeared
                with garlic and seasoned with salt and olive oil.
              </p>
              <p className="special-price">$5.99</p>
              <a className="text-link" href="#">
                Order a delivery
              </a>
            </article>
          </li>
          <li>
            <article className="special-card">
              <figure className="image-placeholder dish-image">
                <figcaption>Lemon dessert image placeholder</figcaption>
              </figure>
              <h3>Lemon Dessert</h3>
              <p>
                This comes straight from grandma’s recipe book, every last
                ingredient has been sourced and is as authentic as can be
                imagined.
              </p>
              <p className="special-price">$5.00</p>
              <a className="text-link" href="#">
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
          <h2 id="testimonials-title">Testimonials</h2>
          <ul className="testimonial-grid">
            {[1, 2, 3, 4].map((review) => (
              <li key={review}>
                <article className="testimonial-card">
                  <p>Rating placeholder</p>
                  <p>Name placeholder</p>
                  <blockquote>
                    <p>Review placeholder</p>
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
            <h2 id="about-title">Little Lemon</h2>
            <h3>Chicago</h3>
            <p>
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do
              amet sint. Velit officia consequat duis enim velit mollit.
              Exercitation veniam consequat sunt nostrud amet.
            </p>
            <p>
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do
              amet sint. Velit officia consequat duis enim velit mollit.
            </p>
          </div>
          <div className="about-images">
            <figure className="image-placeholder about-image">
              <figcaption>About image placeholder one</figcaption>
            </figure>
            <figure className="image-placeholder about-image">
              <figcaption>About image placeholder two</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Main
