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

function CustomersSay() {
  return (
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
                  <span
                    className="testimonial-stars"
                    aria-label="5 out of 5 stars"
                  >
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
  )
}

export default CustomersSay
