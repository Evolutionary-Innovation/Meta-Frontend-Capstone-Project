import TestimonialCard from './TestimonialCard.jsx'
import testimonials from '../data/testimonials.js'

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
          {testimonials.map((testimonial) => (
            <li key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default CustomersSay
