
import React from 'react';

interface EnemyProps {
  position: { x: number; y: number };
  isExploding?: boolean;
}

const Enemy: React.FC<EnemyProps> = ({ position, isExploding }) => {
  return (
    <div
      className={`absolute w-8 h-8 transition-transform duration-100 ${
        isExploding ? 'animate-explode' : ''
      }`}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
      }}
    >
      <div className="relative w-full h-full">
        <div className="absolute inset-0 bg-space-enemy rounded-full opacity-20 animate-pulse" />
        <svg
          viewBox="0 0 24 24"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 22L4 10h16L12 22z"
            fill="currentColor"
            className="text-space-enemy"
          />
        </svg>
      </div>
    </div>
  );
};

export default Enemy;
