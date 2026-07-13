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

export default function WelcomeHeader() {
  const welcomeText = useDecodingText("WELCOME TO MY PORTFOLIO");
  const scrambledSubtitle = useDecodingText("MOHAMED ASARUDEEN S // FULL STACK WEB DEVELOPER", 40);

  const resumeButtonRef = React.useRef(null);

  const handleResumeMouseMove = (e) => {
    const btn = resumeButtonRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const x = e.clientX - rect.left - w / 2;
    const y = e.clientY - rect.top - h / 2;
    const rotateY = (x / (w / 2)) * 15;
    const rotateX = -(y / (h / 2)) * 15;

    btn.style.setProperty("--rx", `${rotateX}deg`);
    btn.style.setProperty("--ry", `${rotateY}deg`);

    const pctX = ((e.clientX - rect.left) / w) * 100;
    const pctY = ((e.clientY - rect.top) / h) * 100;
    btn.style.setProperty("--mx", `${pctX}%`);
    btn.style.setProperty("--my", `${pctY}%`);
  };

  const handleResumeMouseLeave = () => {
    const btn = resumeButtonRef.current;
    if (!btn) return;
    btn.style.setProperty("--rx", "0deg");
    btn.style.setProperty("--ry", "0deg");
    btn.style.setProperty("--mx", "50%");
    btn.style.setProperty("--my", "50%");
  };

  const handleScrollToResume = (e) => {
    e.preventDefault();
    const resumeSection = document.getElementById("resume");
    if (resumeSection) {
      const topOffset = resumeSection.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth",
      });
    }
  };

  const handleScrollToBio = (e) => {
    e.preventDefault();
    const bioSection = document.getElementById("about"); // Scroll to About/Bio section in Hero
    if (bioSection) {
      const topOffset = bioSection.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="welcome-landing-screen">
      {/* Background Image Layer */}
      <div 
        className="welcome-bg-image" 
        style={{ backgroundImage: "url('/assets/profile.jpg')" }}
      ></div>
      <div className="welcome-bg-overlay"></div>
      <div className="welcome-grid-overlay"></div>

      {/* Centered Content */}
      <div className="welcome-content">
        <h1 className="welcome-title gradient-text glow-text-pulse">
          {welcomeText}
        </h1>
        <div className="marquee-wrapper">
          <p className="welcome-subtitle">
            &gt; {scrambledSubtitle} <span className="caret">_</span>
          </p>
        </div>
        
        <div className="welcome-action-buttons">
          <button 
            ref={resumeButtonRef}
            className="welcome-resume-3d-btn" 
            onMouseMove={handleResumeMouseMove}
            onMouseLeave={handleResumeMouseLeave}
            onClick={handleScrollToResume}
            aria-label="View Resume"
            style={{
              "--rx": "0deg",
              "--ry": "0deg",
              "--mx": "50%",
              "--my": "50%"
            }}
          >
            <span className="btn-3d-icon-box">
              <svg className="doc-icon-svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </span>
            <span className="btn-text">VIEW DOSSIER / RESUME</span>
          </button>

          <button className="welcome-scroll-btn" onClick={handleScrollToBio} aria-label="Enter System">
            <span className="btn-text">ENTER SYSTEM</span>
            <span className="btn-arrow">↓</span>
          </button>
        </div>
      </div>

      <style>{`
        .welcome-landing-screen {
          position: relative;
          height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          overflow: hidden;
          background: #000000; /* Pure black to blend seamlessly with photo background */
          z-index: 10;
          padding: 0 8%;
        }

        .welcome-bg-image {
          position: absolute;
          top: 0;
          right: 0;
          width: 50%;
          height: 100%;
          background-size: contain;
          background-position: right center;
          background-repeat: no-repeat;
          opacity: 0.95; /* Highly visible, clear and crisp */
          filter: contrast(1.05) brightness(0.85);
          animation: bgPulse 20s infinite alternate cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
          z-index: 1;
        }

        @keyframes bgPulse {
          from { transform: scale(1); }
          to { transform: scale(1.04); }
        }

        .welcome-bg-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          /* Seamless horizontal fade to blend the photo into the black background behind text */
          background: linear-gradient(to right, #000000 35%, rgba(0, 0, 0, 0.3) 65%, transparent 100%);
          pointer-events: none;
          z-index: 2;
        }

        .welcome-grid-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background-image: 
            linear-gradient(rgba(253, 24, 67, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 249, 250, 0.02) 1px, transparent 1px),
            radial-gradient(circle at 20% 0%, rgba(253, 24, 67, 0.1), transparent 40%),
            radial-gradient(circle at 80% 100%, rgba(255, 249, 250, 0.05), transparent 40%);
          background-size: 40px 40px, 40px 40px, 100% 100%, 100% 100%;
          opacity: 0.6;
          pointer-events: none;
          z-index: 3;
        }

        .welcome-content {
          text-align: left;
          z-index: 10;
          max-width: 650px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          position: relative;
        }

        .welcome-title {
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-family: var(--font-display);
          font-weight: 800;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
          line-height: 1.1;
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
          animation: welcomeShimmer 4s ease-in-out infinite;
          text-shadow: none;
        }

        .marquee-wrapper {
          width: 100%;
          overflow: hidden;
          white-space: nowrap;
          margin-bottom: 4rem;
          position: relative;
        }

        .welcome-subtitle {
          display: inline-block;
          font-size: clamp(0.95rem, 2.5vw, 1.25rem);
          font-family: var(--font-mono);
          letter-spacing: 0.15em;
          text-transform: uppercase;
          background: linear-gradient(
            90deg,
            #FD1843 0%,
            #00ffb3 20%,
            #ffffff 40%,
            #FD1843 50%,
            #ffffff 60%,
            #00ffb3 80%,
            #FD1843 100%
          );
          background-size: 200% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: welcomeShimmer 3.5s ease-in-out infinite reverse, textScroll 12s linear infinite;
        }

        .welcome-scroll-btn {
          background: transparent;
          border: 1px solid var(--primary-glow);
          color: var(--primary-glow);
          padding: 0.85rem 2.25rem;
          border-radius: 4px;
          font-family: var(--font-mono);
          font-weight: 600;
          font-size: 0.95rem;
          letter-spacing: 0.15em;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          box-shadow: inset 0 0 10px rgba(253, 24, 67, 0.1), 0 0 15px rgba(253, 24, 67, 0.2);
          position: relative;
          z-index: 11;
        }

        .welcome-scroll-btn:hover {
          background: rgba(253, 24, 67, 0.08);
          box-shadow: inset 0 0 20px rgba(95, 9, 25, 0.66), 0 0 25px rgba(253, 24, 67, 0.5);
          transform: translateY(3px);
        }

        .welcome-action-buttons {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          align-items: flex-start;
          perspective: 1000px;
          z-index: 11;
        }

        .welcome-resume-3d-btn {
          background: rgba(10, 15, 30, 0.5);
          border: 1px solid var(--primary-glow);
          color: #fff;
          padding: 0.95rem 2.25rem;
          border-radius: 4px;
          font-family: var(--font-mono);
          font-weight: 600;
          font-size: 0.95rem;
          letter-spacing: 0.15em;
          cursor: pointer;
          transition: border-color 0.3s, box-shadow 0.3s, background 0.3s, transform 0.1s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.85rem;
          position: relative;
          z-index: 11;
          transform: rotateX(var(--rx)) rotateY(var(--ry)) scale(1.02);
          transform-style: preserve-3d;
          box-shadow: 0 0 20px rgba(253, 24, 67, 0.15), inset 0 0 10px rgba(253, 24, 67, 0.1);
        }

        .welcome-resume-3d-btn:hover {
          border-color: var(--secondary-glow);
          box-shadow: 
            0 0 25px rgba(255, 0, 60, 0.35), 
            inset 0 0 15px rgba(255, 0, 60, 0.2),
            0 10px 20px rgba(0, 0, 0, 0.5);
          background: radial-gradient(circle at var(--mx) var(--my), rgba(255, 0, 60, 0.15) 0%, rgba(10, 15, 30, 0.7) 80%);
        }

        .btn-3d-icon-box {
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translateZ(20px);
          color: var(--primary-glow);
          transition: transform 0.3s, color 0.3s;
        }

        .welcome-resume-3d-btn:hover .btn-3d-icon-box {
          color: var(--secondary-glow);
          transform: translateZ(25px) scale(1.1);
          animation: spinIcon3D 1.5s ease-in-out infinite alternate;
        }

        @keyframes spinIcon3D {
          0% { transform: translateZ(25px) rotateY(0deg); }
          100% { transform: translateZ(25px) rotateY(180deg); }
        }

        .welcome-resume-3d-btn .btn-text {
          transform: translateZ(10px);
          letter-spacing: 0.18em;
          text-shadow: 0 0 5px rgba(255, 255, 255, 0.2);
        }

        .welcome-scroll-btn .btn-arrow {
          animation: arrowBlink 1.5s infinite;
        }

        @keyframes arrowBlink {
          0%, 100% { transform: translateY(0); opacity: 0.5; }
          50% { transform: translateY(4px); opacity: 1; }
        }

        .caret {
          animation: blink 1s step-end infinite;
          -webkit-text-fill-color: var(--secondary-glow);
        }

        @keyframes blink {
          50% { opacity: 0; }
        }

        @keyframes welcomeShimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        @keyframes textScroll {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }

        @media (max-width: 992px) {
          .welcome-landing-screen {
            justify-content: center;
            padding: 0 1.5rem;
          }

          .welcome-bg-image {
            width: 100%;
            background-position: center;
            opacity: 0.35;
          }

          .welcome-bg-overlay {
            background: radial-gradient(circle at 50% 50%, transparent 10%, #000000 80%);
          }

          .welcome-content {
            text-align: center;
            align-items: center;
          }

          .welcome-action-buttons {
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
}
