
import React from 'react';

interface PlayerShipProps {
  position: { x: number; y: number };
}

const PlayerShip: React.FC<PlayerShipProps> = ({ position }) => {
  return (
    <div
      className="absolute w-12 h-12 transition-transform duration-100 animate-float"
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
    >
      <div className="relative w-full h-full">
        <div className="absolute inset-0 bg-space-accent rounded-full opacity-20 animate-pulse" />
        <svg
          viewBox="0 0 24 24"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2L4 14h16L12 2z"
            fill="currentColor"
            className="text-space-accent"
          />
        </svg>
      </div>
    </div>
  );
};

export default PlayerShip;
