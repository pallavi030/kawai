import React from 'react';
import './FogEffect.css'; // Import your CSS file for styling

const MistyEffect = () => {
    return (
      <div className="mist-container">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 800 200"
          preserveAspectRatio="none"
        >
          <path
            className="mist-path"
            d="M0,150 Q80,180 200,120 T400,170 T600,100 T800,150 V200 H0 Z"
          />
        </svg>
      </div>
    );
  };
  
  export default MistyEffect;