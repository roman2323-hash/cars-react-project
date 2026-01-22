import Header from './components/Header'
import Welcome from './components/Welcome'
import Catalog from './components/Catalog'
import Services from './components/Services'
import Popular from './components/Popular'
import Location from './components/Location'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main className="main">
        <Welcome />
        <Catalog />
        <Services />
        <Popular />
        <Location />
      </main>
      <Footer />
    </>
  )
}

export default App