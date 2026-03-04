import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Server, Brain, Cloud, Radio } from 'lucide-react';
import { skills } from '../data';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const categories = [
    { name: 'Frontend Systems', icon: Code, color: 'from-cyan-400 to-blue-500' },
    { name: 'Backend Architecture', icon: Server, color: 'from-indigo-400 to-purple-500' },
    { name: 'AI / ML', icon: Brain, color: 'from-purple-400 to-pink-500' },
    { name: 'Cloud & Deployment', icon: Cloud, color: 'from-blue-400 to-cyan-500' },
    { name: 'IoT Systems', icon: Radio, color: 'from-green-400 to-emerald-500' }
  ];

  const getSkillsByCategory = (category: string) => {
    return skills.filter(skill => skill.category === category);
  };

  return (
    <section id="skills" ref={ref} className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#111827] via-[#0B0F19] to-[#111827]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1),transparent_50%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            Skills Dashboard
          </h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-indigo-600 mx-auto mb-12"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, catIndex) => {
            const categorySkills = getSkillsByCategory(category.name);
            const Icon = category.icon;

            return (
              <motion.div
                key={category.name}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg p-6 hover:border-indigo-400/30 transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-100">{category.name}</h3>
                </div>

                <div className="space-y-4">
                  {categorySkills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-300">{skill.name}</span>
                        <span className="text-sm text-cyan-400 font-mono">{skill.level}%</span>
                      </div>

                      <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          className={`absolute inset-y-0 left-0 bg-gradient-to-r ${category.color} rounded-full`}
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{
                            duration: 1,
                            delay: catIndex * 0.1 + skillIndex * 0.1,
                            ease: 'easeOut'
                          }}
                        />
                        <motion.div
                          className={`absolute inset-y-0 left-0 bg-gradient-to-r ${category.color} blur-sm opacity-50`}
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{
                            duration: 1,
                            delay: catIndex * 0.1 + skillIndex * 0.1,
                            ease: 'easeOut'
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <motion.div
                  className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: catIndex * 0.1 + 0.5 }}
                >
                  <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${category.color}`}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: '100%' } : {}}
                      transition={{ duration: 1, delay: catIndex * 0.1 + 0.6 }}
                    >
                      <motion.div
                        className="h-full w-4 bg-white/30"
                        animate={{ x: [-20, 100] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: catIndex * 0.2
                        }}
                      />
                    </motion.div>
                  </div>
                  <motion.div
                    className="w-2 h-2 rounded-full bg-green-400"
                    animate={{
                      opacity: [1, 0.3, 1],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: catIndex * 0.2
                    }}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-12 backdrop-blur-xl bg-gradient-to-r from-indigo-600/20 to-cyan-600/20 border border-indigo-400/30 rounded-lg p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="grid md:grid-cols-3 gap-6 text-center">
            {[
              { label: 'Technologies Mastered', value: '20+' },
              { label: 'Systems Deployed', value: '15+' },
              { label: 'Lines of Code', value: '500K+' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
