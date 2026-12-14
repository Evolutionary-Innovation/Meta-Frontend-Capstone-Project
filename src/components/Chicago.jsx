import aboutImageOne from '../assets/little-lemon/mario-and-adrian-a-flipped.jpg'
import aboutImageTwo from '../assets/little-lemon/restaurant.jpg'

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
              width="8660"
              height="5773"
              alt="Two chefs preparing a meal in a restaurant kitchen"
              loading="lazy"
            />
          </figure>
          <figure className="about-image about-image-two">
            <img
              src={aboutImageTwo}
              width="1387"
              height="925"
              alt="Open-air restaurant dining area with wooden tables and a large tree"
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}

export default Chicago
