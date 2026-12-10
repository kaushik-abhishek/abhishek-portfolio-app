import { useEffect, useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMenu, FiX } from 'react-icons/fi'
import PropTypes from 'prop-types'

const menuItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
]

const Navbar = ({ onOpenCertifications }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [isScrolled, setIsScrolled] = useState(false)

  // Toggle navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Smooth scroll to section
  const handleMenuItemClick = (sectionId) => {
    setIsOpen(false)
    if (sectionId === 'certifications') {
      onOpenCertifications()
      return
    }
    setActiveSection(sectionId)
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw] ${
        isScrolled
          ? 'bg-[#050414] bg-opacity-50 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="text-white py-5 flex justify-between items-center">
        {/* Logo */}
        <div className="text-lg font-semibold cursor-pointer shrink-0 whitespace-nowrap">
          <span className="text-[#8245ec]">&lt;</span>
          <span className="text-white">Abhishek</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-white">Kaushik</span>
          <span className="text-[#8245ec]">&gt;</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex md:gap-4 lg:gap-8 mx-4 text-sm lg:text-base whitespace-nowrap text-gray-300">
          {menuItems.map(({ id, label }) => (
            <li
              key={id}
              className={`cursor-pointer hover:text-[#8245ec] ${
                activeSection === id ? 'text-[#8245ec]' : ''
              }`}
            >
              <button onClick={() => handleMenuItemClick(id)}>{label}</button>
            </li>
          ))}
        </ul>

        {/* Social Icons */}
        <div className="hidden md:flex shrink-0 gap-4 pl-4">
          <a
            href="https://github.com/kaushik-abhishek"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-gray-300 hover:text-[#8245ec]"
          >
            <FaGithub size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/kaushikxabhishek/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-gray-300 hover:text-[#8245ec]"
          >
            <FaLinkedin size={24} />
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button
            type="button"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
            className="text-3xl text-[#8245ec]"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Items */}
      {isOpen && (
        <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#050414] bg-opacity-50 backdrop-filter backdrop-blur-lg z-50 rounded-lg shadow-lg md:hidden">
          <ul className="flex flex-col items-center space-y-4 py-4 text-gray-300">
            {menuItems.map(({ id, label }) => (
              <li
                key={id}
                className={`cursor-pointer hover:text-white ${
                  activeSection === id ? 'text-[#8245ec]' : ''
                }`}
              >
                <button onClick={() => handleMenuItemClick(id)}>{label}</button>
              </li>
            ))}
            <li className="flex space-x-4">
              <a
                href="https://github.com/kaushik-abhishek"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-gray-300 hover:text-white"
              >
                <FaGithub size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/kaushikxabhishek/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-gray-300 hover:text-white"
              >
                <FaLinkedin size={24} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}

Navbar.propTypes = {
  onOpenCertifications: PropTypes.func.isRequired,
}

export default Navbar
