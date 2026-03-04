import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CursorGlow = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed pointer-events-none z-50 mix-blend-screen"
        style={{
          left: mousePosition.x - 250,
          top: mousePosition.y - 250,
        }}
        animate={{
          opacity: isVisible ? 0.3 : 0,
        }}
        transition={{ duration: 0.2 }}
      >
        <div className="w-[500px] h-[500px] bg-gradient-radial from-cyan-400/20 via-indigo-500/10 to-transparent rounded-full blur-3xl" />
      </motion.div>

      <motion.div
        className="fixed pointer-events-none z-50"
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isVisible ? 1 : 0.8,
        }}
        transition={{ duration: 0.15 }}
      >
        <div className="w-4 h-4 border-2 border-cyan-400/50 rounded-full" />
      </motion.div>
    </>
  );
};

export default CursorGlow;
