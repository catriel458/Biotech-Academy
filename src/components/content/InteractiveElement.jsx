import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PlayIcon, 
  PauseIcon, 
  ArrowsPointingOutIcon,
  EyeIcon,
  CubeIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

// Component for different types of interactive elements
function InteractiveElement({ element, subjectColor = '#22c55e' }) {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const renderByType = () => {
    switch (element.type) {
      case 'animation':
        return <AnimationElement element={element} isActive={isActive} />;
      case 'comparison_slider':
        return <ComparisonSlider element={element} />;
      case '3d_model':
        return <Model3D element={element} />;
      case 'interactive_diagram':
        return <InteractiveDiagram element={element} subjectColor={subjectColor} />;
      case 'simulation':
        return <Simulation element={element} />;
      case 'zoom_diagram':
        return <ZoomDiagram element={element} />;
      default:
        return <DefaultInteractive element={element} />;
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl p-6 border-2 border-primary-200">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-primary-800 flex items-center">
          <CubeIcon className="h-5 w-5 mr-2" />
          Elemento Interactivo
        </h4>
        <button
          onClick={() => setIsActive(!isActive)}
          className={`p-2 rounded-lg transition-colors ${
            isActive 
              ? 'bg-primary-600 text-white' 
              : 'bg-white text-primary-600 hover:bg-primary-50'
          }`}
        >
          {isActive ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="h-4 w-4" />}
        </button>
      </div>
      
      <p className="text-primary-700 text-sm mb-4">{element.description}</p>
      
      <div className="bg-white rounded-lg p-4 border border-primary-200 min-h-[200px] flex items-center justify-center">
        {renderByType()}
      </div>
    </div>
  );
}

// Animation component
function AnimationElement({ element, isActive }) {
  return (
    <div className="w-full h-48 relative">
      <motion.div
        animate={isActive ? { 
          x: [0, 100, 0], 
          rotate: [0, 180, 360] 
        } : { x: 0, rotate: 0 }}
        transition={{ 
          duration: 3, 
          repeat: isActive ? Infinity : 0,
          ease: "easeInOut" 
        }}
        className="w-16 h-16 bg-primary-500 rounded-full absolute top-1/2 left-1/4 transform -translate-y-1/2"
      >
        <div className="w-full h-full flex items-center justify-center text-white font-bold">
          🧬
        </div>
      </motion.div>
      
      <div className="absolute bottom-4 left-0 right-0 text-center">
        <p className="text-sm text-primary-600">
          {isActive ? 'Movimiento molecular en acción' : 'Presiona play para ver la animación'}
        </p>
      </div>
    </div>
  );
}

// Comparison slider component
function ComparisonSlider({ element }) {
  const [sliderValue, setSliderValue] = useState(50);

  return (
    <div className="w-full space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-primary-700">Ojo Humano</span>
        <span className="text-sm font-medium text-primary-700">Microscopio</span>
      </div>
      
      <div className="relative h-32 bg-gradient-to-r from-blue-100 to-green-100 rounded-lg overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-blue-200 transition-all duration-300"
          style={{ width: `${100 - sliderValue}%` }}
        >
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <EyeIcon className="h-8 w-8 mx-auto text-blue-600 mb-2" />
              <p className="text-xs text-blue-800">0.1 mm</p>
            </div>
          </div>
        </div>
        
        <div 
          className="absolute top-0 right-0 h-full bg-green-200 transition-all duration-300"
          style={{ width: `${sliderValue}%` }}
        >
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <span className="text-2xl">🔬</span>
              <p className="text-xs text-green-800 mt-2">0.2 μm</p>
            </div>
          </div>
        </div>
      </div>
      
      <input
        type="range"
        min="0"
        max="100"
        value={sliderValue}
        onChange={(e) => setSliderValue(e.target.value)}
        className="w-full h-2 bg-primary-200 rounded-lg appearance-none cursor-pointer slider"
      />
      
      <p className="text-sm text-primary-600 text-center">
        Desliza para comparar resoluciones
      </p>
    </div>
  );
}

// 3D Model placeholder
function Model3D({ element }) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className="w-full h-64 relative">
      <div 
        className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center cursor-move"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseMove={(e) => {
          if (isDragging) {
            setRotation({
              x: rotation.x + e.movementY * 0.5,
              y: rotation.y + e.movementX * 0.5
            });
          }
        }}
      >
        <div 
          className="text-6xl transform transition-transform duration-100"
          style={{ 
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` 
          }}
        >
          🧬
        </div>
      </div>
      
      <div className="absolute bottom-2 left-0 right-0 text-center">
        <p className="text-xs text-primary-600">
          Arrastra para rotar el modelo 3D
        </p>
      </div>
    </div>
  );
}

// Interactive diagram
function InteractiveDiagram({ element, subjectColor }) {
  const [selectedPart, setSelectedPart] = useState(null);

  const diagramParts = [
    { id: 'membrane', name: 'Membrana Plasmática', x: 50, y: 20 },
    { id: 'nucleus', name: 'Núcleo', x: 30, y: 50 },
    { id: 'mitochondria', name: 'Mitocondria', x: 70, y: 40 },
    { id: 'ribosome', name: 'Ribosoma', x: 40, y: 70 }
  ];

  return (
    <div className="w-full h-64 relative">
      <div className="w-full h-full bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg relative overflow-hidden">
        {/* Cell outline */}
        <div className="absolute inset-4 border-2 border-primary-400 rounded-full opacity-50"></div>
        
        {/* Interactive parts */}
        {diagramParts.map((part) => (
          <button
            key={part.id}
            onClick={() => setSelectedPart(part)}
            className={`absolute w-4 h-4 rounded-full transition-all duration-200 ${
              selectedPart?.id === part.id
                ? 'bg-primary-600 scale-150 z-10'
                : 'bg-primary-400 hover:bg-primary-500 hover:scale-125'
            }`}
            style={{
              left: `${part.x}%`,
              top: `${part.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
            title={part.name}
          />
        ))}
        
        {/* Info panel */}
        {selectedPart && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 left-4 right-4 bg-white rounded-lg p-3 shadow-lg border border-primary-200"
          >
            <h5 className="font-semibold text-primary-800 mb-1">
              {selectedPart.name}
            </h5>
            <p className="text-sm text-primary-600">
              Información sobre {selectedPart.name.toLowerCase()}...
            </p>
          </motion.div>
        )}
      </div>
      
      <p className="text-xs text-primary-600 text-center mt-2">
        Haz clic en los puntos para explorar
      </p>
    </div>
  );
}

