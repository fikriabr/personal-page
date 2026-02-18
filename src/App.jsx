import gsap from 'gsap'
import { ScrollTrigger, SplitText } from 'gsap/all'
import { Header, Sidebar } from './components/layout'
import Sections from './components/sections/Sections'
import { MenuProvider } from './providers/MenuProvider'
import { ThemeProvider } from './providers/ThemeProvider'

gsap.registerPlugin(ScrollTrigger, SplitText)

const App = () => {
  return (
    <ThemeProvider>
      <MenuProvider>
        {/* Header for Desktop */}
        <Header />

        {/* Sidebar for Mobile */}
        <Sidebar />

        {/* Sections for Home, About Me, Experience, etc */}
        <Sections />
      </MenuProvider>
    </ThemeProvider>
  )
}

export default App
