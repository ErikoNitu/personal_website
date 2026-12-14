import './App.css'
import Description from './components/Description'
import Experience from './components/Experience'
import Research from './components/Research'
import Projects from './components/Projects'
import Awards from './components/Awards'
import CommitsHistory from './components/CommitsHistory'
import Certificates from './components/Certificates'
import Footer from './components/Footer'
import Navbar from './components/Navbar'

function App() {
  const path = window.location.pathname

  if (path === '/commits') {
     return <CommitsHistory />
  }

  if (path === '/secret') {
    return (
      <main className="secret-page">
        <a href="https://erikonitu.github.io/CatchTheImpostor/" className="secret-link">
          Click here
        </a>
      </main>
    )
  }

  return (
    <main className="page">
      
      <Navbar />

      <Description />

      <Experience />

      <Research />

      <Projects />

      <Certificates />

      <Awards />

      <Footer />
             
    </main>
  )
}

export default App