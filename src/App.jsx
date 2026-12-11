import Footer from './Footer.jsx'
import Header from './Header.jsx'
import Main from './Main.jsx'
import Nav from './Nav.jsx'

function App() {
  return (
    <>
      <div className="site-header container">
        <Header />
        <Nav />
      </div>
      <Main />
      <Footer />
    </>
  )
}

export default App
