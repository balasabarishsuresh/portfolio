import './App.css'
import About from './components/about'
import Achievements from './components/achievements'
import Banner from './components/banner'
import Contact from './components/contact'
import Experience from './components/experience'
import Header from './components/navbar'
import Projects from './components/projects'
import Skills from './components/skills'

function App() {
  return (
    <div className='position-relative'>
      <div className='w-100 position-sticky top-0'>
        <Header />
      </div>
      <div className="w-100 theme-bg py-3" id="home">
        <Banner />
      </div>
      <div className="w-100 py-3" id="about">
        <About />
      </div>
      <div className="w-100 py-3" id="skills">
        <Skills />
      </div>
      <div className="w-100 py-3" id="experience" style={{backgroundColor:"#ffffff"}}>
        <Experience />
      </div>
      <div className="w-100 py-3" id="projects">
        <Projects />
      </div>
      <div className="w-100 py-3">
        <Achievements />
      </div>
      <div className="w-100 theme-bg py-3" id='contact'>
        <Contact />
      </div>
    </div>
  )
}

export default App
