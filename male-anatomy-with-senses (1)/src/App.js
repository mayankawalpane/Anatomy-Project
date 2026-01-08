import React, { useState } from 'react';
import AnatomyViewer from './components/AnatomyViewer';
import Controller from './components/Controller';
import './App.css';

function App() {
  const [selectedPart, setSelectedPart] = useState(null);
  const [hoveredPart, setHoveredPart] = useState(null);
  // const [cameraPosition, setCameraPosition] = useState([0, 0, 5]);
  const [rotation, setRotation] = useState([0, 0, 0]);
  const [zoom, setZoom] = useState(1);
  const [selectedSystem, setSelectedSystem] = useState('full');

  const handlePartClick = (partName) => {
    setSelectedPart(partName);
  };

  const handlePartHover = (partName) => {
    setHoveredPart(partName);
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.2, 0.5));
  };

  const handleRotate = (direction) => {
    const rotateSpeed = 0.3;
    setRotation(prev => {
      switch(direction) {
        case 'up':
          return [prev[0] - rotateSpeed, prev[1], prev[2]];
        case 'down':
          return [prev[0] + rotateSpeed, prev[1], prev[2]];
        case 'left':
          return [prev[0], prev[1] + rotateSpeed, prev[2]];
        case 'right':
          return [prev[0], prev[1] - rotateSpeed, prev[2]];
        default:
          return prev;
      }
    });
  };

  const handleReset = () => {
    setRotation([0, 0, 0]);
    setZoom(1);
    setSelectedPart(null);
    setSelectedSystem('full');
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>3D Human Anatomy Viewer</h1>
      </header>
      
      <div className="main-content">
        <AnatomyViewer 
          onPartClick={handlePartClick}
          onHover={handlePartHover}
          rotation={rotation}
          zoom={zoom}
          selectedSystem={selectedSystem}
        />
        
        <Controller 
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onRotate={handleRotate}
          onReset={handleReset}
          selectedPart={selectedPart}
          selectedSystem={selectedSystem}
          setSelectedSystem={setSelectedSystem}
        />
      </div>

      {hoveredPart && (
        <div className="hover-tooltip">
          {hoveredPart}
        </div>
      )}

      {selectedPart && (
        <div className="part-info">
          <h3>Selected Body Part:</h3>
          <p>{selectedPart}</p>
        </div>
      )}
    </div>
  );
}

export default App;
