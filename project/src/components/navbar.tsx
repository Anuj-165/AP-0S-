import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface NavbarProps {
  activeSection: string;
}

const sections: string[] = [
  "hero",
  "about",
  "projects",
  "skills",
  "experience",
  "contact me",
];

const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0B0F19]/80 backdrop-blur-xl border-b border-indigo-500/20"
          : "bg-transparent"
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <motion.h1
          className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent cursor-pointer"
          whileHover={{ scale: 1.05 }}
          onClick={() => scrollToSection("hero")}
        >
          AP-OS
        </motion.h1>

        
        <div className="hidden md:flex space-x-10">
          {sections.map((section) => (
            <motion.button
              key={section}
              onClick={() => scrollToSection(section)}
              className={`relative capitalize text-sm tracking-wider transition-all ${
                activeSection === section
                  ? "text-cyan-400"
                  : "text-gray-300 hover:text-cyan-300"
              }`}
              whileHover={{ y: -2 }}
            >
              {section}

              {activeSection === section && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute left-0 -bottom-2 w-full h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-500"
                />
              )}
            </motion.button>
          ))}
        </div>

        
        <div className="md:hidden text-cyan-400">☰</div>
      </div>
    </motion.nav>
  );
};

export default Navbar;