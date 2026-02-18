import AboutSection from '../features/about'
import ContactForm from '../features/contact/ContactForm'
import ExperienceSection from '../features/experience'
import HomeSection from '../features/home'
import ProjectSection from '../features/project'

const Sections = () => {
  return (
    <div className="block">
      <HomeSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectSection />
      <ContactForm />
    </div>
  )
}

export default Sections
