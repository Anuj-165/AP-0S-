import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Cpu, Sparkles } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const timelineItems = [
  {
    icon: Code2,
    title: 'Python Foundations',
    description:
      'Started with Python, mastering core programming, problem-solving, and automation. Built strong logical thinking and backend fundamentals.'
  },
  {
    icon: Cpu,
    title: 'Data Analytics & Visualization',
    description:
      'Moved into data analysis using Pandas, NumPy, and visualization tools. Learned to extract insights, clean datasets, and understand real-world patterns.'
  },
  {
    icon: Sparkles,
    title: 'Data Science & Machine Learning',
    description:
      'Built predictive models, worked with supervised and unsupervised learning, and explored NLP & AI systems. Transitioned from analyzing data to building intelligence.'
  },
  {
    icon: Code2,
    title: 'Full-Stack Development',
    description:
      'Expanded into web development — building responsive frontends and robust backends. Learned system design, APIs, authentication, and scalable architecture.'
  },
  {
    icon: Cpu,
    title: 'MERN Stack Specialization',
    description:
      'Focused on MongoDB, Express, React, and Node.js to build production-grade SaaS platforms and AI-integrated applications.'
  },
  {
    icon: Sparkles,
    title: 'DevOps & Cloud Engineering',
    description:
      'Containerized applications with Docker, deployed scalable systems, secured environments, and managed CI/CD pipelines for real-world production.'
  }
];

  return (
    <section id="about" ref={ref} className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#111827] via-[#0B0F19] to-[#111827]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.1),transparent_50%)]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            System Identity
          </h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-indigo-600 mx-auto mb-12"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <motion.div
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg p-8 hover:border-cyan-400/30 transition-all duration-300"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">Mission</h3>
            <p className="text-gray-300 leading-relaxed">
              My mission is to design and deploy intelligent systems that solve meaningful problems — where data, machine learning, development, and infrastructure work as one.
            </p>
          </motion.div>

          <motion.div
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg p-8 hover:border-cyan-400/30 transition-all duration-300"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">Approach</h3>
            <p className="text-gray-300 leading-relaxed">
             My approach balances rapid innovation with production-grade stability — translating research into reliable systems that scale, deploy, and perform under real-world demands.
            </p>
          </motion.div>
        </div>

        <div className="space-y-6">
          {timelineItems.map((item, index) => (
            <motion.div
              key={index}
              className="relative flex gap-6 backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg p-6 hover:border-indigo-400/30 transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="flex-1">
                <h4 className="text-xl font-semibold text-gray-100 mb-2">{item.title}</h4>
                <p className="text-gray-400 leading-relaxed">{item.description}</p>
              </div>

              <motion.div
                className="absolute left-6 top-0 w-0.5 h-full bg-gradient-to-b from-cyan-400/50 to-transparent"
                initial={{ scaleY: 0 }}
                animate={isInView ? { scaleY: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                style={{ transformOrigin: 'top' }}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 backdrop-blur-xl bg-gradient-to-r from-indigo-600/20 to-cyan-600/20 border border-indigo-400/30 rounded-lg p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <p className="text-gray-300 text-center leading-relaxed">
            Currently exploring the intersection of distributed systems and AI inference optimization.
            <br />
            Interested in challenging problems that require both technical depth and architectural vision.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
