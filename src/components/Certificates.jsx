import React, { useState } from "react";
import ThreeDCard from "./ThreeDCard";
import { Award, ExternalLink, X, ZoomIn } from "lucide-react";

export default function Certificates({ sectionRef }) {
  const [selectedCert, setSelectedCert] = useState(null);

  const certificatesData = [
    {
      id: "hepl",
      title: "Software Development Internship",
      issuer: "Hema's Enterprises Pvt. Ltd. (HEPL)",
      date: "May 19, 2026",
      image: "/assets/cert-hepl.jpg",
      description: "Successfully completed a three-month software development internship focusing on UPI payments gateway engineering, Jest pipelines, and ML issues classifications.",
    },
    {
      id: "icset",
      title: "International Conference Presentation",
      issuer: "Aalim Muhammed Salegh College of Engineering",
      date: "April 11, 2026",
      image: "/assets/cert-icset.jpg",
      description: "Presented a research paper titled 'Intelligent Civic Problem Identification' in the International Conference on Science, Engineering & Technology for Sustainable Development Goals.",
    },
    {
      id: "nptel",
      title: "Data Mining (8-Week Course)",
      issuer: "NPTEL, Funded by MoE, Govt. of India",
      date: "March 2026",
      image: "/assets/cert-nptel.jpg",
      description: "Completed 8-week rigorous online certification in Data Mining with consolidated score of 54% under IIT Kharagpur on the Swayam portal.",
    },
    {
      id: "infosys",
      title: "Full Stack Web Development",
      issuer: "Infosys Springboard",
      date: "October 16, 2025",
      image: "/assets/cert-infosys.jpg",
      description: "Successfully completed the Full Stack Web Development certification course covering frontend, server-side development, and database architectures.",
    },
    {
      id: "entrykode",
      title: "Full Stack Development Internship",
      issuer: "Entrykode IT Solutions",
      date: "August 14, 2025",
      image: "/assets/cert-entrykode.jpg",
      description: "Successfully completed a one-month internship focusing on full-stack web architectures, server implementations, and UI development.",
    },
    {
      id: "simplilearn",
      title: "Introduction to Front End Development",
      issuer: "Simplilearn SkillUp",
      date: "April 18, 2025",
      image: "/assets/cert-simplilearn.jpg",
      description: "Demonstrated initiative and commitment to front-end development, mastering HTML, CSS, JavaScript, and user experience basics.",
    },
    {
      id: "scaler",
      title: "Python Course for Beginners",
      issuer: "Scaler Topics",
      date: "March 01, 2024",
      image: "/assets/cert-scaler.jpg",
      description: "Completed tutorial covering core Python variables, logic flow structures, collections, functions, and coding challenges.",
    },
    {
      id: "ibm",
      title: "Your Future in Web Development",
      issuer: "IBM SkillsBuild",
      date: "September 16, 2024",
      image: "/assets/cert-ibm.jpg",
      description: "Explored the job landscape in web development, industry tech frameworks, client-server models, and developer paths.",
    },
  ];

  const openModal = (cert) => {
    setSelectedCert(cert);
    document.body.style.overflow = "hidden"; // disable scroll
  };

  const closeModal = () => {
    setSelectedCert(null);
    document.body.style.overflow = "auto"; // enable scroll
  };

  return (
    <section id="certificates" ref={sectionRef} className="certificates-section fade-up">
      <div className="section-header-container">
        <h2 className="section-title">
          My <span className="gradient-text">Certifications</span>
        </h2>
        <p className="section-subtitle">Verified professional credentials and course completions</p>
      </div>

      <div className="certs-grid">
        {certificatesData.map((cert) => (
          <ThreeDCard key={cert.id} className="cert-card-wrapper" onClick={() => openModal(cert)}>
            <div className="cert-card-content">
              <div className="cert-card-visual">
                <img 
                  src={cert.image} 
                  alt={cert.title} 
                  className="cert-thumbnail"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1589330694653-ded6df53f6ee?q=80&w=400"; // fallback
                  }}
                />
                <div className="cert-hover-overlay">
                  <div className="zoom-icon-box">
                    <ZoomIn size={20} />
                    <span>View Certificate</span>
                  </div>
                </div>
              </div>
              
              <div className="cert-card-details">
                <span className="cert-issuer-badge">
                  <Award size={12} style={{ marginRight: "0.25rem" }} />
                  {cert.issuer}
                </span>
                <h3 className="cert-card-title">{cert.title}</h3>
                <p className="cert-card-description">{cert.description}</p>
                <div className="cert-card-footer">
                  <span className="cert-date">Date: {cert.date}</span>
                </div>
              </div>
            </div>
          </ThreeDCard>
        ))}
      </div>

      {/* Interactive Lightbox Modal */}
      {selectedCert && (
        <div className="cert-modal-overlay" onClick={closeModal}>
          <button className="cert-modal-close" onClick={closeModal} aria-label="Close modal">
            <X size={24} />
          </button>
          
          <div className="cert-modal-body" onClick={(e) => e.stopPropagation()}>
            <img 
              src={selectedCert.image} 
              alt={selectedCert.title} 
              className="cert-modal-image"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1589330694653-ded6df53f6ee?q=80&w=800"; // fallback
              }}
            />
            <div className="cert-modal-info">
              <span className="cert-modal-badge">{selectedCert.issuer}</span>
              <h3 className="cert-modal-title">{selectedCert.title}</h3>
              <p className="cert-modal-date">Issued on: {selectedCert.date}</p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .certificates-section {
          padding: 100px 0;
          position: relative;
          z-index: 10;
        }

        .certs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
          gap: 2rem;
        }

        .cert-card-wrapper {
          height: 100%;
          cursor: pointer;
        }

        .cert-card-content {
          display: flex;
          flex-direction: column;
          height: 100%;
          border-radius: 12px;
          overflow: hidden;
        }

        .cert-card-visual {
          position: relative;
          height: 180px;
          border-radius: 8px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .cert-thumbnail {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .cert-card-wrapper:hover .cert-thumbnail {
          transform: scale(1.08);
        }

        .cert-hover-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(3, 7, 18, 0.65);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .cert-card-wrapper:hover .cert-hover-overlay {
          opacity: 1;
        }

        .zoom-icon-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          color: white;
          font-family: var(--font-display);
          font-weight: 500;
          font-size: 0.9rem;
          transform: translateY(10px);
          transition: transform 0.3s ease;
        }

        .cert-card-wrapper:hover .zoom-icon-box {
          transform: translateY(0);
        }

        .cert-card-details {
          padding-top: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          flex-grow: 1;
        }

        .cert-issuer-badge {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--secondary-glow);
          display: inline-flex;
          align-items: center;
        }

        .cert-card-title {
          font-size: 1.15rem;
          color: var(--text-primary);
          line-height: 1.3;
        }

        .cert-card-description {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 0.5rem;
          flex-grow: 1;
        }

        .cert-card-footer {
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 0.75rem;
          margin-top: auto;
        }

        .cert-date {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        /* Modal Overlay */
        .cert-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(3, 7, 18, 0.85);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 200;
          padding: 1.5rem;
          animation: fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .cert-modal-close {
          position: absolute;
          top: 2rem;
          right: 2rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-primary);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 210;
        }

        .cert-modal-close:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: rotate(90deg);
        }

        .cert-modal-body {
          position: relative;
          max-width: 900px;
          width: 100%;
          background: rgba(17, 24, 39, 0.9);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 30px rgba(99, 102, 241, 0.2);
          animation: scaleUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
        }

        .cert-modal-image {
          width: 100%;
          max-height: 70vh;
          object-fit: contain;
          background: #000;
        }

        .cert-modal-info {
          padding: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(10, 15, 30, 0.85);
        }

        .cert-modal-badge {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--secondary-glow);
          background: rgba(6, 182, 212, 0.1);
          border: 1px solid rgba(6, 182, 212, 0.2);
          padding: 0.2rem 0.6rem;
          border-radius: 9999px;
          display: inline-block;
          margin-bottom: 0.5rem;
        }

        .cert-modal-title {
          font-size: 1.5rem;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .cert-modal-date {
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes scaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        @media (max-width: 768px) {
          .cert-modal-close {
            top: 1rem;
            right: 1rem;
            width: 38px;
            height: 38px;
          }
          
          .cert-modal-title {
            font-size: 1.2rem;
          }
        }
      `}</style>
    </section>
  );
}
