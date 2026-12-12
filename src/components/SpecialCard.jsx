import { Link } from 'react-router-dom'

function SpecialCard({ special }) {
  const { name, description, price, image, imageAlt } = special

  return (
    <article className="special-card">
      <figure className="dish-image">
        <img
          src={image}
          width="1060"
          height="760"
          alt={imageAlt}
          loading="lazy"
        />
      </figure>
      <div className="special-card-heading">
        <h3 className="card-title">{name}</h3>
        <p className="highlight-text">{price}</p>
      </div>
      <p className="paragraph-text">{description}</p>
      <Link className="text-link highlight-text" to="/order-online">
        Order a delivery
      </Link>
    </article>
  )
}

export default SpecialCard
