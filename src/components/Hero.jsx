import React, { useState, useEffect } from "react";

// Decoding Text Effect Hook
function useDecodingText(text, speed = 30) {
  const [displayText, setDisplayText] = useState("");
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*";

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText((prev) =>
        text
          .split("")
          .map((letter, index) => {
            if (index < iteration) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 2;
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return displayText;
}

export default function Hero({ sectionRef }) {
  const titleText = useDecodingText("MOHAMED ASARUDEEN S");
  const subtitleText = useDecodingText("FULL STACK WEB DEVELOPER", 50);

  const stackColors = {
    default: { rgb: "253, 24, 67", hex: "#FD1843", accent: "#ff0055" },
    react: { rgb: "97, 218, 251", hex: "#61DAFB", accent: "#00d8ff" },
    node: { rgb: "83, 158, 67", hex: "#539E43", accent: "#68a063" },
    express: { rgb: "255, 249, 250", hex: "#FFF9FA", accent: "#ffffff" },
    mongo: { rgb: "0, 237, 100", hex: "#00ED64", accent: "#13aa52" },
  };

  const [activeColor, setActiveColor] = useState(stackColors.default.rgb);
  const [activeNode, setActiveNode] = useState(null);

  const handleTechClick = (tech) => {
    const config = stackColors[tech];
    setActiveColor(config.rgb);
    setActiveNode(tech);

    // Apply global Magic Shift
    document.documentElement.style.setProperty('--primary-glow', config.hex);
    document.documentElement.style.setProperty('--accent-glow', config.accent);
    document.documentElement.style.setProperty('--border-glow', `rgba(${config.rgb}, 0.6)`);
    document.documentElement.style.setProperty('--border-color', `rgba(${config.rgb}, 0.15)`);
  };

  // SVGs for orbiting stack nodes
  const reactSvg = (
    <svg viewBox="-11.5 -10.23174 23 20.46348" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
      <title>React Logo</title>
      <circle cx="0" cy="0" r="2.05" fill={`rgb(${activeColor})`}/>
      <g stroke={`rgb(${activeColor})`} strokeWidth="1" filter={`drop-shadow(0 0 5px rgba(${activeColor},0.8))`}>
        <ellipse rx="11" ry="4.2"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
      </g>
    </svg>
  );

  const nodeSvg = (
    <svg viewBox="0 0 256 256" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
      <title>Node.js Logo</title>
      <g filter={`drop-shadow(0 0 5px rgba(${activeColor},0.8))`}>
        <path d="M128 32l84 48.5v97l-84 48.5-84-48.5v-97z" fill={`rgb(${activeColor})`} fillOpacity="0.1" stroke={`rgb(${activeColor})`} strokeWidth="12"/>
        <path d="M128 64v128M128 64l56 32v64l-56 32" stroke={`rgb(${activeColor})`} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
    </svg>
  );

  const expressSvg = (
    <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
      <title>Express.js Logo</title>
      <circle cx="50" cy="50" r="45" fill="#05050A" stroke={`rgb(${activeColor})`} strokeWidth="4" filter={`drop-shadow(0 0 5px rgba(${activeColor},0.8))`}/>
      <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill={`rgb(${activeColor})`} fontSize="24" fontFamily="monospace" fontWeight="bold">
        ex
      </text>
    </svg>
  );

  const mongoSvg = (
    <svg viewBox="0 0 64 64" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
      <title>MongoDB Logo</title>
      <g filter={`drop-shadow(0 0 5px rgba(${activeColor},0.8))`}>
        <path d="M32 4C32 4 16 16 16 32C16 46 32 60 32 60C32 60 48 46 48 32C48 16 32 4 32 4Z" fill={`rgb(${activeColor})`} fillOpacity="0.1" stroke={`rgb(${activeColor})`} strokeWidth="3"/>
        <path d="M32 10V54M32 20C26 26 26 36 32 42" stroke={`rgb(${activeColor})`} strokeWidth="3" strokeLinecap="round"/>
      </g>
    </svg>
  );

  const handleContactClick = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const topOffset = contactSection.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth",
      });
    }
  };

  const handleProjectsClick = (e) => {
    e.preventDefault();
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      const topOffset = projectsSection.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="about" ref={sectionRef} className="hero-section fade-up">


      <div className="hero-grid">
        {/* Centered Orbit Photo Grid Item */}
        <div className="hero-visual-column">
          <div className="profile-orbit-wrapper">
            {/* Orbit Circle 1 with Core Stack Nodes */}
            <div className="orbit-path orbit-path-1">
              <div 
                className={`orbit-node node-react ${activeNode === 'react' ? 'active-node' : ''}`} 
                title="React.js"
                onClick={() => handleTechClick('react')}
              >
                <div className="node-3d-button">
                  {reactSvg}
                </div>
              </div>
              <div 
                className={`orbit-node node-node ${activeNode === 'node' ? 'active-node' : ''}`} 
                title="Node.js"
                onClick={() => handleTechClick('node')}
              >
                <div className="node-3d-button">
                  {nodeSvg}
                </div>
              </div>
              <div 
                className={`orbit-node node-express ${activeNode === 'express' ? 'active-node' : ''}`} 
                title="Express.js"
                onClick={() => handleTechClick('express')}
              >
                <div className="node-3d-button">
                  {expressSvg}
                </div>
              </div>
              <div 
                className={`orbit-node node-mongo ${activeNode === 'mongo' ? 'active-node' : ''}`} 
                title="MongoDB"
                onClick={() => handleTechClick('mongo')}
              >
                <div className="node-3d-button">
                  {mongoSvg}
                </div>
              </div>
            </div>

            {/* Orbit Circle 2 - Design aesthetic border ring */}
            <div className="orbit-path orbit-path-2"></div>

            {/* Centered Profile Circle */}
            <div className="profile-circle">
              <img
                className="profile-image"
                src="/assets/about-profile.jpg"
                alt="Mohamed Asarudeen S Profile Photo"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=350&auto=format&fit=crop"; // elegant default fallback just in case
                }}
              />
            </div>
          </div>

          {/* Animated Interactive Hint Message */}
          <div className="orbit-hint-message">
            <span className="hint-status-dot"></span>
            <span className="hint-text">&gt; CLICK A LANGUAGE LOGO TO SEE THE MAGIC</span>
            <span className="hint-blink-cursor">_</span>
          </div>
        </div>

        {/* Text Details Column */}
        <div className="hero-text-column">


          <div className="hero-title-container">
            <h1 className="hero-title gradient-text glow-text-pulse">
              {titleText}
            </h1>
            <h2 className="hero-subtitle">
              &gt; {subtitleText} <span className="caret">_</span>
            </h2>
          </div>

          <div className="hero-about-me">
            <p className="hero-description">
              I'm a <strong>Full Stack Developer</strong> with a <strong>Bachelor of Technology (B.Tech) in Information Technology</strong>, specializing in the <strong>MERN Stack</strong>—<strong>MongoDB, Express.js, React.js, and Node.js</strong>. I build scalable, high-performance web applications with a strong focus on clean architecture, maintainable code, and exceptional user experiences.
            </p>
            <p className="hero-description">
              My expertise extends beyond functionality to crafting visually engaging digital products. I enjoy creating premium interfaces featuring immersive <strong>3D visuals</strong>, fluid animations, and thoughtful interactions that seamlessly blend technical precision with modern design aesthetics.
            </p>
          </div>

          <div className="hero-details-card">
            <div className="detail-item">
              <span className="detail-label">[EDC] Education:</span>
              <span className="detail-value">B.Tech IT</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">[LOC] Location:</span>
              <span className="detail-value">India</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">[SYS] Core Focus:</span>
              <span className="detail-value">MERN, APIs, Sci-Fi UX</span>
            </div>
          </div>

          <div className="hero-actions">
            <a href="#projects" onClick={handleProjectsClick} className="btn-primary">
              Initialize Projects
            </a>
            <a href="#contact" onClick={handleContactClick} className="btn-secondary discuss-btn">
              Discuss
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 120px 0 60px 0;
          overflow: hidden;
          z-index: 10;
        }

        .profile-circle {
          border-color: rgb(${activeColor}) !important;
          box-shadow: 
            0 0 40px rgba(${activeColor}, 0.3),
            inset 0 0 30px rgba(${activeColor}, 0.4) !important;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.5s ease, box-shadow 0.5s ease !important;
        }

        .profile-circle:hover {
          box-shadow: 
            0 0 60px rgba(${activeColor}, 0.6),
            inset 0 0 30px rgba(${activeColor}, 0.6) !important;
          border-color: #fff !important;
        }

        .orbit-node {
          transition: all 0.3s ease !important;
        }

        .node-3d-button {
          transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275), border-color 0.5s ease, border-bottom-color 0.5s ease, box-shadow 0.5s ease !important;
        }

        .orbit-node.active-node .node-3d-button {
          border-color: rgba(${activeColor}, 0.5) !important;
          border-bottom-color: rgb(${activeColor}) !important;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.5), 0 0 20px rgba(${activeColor}, 0.5) !important;
        }

        .orbit-node.active-node .node-3d-button:hover {
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.6), 0 0 25px rgba(${activeColor}, 0.7) !important;
        }


        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 4rem;
          align-items: center;
          width: 100%;
        }

        .hero-visual-column {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .orbit-hint-message {
          margin-top: 2rem;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.7);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.6rem 1.2rem;
          border: 1px solid rgba(${activeColor}, 0.2);
          background: rgba(10, 15, 30, 0.5);
          border-radius: 6px;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          box-shadow: 0 0 15px rgba(${activeColor}, 0.05);
          animation: pulseBorder 2s infinite alternate ease-in-out;
          transition: all 0.5s ease;
          pointer-events: none;
          user-select: none;
        }

        .hint-status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: rgb(${activeColor});
          box-shadow: 0 0 8px rgb(${activeColor});
          animation: blinkDot 1s infinite alternate;
          transition: all 0.5s ease;
        }

        .hint-blink-cursor {
          animation: cursorBlink 1s step-end infinite;
          color: rgb(${activeColor});
          font-weight: bold;
          transition: color 0.5s ease;
        }

        @keyframes pulseBorder {
          0% {
            border-color: rgba(${activeColor}, 0.2);
            box-shadow: 0 0 10px rgba(${activeColor}, 0.05);
          }
          100% {
            border-color: rgba(${activeColor}, 0.5);
            box-shadow: 0 0 20px rgba(${activeColor}, 0.15);
          }
        }

        @keyframes blinkDot {
          0% { opacity: 0.3; }
          100% { opacity: 1; }
        }

        @keyframes cursorBlink {
          50% { opacity: 0; }
        }

        .hero-text-column {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          z-index: 10;
        }



        .hero-title-container {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .hero-title {
          font-size: clamp(2.5rem, 5vw, 3.8rem);
          line-height: 1.1;
          font-family: var(--font-display);
          letter-spacing: 0.05em;
          background: linear-gradient(
            90deg,
            #ffffff 0%,
            #FD1843 20%,
            #FD1843 40%,
            #ffffff 50%,
            #FD1843 60%,
            #FD1843 80%,
            #ffffff 100%
          );
          background-size: 200% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: heroTextShimmer 4s ease-in-out infinite;
          text-shadow: none;
        }

        .hero-subtitle {
          font-size: clamp(1.2rem, 3vw, 1.5rem);
          font-weight: 500;
          font-family: var(--font-mono);
          letter-spacing: 0.1em;
          margin-top: -0.5rem;
          background: linear-gradient(
            90deg,
            #FD1843 0%,
            #00ffb3 25%,
            #FD1843 50%,
            #00ffb3 75%,
            #FD1843 100%
          );
          background-size: 200% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: heroTextShimmer 3s ease-in-out infinite reverse;
        }

        .caret {
          animation: blink 1s step-end infinite;
          -webkit-text-fill-color: var(--secondary-glow);
        }

        @keyframes blink {
          50% { opacity: 0; }
        }

        @keyframes heroTextShimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        .hero-about-me {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          border-left: 2px solid var(--border-color);
          padding-left: 1.5rem;
        }

        .hero-description {
          font-size: 1rem;
          color: var(--text-secondary);
          max-width: 600px;
          line-height: 1.6;
          font-family: var(--font-body);
        }

        .hero-description strong {
          color: var(--text-primary);
          text-shadow: 0 0 5px rgba(255, 255, 255, 0.3);
        }

        .hero-details-card {
          background: rgba(10, 15, 30, 0.6);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          box-shadow: 0 0 20px rgba(253, 24, 67, 0.05);
          position: relative;
        }
        
        .hero-details-card::before {
          content: "";
          position: absolute;
          top: -1px; left: -1px;
          width: 20px; height: 20px;
          border-top: 2px solid var(--primary-glow);
          border-left: 2px solid var(--primary-glow);
        }
        
        .hero-details-card::after {
          content: "";
          position: absolute;
          bottom: -1px; right: -1px;
          width: 20px; height: 20px;
          border-bottom: 2px solid var(--primary-glow);
          border-right: 2px solid var(--primary-glow);
        }

        .detail-item {
          display: flex;
          justify-content: space-between;
          font-size: 0.95rem;
          border-bottom: 1px dashed rgba(253, 24, 67, 0.15);
          padding-bottom: 0.5rem;
          font-family: var(--font-mono);
          letter-spacing: 0.05em;
        }

        .detail-item:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .detail-label {
          color: var(--text-muted);
          font-weight: 600;
        }

        .detail-value {
          color: var(--primary-glow);
          font-weight: 600;
          text-align: right;
          text-shadow: 0 0 5px rgba(253, 24, 67, 0.3);
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }

        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
            text-align: left;
          }

          .hero-visual-column {
            order: -1;
            margin-bottom: 2rem;
          }

          .hero-badge-container {
            justify-content: flex-start;
          }
        }
      `}</style>
    </section>
  );
}
