import CallToAction from '../components/CallToAction.jsx'
import Specials from '../components/Specials.jsx'
import CustomersSay from '../components/CustomersSay.jsx'
import Chicago from '../components/Chicago.jsx'

function Homepage() {
  return (
    <main id="main-content" tabIndex="-1">
      <CallToAction />
      <Specials />
      <CustomersSay />
      <Chicago />
    </main>
  )
}

export default Homepage
