function PlaceholderPage({ title }) {
  return (
    <main>
      <section className="about-section" aria-labelledby="page-title">
        <div className="container">
          <h1 className="display-title" id="page-title">
            {title}
          </h1>
          <p className="paragraph-text">This page is coming soon.</p>
        </div>
      </section>
    </main>
  )
}

export function About() {
  return <PlaceholderPage title="About" />
}

export function Menu() {
  return <PlaceholderPage title="Menu" />
}

export function BookingPage() {
  return <PlaceholderPage title="Reservations" />
}

export function OrderOnline() {
  return <PlaceholderPage title="Order Online" />
}

export function Login() {
  return <PlaceholderPage title="Login" />
}
