import React, { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, Center } from '@react-three/drei';
import * as THREE from 'three';
import './AnatomyViewer.css';

// Camera controller component
function CameraController({ selectedSystem, onCameraMove }) {
  const { camera, controls } = useThree();
  
  useEffect(() => {
    if (!controls) return;
    
    const cameraPositions = {
      full: { position: [0, 0, 3], target: [0, 0, 0] },
      skeleton: { position: [0, 0, 3], target: [0, 0, 0] },
      muscular: { position: [0.5, 0, 2.5], target: [0, 0, 0] },
      digestive: { position: [0, 0, 2], target: [0, -0.2, 0] },
      circulatory: { position: [0, 0.3, 2], target: [0, 0.3, 0] },
      nervous: { position: [0, 0.5, 2], target: [0, 0.5, 0] },
      respiratory: { position: [0, 0.3, 2], target: [0, 0.3, 0] },
      organs: { position: [0, 0, 2], target: [0, 0, 0] },
    };
    
    const config = cameraPositions[selectedSystem] || cameraPositions.full;
    
    // Smooth camera transition
    const startPos = camera.position.clone();
    const startTarget = controls.target.clone();
    const endPos = new THREE.Vector3(...config.position);
    const endTarget = new THREE.Vector3(...config.target);
    
    let progress = 0;
    const duration = 1000; // 1 second
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      progress = Math.min(elapsed / duration, 1);
      
      // Ease in-out function
      const eased = progress < 0.5 
        ? 2 * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      
      camera.position.lerpVectors(startPos, endPos, eased);
      controls.target.lerpVectors(startTarget, endTarget, eased);
      controls.update();
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    animate();
  }, [selectedSystem, camera, controls]);
  
  return null;
}

function Model({ onPartClick, rotation, zoom, onHover }) {
  const group = useRef();
  const { scene } = useGLTF('/source/Male anatomy with senses.glb');
  const [hovered, setHovered] = useState(false);
  
  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
  }, [hovered]);
  
  const handleClick = (event) => {
    event.stopPropagation();
    
    let objectName = event.object.name || 'Unknown Part';
    
    let current = event.object;
    while (current.parent && !current.name) {
      current = current.parent;
      if (current.name) {
        objectName = current.name;
        break;
      }
    }
    
    objectName = getCommonName(objectName);
    onPartClick(objectName);
  };
  
  const handlePointerOver = (event) => {
    event.stopPropagation();
    setHovered(true);
    
    let objectName = event.object.name || 'Unknown Part';
    let current = event.object;
    while (current.parent && !current.name) {
      current = current.parent;
      if (current.name) {
        objectName = current.name;
        break;
      }
    }
    
    objectName = getCommonName(objectName);
    onHover(objectName);
  };
  
  const handlePointerOut = () => {
    setHovered(false);
    onHover(null);
  };
  
  const getCommonName = (name) => {
    const nameLower = name.toLowerCase();
    
    // Map technical names to common names
    const nameMap = {
      'hand': 'Hand',
      'arm': 'Arm',
      'leg': 'Leg',
      'foot': 'Foot',
      'head': 'Head',
      'chest': 'Chest',
      'stomach': 'Stomach',
      'heart': 'Heart',
      'lung': 'Lungs',
      'brain': 'Brain',
      'eye': 'Eye',
      'ear': 'Ear',
      'nose': 'Nose',
      'mouth': 'Mouth',
      'shoulder': 'Shoulder',
      'elbow': 'Elbow',
      'wrist': 'Wrist',
      'knee': 'Knee',
      'ankle': 'Ankle',
      'finger': 'Fingers',
      'toe': 'Toes',
      'neck': 'Neck',
      'spine': 'Spine',
      'hip': 'Hip',
      'liver': 'Liver',
      'kidney': 'Kidney',
      'intestine': 'Intestines',
    };
    
    for (const [key, value] of Object.entries(nameMap)) {
      if (nameLower.includes(key)) {
        return value;
      }
    }
    
    // Format the name nicely
    let formatted = name
      .replace(/_/g, ' ')
      .replace(/([A-Z])/g, ' $1')
      .trim();
    
    formatted = formatted
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
    
    return formatted || 'Body Part';
  };

  return (
    <Center>
      <group 
        ref={group} 
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        rotation={rotation}
        scale={zoom}
      >
        <primitive object={scene} scale={1.2} />
      </group>
    </Center>
  );
}

function AnatomyViewer({ onPartClick, rotation, zoom, selectedSystem, onHover }) {
  const [loading, setLoading] = React.useState(true);
  const controlsRef = useRef();

  return (
    <div className="anatomy-viewer">
      {loading && (
        <div className="loader">
          <div className="spinner"></div>
          <p>Loading 3D Model...</p>
        </div>
      )}
      
      <Canvas 
        shadows
        camera={{ position: [0, 0, 3], fov: 60 }}
        onCreated={() => setLoading(false)}
      >
        
        <ambientLight intensity={0.6} />
        <spotLight 
          position={[10, 10, 10]} 
          angle={0.15} 
          penumbra={1} 
          intensity={1}
          castShadow
        />
        <spotLight 
          position={[-10, -10, -10]} 
          angle={0.15} 
          penumbra={1} 
          intensity={0.5}
        />
        <pointLight position={[0, 5, 0]} intensity={0.5} />
        
        <Suspense fallback={null}>
          <Model 
            onPartClick={onPartClick}
            onHover={onHover}
            rotation={rotation}
            zoom={zoom}
          />
          <Environment preset="studio" />
        </Suspense>
        
        <OrbitControls 
          ref={controlsRef}
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          minDistance={0.5}
          maxDistance={15}
          zoomSpeed={1.5}
          target={[0, 0, 0]}
        />
        
        <CameraController selectedSystem={selectedSystem} />
      </Canvas>
    </div>
  );
}

export default AnatomyViewer;
