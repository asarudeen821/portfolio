import React, { useState } from "react";
import { Download, ExternalLink, Briefcase, GraduationCap, Cpu, FileText, Terminal, Award, Mail, Phone, MapPin, User, ChevronRight } from "lucide-react";

export default function Resume({ sectionRef }) {
  const [activeTab, setActiveTab] = useState("summary");

  const tabs = [
    { id: "summary", label: "Overview", icon: <User size={16} /> },
    { id: "skills", label: "Skills Matrix", icon: <Cpu size={16} /> },
    { id: "experience", label: "Experience", icon: <Briefcase size={16} /> },
    { id: "projects", label: "Projects", icon: <Terminal size={16} /> },
    { id: "education", label: "Education & Certs", icon: <GraduationCap size={16} /> },
  ];

  const resumeData = {
    name: "MOHAMED ASARUDEEN S",
    title: "Full-Stack Developer (MERN) | Backend Integration Specialist",
    email: "deenasaru729@gmail.com",
    phone: "+91-8056694908",
    location: "Cuddalore, Tamil Nadu, India",
    linkedin: "https://www.linkedin.com/in/mohamed-asarudeen-094511259/",
    github: "https://github.com/asarudeen821",
    summary: "Full-Stack Developer (MERN Stack) with internship experience building production-grade, scalable web applications, advanced event-driven API integrations, and secure data workflows. Skilled in JavaScript, TypeScript, React.js, Node.js, Express.js, MongoDB, REST API development, OAuth 2.0, CI/CD, and Agile delivery, with hands-on expertise in algorithm optimization, machine learning classification, and database design. B.Tech in Information Technology (Expected Jun 2026).",
    skills: {
      frontend: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "React.js"],
      backend: ["Node.js", "Express.js", "REST API Development", "OAuth 2.0", "JWT Authentication"],
      database: ["MongoDB", "CRUD Operations", "Database Design"],
      ai_ml: ["Machine Learning", "ML Classification", "API Context Orchestration", "Heuristic Search Algorithms", "Data Architectures"],
      tools: ["Git & GitHub", "GitHub Copilot", "Cursor", "Jest (Testing)", "CI/CD", "Agile/Scrum", "SDLC", "Vercel", "Netlify"]
    },
    experience: [
      {
        role: "Software Developer Intern",
        company: "Hema's Enterprises Pvt. Ltd. (HEPL)",
        period: "Feb 2026 – May 2026",
        location: "Chennai, India",
        highlights: [
          "Engineered a production-grade UPI Payment Gateway into a no-code SaaS platform (Node.js, Express.js), reducing manual coding overhead by 40% and supporting 200+ active users.",
          "Architected a full-stack CRUD application with OAuth 2.0 — dynamic API key generation, scope-based access control, and automated token rotation — achieving zero security incidents in production.",
          "Built an API testing pipeline using Jest for endpoint security and performance benchmarking, reducing bug escape rate by 25%.",
          "Developed an automated Civic Issue Detection System using ML classification algorithms, cutting manual triaging time by 35%."
        ]
      },
      {
        role: "Junior Web Developer Intern",
        company: "ENTRYKODE IT Solutions",
        period: "Jul 2025 – Aug 2025",
        location: "Avadi, India",
        highlights: [
          "Built a full-stack e-commerce application (TypeScript, Node.js, MongoDB) with product catalog, authentication, and shopping cart, tested with 100+ users.",
          "Designed responsive, cross-browser UIs achieving Lighthouse scores above 85 across 4 features in 2 Agile sprint cycles."
        ]
      }
    ],
    projects: [
      {
        name: "Mathina FreshHub — Smart Food Delivery Platform",
        tech: "React.js · Node.js · Express.js · MongoDB · Vercel",
        period: "Mar–Jun 2026",
        description: "Built full-stack delivery platform with user-tailored smart recipe recommendation system and JWT-secured REST APIs."
      },
      {
        name: "Civic Connect Platform — Automated Grievance System",
        tech: "React.js · Node.js · Express.js · MongoDB",
        period: "Mar–Jun 2026",
        description: "Multi-role grievance platform with geo-tagged mapping, automated priority sorting, and location-based routing algorithms."
      },
      {
        name: "Sky Travels — Flight Booking Platform",
        tech: "React.js · Node.js · Express.js · MongoDB",
        period: "Jan–Feb 2026",
        description: "Real-time seat selection with custom search heuristics and personalized travel recommendation algorithms, cutting booking time by 20%."
      },
      {
        name: "E-Commerce Platform — MERN Full-Stack",
        tech: "React.js · Node.js · Express.js · MongoDB · OAuth 2.0 · Netlify",
        period: "Sep–Nov 2025",
        description: "Production-grade platform with OAuth 2.0 and multi-step checkout, handling 300+ concurrent sessions."
      }
    ],
    education: {
      degree: "B.Tech in Information Technology",
      institution: "Anna University (Aalim Muhammed Salegh College of Engineering)",
      period: "Nov 2022 – Jun 2026 (Expected)",
      location: "Chennai, India"
    },
    certifications: [
      "MERN Stack Software Development — Hema's Enterprises Pvt. Ltd. (HEPL)",
      "Introduction to Front-End Development — Simplilearn",
      "Web Development Job Landscape (MDL-267) — IBM SkillsBuild",
      "Python: Mastering the Essentials — Scaler",
      "AINCAT 2025 — Top performer among 50,000+ participants (Naukri Campus)"
    ]
  };

  return (
    <section id="resume" ref={sectionRef} className="resume-section fade-up">
      <div className="section-header-container">
        <h2 className="section-title">
          Interactive <span className="gradient-text">Resume</span>
        </h2>
        <p className="section-subtitle">Explore my digital qualifications dossier and download a print copy</p>
      </div>

      <div className="resume-dossier-grid">
        {/* Left Side: Summary Card & Action Center */}
        <div className="resume-summary-sidebar stagger-item">
          <div className="dossier-profile-card">
            <div className="profile-glowing-circle">
              <FileText size={32} className="resume-icon-glowing" />
            </div>
            <h3>{resumeData.name}</h3>
            <p className="sidebar-role">{resumeData.title}</p>
            
            <div className="sidebar-contact-list">
              <div className="contact-item">
                <Mail size={16} />
                <a href={`mailto:${resumeData.email}`}>{resumeData.email}</a>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <a href={`tel:${resumeData.phone.replace(/[^0-9+]/g, '')}`}>{resumeData.phone}</a>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>{resumeData.location}</span>
              </div>
            </div>

            <div className="sidebar-action-buttons">
              <a 
                href="/assets/MOHAMED_ASARUDEEN_S_Resume.pdf" 
                download="MOHAMED_ASARUDEEN_S_Resume.pdf" 
                className="btn-primary resume-download-btn"
              >
                <span>Download PDF</span>
                <Download size={16} />
              </a>
              <a 
                href="/assets/MOHAMED_ASARUDEEN_S_Resume.html" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="resume-view-btn"
              >
                <span>View Resume</span>
                <ExternalLink size={16} />
              </a>
              <a 
                href={resumeData.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="dossier-social-link github-btn"
                title="GitHub"
              >
                <span className="social-text">GitHub Profile</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Tabs and Details Pane */}
        <div className="resume-content-pane stagger-item">
          {/* Dossier Tabs Header */}
          <div className="dossier-tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`dossier-tab-btn ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Dossier Panel Content */}
          <div className="dossier-panel-body">
            {activeTab === "summary" && (
              <div className="panel-tab-content anim-fade-in">
                <h3 className="panel-heading">&gt; Executive Summary</h3>
                <p className="summary-paragraph">{resumeData.summary}</p>
                <div className="quick-tags-container">
                  <span className="dossier-pill">MERN Stack</span>
                  <span className="dossier-pill">ML & Classification</span>
                  <span className="dossier-pill">Custom Integrations</span>
                  <span className="dossier-pill">Automated Workflows</span>
                  <span className="dossier-pill">OAuth 2.0</span>
                </div>
              </div>
            )}

            {activeTab === "skills" && (
              <div className="panel-tab-content anim-fade-in">
                <h3 className="panel-heading">&gt; Tech Stack Matrix</h3>
                <div className="skills-matrix-layout">
                  <div className="matrix-cat">
                    <h4>Languages & Frontend</h4>
                    <div className="matrix-tags">
                      {resumeData.skills.frontend.map((s, idx) => <span key={idx} className="matrix-tag-badge cyan">{s}</span>)}
                    </div>
                  </div>
                  <div className="matrix-cat">
                    <h4>Backend & API</h4>
                    <div className="matrix-tags">
                      {resumeData.skills.backend.map((s, idx) => <span key={idx} className="matrix-tag-badge magenta">{s}</span>)}
                    </div>
                  </div>
                  <div className="matrix-cat">
                    <h4>Database & Architecture</h4>
                    <div className="matrix-tags">
                      {resumeData.skills.database.map((s, idx) => <span key={idx} className="matrix-tag-badge purple">{s}</span>)}
                    </div>
                  </div>
                  <div className="matrix-cat">
                    <h4>Algorithms & Data Architectures</h4>
                    <div className="matrix-tags">
                      {resumeData.skills.ai_ml.map((s, idx) => <span key={idx} className="matrix-tag-badge AI">{s}</span>)}
                    </div>
                  </div>
                  <div className="matrix-cat">
                    <h4>Tools & Practices</h4>
                    <div className="matrix-tags">
                      {resumeData.skills.tools.map((s, idx) => <span key={idx} className="matrix-tag-badge tools">{s}</span>)}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "experience" && (
              <div className="panel-tab-content anim-fade-in">
                <h3 className="panel-heading">&gt; Professional Experience Timeline</h3>
                <div className="dossier-timeline">
                  {resumeData.experience.map((exp, idx) => (
                    <div className="dossier-timeline-item" key={idx}>
                      <div className="timeline-dot-dossier"></div>
                      <div className="timeline-meta-dossier">
                        <span className="timeline-period-dossier">{exp.period}</span>
                        <span className="timeline-location-dossier">{exp.location}</span>
                      </div>
                      <h4 className="timeline-role-dossier">{exp.role}</h4>
                      <h5 className="timeline-company-dossier">{exp.company}</h5>
                      <ul className="timeline-list-dossier">
                        {exp.highlights.map((h, i) => (
                          <li key={i}><ChevronRight size={12} className="bullet-chevron" /> {h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "projects" && (
              <div className="panel-tab-content anim-fade-in">
                <h3 className="panel-heading">&gt; Core Repositories</h3>
                <div className="dossier-projects-grid">
                  {resumeData.projects.map((proj, idx) => (
                    <div className="dossier-project-card" key={idx}>
                      <h4 className="project-title-dossier">{proj.name}</h4>
                      <div className="project-tech-dossier">{proj.tech}</div>
                      <p className="project-desc-dossier">{proj.description}</p>
                      <span className="project-time-dossier">{proj.period}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "education" && (
              <div className="panel-tab-content anim-fade-in">
                <h3 className="panel-heading">&gt; Academic & Certifications Dossier</h3>
                
                <div className="dossier-education-box">
                  <div className="edu-icon-badge"><GraduationCap size={20} /></div>
                  <div className="edu-details-dossier">
                    <h4>{resumeData.education.degree}</h4>
                    <p className="edu-inst">{resumeData.education.institution}</p>
                    <div className="edu-meta-row">
                      <span>{resumeData.education.period}</span>
                      <span className="edu-separator">•</span>
                      <span>{resumeData.education.location}</span>
                    </div>
                  </div>
                </div>

                <h4 className="sub-section-heading-dossier"><Award size={16} /> Verified Credentials</h4>
                <div className="dossier-certs-list">
                  {resumeData.certifications.map((cert, idx) => (
                    <div className="dossier-cert-item" key={idx}>
                      <span className="cert-bullet">⚡</span>
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .resume-section {
          padding: 100px 0 60px 0;
          position: relative;
          z-index: 10;
        }

        .resume-dossier-grid {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 2.5rem;
          margin-top: 3rem;
        }

        /* Sidebar Styling */
        .dossier-profile-card {
          background: rgba(10, 15, 30, 0.4);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 2.5rem 1.75rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
          position: sticky;
          top: 100px;
        }

        .profile-glowing-circle {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(253, 24, 67, 0.05);
          border: 1px solid rgba(253, 24, 67, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          box-shadow: 0 0 20px rgba(253, 24, 67, 0.15), inset 0 0 15px rgba(253, 24, 67, 0.1);
        }

        .resume-icon-glowing {
          color: var(--primary-glow);
          filter: drop-shadow(0 0 8px var(--primary-glow));
          animation: pulseIcon 3s infinite alternate;
        }

        @keyframes pulseIcon {
          0% { transform: scale(1); filter: drop-shadow(0 0 5px var(--primary-glow)); }
          100% { transform: scale(1.08); filter: drop-shadow(0 0 12px var(--primary-glow)); }
        }

        .dossier-profile-card h3 {
          font-size: 1.25rem;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
          font-family: var(--font-display);
          letter-spacing: 0.05em;
        }

        .sidebar-role {
          font-size: 0.85rem;
          color: var(--primary-glow);
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 2rem;
          border-bottom: 1px solid rgba(253, 24, 67, 0.1);
          padding-bottom: 0.75rem;
          width: 100%;
        }

        .sidebar-contact-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          width: 100%;
          text-align: left;
          margin-bottom: 2.25rem;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .contact-item svg {
          color: var(--primary-glow);
          opacity: 0.8;
          flex-shrink: 0;
        }

        .contact-item a {
          color: var(--text-secondary);
          text-decoration: none;
          transition: color 0.2s ease;
          word-break: break-all;
        }

        .contact-item a:hover {
          color: var(--primary-glow);
        }

        .sidebar-action-buttons {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .resume-download-btn {
          width: 100%;
          justify-content: center;
          padding: 0.85rem;
          font-weight: 600;
          font-size: 0.9rem;
          font-family: var(--font-mono);
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .resume-view-btn {
          width: 100%;
          justify-content: center;
          padding: 0.85rem;
          font-weight: 600;
          font-size: 0.9rem;
          font-family: var(--font-mono);
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: var(--text-primary);
          border-radius: 4px;
          text-decoration: none;
          text-transform: uppercase;
          transition: all 0.3s ease;
        }

        .resume-view-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: var(--primary-glow);
          color: var(--primary-glow);
          box-shadow: 0 0 15px rgba(253, 24, 67, 0.2);
        }

        .github-btn {
          width: 100%;
          justify-content: center;
          padding: 0.75rem;
        }

        .dossier-social-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          background: transparent;
          border: 1px solid var(--border-color);
          border-radius: 4px;
          padding: 0.6rem 0.5rem;
          color: var(--text-secondary);
          font-family: var(--font-mono);
          font-size: 0.8rem;
          text-decoration: none;
          text-transform: uppercase;
          transition: all 0.3s ease;
        }

        .dossier-social-link:hover {
          color: var(--primary-glow);
          border-color: var(--primary-glow);
          background: rgba(253, 24, 67, 0.05);
          box-shadow: 0 0 10px rgba(253, 24, 67, 0.1);
        }

        /* Right Panel Styling */
        .resume-content-pane {
          background: rgba(10, 15, 30, 0.25);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          overflow: hidden;
          min-height: 520px;
        }

        .dossier-tabs {
          display: flex;
          overflow-x: auto;
          background: rgba(5, 5, 10, 0.5);
          border-bottom: 1px solid var(--border-color);
          scrollbar-width: none; /* Firefox */
        }

        .dossier-tabs::-webkit-scrollbar {
          display: none; /* Safari & Chrome */
        }

        .dossier-tab-btn {
          flex: 1;
          min-width: 120px;
          background: transparent;
          border: none;
          border-right: 1px solid rgba(253, 24, 67, 0.1);
          color: var(--text-secondary);
          padding: 1.15rem 1rem;
          font-family: var(--font-mono);
          font-weight: 600;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
        }

        .dossier-tab-btn:hover {
          color: var(--primary-glow);
          background: rgba(253, 24, 67, 0.02);
        }

        .dossier-tab-btn.active {
          color: var(--primary-glow);
          background: rgba(253, 24, 67, 0.05);
        }

        .dossier-tab-btn.active::after {
          content: "";
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 3px;
          background: var(--primary-glow);
          box-shadow: 0 0 10px var(--primary-glow);
        }

        .dossier-panel-body {
          padding: 2.25rem;
          flex-grow: 1;
        }

        .panel-heading {
          font-size: 1.1rem;
          color: var(--primary-glow);
          font-family: var(--font-mono);
          margin-bottom: 1.75rem;
          letter-spacing: 0.05em;
          border-bottom: 1px dashed rgba(253, 24, 67, 0.2);
          padding-bottom: 0.5rem;
        }

        /* Animation */
        .anim-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Summary Tab Content */
        .summary-paragraph {
          font-size: 1rem;
          line-height: 1.7;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          text-align: justify;
        }

        .quick-tags-container {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .dossier-pill {
          background: rgba(253, 24, 67, 0.06);
          border: 1px solid rgba(253, 24, 67, 0.2);
          color: var(--primary-glow);
          padding: 0.4rem 1rem;
          border-radius: 20px;
          font-family: var(--font-mono);
          font-size: 0.85rem;
          letter-spacing: 0.02em;
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
        }

        /* Skills Matrix Tab */
        .skills-matrix-layout {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .matrix-cat {
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.03);
          border-left: 2px solid var(--border-color);
          padding: 1.25rem;
          border-radius: 4px;
        }

        .matrix-cat h4 {
          font-size: 0.95rem;
          font-family: var(--font-mono);
          color: var(--text-primary);
          margin-bottom: 0.75rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .matrix-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
        }

        .matrix-tag-badge {
          font-size: 0.85rem;
          padding: 0.3rem 0.75rem;
          border-radius: 3px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-secondary);
        }

        .matrix-tag-badge.cyan { border-color: rgba(253, 24, 67, 0.25); color: #cffafe; background: rgba(253, 24, 67, 0.02); }
        .matrix-tag-badge.magenta { border-color: rgba(255, 0, 60, 0.25); color: #ffe4e6; background: rgba(255, 0, 60, 0.02); }
        .matrix-tag-badge.purple { border-color: rgba(189, 0, 255, 0.25); color: #fae8ff; background: rgba(189, 0, 255, 0.02); }
        .matrix-tag-badge.AI { border-color: #00ffb3; color: #d1fae5; background: rgba(0, 255, 179, 0.02); }
        .matrix-tag-badge.tools { border-color: #f59e0b; color: #fef3c7; background: rgba(245, 158, 11, 0.02); }

        /* Timeline Tab Content */
        .dossier-timeline {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          position: relative;
          padding-left: 1.5rem;
          border-left: 1px dashed rgba(253, 24, 67, 0.2);
          margin-top: 1rem;
        }

        .dossier-timeline-item {
          position: relative;
        }

        .timeline-dot-dossier {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--primary-glow);
          box-shadow: 0 0 8px var(--primary-glow);
          position: absolute;
          left: -20px;
          top: 6px;
        }

        .timeline-meta-dossier {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.4rem;
          font-family: var(--font-mono);
          font-size: 0.8rem;
        }

        .timeline-period-dossier {
          color: var(--secondary-glow);
          font-weight: 600;
        }

        .timeline-location-dossier {
          color: var(--text-muted);
        }

        .timeline-role-dossier {
          font-size: 1.05rem;
          color: var(--text-primary);
          margin-bottom: 0.15rem;
          font-weight: 700;
        }

        .timeline-company-dossier {
          font-size: 0.9rem;
          color: var(--primary-glow);
          margin-bottom: 0.75rem;
          font-family: var(--font-mono);
          letter-spacing: 0.02em;
        }

        .timeline-list-dossier {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .timeline-list-dossier li {
          font-size: 0.88rem;
          line-height: 1.5;
          color: var(--text-secondary);
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          text-align: justify;
        }

        .bullet-chevron {
          color: var(--primary-glow);
          margin-top: 4px;
          flex-shrink: 0;
        }

        /* Projects Tab Content */
        .dossier-projects-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }

        .dossier-project-card {
          background: rgba(0, 0, 0, 0.25);
          border: 1px solid rgba(255, 255, 255, 0.03);
          border-top: 2px solid var(--border-glow);
          padding: 1.25rem;
          border-radius: 4px;
          display: flex;
          flex-direction: column;
        }

        .project-title-dossier {
          font-size: 0.95rem;
          color: var(--text-primary);
          margin-bottom: 0.35rem;
          font-weight: 700;
        }

        .project-tech-dossier {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--primary-glow);
          margin-bottom: 0.75rem;
        }

        .project-desc-dossier {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 1rem;
          flex-grow: 1;
        }

        .project-time-dossier {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--text-muted);
          align-self: flex-end;
        }

        /* Education Tab Content */
        .dossier-education-box {
          display: flex;
          gap: 1.25rem;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.02);
          padding: 1.5rem;
          border-radius: 4px;
          margin-bottom: 2.25rem;
        }

        .edu-icon-badge {
          width: 44px;
          height: 44px;
          border-radius: 4px;
          background: rgba(253, 24, 67, 0.08);
          border: 1px solid rgba(253, 24, 67, 0.2);
          color: var(--primary-glow);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .edu-details-dossier h4 {
          font-size: 1rem;
          color: var(--text-primary);
          margin-bottom: 0.2rem;
          font-weight: 700;
        }

        .edu-inst {
          font-size: 0.9rem;
          color: var(--primary-glow);
          margin-bottom: 0.4rem;
        }

        .edu-meta-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .edu-separator {
          color: rgba(255, 255, 255, 0.1);
        }

        .sub-section-heading-dossier {
          font-size: 0.95rem;
          color: var(--text-primary);
          margin-bottom: 1rem;
          font-family: var(--font-display);
          letter-spacing: 0.05em;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 0.5rem;
        }

        .dossier-certs-list {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .dossier-cert-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.88rem;
          color: var(--text-secondary);
        }

        .cert-bullet {
          color: var(--secondary-glow);
          font-size: 0.8rem;
        }

        /* Responsive styling */
        @media (max-width: 992px) {
          .resume-dossier-grid {
            grid-template-columns: 1fr;
          }
          
          .dossier-profile-card {
            position: relative;
            top: 0;
            padding: 2rem 1.5rem;
          }

          .dossier-panel-body {
            padding: 1.5rem;
          }

          .dossier-projects-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 576px) {
          .dossier-tab-btn span {
            display: none; /* Show only icons on very small screens */
          }
          .dossier-tab-btn {
            min-width: auto;
            padding: 1rem;
          }
        }
      `}</style>
    </section>
  );
}
