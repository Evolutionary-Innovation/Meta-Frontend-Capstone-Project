import aboutImageOne from '../assets/little-lemon/about-owners-a.webp'
import aboutImageTwo from '../assets/little-lemon/about-owners-b.webp'

function Chicago() {
  return (
    <section
      className="about-section"
      aria-labelledby="about-title"
      id="about"
    >
      <div className="container about-layout">
        <div className="about-copy">
          <div className="about-heading">
            <h2 className="display-title" id="about-title">
              Little Lemon
            </h2>
            <h3 className="sub-title">Chicago</h3>
          </div>
          <p className="paragraph-text">
            Little Lemon is a charming neighbourhood bistro that serves simple
            food and classic cocktails in a lively, but casual environment. The
            restaurant features a locally sourced menu with daily specials.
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
  )
}

export default Chicago
