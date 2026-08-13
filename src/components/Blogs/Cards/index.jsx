import { useRef, useCallback } from "react";
import "./index.scss";
import resumeIllustration from "./bi1.jpeg";

const CardComponent = ({ data, cardIndex = 0, onClick, isOverlay }) => {
  const cardRef = useRef(null);
  const pillColor = cardIndex % 2 === 0 ? "#ffffff" : "#08fdd8";

  const handleClick = useCallback(() => {
    if (onClick && cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      onClick(data, rect, cardIndex, cardRef.current);
    }
  }, [onClick, data, cardIndex]);

  return (
    <div className={`card-container ${isOverlay ? 'overlay-card' : ''}`}>
      <div 
        ref={cardRef} 
        className="card" 
        onClick={handleClick}
      >
        <div className="card-image">
          <img src={resumeIllustration} alt={data.title} style={{ backgroundColor: '#1d1d1d' }} />
        </div>
        <div className="card-content">
          <div className="category-container" style={{ borderColor: pillColor, color: pillColor }}>
            {data.category}
          </div>
          <h3 className="title">{data.title}</h3>
        </div>
      </div>
    </div>
  );
};

export default CardComponent;
