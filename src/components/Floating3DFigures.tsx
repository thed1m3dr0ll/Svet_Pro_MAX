import React from 'react';
import { motion } from 'framer-motion';

// Real 3D Wireframe Cube with glowing metal filaments representing sign construction
export const Cube3D: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`w-28 h-28 sm:w-36 sm:h-36 relative select-none pointer-events-none ${className}`} style={{ perspective: '800px' }}>
      <motion.div
        animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="w-full h-full relative"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {[
          { transform: 'translateZ(50px)' },
          { transform: 'rotateY(180deg) translateZ(50px)' },
          { transform: 'rotateY(90deg) translateZ(50px)' },
          { transform: 'rotateY(-90deg) translateZ(50px)' },
          { transform: 'rotateX(90deg) translateZ(50px)' },
          { transform: 'rotateX(-90deg) translateZ(50px)' },
        ].map((face, index) => (
          <div
            key={index}
            className="absolute inset-0 border border-[#B39F85] rounded-xl bg-[#B39F85]/5 flex items-center justify-center text-[10px] font-mono text-[#B39F85]/40 backface-visible"
            style={{ 
              ...face, 
              boxShadow: '0 0 20px rgba(179,159,133,0.12), inset 0 0 10px rgba(179,159,133,0.05)'
            }}
          >
            АР-3D
          </div>
        ))}
      </motion.div>
    </div>
  );
};

// Layered glowing rings representing glowing acrylic sign structures
export const TorusRing3D: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`w-28 h-28 sm:w-36 sm:h-36 relative select-none pointer-events-none ${className}`} style={{ perspective: '800px' }}>
      <motion.div
        animate={{ rotateX: [35, 35], rotateY: [0, 360], rotateZ: [0, 360] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="w-full h-full relative"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {[-30, 0, 30].map((zVal, idx) => (
          <div
            key={idx}
            className="absolute inset-2 rounded-full border-2 border-[#007AFF] bg-[#007AFF]/5 backface-visible"
            style={{ 
              transform: `translateZ(${zVal}px)`, 
              boxShadow: '0 0 16px rgba(0, 122, 255, 0.25), inset 0 0 8px rgba(0, 122, 255, 0.1)' 
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

// Real 3D glowing triangular prism representing neon tube installations
export const Prism3D: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`w-28 h-28 sm:w-36 sm:h-36 relative select-none pointer-events-none ${className}`} style={{ perspective: '800px' }}>
      <motion.div
        animate={{ rotateY: [0, 360], rotateZ: [0, 360] }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        className="w-full h-full relative"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {[
          { transform: 'rotateY(0deg) translateZ(36px)' },
          { transform: 'rotateY(120deg) translateZ(36px)' },
          { transform: 'rotateY(240deg) translateZ(36px)' },
        ].map((face, index) => (
          <div
            key={index}
            className="absolute inset-y-0 inset-x-3 border border-[#FF3B30] rounded bg-[#FF3B30]/5 backface-visible"
            style={{ 
              ...face, 
              boxShadow: '0 0 18px rgba(255, 59, 48, 0.25), inset 0 0 10px rgba(255, 59, 48, 0.08)' 
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

// Wireframe 3D pyramid representing laser cut sheet structures
export const Pyramid3D: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`w-28 h-28 sm:w-36 sm:h-36 relative select-none pointer-events-none ${className}`} style={{ perspective: '800px' }}>
      <motion.div
        animate={{ rotateX: [25, 25], rotateY: [0, 360] }}
        transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
        className="w-full h-full relative"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Pyramid base */}
        <div 
          className="absolute inset-5 border border-[#34C759] bg-[#34C759]/5" 
          style={{ 
            transform: 'rotateX(90deg) translateZ(-35px)', 
            boxShadow: '0 0 15px rgba(52, 199, 89, 0.25)' 
          }} 
        />
        {/* Pyramid sides */}
        {[0, 90, 180, 270].map((rotY, index) => (
          <div
            key={index}
            className="absolute inset-x-5 h-24 border-t border-l border-[#34C759]"
            style={{
              transform: `rotateY(${rotY}deg) rotateX(32deg) translateZ(12px)`,
              clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
              transformOrigin: 'bottom center',
              backfaceVisibility: 'visible',
              backgroundImage: 'linear-gradient(to top, rgba(52, 199, 89, 0.08), transparent)'
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};
