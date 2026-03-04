import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, TrendingUp } from 'lucide-react';
import { workExperience } from '../data';

const WorkingExperience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" ref={ref} className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#111827] via-[#0B0F19] to-[#111827]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(34,211,238,0.1),transparent_50%)]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            Experience
          </h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-indigo-600 mx-auto mb-12"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-indigo-500 to-transparent" />

          <div className="space-y-8">
            {workExperience.map((experience, index) => (
              <motion.div
                key={index}
                className="relative pl-20"
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <motion.div
                  className="absolute left-4 w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center border-4 border-[#111827]"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    delay: index * 0.15 + 0.2
                  }}
                >
                  <Award className="w-4 h-4 text-white" />
                </motion.div>

                <motion.div
                  className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg p-6 hover:border-cyan-400/30 transition-all duration-300 group"
                  whileHover={{ x: 10, boxShadow: '0 0 30px rgba(34,211,238,0.2)' }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-bold text-cyan-400">{experience.year}</span>
                      <TrendingUp className="w-5 h-5 text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-100 mb-2 group-hover:text-cyan-400 transition-colors">
                    {experience.role} at {experience.company}
                  </h3>

                  <p className="text-gray-400 leading-relaxed">
                    {experience.description}
                  </p>

                  <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-cyan-400 to-indigo-600"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: '100%' } : {}}
                      transition={{ duration: 1, delay: index * 0.15 + 0.5 }}
                    />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-12 backdrop-blur-xl bg-gradient-to-r from-indigo-600/20 to-cyan-600/20 border border-indigo-400/30 rounded-lg p-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: workExperience.length * 0.15 + 0.3 }}
        >
          <p className="text-gray-300 text-lg">
            Continuously pushing boundaries in AI systems engineering
          </p>
          <motion.div
            className="mt-4 inline-flex items-center gap-2 text-cyan-400"
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <TrendingUp className="w-5 h-5" />
            <span className="font-semibold">More to come</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkingExperience;
