import { BrowserRouter } from 'react-router-dom'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import Main from './Main.jsx'
import Nav from './Nav.jsx'

function App() {
  return (
    <BrowserRouter>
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
