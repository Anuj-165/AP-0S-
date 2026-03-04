import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, Github, Linkedin, Send, Terminal, MapPin, ExternalLink,Sparkles } from 'lucide-react';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'transmitted'>('idle');

  const contactMethods = [
    {
      icon: Mail,
      label: 'Secure Email',
      value: 'anujpurohit6@gmail.com',
      link: 'mailto:anujpurohit6@gmail.com',
      color: 'from-cyan-400 to-cyan-600'
    },
    {
      icon: Linkedin,
      label: 'Professional Network',
      value: 'Anuj Purohit',
      link: 'https://www.linkedin.com/in/anuj-purohit-588924316/',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Github,
      label: 'Source Control',
      value: 'Anuj-165',
      link: 'https://github.com/Anuj-165',
      color: 'from-indigo-400 to-indigo-600'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    
    setTimeout(() => setStatus('transmitted'), 2000);
  };

  return (
    <section id="contact" ref={ref} className="py-20 px-4 relative overflow-hidden">
      {/* Background elements to match About section */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#111827] via-[#0B0F19] to-[#0B0F19]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(6,182,212,0.1),transparent_50%)]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            Establish Uplink
          </h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-indigo-600 mx-auto mb-12"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info - Left Side (2/5 columns) */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg p-8"
            >
              <div className="flex items-center gap-3 mb-6 text-cyan-400">
                <Terminal size={20} />
                <span className="font-mono text-sm tracking-widest uppercase">System Endpoints</span>
              </div>
              
              <div className="space-y-6">
                {contactMethods.map((method, idx) => (
                  <a 
                    key={idx} 
                    href={method.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group cursor-pointer"
                  >
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${method.color} flex items-center justify-center group-hover:scale-110 transition-all`}>
                      <method.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-tighter">{method.label}</p>
                      <p className="text-gray-200 font-medium group-hover:text-cyan-400 transition-colors">{method.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-white/5">
                <div className="flex items-center gap-3 text-gray-400">
                  <MapPin size={18} className="text-indigo-400" />
                  <span className="text-sm">Global Distribution / Remote Ops</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="p-6 rounded-lg bg-gradient-to-br from-indigo-600/10 to-transparent border border-indigo-500/20"
            >
              <p className="text-xs text-indigo-300 leading-relaxed italic">
                "Encryption active. System ready for technical inquiries, research collaborations, or architectural discussions."
              </p>
            </motion.div>
          </div>

          
          <motion.div
            className="lg:col-span-3 backdrop-blur-xl bg-white/5 border border-white/10 rounded-lg p-8 relative"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-500 uppercase ml-1">Identity</label>
                  <input 
                    required
                    type="text" 
                    placeholder="NAME_OR_ORG"
                    className="w-full bg-black/40 border border-white/10 rounded-md px-4 py-3 text-gray-200 focus:outline-none focus:border-cyan-400/50 transition-colors placeholder:text-gray-700"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-500 uppercase ml-1">Return_Path</label>
                  <input 
                    required
                    type="email" 
                    placeholder="EMAIL_ADDRESS"
                    className="w-full bg-black/40 border border-white/10 rounded-md px-4 py-3 text-gray-200 focus:outline-none focus:border-cyan-400/50 transition-colors placeholder:text-gray-700"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-500 uppercase ml-1">Packet_Subject</label>
                <input 
                  required
                  type="text" 
                  placeholder="PURPOSE_OF_UPLINK"
                  className="w-full bg-black/40 border border-white/10 rounded-md px-4 py-3 text-gray-200 focus:outline-none focus:border-cyan-400/50 transition-colors placeholder:text-gray-700"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-500 uppercase ml-1">Data_Payload</label>
                <textarea 
                  required
                  rows={5}
                  placeholder="TRANSMIT_YOUR_MESSAGE_HERE..."
                  className="w-full bg-black/40 border border-white/10 rounded-md px-4 py-3 text-gray-200 focus:outline-none focus:border-cyan-400/50 transition-colors placeholder:text-gray-700 resize-none"
                />
              </div>

              <button
                disabled={status !== 'idle'}
                className="w-full py-4 rounded-md bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:opacity-90 transition-all disabled:opacity-50"
              >
                {status === 'idle' && (
                  <>
                    Transmit <Send size={18} />
                  </>
                )}
                {status === 'sending' && (
                  <>
                    Encrypting... <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><Terminal size={18} /></motion.div>
                  </>
                )}
                {status === 'transmitted' && (
                  <>
                    Packet Received <Sparkles size={18} />
                  </>
                )}
              </button>
            </form>

            
            <div className="mt-6 flex items-center justify-between font-mono text-[10px] text-gray-600">
              <div className="flex gap-4">
                <span>ENC: AES-256</span>
                <span>UPLINK: ACTIVE</span>
              </div>
              <div className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full ${status === 'transmitted' ? 'bg-green-500' : 'bg-cyan-500 animate-pulse'}`} />
                {status.toUpperCase()}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;