import React from "react";
import { Briefcase, GraduationCap, Calendar, MapPin, Award } from "lucide-react";

export default function Experience({ sectionRef }) {
  const experiences = [
    {
      type: "work",
      title: "Software Developer Intern",
      organization: "Hema's Enterprises Pvt. Ltd. (HEPL)",
      duration: "Feb 2026 – May 2026",
      location: "Chennai, Tamil Nadu, India",
      description: [
        "Engineered a production-grade UPI Payment Gateway into a no-code SaaS platform (Node.js, Express.js), reducing manual coding overhead by 40% and supporting 200+ active users.",
        "Architected a full-stack CRUD app with OAuth 2.0 — dynamic API key generation, scope-based access control, and automated token rotation — achieving zero security incidents in production.",
        "Built an API key testing pipeline using Jest (endpoint security, performance benchmarking); reduced bug escape rate by 25%.",
        "Developed an automated Civic Issue Detection System using ML classification algorithms to auto-categorize community reports, reducing manual triaging time by 35%.",
        "Delivered scalable RESTful APIs and React.js frontends across full MERN stack with CI/CD; completed 3+ full SDLC cycles."
      ],
      badge: "SaaS & Core Dev",
    },
    {
      type: "work",
      title: "Junior Web Developer Intern",
      organization: "ENTRYKODE IT Solutions",
      duration: "Jul 2025 – Aug 2025",
      location: "Avadi, Tamil Nadu, India",
      description: [
        "Built a full-stack e-commerce app (TypeScript, Node.js, MongoDB) with product catalog, user authentication, and shopping cart; tested with 100+ users.",
        "Designed responsive cross-browser UIs achieving Lighthouse scores above 85; contributed to on-time release of 4 features across 2 Agile sprint cycles."
      ],
      badge: "Full Stack Internship",
    },
    {
      type: "education",
      title: "B.Tech in Information Technology",
      organization: "Aalim Muhammed Salegh College of Engineering",
      duration: "Graduating (Ongoing/Completed)",
      location: "Chennai, India",
      description: [
        "Rigorous coursework in algorithms, data structures, database management systems, and software engineering.",
        "Active participation in coding clubs, full-stack workshops, and technical presentations.",
        "Acquired specialized expertise in web technologies, JavaScript ecosystems, and Python scripting.",
      ],
      badge: "Undergraduate Degree",
    },
  ];

  return (
    <section id="experience" ref={sectionRef} className="experience-section fade-up">
      <div className="section-header-container">
        <h2 className="section-title">
          My <span className="gradient-text">Journey</span>
        </h2>
        <p className="section-subtitle">A timeline of my professional experience and education</p>
      </div>

      <div className="timeline-wrapper">
        <div className="timeline-line"></div>
        {experiences.map((item, index) => (
          <div key={index} className={`timeline-item-container ${item.type}`}>
            <div className="timeline-marker-dot">
              {item.type === "work" ? <Briefcase size={16} /> : <GraduationCap size={16} />}
            </div>
            
            <div className="timeline-card">
              <div className="timeline-card-header">
                <span className="timeline-card-badge">{item.badge}</span>
                <div className="timeline-card-time">
                  <Calendar size={14} />
                  <span>{item.duration}</span>
                </div>
              </div>

              <h3 className="timeline-card-title">{item.title}</h3>
              <h4 className="timeline-card-org">
                {item.organization}
                <span className="timeline-card-loc">
                  <MapPin size={12} />
                  {item.location}
                </span>
              </h4>

              <ul className="timeline-card-list">
                {item.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .experience-section {
          padding: 100px 0;
          position: relative;
          z-index: 10;
        }

        .section-header-container {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          margin-bottom: 0.5rem;
        }

        .section-subtitle {
          color: var(--text-secondary);
          font-size: 1rem;
        }

        .timeline-wrapper {
          max-width: 850px;
          margin: 0 auto;
          position: relative;
          padding: 2rem 0;
        }

        .timeline-line {
          position: absolute;
          left: 31px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: rgba(0, 240, 255, 0.2);
          overflow: hidden;
        }

        /* Animated data pulse in the conduit */
        .timeline-line::after {
          content: "";
          position: absolute;
          top: -50px;
          left: 0;
          width: 100%;
          height: 50px;
          background: linear-gradient(to bottom, transparent, var(--primary-glow), transparent);
          animation: dataFlow 3s linear infinite;
        }

        @keyframes dataFlow {
          0% { top: -50px; }
          100% { top: 100%; }
        }

        .timeline-item-container {
          position: relative;
          padding-left: 80px;
          margin-bottom: 4rem;
        }

        .timeline-item-container:last-child {
          margin-bottom: 0;
        }

        /* Sci-Fi Node Marker */
        .timeline-marker-dot {
          position: absolute;
          left: 17px;
          top: 10px;
          width: 30px;
          height: 30px;
          background: var(--bg-deep);
          border: 2px solid var(--primary-glow);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary-glow);
          z-index: 2;
          transition: all 0.3s ease;
          border-radius: 4px; /* Square nodes */
          transform: rotate(45deg);
        }

        .timeline-marker-dot > * {
          transform: rotate(-45deg);
        }

        .timeline-item-container.work .timeline-marker-dot {
          border-color: var(--primary-glow);
          color: var(--primary-glow);
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.4);
        }

        .timeline-item-container.education .timeline-marker-dot {
          border-color: var(--secondary-glow);
          color: var(--secondary-glow);
          box-shadow: 0 0 15px rgba(255, 0, 60, 0.4);
        }

        /* Connecting wire from line to card */
        .timeline-card::before {
          content: "";
          position: absolute;
          left: -40px;
          top: 24px;
          width: 40px;
          height: 2px;
          background: rgba(0, 240, 255, 0.3);
          transition: background 0.3s ease;
        }

        .timeline-card {
          background: rgba(10, 15, 30, 0.6);
          border: 1px solid var(--border-color);
          border-left: 3px solid var(--primary-glow);
          padding: 2rem;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
        }

        .timeline-item-container.education .timeline-card {
          border-left-color: var(--secondary-glow);
        }

        .timeline-item-container.education .timeline-card::before {
          background: rgba(255, 0, 60, 0.3);
        }

        .timeline-item-container:hover .timeline-marker-dot {
          transform: scale(1.3) rotate(45deg);
          background: var(--primary-glow);
          color: var(--bg-deep);
        }

        .timeline-item-container.education:hover .timeline-marker-dot {
          background: var(--secondary-glow);
          color: var(--bg-deep);
        }

        .timeline-item-container:hover .timeline-card {
          transform: translateX(10px);
          background: rgba(20, 25, 45, 0.8);
          border-color: var(--primary-glow);
          box-shadow: 0 0 30px rgba(0, 240, 255, 0.15);
        }
        
        .timeline-item-container:hover .timeline-card::before {
          background: var(--primary-glow);
          box-shadow: 0 0 10px var(--primary-glow);
        }

        .timeline-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .timeline-card-badge {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-primary);
          background: rgba(0, 240, 255, 0.15);
          border: 1px solid rgba(0, 240, 255, 0.3);
          padding: 0.2rem 0.6rem;
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        
        .timeline-item-container.education .timeline-card-badge {
          background: rgba(255, 0, 60, 0.15);
          border-color: rgba(255, 0, 60, 0.3);
        }

        .timeline-card-time {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.85rem;
          color: var(--primary-glow);
          font-family: var(--font-mono);
          letter-spacing: 0.05em;
        }
        
        .timeline-item-container.education .timeline-card-time {
          color: var(--secondary-glow);
        }

        .timeline-card-title {
          font-size: 1.35rem;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
          font-family: var(--font-display);
          letter-spacing: 0.05em;
        }

        .timeline-card-org {
          font-size: 1rem;
          color: var(--text-secondary);
          font-weight: 500;
          margin-bottom: 1.25rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
          font-family: var(--font-mono);
        }

        .timeline-card-loc {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 400;
        }

        .timeline-card-list {
          padding-left: 1.25rem;
          color: var(--text-secondary);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          font-size: 0.95rem;
          line-height: 1.6;
        }

        .timeline-card-list li::marker {
          color: var(--primary-glow);
        }
        
        .timeline-item-container.education .timeline-card-list li::marker {
          color: var(--secondary-glow);
        }

        @media (max-width: 768px) {
          .timeline-line {
            left: 21px;
          }
          
          .timeline-item-container {
            padding-left: 55px;
          }
          
          .timeline-marker-dot {
            left: 5px;
            width: 30px;
            height: 30px;
          }
          
          .timeline-card {
            padding: 1.5rem;
          }
          
          .timeline-card-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </section>
  );
}