// Simulation component
function Simulation({ element }) {
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);

  React.useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsRunning(false);
            return 0;
          }
          return prev + 2;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="w-full space-y-4">
      <div className="flex justify-between items-center">
        <h5 className="font-medium text-primary-800">Simulación de Proceso</h5>
        <button
          onClick={() => {
            setIsRunning(!isRunning);
            if (!isRunning) setProgress(0);
          }}
          className="px-3 py-1 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700 transition-colors"
        >
          {isRunning ? 'Pausar' : 'Iniciar'}
        </button>
      </div>
      
      <div className="h-32 bg-gradient-to-r from-primary-100 to-primary-200 rounded-lg relative overflow-hidden">
        <div 
          className="h-full bg-primary-500 transition-all duration-100"
          style={{ width: `${progress}%` }}
        ></div>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-primary-800 font-medium">
            {Math.round(progress)}%
          </span>
        </div>
      </div>
      
      <p className="text-sm text-primary-600 text-center">
        {isRunning ? 'Simulación en progreso...' : 'Presiona iniciar para ver la simulación'}
      </p>
    </div>
  );
}

// Zoom diagram component
function ZoomDiagram({ element }) {
  const [zoomLevel, setZoomLevel] = useState(1);

  return (
    <div className="w-full h-48 relative">
      <div className="w-full h-full bg-primary-50 rounded-lg overflow-hidden relative">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-200 transition-transform duration-300"
          style={{ 
            transform: `scale(${zoomLevel})`,
            transformOrigin: 'center center'
          }}
        >
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl">
            🔬
          </div>
          
          {/* Zoom circles */}
          <div className="absolute top-1/4 left-1/4 w-8 h-8 border-2 border-primary-600 rounded-full"></div>
          <div className="absolute top-3/4 right-1/4 w-6 h-6 border-2 border-primary-600 rounded-full"></div>
          <div className="absolute bottom-1/4 left-3/4 w-4 h-4 border-2 border-primary-600 rounded-full"></div>
        </div>
      </div>
      
      <div className="absolute bottom-2 left-0 right-0 flex justify-center space-x-2">
        {[1, 2, 4, 8].map((level) => (
          <button
            key={level}
            onClick={() => setZoomLevel(level)}
            className={`px-2 py-1 text-xs rounded ${
              zoomLevel === level
                ? 'bg-primary-600 text-white'
                : 'bg-white text-primary-600 hover:bg-primary-50'
            }`}
          >
            {level}x
          </button>
        ))}
      </div>
    </div>
  );
}

// Default interactive component
function DefaultInteractive({ element }) {
  return (
    <div className="w-full h-32 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg flex items-center justify-center">
      <div className="text-center">
        <ArrowsPointingOutIcon className="h-12 w-12 text-primary-600 mx-auto mb-2" />
        <p className="text-sm text-primary-700 font-medium">Elemento Interactivo</p>
        <p className="text-xs text-primary-600 mt-1">
          {element.type || 'Tipo no especificado'}
        </p>
      </div>
    </div>
  );
}

export default InteractiveElement;