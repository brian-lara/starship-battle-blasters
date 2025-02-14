
import React from 'react';

interface LaserProps {
  position: { x: number; y: number };
}

const Laser: React.FC<LaserProps> = ({ position }) => {
  return (
    <div
      className="absolute w-1 h-4 bg-space-laser rounded-full shadow-lg transition-transform duration-100"
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
    />
  );
};

export default Laser;
