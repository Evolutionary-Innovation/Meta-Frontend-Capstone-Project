function Main() {
  return (
    <main>
      <section aria-labelledby="hero-title" id="home">
        <h1 id="hero-title">Little Lemon</h1>
        <p>Chicago</p>
        <p>
          We are a family owned Mediterranean restaurant, focused on traditional
          recipes served with a modern twist.
        </p>
        <a href="#">Reserve a Table</a>
        <figure>
          <figcaption>Restaurant image placeholder</figcaption>
        </figure>
      </section>

      <section aria-labelledby="specials-title" id="specials">
        <h2 id="specials-title">This week’s specials!</h2>
        <a href="#">Online Menu</a>
        <ul>
          <li>
            <article>
              <figure>
                <figcaption>Greek salad image placeholder</figcaption>
              </figure>
              <h3>Greek salad</h3>
              <p>
                The famous greek salad of crispy lettuce, peppers, olives and
                our Chicago style feta cheese, garnished with crunchy garlic and
                rosemary croutons.
              </p>
              <p>$12.99</p>
              <a href="#">Order a delivery</a>
            </article>
          </li>
          <li>
            <article>
              <figure>
                <figcaption>Bruschetta image placeholder</figcaption>
              </figure>
              <h3>Bruschetta</h3>
              <p>
                Our Bruschetta is made from grilled bread that has been smeared
                with garlic and seasoned with salt and olive oil.
              </p>
              <p>$5.99</p>
              <a href="#">Order a delivery</a>
            </article>
          </li>
          <li>
            <article>
              <figure>
                <figcaption>Lemon dessert image placeholder</figcaption>
              </figure>
              <h3>Lemon Dessert</h3>
              <p>
                This comes straight from grandma’s recipe book, every last
                ingredient has been sourced and is as authentic as can be
                imagined.
              </p>
              <p>$5.00</p>
              <a href="#">Order a delivery</a>
            </article>
          </li>
        </ul>
      </section>

      <section aria-labelledby="testimonials-title" id="testimonials">
        <h2 id="testimonials-title">Testimonials</h2>
        {[1, 2, 3, 4].map((review) => (
          <article key={review}>
            <p>Rating placeholder</p>
            <p>Name placeholder</p>
            <blockquote>
              <p>Review placeholder</p>
            </blockquote>
          </article>
        ))}
      </section>

      <section aria-labelledby="about-title" id="about">
        <h2 id="about-title">Little Lemon</h2>
        <h3>Chicago</h3>
        <p>
          Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
          sint. Velit officia consequat duis enim velit mollit. Exercitation
          veniam consequat sunt nostrud amet.
        </p>
        <p>
          Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
          sint. Velit officia consequat duis enim velit mollit.
        </p>
        <figure>
          <figcaption>About image placeholder one</figcaption>
        </figure>
        <figure>
          <figcaption>About image placeholder two</figcaption>
        </figure>
      </section>
    </main>
  )
}

export default Main
