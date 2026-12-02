import Layout from "./components/Layout"
import HeroSection from "./components/HeroSection"
import ProjectCardsNew from "./components/ProjectCardsNew"
import AboutMe from "./components/AboutMe"
import { CertificationsSection, ExperienceSection } from "./components/PortfolioHighlights"
import Testimonials from "./components/Testimonials"
import TechStack from "./components/TechStack"
import { Analytics } from "@vercel/analytics/react"
import { MotionConfig } from "motion/react"

function App() {
  return (
  <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-[#071426] text-white">
      <Layout>
        <HeroSection />
        <AboutMe />
        <ExperienceSection />
        <ProjectCardsNew />
        <TechStack />
        <CertificationsSection />
        <Testimonials />
      </Layout>
      <Analytics />
    </div>
  </MotionConfig>
  )
}
export default App
