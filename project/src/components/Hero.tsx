import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const Hero = () => {
  const [text, setText] = useState('');
  const [lineIndex, setLineIndex] = useState(0);
  const lines = [
    '> Initializing AP-OS…',
    '> Loading AI Modules…',
    '> Welcome to the Command Center.'
  ];

  useEffect(() => {
    if (lineIndex < lines.length) {
      const currentLine = lines[lineIndex];
      let charIndex = 0;

      const interval = setInterval(() => {
        if (charIndex <= currentLine.length) {
          setText(lines.slice(0, lineIndex).join('\n') + '\n' + currentLine.slice(0, charIndex));
          charIndex++;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setLineIndex(lineIndex + 1);
          }, 500);
        }
      }, 50);

      return () => clearInterval(interval);
    }
  }, [lineIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0B0F19] via-[#111827] to-[#111827]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1),transparent_50%)]" />

      <div className="absolute inset-0 opacity-30">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />

      <div className="relative z-10 text-center px-4">
        <motion.div
          className="relative mb-12 mx-auto"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <motion.div
            className="relative w-64 h-64 mx-auto"
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 blur-3xl opacity-50"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.7, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            <motion.div
              className="absolute inset-8 rounded-full bg-gradient-to-br from-cyan-400 via-indigo-500 to-purple-600 opacity-80"
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            <div className="absolute inset-12 rounded-full bg-gradient-to-br from-cyan-300 to-indigo-400 shadow-[0_0_60px_rgba(34,211,238,0.5)]" />

            <motion.div
              className="absolute inset-0 rounded-full border-2 border-cyan-400/30"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />

            <motion.div
              className="absolute inset-0 rounded-full border border-indigo-500/20"
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                boxShadow: '0 0 20px rgba(99,102,241,0.3)',
              }}
            />
          </motion.div>
        </motion.div>

        <motion.h1
          className="text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          AP-OS
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-gray-300 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          Intelligent Systems Engineer
        </motion.p>

        <motion.p
          className="text-lg text-gray-400 max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          Designing and deploying intelligent system that solve problems at the intersection of data, machine learning, development, and infrastructure.
        </motion.p>

        <motion.div
          className="font-mono text-sm md:text-base text-cyan-400 whitespace-pre-line max-w-2xl mx-auto backdrop-blur-xl bg-white/5 p-6 rounded-lg border border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          {text}
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            _
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
