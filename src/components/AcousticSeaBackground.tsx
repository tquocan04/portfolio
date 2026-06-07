import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
}

export default function AcousticSeaBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Scaffold initial marine particles
    const initialParticles: Particle[] = [];
    for (let i = 0; i < 45; i++) {
      initialParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        speedY: -(Math.random() * 0.4 + 0.1),
        speedX: (Math.random() - 0.5) * 0.2,
        opacity: Math.random() * 0.4 + 0.1
      });
    }
    setParticles(initialParticles);

    // Mouse movement tracker
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 35,
        y: (e.clientY / window.innerHeight - 0.5) * 35
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Marine gravity loop
    const interval = setInterval(() => {
      setParticles((prevParticles) =>
        prevParticles.map((pt) => {
          let nextY = pt.y + pt.speedY;
          let nextX = pt.x + pt.speedX;

          // Wrap around depth edges
          if (nextY < -5) {
            nextY = 105;
            nextX = Math.random() * 100;
          }
          if (nextX < -5 || nextX > 105) {
            nextX = pt.x < 50 ? 102 : -2;
          }

          return { ...pt, y: nextY, x: nextX };
        })
      );
    }, 45);

    return () => {
      clearInterval(interval);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div id="acoustic-sea-bg-container" className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Bioluminescent sparks floating */}
      {particles.map((pt) => (
        <div
          key={pt.id}
          className="absolute rounded-full bg-cyan-200 blur-[0.6px] transition-transform duration-500 ease-out"
          style={{
            left: `${pt.x}%`,
            top: `${pt.y}%`,
            width: `${pt.size}px`,
            height: `${pt.size}px`,
            opacity: pt.opacity,
            boxShadow: pt.size > 2 ? '0 0 8px rgba(173, 200, 243, 0.8)' : 'none',
            transform: `translate3d(${mousePos.x * (pt.size / 3)}px, ${mousePos.y * (pt.size / 3)}px, 0)`
          }}
        />
      ))}

      {/* Atmospheric depth gradients */}
      <div className="absolute top-[20%] left-[-10%] w-[50vw] h-[50vw] bg-cyan-950/5 rounded-full blur-[140px]" />
      <div className="absolute bottom-[20%] right-[-10%] w-[60vw] h-[60vw] bg-blue-950/10 rounded-full blur-[160px]" />
    </div>
  );
}
