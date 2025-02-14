
import React, { useState, useEffect, useCallback } from 'react';
import PlayerShip from './PlayerShip';
import Enemy from './Enemy';
import Laser from './Laser';
import { useToast } from '@/hooks/use-toast';

interface GameObject {
  id: number;
  position: { x: number; y: number };
}

interface Enemy extends GameObject {
  isExploding?: boolean;
}

const GameScreen: React.FC = () => {
  const [player, setPlayer] = useState({ x: 0, y: 0 });
  const [enemies, setEnemies] = useState<Enemy[]>([]);
  const [lasers, setLasers] = useState<GameObject[]>([]);
  const [score, setScore] = useState(0);
  const [gameArea, setGameArea] = useState({ width: 0, height: 0 });
  const { toast } = useToast();

  useEffect(() => {
    const updateGameArea = () => {
      setGameArea({
        width: window.innerWidth,
        height: window.innerHeight,
      });
      // Initialize player position in the center bottom of the screen
      setPlayer({
        x: window.innerWidth / 2,
        y: window.innerHeight - 100,
      });
    };

    updateGameArea();
    window.addEventListener('resize', updateGameArea);
    return () => window.removeEventListener('resize', updateGameArea);
  }, []);

  const spawnEnemy = useCallback(() => {
    const newEnemy = {
      id: Date.now(),
      position: {
        x: Math.random() * (gameArea.width - 40),
        y: -50,
      },
    };
    setEnemies((prev) => [...prev, newEnemy]);
  }, [gameArea.width]);

  useEffect(() => {
    const enemyInterval = setInterval(spawnEnemy, 2000);
    return () => clearInterval(enemyInterval);
  }, [spawnEnemy]);

  useEffect(() => {
    const gameLoop = setInterval(() => {
      setEnemies((prevEnemies) =>
        prevEnemies
          .map((enemy) => ({
            ...enemy,
            position: {
              ...enemy.position,
              y: enemy.position.y + 2,
            },
          }))
          .filter((enemy) => enemy.position.y < gameArea.height)
      );

      setLasers((prevLasers) =>
        prevLasers
          .map((laser) => ({
            ...laser,
            position: {
              ...laser.position,
              y: laser.position.y - 10,
            },
          }))
          .filter((laser) => laser.position.y > 0)
      );

      // Collision detection
      setEnemies((prevEnemies) => {
        const updatedEnemies = [...prevEnemies];
        setLasers((prevLasers) =>
          prevLasers.filter((laser) => {
            const hitEnemy = updatedEnemies.find(
              (enemy) =>
                !enemy.isExploding &&
                Math.abs(enemy.position.x - laser.position.x) < 30 &&
                Math.abs(enemy.position.y - laser.position.y) < 30
            );
            if (hitEnemy) {
              hitEnemy.isExploding = true;
              setTimeout(() => {
                setEnemies((prev) =>
                  prev.filter((e) => e.id !== hitEnemy.id)
                );
              }, 500);
              setScore((prev) => prev + 100);
              return false;
            }
            return true;
          })
        );
        return updatedEnemies;
      });
    }, 16);

    return () => clearInterval(gameLoop);
  }, [gameArea.height]);

  const handleMouseMove = (e: React.MouseEvent) => {
    // Get the dimensions of the PlayerShip (12px from the className w-12)
    const shipSize = 12;
    const halfShipSize = shipSize / 2;
    
    // Calculate new position, centering the ship on the cursor
    const newX = Math.max(0, Math.min(e.clientX - halfShipSize, gameArea.width - shipSize));
    const newY = Math.max(0, Math.min(e.clientY - halfShipSize, gameArea.height - shipSize));
    
    setPlayer({
      x: newX,
      y: newY,
    });
  };

  const handleClick = () => {
    setLasers((prev) => [
      ...prev,
      {
        id: Date.now(),
        position: {
          x: player.x + 6, // Half of the ship size to center the laser
          y: player.y,
        },
      },
    ]);
  };

  return (
    <div
      className="relative w-full h-screen overflow-hidden bg-space cursor-none"
      onMouseMove={handleMouseMove}
      onClick={handleClick}
    >
      <div className="absolute top-4 left-4 text-space-accent text-2xl font-bold">
        Score: {score}
      </div>
      <PlayerShip position={player} />
      {enemies.map((enemy) => (
        <Enemy key={enemy.id} position={enemy.position} isExploding={enemy.isExploding} />
      ))}
      {lasers.map((laser) => (
        <Laser key={laser.id} position={laser.position} />
      ))}
    </div>
  );
};

export default GameScreen;
