function TestimonialCard({ testimonial }) {
  const { name, handle, quote, rating } = testimonial
  const stars = '★'.repeat(rating)

  return (
    <article className="testimonial-card">
      <div className="testimonial-rating">
        <span>Rating</span>
        <span
          className="testimonial-stars"
          role="img"
          aria-label={`${rating} out of 5 stars`}
        >
          <span className="testimonial-stars-text" aria-hidden="true">
            {stars}
          </span>
          <span className="testimonial-stars-visual" aria-hidden="true">
            {Array.from({ length: rating }, (_, index) => (
              <svg
                className="testimonial-star"
                key={index}
                viewBox="0 0 16 16"
                focusable="false"
              >
                <path d="M8 0.8 10.1 5.2 15 5.9 11.4 9.3 12.2 14.2 8 11.8 3.8 14.2 4.6 9.3 1 5.9 5.9 5.2Z" />
              </svg>
            ))}
          </span>
        </span>
      </div>
      <div className="reviewer">
        <span
          className="reviewer-avatar"
          aria-hidden="true"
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
  )
}

export default TestimonialCard
