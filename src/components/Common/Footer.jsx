import React from "react"
import { Link } from "react-router-dom"

import Logo from "../../assets/Logo/Logo-Full-Light.png"
import { FooterLinks } from "../../data/footer-links"

// No social icons: the project has no real profile URLs to link to
const Footer = () => {
  return (
    <footer className="bg-richblack-800 text-richblack-300">
      <div className="mx-auto grid w-11/12 max-w-maxContent grid-cols-2 gap-8 py-12 md:grid-cols-4 lg:grid-cols-6">
        <div className="col-span-2 md:col-span-4 lg:col-span-2">
          <Link to="/">
            <img src={Logo} alt="StudyNotion" width={160} height={32} />
          </Link>
          <p className="mt-4 max-w-[320px] text-sm leading-6">
            StudyNotion is an online learning platform where students build
            practical skills and instructors share what they know.
          </p>
        </div>
        {FooterLinks.map((section) => (
          <nav key={section.title} aria-label={section.title}>
            <h2 className="font-semibold text-richblack-50">{section.title}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {section.links.map((item) => (
                <li key={item.link}>
                  <Link
                    to={item.link}
                    className="transition-all duration-200 hover:text-richblack-5"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-richblack-700 py-6 text-center text-sm">
        Made with ❤️  © 2026 StudyNotion
      </div>
    </footer>
  )
}

export default Footer
