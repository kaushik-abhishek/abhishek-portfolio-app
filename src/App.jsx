import { useCallback, useState } from 'react'
import About from './components/About/About'
import BlurBlob from './components/BlurBlob/BlurBlob'
import Chatbot from './components/Chatbot/Chatbot'
import Certifications from './components/Certifications/Certifications'
import Contact from './components/Contact/Contact'
import Education from './components/Education/Education'
import Experience from './components/Experience/Experience'
import Footer from './components/Footer/Footer'
import MultiLangPlayground from './components/MultiLangPlayground/MultiLangPlayground'
import Navbar from './components/Navbar/Navbar'
import Skills from './components/Skills/Skills'

const App = () => {
  const [isCertOpen, setIsCertOpen] = useState(false)
  const openCertifications = useCallback(() => setIsCertOpen(true), [])
  const closeCertifications = useCallback(() => setIsCertOpen(false), [])

  return (
    <div className="bg-[#050414] overflow-x-hidden">
      <BlurBlob
        position={{ top: '35%', left: '20%' }}
        size={{ width: '30%', height: '40%' }}
      />

      {/* Background Grid */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] 
        bg-[size:14px_24px] 
        [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
      ></div>

      {/* Main Content */}
      <div className="relative pt-20">
        <Navbar onOpenCertifications={openCertifications} />
        <About />
        <Skills />
        <Experience />
        <Education />
        {/* Projects anchor — referenced by Navbar 'Projects' link */}
        <div id="work">
          <MultiLangPlayground />
        </div>
        <Contact />
        <Footer onOpenCertifications={openCertifications} />
      </div>
      <Chatbot />
      <Certifications isOpen={isCertOpen} onClose={closeCertifications} />
    </div>
  )
}

export default App
