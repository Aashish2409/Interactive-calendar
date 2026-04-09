import { useMemo } from 'react';

const Particles = () => {
  const particles = useMemo(() =>
    Array.from({ length: 18 }).map((_, i) => ({
      left: `${Math.random() * 100}%`,
      dur: `${7 + Math.random() * 8}s`,
      delay: `${Math.random() * 10}s`,
    })), []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-cal-accent opacity-0"
          style={{
            left: p.left,
            animation: `float-up ${p.dur} ${p.delay} infinite ease-in`,
          }}
        />
      ))}
    </div>
  );
};

export default Particles;
