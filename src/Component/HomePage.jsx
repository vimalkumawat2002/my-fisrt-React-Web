import React, { useEffect, useState } from "react";
import { useTheme } from "../Context/ThemeContext";
// import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import AdminPanel from "./AdminPanel"; 
import MyProject from "./MyProject";
import MySkills from "./MySkills";
import MyContact from "./MyContact";

const HomePage = ({ username, onLogout }) => {
  const { theme } = useTheme();
  const [showScroll, setShowScroll] = useState(false);

  // 👇 Scroll Listener for button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 👇 Scroll-to-top Function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={`home-wrapper ${theme}`}>
      {/* ================= NAVBAR ================= */}
      {/* <header className="navbar">
        <div className="logo">VIMAL PORTFOLIO</div>
        <nav className="nav-links">
          <a href="'/">Home</a>
          <a href="./About.jsx">About</a>
          <a href="./Skills.jsx">Skills</a>
          <a href="./Projects.jsx">Projects</a>
          <a href="./Contact.jsx">Contact</a>
          <a href="./AdminPanel.jsx">Admin</a>
        </nav>
        <div className="nav-buttons">
          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header> */}

      {/* ================= HERO SECTION ================= */}
      <section id="home" className="hero">
        <div className="hero-text">
          <p className="intro-text">HELLO, I’M</p>
          <h1 className="hero-name">
            <span className="gradient-text">{username}</span>
          </h1>
          <h3 className="hero-role">React Native Developer | Frontend Enthusiast</h3>
          <p className="hero-desc">
            I build beautiful and responsive mobile & web apps. Let's turn your ideas into reality.
          </p>
          <div className="hero-buttons">
            <a
              href="https://github.com/vimalkumawat2002"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Hire Me
            </a>
            <a
              href="https://github.com/vimalkumawat2002"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Projects
            </a>
          </div>
        </div>

        <img
          src="https://www.shutterstock.com/image-photo/modern-office-portrait-stylish-hispanic-260nw-2101929370.jpg"
          alt={username}
          className="hero-img"
        />
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section id="about" className="about">
        <h2>About Me</h2>
      <p>
  👋 Hey there! I’m <strong>Vimal Kumawat</strong>, a <span style={{color: "#4caf50"}}>passionate Frontend Developer</span> 
  with expertise in <strong>React</strong> & <strong>React Native</strong>.  
  💻 I love turning creative ideas into <span style={{color: "#2196f3"}}>beautiful, responsive, and user-friendly</span> web 
  and mobile applications.  

  🚀 I enjoy solving challenging problems with clean & efficient code,  
  🎨 crafting interfaces that look stunning, and  
  🌱 continuously learning new technologies to improve user experience.  

  When I’m not coding, you’ll find me 🎵 listening to music, 🏏 playing cricket,  
  or exploring cool tech trends.  
</p>
      </section>

      {/* ================= SKILLS SECTION ================= */}
     <MySkills/>

      {/* ================= PROJECTS SECTION ================= */}
     <MyProject/>

      {/* ================= ADMIN SECTION ================= */}
      <section id="Admin" className="Admin">
        <AdminPanel />
      </section>

      {/* ================= FOOTER ================= */}
      {/* <section id="contact" className="contact">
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
      </section> */}

<MyContact/>
      {/* ================= SCROLL TO TOP BUTTON ================= */}
      {showScroll && (
        <button className="scroll-top-btn" onClick={scrollToTop}>
          ⬆️
        </button>
      )}
    </div>
  );
};

export default HomePage;
