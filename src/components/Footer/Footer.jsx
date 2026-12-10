import { FaInstagram, FaLinkedin, FaTwitter, FaYoutube } from 'react-icons/fa'
import PropTypes from 'prop-types'

const navigationLinks = [
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects', id: 'work' },
  { name: 'Education', id: 'education' },
  { name: 'Certifications', id: 'certifications' },
]

const socialLinks = [
  {
    name: 'Twitter',
    icon: <FaTwitter />,
    link: 'https://twitter.com/kaushikabhixhek',
  },
  {
    name: 'LinkedIn',
    icon: <FaLinkedin />,
    link: 'https://www.linkedin.com/in/kaushikxabhishek',
  },
  {
    name: 'Instagram',
    icon: <FaInstagram />,
    link: 'https://www.instagram.com/kaushik.abhishek_/',
  },
  {
    name: 'YouTube',
    icon: <FaYoutube />,
    link: 'https://www.youtube.com/@kaushik.abhishek',
  },
]

const Footer = ({ onOpenCertifications }) => {
  // Smooth scroll to section
  const handleScroll = (sectionId) => {
    if (sectionId === 'certifications') {
      onOpenCertifications()
      return
    }
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="text-white py-8 px-[7vw] lg:px-[20vw]">
      <div className="container mx-auto text-center">
        {/* Name / Logo */}
        <h2 className="text-xl font-semibold text-purple-500">
          Abhishek Kaushik
        </h2>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {navigationLinks.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className="hover:text-purple-500 text-sm sm:text-base my-1"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {socialLinks.map((item) => (
            <a
              key={item.link}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
              className="text-xl hover:text-purple-500 transition-transform transform hover:scale-110"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright Text */}
        <p className="text-sm text-gray-400 mt-6">
          © {new Date().getFullYear()} Abhishek Kaushik. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

Footer.propTypes = {
  onOpenCertifications: PropTypes.func.isRequired,
}

export default Footer
