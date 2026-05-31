import React, { useEffect, useState, memo, useCallback, useRef } from 'react';
import { iconComponents } from './resources/IconComponents';
import { SkillConfig, SkillIconProps, OrbitingSkillProps, GlowingOrbitPathProps, GlowColor } from '@/interfaces/SkillInterfaces';
import { skillsOrbitConfig, glowColors } from './resources/SkillsOrbitConfig';

// --- Memoized Icon Component ---
const SkillIcon = memo(({ type }: SkillIconProps) => {
  const IconComponent = iconComponents[type]?.component;
  return IconComponent ? <IconComponent /> : null;
});
SkillIcon.displayName = 'SkillIcon';


// --- Memoized Orbiting Skill Component ---
// This is the component you were working on. I've completed it.
const OrbitingSkill = memo(({ config, angle }: OrbitingSkillProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { orbitRadius, size, iconType, label } = config;

  const x = Math.cos(angle) * orbitRadius;
  const y = Math.sin(angle) * orbitRadius;

  return (
    <div
      className="absolute top-1/2 left-1/2 transition-all duration-300 ease-out"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`,
        zIndex: isHovered ? 30 : 10,
        // @ts-ignore
        '--glow-color': iconComponents[iconType]?.color || '#fff',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative w-full h-full flex items-center justify-center">
        {/* The icon and its background/glow */}
        <div
          className="w-full h-full flex items-center justify-center rounded-full bg-gray-900 bg-opacity-50 backdrop-blur-sm border border-gray-700 transition-all duration-300"
          style={{
            transform: isHovered ? 'scale(1.2)' : 'scale(1)',
            filter: isHovered
              ? `drop-shadow(0 0 6px var(--glow-color)) drop-shadow(0 0 10px var(--glow-color)) saturate(1)`
              : 'saturate(0) grayscale(0.5) opacity(0.8)',
          }}
        >
          <div className="w-[70%] h-[70%]"> {/* Scale icon inside the circle */}
            <SkillIcon type={iconType} />
          </div>
        </div>
        {/* Label on hover */}
        {isHovered && (
          <div
            className="absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full px-3 py-1 text-sm text-white bg-black bg-opacity-70 rounded-md shadow-lg whitespace-nowrap z-40"
          >
            {label}
            {/* Tooltip arrow */}
            <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-black border-t-opacity-70"></div>
          </div>
        )}
      </div>
    </div>
  );
});
OrbitingSkill.displayName = 'OrbitingSkill';


// --- Glowing Orbit Path ---
// This is one of the missing components.


const GlowingOrbitPath = memo(({ radius, glowColor = 'cyan', animationDelay = 0, isHovered, orbitId, onHover }: GlowingOrbitPathProps) => {
  const color = glowColors[glowColor] || glowColors.cyan;

  return (
    <circle
      cx="0"
      cy="0"
      r={radius}
      fill="none"
      stroke="rgba(100, 116, 139, 0.3)" // Faint base ring
      strokeWidth="1"
      className="transition-all duration-300"
      onMouseEnter={() => onHover(orbitId, true)}
      onMouseLeave={() => onHover(orbitId, false)}
      style={{
        stroke: isHovered ? color : 'rgba(100, 116, 139, 0.3)',
        filter: isHovered ? `drop-shadow(0 0 8px ${color})` : 'none',
        strokeDasharray: '10 10',
        opacity: isHovered ? 0.7 : 1,
        animation: `spin ${isHovered ? '20s' : '60s'} linear infinite`,
        animationDelay: `${animationDelay}s`,
        transformOrigin: '0 0',
      }}
    />
  );
});
GlowingOrbitPath.displayName = 'GlowingOrbitPath';


// --- Main Skill Orbit Component ---
// This component manages the state and animation loop.
const SkillOrbit: React.FC<{ onCenterClick?: () => void }> = ({ onCenterClick }) => {
  const [angle, setAngle] = useState(0);
  const [hoveredOrbit, setHoveredOrbit] = useState<number | null>(null);
  const animationFrameRef = useRef<number>();

  const handleOrbitHover = useCallback((orbitId: number, isHovered: boolean) => {
    setHoveredOrbit(isHovered ? orbitId : null);
  }, []);

  useEffect(() => {
    const animate = () => {
      setAngle((prevAngle) => prevAngle + 0.0005); // Base rotation speed
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    animationFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Group skills by orbit
  const orbits = Array.from(new Set(skillsOrbitConfig.map(s => s.orbitId))).map(id => {
    const skillsInOrbit = skillsOrbitConfig.filter(s => s.orbitId === id);
    const radius = skillsInOrbit[0].orbitRadius;
    const glowColor = skillsInOrbit[0].glowColor || 'cyan';
    return {
      id,
      radius,
      glowColor,
      skills: skillsInOrbit,
      animationDelay: (id - 1) * -10, // Offset animations
    };
  });

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gray-950 overflow-hidden">
      <style>
        {`
          @keyframes spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>

      {/* SVG Container for Orbits */}
      <svg
        className="absolute w-full h-full"
        viewBox="-400 -400 800 800" // Center the viewbox
        preserveAspectRatio="xMidYMid meet"
      >
        <g transform="translate(0, 0)">
          {orbits.map(orbit => (
            <GlowingOrbitPath
              key={orbit.id}
              radius={orbit.radius}
              glowColor={orbit.glowColor}
              animationDelay={orbit.animationDelay}
              isHovered={hoveredOrbit === orbit.id}
              orbitId={orbit.id}
              onHover={handleOrbitHover}
            />
          ))}
        </g>
      </svg>

      {/* Centerpiece */}
      <div
        className="relative z-20 flex flex-col items-center justify-center w-28 h-28 bg-gray-900 border-2 border-cyan-500 rounded-full shadow-[0_0_20px_theme(colors.cyan.500),_0_0_30px_theme(colors.cyan.600)_inset] cursor-pointer hover:scale-105 transition-transform duration-300"
        onClick={onCenterClick}
      >
        <span className="text-2xl font-bold text-white tracking-widest pointer-events-none">SKILLS</span>
      </div>

      {/* Skills Container */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="relative w-full h-full" style={{ transform: 'translateZ(0)' }}> {/* Force hardware acceleration */}
          {skillsOrbitConfig.map((config) => {
            // Apply individual speed, base angle, and phase shift
            const skillAngle = (angle * config.speed * 50) + config.phaseShift;
            return (
              <OrbitingSkill
                key={config.id}
                config={config}
                angle={skillAngle}
              />
            );
          })}
        </div>
      </div>

    </div>
  );
};
SkillOrbit.displayName = 'SkillOrbit';


// --- App Component ---
// This is the main export for your application.
export default function App({ onCenterClick }: { onCenterClick?: () => void }) {
  return (
    <div className="h-full w-full flex items-center justify-center bg-transparent text-white">
      <SkillOrbit onCenterClick={onCenterClick} />
    </div>
  );
}