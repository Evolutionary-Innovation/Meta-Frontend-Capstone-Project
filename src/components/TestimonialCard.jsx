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
          {stars}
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
  )
}

export default TestimonialCard
