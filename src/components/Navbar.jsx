import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "certificates", label: "Certificates" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Toggle sticky/scrolled design
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check which section is in viewport
      const scrollPosition = window.scrollY + 150;
      for (const link of navLinks) {
        const section = document.getElementById(link.id);
        if (section) {
          const top = section.getBoundingClientRect().top + window.scrollY;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const section = document.getElementById(id);
    if (section) {
      const topOffset = section.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <div className="navbar-container">
          <a href="#about" onClick={(e) => handleLinkClick(e, "about")} className="nav-logo">
            <span className="logo-bracket">&lt;</span>
            <span className="logo-name">Mohamed</span>
            <span className="logo-bracket"> /&gt;</span>
          </a>

          {/* Desktop Navigation */}
          <div className="nav-links">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`nav-link ${activeSection === link.id ? "active" : ""}`}
              >
                {link.label}
                <span className="nav-underline"></span>
              </a>
            ))}
          </div>

          {/* Mobile Navigation Toggle */}
          <button 
            className={`menu-toggle ${menuOpen ? "open" : ""}`} 
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            <span className="menu-bar"></span>
            <span className="menu-bar"></span>
            <span className="menu-bar"></span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer - MUST be outside <nav> to avoid transform containing block */}
      <div className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
        <div className="mobile-links">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className={`mobile-link ${activeSection === link.id ? "active" : ""}`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          height: 60px;
          z-index: 100;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          background: rgba(10, 15, 30, 0.5);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(253, 24, 67, 0.15);
          border-radius: 40px;
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
          width: 90%;
          max-width: 800px;
        }

        .navbar-scrolled {
          background: rgba(5, 5, 10, 0.85);
          border-color: rgba(253, 24, 67, 0.3);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(253, 24, 67, 0.15);
          top: 15px;
        }

        .navbar-container {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 1.5rem;
        }

        .nav-logo {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.15rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .logo-bracket {
          color: var(--primary-glow);
          transition: color 0.3s ease;
        }

        .nav-logo:hover .logo-bracket {
          color: var(--secondary-glow);
          text-shadow: 0 0 10px var(--secondary-glow);
        }

        .logo-name {
          color: #fff;
          text-shadow: 0 0 5px rgba(255, 255, 255, 0.5);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .nav-link {
          font-family: var(--font-mono);
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-decoration: none;
          position: relative;
          padding: 0.5rem 0.5rem;
          transition: color 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .nav-link:hover, .nav-link.active {
          color: var(--primary-glow);
          text-shadow: 0 0 8px rgba(253, 24, 67, 0.5);
        }

        .nav-underline {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: var(--primary-glow);
          transition: width 0.3s ease, box-shadow 0.3s ease;
          box-shadow: 0 0 10px var(--primary-glow);
        }

        .nav-link:hover .nav-underline, .nav-link.active .nav-underline {
          width: 80%;
        }

        /* Menu Toggle */
        .menu-toggle {
          display: none;
          flex-direction: column;
          justify-content: space-between;
          width: 26px;
          height: 18px;
          background: transparent;
          border: none;
          cursor: pointer;
          z-index: 110;
        }

        .menu-bar {
          width: 100%;
          height: 2px;
          background-color: var(--primary-glow);
          box-shadow: 0 0 5px var(--primary-glow);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .menu-toggle.open .menu-bar:nth-child(1) {
          transform: translateY(8px) rotate(45deg);
        }

        .menu-toggle.open .menu-bar:nth-child(2) {
          opacity: 0;
        }

        .menu-toggle.open .menu-bar:nth-child(3) {
          transform: translateY(-8px) rotate(-45deg);
        }

        /* Mobile Drawer */
        .mobile-drawer {
          position: fixed;
          top: 0;
          right: -100%;
          width: 75vw;
          height: 100vh;
          background: rgba(5, 5, 10, 0.95);
          backdrop-filter: blur(20px);
          border-left: 1px solid rgba(253, 24, 67, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: right 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 99;
          box-shadow: -10px 0 30px rgba(0, 0, 0, 0.8);
        }

        .mobile-drawer.open {
          right: 0;
        }

        .mobile-links {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2.5rem;
        }

        .mobile-link {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--text-secondary);
          text-decoration: none;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 0.15em;
        }

        .mobile-link:hover, .mobile-link.active {
          color: var(--primary-glow);
          text-shadow: 0 0 15px rgba(253, 24, 67, 0.6);
          transform: scale(1.1);
        }

        @media (max-width: 900px) {
          .nav-links {
            display: none;
          }
          .menu-toggle {
            display: flex;
          }
          .navbar {
            width: 95%;
            top: 15px;
          }
        }
      `}</style>
    </>
  );
}
