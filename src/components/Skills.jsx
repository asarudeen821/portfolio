import React from "react";

export default function Skills({ sectionRef }) {
  // Custom SVG designs for technologies
  const techLogos = {
    react: (
      <svg viewBox="-11.5 -10.23174 23 20.46348" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="0" cy="0" r="2.05" fill="#61dafb"/>
        <g stroke="#61dafb" strokeWidth="1">
          <ellipse rx="11" ry="4.2"/>
          <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
          <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
        </g>
      </svg>
    ),
    html5: (
      <svg viewBox="0 0 512 512" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M108.4 0h295.2c6.6 0 12 5.4 12 12v488c0 6.6-5.4 12-12 12l-147.6-41-147.6 41c-6.6 0-12-5.4-12-12V12c0-6.6 5.4-12 12-12z" fill="#E34F26"/>
        <path d="M256 439.8l105.4-29.2 14.8-165.4H256v194.6z" fill="#F06529"/>
        <path d="M256 124.6h-76.4v42.8h76.4v-42.8zm0 85.6h-76.4v42.8h76.4v-42.8z" fill="#EBEBEB"/>
        <path d="M256 124.6h76.4v42.8H256v-42.8zm0 85.6h76.4v42.8H256v-42.8z" fill="#FFF"/>
      </svg>
    ),
    css3: (
      <svg viewBox="0 0 512 512" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M108.4 0h295.2c6.6 0 12 5.4 12 12v488c0 6.6-5.4 12-12 12l-147.6-41-147.6 41c-6.6 0-12-5.4-12-12V12c0-6.6 5.4-12 12-12z" fill="#1572B6"/>
        <path d="M256 439.8l105.4-29.2 14.8-165.4H256v194.6z" fill="#33A9DC"/>
        <path d="M256 124.6h-76.4v42.8h76.4v-42.8zm0 85.6h-76.4v42.8h76.4v-42.8z" fill="#EBEBEB"/>
        <path d="M256 124.6h76.4v42.8H256v-42.8zm0 85.6h76.4v42.8H256v-42.8z" fill="#FFF"/>
      </svg>
    ),
    javascript: (
      <svg viewBox="0 0 256 256" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 0h256v256H0z" fill="#f7df1e"/>
        <path d="M121.8 197.8c0 14.7-8.8 24.3-24.3 24.3-13.7 0-21.7-7-25-13.7l13.7-8c2.8 5.1 7.2 8.6 12 8.6 7 0 9.8-3.4 9.8-10.3v-70.3h13.8v70.3zm47.2 24.3c-15 0-25.5-7.5-30.8-17.6l12.4-7.2c3.4 6.9 8.9 11.2 17.6 11.2 6.9 0 11.4-3.1 11.4-8.8 0-6-4.6-8.1-15.6-12.8-15.3-6.6-22-13.6-22-26.6 0-13.4 10.3-23.3 26-23.3 12.3 0 21.2 5.5 26.2 14.7l-11.4 7.3c-3-5.3-7.5-8.4-14.7-8.4-5.6 0-9.6 2.8-9.6 7.7 0 5 3.3 7 13.6 11.4 16.3 6.9 24.1 13.7 24.1 27.6 0 15-11.2 24.4-28.8 24.4z" fill="#000"/>
      </svg>
    ),
    nodejs: (
      <svg viewBox="0 0 256 256" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M128 32l84 48.5v97l-84 48.5-84-48.5v-97z" fill="#41B883" fillOpacity="0.1" stroke="#41B883" strokeWidth="12"/>
        <path d="M128 64v128M128 64l56 32v64l-56 32" stroke="#41B883" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    express: (
      <svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="45" fill="#111827" stroke="#9ca3af" strokeWidth="4"/>
        <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="#f3f4f6" fontSize="24" fontFamily="monospace" fontWeight="bold">ex</text>
      </svg>
    ),
    mongodb: (
      <svg viewBox="0 0 64 64" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 4C32 4 16 16 16 32C16 46 32 60 32 60C32 60 48 46 48 32C48 16 32 4 32 4Z" fill="#4ea149" fillOpacity="0.1" stroke="#4ea149" strokeWidth="3"/>
        <path d="M32 10V54M32 20C26 26 26 36 32 42" stroke="#4ea149" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
    python: (
      <svg viewBox="0 0 110 110" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M55 2c-14.7 0-26 1.8-26 12v10h26v4H17C7 28 8 44 8 44s1.2 16.5 11 16.5h8.5v-12c0-8.8 7.2-16 16-16h26V20.5c0-10.2-11.8-12-26-12s-28.5 0-28.5 0v6.8s12.5-1.5 20 0c6.5 1.3 9.5 5 9.5 11.2V26.5h-9.5zm0 106c14.7 0 26-1.8 26-12v-10H55v-4h38c10 0 9-16 9-16s-1.2-16.5-11-16.5h-8.5v12c0 8.8-7.2 16-16 16H40.5v12c0 10.2 11.8 12 26 12s28.5 0 28.5 0v-6.8s-12.5 1.5-20 0c-6.5-1.3-9.5-5-9.5-11.2v-7.8h9.5z" fill="#3776AB"/>
        <path d="M55 108c14.7 0 26-1.8 26-12v-10H55v-4h38c10 0 9-16 9-16s-1.2-16.5-11-16.5h-8.5v12c0 8.8-7.2 16-16 16H40.5v12c0 10.2 11.8 12 26 12z" fill="#FFE873"/>
        <circle cx="39" cy="14" r="3" fill="#FFF"/>
        <circle cx="71" cy="94" r="3" fill="#FFF"/>
      </svg>
    ),
    java: (
      <svg viewBox="0 0 256 256" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M128 0c-70.7 0-128 57.3-128 128s57.3 128 128 128 128-57.3 128-128-57.3-128-128-128zm0 216c-48.6 0-88-39.4-88-88s39.4-88 88-88 88 39.4 88 88-39.4 88-88 88z" fill="none"/>
        <path d="M100.8 167.4c.5-5.8 4.2-11.4 10.3-15.6 4.9-3.4 11.1-6.1 17.5-7.9 3.5-1 7.2-1.7 10.9-2.3 3.6-.6 7-1.1 10.2-1.6 3.1-.5 5.8-1 7.8-1.5 2.1-.5 3.3-1.1 3.5-1.9.4-1.5-1.3-3.1-4.7-4.4-3.3-1.3-8.2-2.1-13.6-2.1-8.5 0-16.5 1.7-22.3 5.1-4.8 2.8-6.9 6-6.6 9.4.5 5.8 4.2 11.4 10.3 15.6l-3.3 6.7z" fill="#f44336"/>
        <path d="M137 99.2c1.7-9.4-2.8-18.4-10.7-22.8-3.7-2.1-8-3.4-12.2-4.1-4.1-.7-7.9-.9-11.2-1-3.2-.1-5.7.1-7.4.4-1.7.3-2.4.8-2.2 1.5.4 1.3 2.1 2.3 5 2.7 2.8.4 6.7.4 11.1.2 7 0 13.5-.7 18.2-2 3.9-1.1 5.6-2.5 5.3-4-.4-2.2-3.3-4.1-8.2-5.4-4.8-1.3-11.2-1.8-17.7-1.4-9.3.6-17.1 2.8-21.7 6.4-3.7 2.8-5 6.1-4 9.5 1.7 9.4 15 15.5 29.8 13.6l10.2 6.8zm-11-20.7c2.6 1.5 4.3 3.7 4.9 6.2.7 2.6-.2 5-2.2 7.1-2 2-4.9 3.4-8 4-3.1.6-6 .5-8.2-.3-2.2-.8-3.6-2.2-4-4.1-.4-1.8.1-3.7 1.5-5.3 1.3-1.6 3.4-2.8 5.9-3.4 2.5-.6 5-.7 7.1-.4 1 .2 2 .5 3 .9v-.7z" fill="#00bcd4"/>
      </svg>
    ),
  };

  const skillGroups = [
    {
      title: "Frontend Development",
      description: "Building responsive, modern, interactive, and high-performance client interfaces.",
      skills: [
        { name: "React.js", logo: techLogos.react, glow: "rgba(97, 218, 251, 0.35)" },
        { name: "HTML5", logo: techLogos.html5, glow: "rgba(227, 79, 38, 0.3)" },
        { name: "CSS3", logo: techLogos.css3, glow: "rgba(21, 114, 182, 0.3)" },
        { name: "JavaScript", logo: techLogos.javascript, glow: "rgba(247, 223, 30, 0.25)" },
      ],
    },
    {
      title: "Backend & Databases",
      description: "Designing RESTful architectures, structured schemas, and robust backend logic.",
      skills: [
        { name: "Node.js", logo: techLogos.nodejs, glow: "rgba(65, 184, 131, 0.3)" },
        { name: "Express.js", logo: techLogos.express, glow: "rgba(156, 163, 175, 0.25)" },
        { name: "MongoDB", logo: techLogos.mongodb, glow: "rgba(78, 161, 73, 0.3)" },
      ],
    },
    {
      title: "Programming Languages",
      description: "Developing robust algorithms and automated scripts using structured coding logic.",
      skills: [
        { name: "Python", logo: techLogos.python, glow: "rgba(55, 118, 171, 0.3)" },
        { name: "JavaScript", logo: techLogos.javascript, glow: "rgba(247, 223, 30, 0.25)" },
      ],
    },
  ];

  return (
    <section id="skills" ref={sectionRef} className="skills-section fade-up">
      <div className="section-header-container">
        <h2 className="section-title">
          Technical <span className="gradient-text">Skills</span>
        </h2>
        <p className="section-subtitle">My core stack and programming languages</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, groupIdx) => (
          <div key={groupIdx} className="skill-category-card stagger-item">
            <h3 className="category-title">{group.title}</h3>
            <p className="category-desc">{group.description}</p>
            
            <div className="skills-list">
              {group.skills.map((skill, skillIdx) => (
                <div 
                  key={skillIdx} 
                  className="skill-item"
                  style={{ "--skill-glow": skill.glow }}
                >
                  <div className="skill-logo-box">
                    {skill.logo}
                  </div>
                  <span className="skill-name">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .skills-section {
          padding: 120px 0;
          position: relative;
          z-index: 10;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2.5rem;
          margin-top: 2rem;
        }

        .skill-category-card {
          background: rgba(10, 15, 30, 0.4);
          border: 1px solid var(--border-color);
          border-radius: 4px;
          padding: 2.25rem;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          position: relative;
          overflow: hidden;
        }

        /* Top-left sci-fi bracket */
        .skill-category-card::before {
          content: "";
          position: absolute;
          top: -1px; left: -1px;
          width: 30px; height: 30px;
          border-top: 2px solid var(--primary-glow);
          border-left: 2px solid var(--primary-glow);
          transition: width 0.3s ease, height 0.3s ease;
        }

        /* Bottom-right sci-fi bracket */
        .skill-category-card::after {
          content: "";
          position: absolute;
          bottom: -1px; right: -1px;
          width: 30px; height: 30px;
          border-bottom: 2px solid var(--primary-glow);
          border-right: 2px solid var(--primary-glow);
          transition: width 0.3s ease, height 0.3s ease;
        }

        .skill-category-card:hover::before,
        .skill-category-card:hover::after {
          width: 100%;
          height: 100%;
          border-color: var(--secondary-glow);
          opacity: 0.5;
        }

        .skill-category-card:hover {
          background: rgba(10, 15, 30, 0.8);
          transform: translateY(-5px);
          box-shadow: 
            0 15px 35px rgba(0, 0, 0, 0.6),
            0 0 30px rgba(253, 24, 67, 0.1);
        }

        .category-title {
          font-size: 1.35rem;
          color: var(--primary-glow);
          border-bottom: 1px dashed rgba(253, 24, 67, 0.3);
          padding-bottom: 0.75rem;
          font-family: var(--font-mono);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        
        .category-title::before {
          content: "> ";
          color: var(--secondary-glow);
        }

        .category-desc {
          font-size: 0.92rem;
          color: var(--text-secondary);
          line-height: 1.5;
          font-family: var(--font-body);
        }

        .skills-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-top: 0.5rem;
          position: relative;
          z-index: 2;
        }

        .skill-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: rgba(253, 24, 67, 0.03);
          border: 1px solid rgba(253, 24, 67, 0.1);
          padding: 0.75rem;
          border-radius: 4px;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
        }

        .skill-item::before {
          content: "";
          position: absolute;
          left: 0; top: 0;
          height: 100%; width: 2px;
          background: var(--skill-glow);
          opacity: 0.5;
        }

        .skill-item:hover {
          background: rgba(253, 24, 67, 0.08);
          border-color: rgba(253, 24, 67, 0.4);
          transform: scale(1.03);
          box-shadow: inset 0 0 10px rgba(253, 24, 67, 0.1), 0 0 15px var(--skill-glow);
        }

        .skill-item:hover::before {
          width: 100%;
          opacity: 0.1;
          transition: width 0.3s ease;
        }

        .skill-logo-box {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          filter: drop-shadow(0 0 5px var(--skill-glow));
        }

        .skill-logo-box svg {
          width: 100%;
          height: 100%;
        }

        .skill-name {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-secondary);
          transition: color 0.3s ease;
          font-family: var(--font-mono);
          letter-spacing: 0.05em;
        }

        .skill-item:hover .skill-name {
          color: #fff;
          text-shadow: 0 0 5px #fff;
        }

        @media (max-width: 480px) {
          .skills-list {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
