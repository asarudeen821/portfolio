import React, { useRef, useCallback } from "react";

export default function ThreeDCard({ children, className = "", ...props }) {
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    
    const w = rect.width;
    const h = rect.height;
    
    // Mouse offset relative to card center
    const x = e.clientX - rect.left - w / 2;
    const y = e.clientY - rect.top - h / 2;
    
    // Calculate rotation: max 12 degrees
    const rotateY = (x / (w / 2)) * 12;
    const rotateX = -(y / (h / 2)) * 12;

    card.style.setProperty("--rx", `${rotateX}deg`);
    card.style.setProperty("--ry", `${rotateY}deg`);
  }, []);

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  }, []);

  return (
    <div
      ref={cardRef}
      className={`card-3d-container ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        "--rx": "0deg",
        "--ry": "0deg",
      }}
      {...props}
    >
      <div className="card-3d">
        <div className="card-3d-inner">
          {children}
        </div>
      </div>
    </div>
  );
}

