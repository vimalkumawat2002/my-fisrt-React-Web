import React from 'react'
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa'

const MyContact = () => {
  return (
    <div>
       <section id="contact" className="contact">
        <footer className="footer">
          <div className="footer-container">
            <div className="footer-left">
              <h2 className="footer-logo">VIMAL AGENCY</h2>
              <p className="footer-info">
                <span><i><FaMapMarkerAlt /></i> Jaipur, Rajasthan</span><br />
                <span><i><FaPhoneAlt /></i> +91 9784999703</span><br />
                <span><i><FaEnvelope /></i> vimaldeveloper@gmail.com</span>
              </p>
              <a href="https://maps.google.com" className="footer-link">MAP / DIRECTIONS</a>
            </div>

            <div className="footer-middle">
              <h3>SITEMAP</h3>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            <div className="footer-right">
              <h3>WANT OUR BEST UPDATES?</h3>
              <p>Get my latest coding blogs & project tips weekly.</p>
              <div className="newsletter">
                <input type="email" placeholder="Your Email" />
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2025 Vimal Kumawat. All rights reserved. | Privacy Policy</p>
          </div>
        </footer>
      </section>
    </div>
  )
}

export default MyContact
