import React from 'react';
import './Controller.css';

function Controller({ 
  onZoomIn, 
  onZoomOut, 
  onRotate, 
  onReset, 
  selectedPart,
  selectedSystem,
  setSelectedSystem 
}) {
  
  const bodyParts = [
    { id: 'full', name: 'Full Body', icon: '🧍' },
    { id: 'skeleton', name: 'Skeleton', icon: '🦴' },
    { id: 'muscular', name: 'Muscular', icon: '💪' },
    { id: 'digestive', name: 'Digestive', icon: '🫁' },
    { id: 'circulatory', name: 'Circulatory', icon: '❤️' },
    { id: 'nervous', name: 'Nervous', icon: '🧠' },
    { id: 'respiratory', name: 'Respiratory', icon: '🫁' },
    { id: 'organs', name: 'Organs', icon: '🫀' },
  ];

  return (
    <div className="controller-panel">
      {/* Main Navigation Controls */}
      <div className="controller-section navigation-controls">
        <button 
          className="nav-button up" 
          onClick={() => onRotate('up')}
          aria-label="Rotate Up"
        >
          ▲
        </button>
        
        <div className="nav-middle">
          <button 
            className="nav-button left" 
            onClick={() => onRotate('left')}
            aria-label="Rotate Left"
          >
            ◀
          </button>
          
          <button 
            className="nav-button center" 
            onClick={onReset}
            aria-label="Reset View"
          >
            ⌂
          </button>
          
          <button 
            className="nav-button right" 
            onClick={() => onRotate('right')}
            aria-label="Rotate Right"
          >
            ▶
          </button>
        </div>
        
        <button 
          className="nav-button down" 
          onClick={() => onRotate('down')}
          aria-label="Rotate Down"
        >
          ▼
        </button>
      </div>

      {/* Zoom Controls */}
      <div className="controller-section zoom-controls">
        <button 
          className="zoom-button" 
          onClick={onZoomOut}
          aria-label="Zoom Out"
        >
          −
        </button>
        <button 
          className="zoom-button" 
          onClick={onZoomIn}
          aria-label="Zoom In"
        >
          +
        </button>
      </div>

      {/* Info Display */}
      <div className="controller-section info-display">
        <div className="info-icon">
          📄
        </div>
      </div>

      {/* Body Systems Selector */}
      <div className="controller-section body-systems">
        {bodyParts.map((part) => (
          <button
            key={part.id}
            className={`system-button ${selectedSystem === part.id ? 'active' : ''}`}
            onClick={() => setSelectedSystem(part.id)}
            title={part.name}
            aria-label={part.name}
          >
            <span className="system-icon">{part.icon}</span>
          </button>
        ))}
      </div>

      {/* Additional Info Button */}
      <div className="controller-section info-button-section">
        <button className="info-btn" aria-label="Information">
          ℹ️
        </button>
      </div>
    </div>
  );
}

export default Controller;
