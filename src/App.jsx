import { BrowserRouter } from 'react-router-dom'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import Main from './Main.jsx'
import Nav from './Nav.jsx'

function App() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="site-header container">
        <Header />
        <Nav />
      </div>
      <Main />
      <Footer />
    </BrowserRouter>
  )
}

export default App
