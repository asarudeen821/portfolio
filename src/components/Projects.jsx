import React, { useState, useEffect, useCallback } from "react";
import ThreeDCard from "./ThreeDCard";
import { ExternalLink, X, Maximize2, ArrowLeft } from "lucide-react";

// Inline Github Icon to avoid ESM bundling issues
const GithubIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

// Loading spinner for iframe
const LoadingSpinner = () => (
  <div className="iframe-loading-spinner">
    <div className="spinner-ring"></div>
    <p className="spinner-text">Loading project...</p>
  </div>
);

export default function Projects({ sectionRef }) {
  const [filter, setFilter] = useState("all");
  const [viewProject, setViewProject] = useState(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const projectsData = [
    {
      id: 1,
      title: "Mathina Online Delivery",
      category: "fullstack",
      description: "A full-stack online food delivery platform featuring real-time checkout, food category filtering, customized shopping carts, and interactive visual status alerts.",
      tags: ["React", "Express", "Node.js", "MongoDB", "TailwindCSS"],
      github: "https://github.com/asarudeen821",
      live: "https://mathina-online-devilery.vercel.app/",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 17h20M5 17a7 7 0 0 0 14 0M12 2v3M9 3v2M15 3v2"/>
        </svg>
      ),
      color: "var(--accent-glow)",
    },
    {
      id: 2,
      title: "Civic Connect Platform",
      category: "fullstack",
      description: "An automated civic issue detection and prioritization system that auto-classifies community reports using machine learning classification algorithms, reducing manual triaging overhead by 35%.",
      tags: ["ML Classification", "React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/asarudeen821",
      live: "https://civic-sense-ai-69e1f694.base44.app/",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <circle cx="12" cy="11" r="3"/>
          <path d="M12 8v6M9 11h6"/>
        </svg>
      ),
      color: "var(--primary-glow)",
    },
    {
      id: 3,
      title: "MA Sky Travels Platform",
      category: "frontend",
      description: "A premium travel planning and booking interface with immersive custom search algorithms, pricing charts, and fluid user journey navigation.",
      tags: ["React.js", "Vite", "Vanilla CSS", "Context API"],
      github: "https://github.com/asarudeen821",
      live: "https://ma-sky-travels-platform.lovable.app/",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
        </svg>
      ),
      color: "var(--secondary-glow)",
    },
    {
      id: 4,
      title: "Reliable Muffin E-Commerce",
      category: "fullstack",
      description: "A secure online storefront featuring comprehensive client login authentication, product catalog filters, dynamic carts, and payment checkout simulation.",
      tags: ["Node.js", "Express.js", "React.js", "MongoDB", "OAuth 2.0"],
      github: "https://github.com/asarudeen821",
      live: "https://reliable-muffin-c445b2.netlify.app/",
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6z"/>
          <path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>
        </svg>
      ),
      color: "var(--accent-glow)",
    },
  ];

  const filteredProjects = filter === "all" 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  // Open the project viewer modal
  const handleViewProject = (e, project) => {
    e.preventDefault();
    e.stopPropagation();
    setIframeLoaded(false);
    setViewProject(project);
    document.body.style.overflow = "hidden";
  };

  // Close the project viewer modal
  const closeViewer = useCallback(() => {
    setViewProject(null);
    setIframeLoaded(false);
    document.body.style.overflow = "";
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && viewProject) {
        closeViewer();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewProject, closeViewer]);

  return (
    <section id="projects" ref={sectionRef} className="projects-section fade-up">
      <div className="section-header-container">
        <h2 className="section-title">
          <span className="gradient-text">Projects</span>
        </h2>
        <p className="section-subtitle">A showcase of full-stack MERN and client-side applications</p>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        <button 
          className={`filter-btn ${filter === "all" ? "active" : ""}`} 
          onClick={() => setFilter("all")}
        >
          All Projects
        </button>
        <button 
          className={`filter-btn ${filter === "fullstack" ? "active" : ""}`} 
          onClick={() => setFilter("fullstack")}
        >
          MERN / Full Stack
        </button>
        <button 
          className={`filter-btn ${filter === "frontend" ? "active" : ""}`} 
          onClick={() => setFilter("frontend")}
        >
          Front End
        </button>
      </div>

      {/* Projects Grid with 3D Card tilt */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ThreeDCard key={project.id} className="project-card-wrapper">
            <div className="project-card-content">
              <div 
                className="project-icon-box"
                style={{ 
                  background: `rgba(99, 102, 241, 0.1)`, 
                  color: project.color,
                  border: `1px solid rgba(99, 102, 241, 0.2)`
                }}
              >
                {project.icon}
              </div>
              
              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-description">{project.description}</p>
              
              <div className="project-tags">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="project-tag-badge">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link-btn" title="Github Code">
                  <GithubIcon size={18} />
                  <span>Code</span>
                </a>
                <button
                  className="project-link-btn highlight"
                  title="View Project"
                  onClick={(e) => handleViewProject(e, project)}
                  type="button"
                >
                  <ExternalLink size={18} />
                  <span>View Project</span>
                </button>
              </div>
            </div>
          </ThreeDCard>
        ))}
      </div>

      {/* ===== Project Viewer Modal (In-Page Preview) ===== */}
      {viewProject && (
        <div className="project-viewer-overlay" onClick={closeViewer}>
          <div className="project-viewer-modal" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header / Toolbar */}
            <div className="project-viewer-header">
              <button className="viewer-back-btn" onClick={closeViewer} title="Close viewer">
                <ArrowLeft size={20} />
                <span>Back to Projects</span>
              </button>
              <div className="viewer-title-bar">
                <div className="viewer-dot-group">
                  <span className="viewer-dot red"></span>
                  <span className="viewer-dot yellow"></span>
                  <span className="viewer-dot green"></span>
                </div>
                <span className="viewer-url-text">{viewProject.live}</span>
              </div>
              <div className="viewer-actions">
                <a 
                  href={viewProject.live} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="viewer-newtab-btn"
                  title="Open in new tab"
                >
                  <Maximize2 size={16} />
                  <span>New Tab</span>
                </a>
                <button className="viewer-close-btn" onClick={closeViewer} title="Close">
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Iframe Container */}
            <div className="project-viewer-body">
              {!iframeLoaded && <LoadingSpinner />}
              <iframe
                src={viewProject.live}
                title={viewProject.title}
                className={`project-viewer-iframe ${iframeLoaded ? "loaded" : ""}`}
                onLoad={() => setIframeLoaded(true)}
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
              />
            </div>
          </div>
        </div>
      )}

      <style>{`
        .projects-section {
          padding: 120px 0;
          position: relative;
          z-index: 10;
        }

        .filter-tabs {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3.5rem;
        }

        .filter-btn {
          background: transparent;
          border: 1px solid rgba(0, 240, 255, 0.3);
          color: var(--text-secondary);
          padding: 0.6rem 1.4rem;
          border-radius: 4px;
          font-family: var(--font-mono);
          font-size: 0.95rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .filter-btn::before {
          content: "[";
          position: absolute;
          left: 10px;
          opacity: 0;
          color: var(--primary-glow);
          transition: all 0.3s ease;
        }

        .filter-btn::after {
          content: "]";
          position: absolute;
          right: 10px;
          opacity: 0;
          color: var(--primary-glow);
          transition: all 0.3s ease;
        }

        .filter-btn:hover {
          color: var(--primary-glow);
          text-shadow: 0 0 5px rgba(0, 240, 255, 0.5);
          box-shadow: inset 0 0 10px rgba(0, 240, 255, 0.1);
        }

        .filter-btn.active {
          background: rgba(0, 240, 255, 0.1);
          border-color: var(--primary-glow);
          color: #fff;
          text-shadow: 0 0 8px rgba(0, 240, 255, 0.8);
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.2), inset 0 0 10px rgba(0, 240, 255, 0.2);
          padding: 0.6rem 2rem;
        }
        
        .filter-btn.active::before {
          left: 8px; opacity: 1;
        }
        
        .filter-btn.active::after {
          right: 8px; opacity: 1;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 3rem 2rem;
        }

        .project-card-wrapper {
          height: 100%;
          position: relative;
        }
        
        /* Holographic projection base */
        .project-card-wrapper::after {
          content: "";
          position: absolute;
          bottom: -15px;
          left: 10%;
          width: 80%;
          height: 10px;
          background: radial-gradient(ellipse at center, rgba(0, 240, 255, 0.6) 0%, transparent 70%);
          filter: blur(5px);
          opacity: 0.5;
          transition: all 0.3s ease;
          pointer-events: none;
        }
        
        .project-card-wrapper:hover::after {
          opacity: 1;
          bottom: -20px;
          width: 90%;
          left: 5%;
          height: 15px;
          background: radial-gradient(ellipse at center, rgba(255, 0, 60, 0.6) 0%, transparent 70%);
        }

        .project-card-content {
          display: flex;
          flex-direction: column;
          height: 100%;
          gap: 1.25rem;
          position: relative;
          z-index: 2;
        }

        .project-icon-box {
          width: 50px;
          height: 50px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.2);
        }

        .project-card-title {
          font-size: 1.35rem;
          color: var(--text-primary);
          font-family: var(--font-display);
          letter-spacing: 0.05em;
          text-shadow: 0 0 5px rgba(255, 255, 255, 0.3);
        }

        .project-card-description {
          font-size: 0.95rem;
          color: var(--text-secondary);
          flex-grow: 1;
          line-height: 1.6;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin: 0.5rem 0;
        }

        .project-tag-badge {
          background: rgba(0, 240, 255, 0.05);
          border: 1px solid rgba(0, 240, 255, 0.2);
          color: var(--primary-glow);
          font-size: 0.78rem;
          padding: 0.2rem 0.6rem;
          border-radius: 2px;
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .project-links {
          display: flex;
          gap: 1rem;
          border-top: 1px dashed rgba(0, 240, 255, 0.2);
          padding-top: 1.25rem;
          position: relative;
          z-index: 20;
        }

        .project-link-btn {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.3s ease;
          cursor: pointer;
          position: relative;
          z-index: 21;
          pointer-events: auto;
          background: none;
          border: none;
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .project-link-btn:hover {
          color: var(--primary-glow);
          text-shadow: 0 0 5px var(--primary-glow);
        }

        .project-link-btn.highlight {
          color: var(--secondary-glow);
        }

        .project-link-btn.highlight:hover {
          color: #ff3366;
          text-shadow: 0 0 8px var(--secondary-glow);
        }

        /* ===== Project Viewer Modal ===== */
        .project-viewer-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(5, 5, 10, 0.9);
          backdrop-filter: blur(8px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: overlayFadeIn 0.3s ease;
          padding: 1rem;
        }

        @keyframes overlayFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .project-viewer-modal {
          width: 100%;
          max-width: 1400px;
          height: 90vh;
          background: #0f1117;
          border: 1px solid var(--primary-glow);
          border-radius: 8px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 
            0 25px 60px rgba(0, 0, 0, 0.8),
            0 0 40px rgba(0, 240, 255, 0.2);
          animation: modalSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes modalSlideIn {
          from { 
            opacity: 0; 
            transform: scale(0.92) translateY(20px); 
          }
          to { 
            opacity: 1; 
            transform: scale(1) translateY(0); 
          }
        }

        .project-viewer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1.25rem;
          background: rgba(10, 15, 30, 0.9);
          border-bottom: 1px solid rgba(0, 240, 255, 0.3);
          gap: 1rem;
          flex-shrink: 0;
        }

        .viewer-back-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(0, 240, 255, 0.1);
          border: 1px solid rgba(0, 240, 255, 0.3);
          color: var(--primary-glow);
          padding: 0.4rem 0.85rem;
          border-radius: 4px;
          font-family: var(--font-mono);
          text-transform: uppercase;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.25s ease;
          white-space: nowrap;
        }

        .viewer-back-btn:hover {
          background: rgba(0, 240, 255, 0.2);
          border-color: rgba(0, 240, 255, 0.6);
          color: #fff;
          box-shadow: 0 0 10px rgba(0, 240, 255, 0.3);
        }

        .viewer-title-bar {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 4px;
          padding: 0.4rem 0.85rem;
          min-width: 0;
          overflow: hidden;
        }

        .viewer-dot-group {
          display: flex;
          gap: 6px;
          flex-shrink: 0;
        }

        .viewer-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .viewer-dot.red { background: #ff5f57; }
        .viewer-dot.yellow { background: #ffbd2e; }
        .viewer-dot.green { background: #28c840; }

        .viewer-url-text {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .viewer-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-shrink: 0;
        }

        .viewer-newtab-btn {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          background: rgba(255, 0, 60, 0.1);
          border: 1px solid rgba(255, 0, 60, 0.3);
          color: var(--secondary-glow);
          padding: 0.4rem 0.75rem;
          border-radius: 4px;
          font-size: 0.8rem;
          font-weight: 600;
          font-family: var(--font-mono);
          text-transform: uppercase;
          text-decoration: none;
          transition: all 0.25s ease;
          white-space: nowrap;
        }

        .viewer-newtab-btn:hover {
          background: rgba(255, 0, 60, 0.2);
          border-color: rgba(255, 0, 60, 0.6);
          color: #fff;
          box-shadow: 0 0 10px rgba(255, 0, 60, 0.3);
        }

        .viewer-close-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 4px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #f87171;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .viewer-close-btn:hover {
          background: rgba(239, 68, 68, 0.3);
          border-color: rgba(239, 68, 68, 0.6);
          color: #fff;
          box-shadow: 0 0 10px rgba(239, 68, 68, 0.3);
        }

        .project-viewer-body {
          flex: 1;
          position: relative;
          background: #ffffff;
          overflow: hidden;
        }

        .project-viewer-iframe {
          width: 100%;
          height: 100%;
          border: none;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .project-viewer-iframe.loaded {
          opacity: 1;
        }

        /* Loading Spinner */
        .iframe-loading-spinner {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.25rem;
          background: #0f1117;
        }

        .spinner-ring {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 3px solid rgba(0, 240, 255, 0.15);
          border-top-color: var(--primary-glow);
          animation: spinRotate 0.8s linear infinite;
        }

        @keyframes spinRotate {
          to { transform: rotate(360deg); }
        }

        .spinner-text {
          color: var(--primary-glow);
          font-size: 0.9rem;
          font-family: var(--font-mono);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          animation: pulseGlow 1.5s infinite alternate;
        }

        /* ===== Responsive ===== */
        @media (max-width: 768px) {
          .project-viewer-overlay {
            padding: 0;
          }

          .project-viewer-modal {
            border-radius: 0;
            height: 100vh;
            max-width: 100%;
          }

          .project-viewer-header {
            padding: 0.6rem 0.75rem;
            gap: 0.5rem;
          }

          .viewer-back-btn span {
            display: none;
          }

          .viewer-newtab-btn span {
            display: none;
          }

          .viewer-title-bar {
            padding: 0.35rem 0.6rem;
          }

          .viewer-url-text {
            font-size: 0.7rem;
          }
        }

        @media (max-width: 480px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
          
          .filter-tabs {
            flex-direction: column;
            gap: 0.5rem;
            align-items: stretch;
          }
          
          .filter-btn {
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}
