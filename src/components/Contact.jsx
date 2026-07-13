import React, { useState } from "react";
import { Mail, MapPin, Send, ArrowUp, Briefcase, Phone } from "lucide-react";

// Inline Github Icon to avoid ESM bundling issues
const GithubIcon = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

// Inline Linkedin Icon to avoid ESM bundling issues
const LinkedinIcon = ({ size = 22 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function Contact({ sectionRef }) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    if (!name || !email || !message) return;
    
    const subject = encodeURIComponent(`Portfolio Message from ${name}`);
    const body = encodeURIComponent(`Hello Mohamed Asarudeen,\n\nYou have received a message from your portfolio site:\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const mailtoUrl = `mailto:deenasaru729@gmail.com?subject=${subject}&body=${body}`;
    
    window.location.href = mailtoUrl;
    
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section id="contact" ref={sectionRef} className="contact-section fade-up">
      <div className="section-header-container">
        <h2 className="section-title">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p className="section-subtitle">Let's discuss details and build something amazing together</p>
      </div>

      <div className="contact-grid">
        {/* Contact info cards */}
        <div className="contact-info">
          <div className="info-card stagger-item">
            <div className="info-icon-box">
              <Mail size={22} />
            </div>
            <div className="info-text">
              <h4>Email Me</h4>
              <a href="mailto:deenasaru729@gmail.com" className="info-link">
                deenasaru729@gmail.com
              </a>
            </div>
          </div>

          <div className="info-card stagger-item">
            <div className="info-icon-box">
              <LinkedinIcon size={22} />
            </div>
            <div className="info-text">
              <h4>LinkedIn</h4>
              <a href="https://www.linkedin.com/in/mohamed-asarudeen-094511259/" target="_blank" rel="noopener noreferrer" className="info-link">
                linkedin.com/in/mohamed-asarudeen-094511259
              </a>
            </div>
          </div>

          <div className="info-card stagger-item">
            <div className="info-icon-box">
              <GithubIcon size={22} />
            </div>
            <div className="info-text">
              <h4>Github Profile</h4>
              <a href="https://github.com/asarudeen821" target="_blank" rel="noopener noreferrer" className="info-link">
                github.com/asarudeen821
              </a>
            </div>
          </div>

          <div className="info-card stagger-item">
            <div className="info-icon-box">
              <MapPin size={22} />
            </div>
            <div className="info-text">
              <h4>Location</h4>
              <span className="info-value">Chennai, Tamil Nadu, India</span>
            </div>
          </div>

          <div className="info-card stagger-item">
            <div className="info-icon-box">
              <Phone size={22} />
            </div>
            <div className="info-text">
              <h4>WhatsApp</h4>
              <a href="https://wa.me/918056694908" target="_blank" rel="noopener noreferrer" className="info-link">
                +91 8056694908
              </a>
            </div>
          </div>
        </div>

        {/* Message Form */}
        <div className="contact-form-container stagger-item">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                required
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                required
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                required
                rows="5"
                placeholder="Enter your message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>

            <button type="submit" className="btn-primary form-submit-btn">
              {submitted ? (
                <span>Message Sent!</span>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={16} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Footer Content */}
      <footer className="portfolio-footer">
        <div className="footer-line"></div>
        <div className="footer-content">
          <p>© {new Date().getFullYear()} Mohamed Asarudeen S. All rights reserved.</p>
          <div className="footer-buttons">
            <button className="btn-scroll-top" onClick={handleScrollTop} aria-label="Scroll to top">
              <ArrowUp size={18} />
            </button>
          </div>
        </div>
      </footer>

      <style>{`
        .contact-section {
          padding: 120px 0 60px 0;
          position: relative;
          z-index: 10;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 4rem;
          margin-bottom: 5rem;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .info-card {
          background: rgba(10, 15, 30, 0.4);
          border: 1px solid var(--border-color);
          border-left: 2px solid var(--primary-glow);
          border-radius: 4px;
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1.25rem;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .info-card:hover {
          border-color: var(--primary-glow);
          transform: translateX(10px);
          background-color: rgba(20, 25, 45, 0.8);
          box-shadow: 0 0 20px rgba(0, 240, 255, 0.1);
        }

        .info-icon-box {
          width: 48px;
          height: 48px;
          border-radius: 4px;
          background: rgba(0, 240, 255, 0.1);
          color: var(--primary-glow);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(0, 240, 255, 0.3);
          box-shadow: inset 0 0 10px rgba(0, 240, 255, 0.1);
        }

        .info-card:hover .info-icon-box {
          background: rgba(0, 240, 255, 0.2);
          box-shadow: inset 0 0 15px rgba(0, 240, 255, 0.3), 0 0 10px rgba(0, 240, 255, 0.2);
        }

        .info-text h4 {
          font-size: 1rem;
          color: var(--text-primary);
          margin-bottom: 0.15rem;
          font-family: var(--font-mono);
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .info-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.92rem;
          transition: color 0.3s ease;
        }

        .info-link:hover {
          color: var(--secondary-glow);
          text-shadow: 0 0 5px var(--secondary-glow);
        }

        .info-value {
          color: var(--text-secondary);
          font-size: 0.92rem;
        }

        /* Form */
        .contact-form-container {
          background: rgba(10, 15, 30, 0.4);
          border: 1px solid var(--border-color);
          border-radius: 4px;
          padding: 2.25rem;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          position: relative;
        }
        
        .contact-form-container::before {
          content: "";
          position: absolute;
          top: -2px; right: 20px;
          width: 50px; height: 2px;
          background: var(--primary-glow);
          box-shadow: 0 0 10px var(--primary-glow);
        }
        
        .contact-form-container::after {
          content: "";
          position: absolute;
          bottom: -2px; left: 20px;
          width: 50px; height: 2px;
          background: var(--secondary-glow);
          box-shadow: 0 0 10px var(--secondary-glow);
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          position: relative;
        }

        .form-group label {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
          font-family: var(--font-mono);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        
        .form-group label::before {
          content: "> ";
          color: var(--primary-glow);
        }

        .form-group input, .form-group textarea {
          background: rgba(0, 0, 0, 0.4);
          border: none;
          border-bottom: 1px solid var(--border-color);
          color: var(--text-primary);
          padding: 0.85rem 1rem;
          border-radius: 0;
          font-family: var(--font-body);
          font-size: 0.95rem;
          transition: all 0.3s ease;
          outline: none;
          position: relative;
        }
        
        /* Bracket effects on focus */
        .form-group input:focus, .form-group textarea:focus {
          border-bottom-color: var(--primary-glow);
          background: rgba(0, 240, 255, 0.05);
          box-shadow: inset 0 -2px 10px rgba(0, 240, 255, 0.1);
        }

        .form-submit-btn {
          justify-content: center;
          align-self: flex-start;
          width: 100%;
          padding: 0.85rem;
          margin-top: 1rem;
        }

        /* Footer */
        .portfolio-footer {
          margin-top: auto;
          position: relative;
        }

        .footer-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--border-glow), transparent);
          margin-bottom: 2rem;
          opacity: 0.5;
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.5rem;
          color: var(--text-muted);
          font-size: 0.9rem;
          font-family: var(--font-mono);
          letter-spacing: 0.05em;
        }

        .btn-scroll-top {
          background: rgba(10, 15, 30, 0.6);
          border: 1px solid var(--border-color);
          color: var(--primary-glow);
          width: 42px;
          height: 42px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-scroll-top:hover {
          border-color: var(--primary-glow);
          color: #fff;
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.4), inset 0 0 10px rgba(0, 240, 255, 0.2);
          transform: translateY(-5px);
        }

        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
      `}</style>
    </section>
  );
}
