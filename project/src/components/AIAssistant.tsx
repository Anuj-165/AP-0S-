import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Terminal } from "lucide-react";
import { AssistantMode, Message } from "../types";
import { assistantResponses } from "../data";

/* ================= GLOBAL VOICE ENGINE ================= */

let selectedVoice: SpeechSynthesisVoice | null = null;
let speechUnlocked = false;

const initVoice = () => {
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return;

  // Prioritize high-quality natural voices
  selectedVoice =
    voices.find(v => v.name.includes("Google UK English Male")) ||
    voices.find(v => v.name.includes("Microsoft Ravi")) ||
    voices.find(v => v.lang === "en-GB") ||
    voices.find(v => v.lang.startsWith("en")) ||
    voices[0];
};

const speak = (text: string) => {
  const synth = window.speechSynthesis;
  if (!selectedVoice) initVoice();

  synth.cancel(); // Stop any current speech

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = selectedVoice;
  utterance.rate = 0.95;
  utterance.pitch = 1;
  utterance.volume = 1;

  synth.speak(utterance);
};

/* ================= COMPONENT ================= */

interface AIAssistantProps {
  currentSection: string;
}

const typingSpeedMap: Record<AssistantMode, number> = {
  recruiter: 18,
  developer: 12,
  founder: 22,
  research: 14,
};

const AIAssistant = ({ currentSection }: AIAssistantProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [mode, setMode] = useState<AssistantMode | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [isBooting, setIsBooting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const synth = window.speechSynthesis;
    
    if (synth.onvoiceschanged !== undefined) {
      synth.onvoiceschanged = initVoice;
    }
    initVoice();

    const unlockAndWelcome = () => {
      if (!speechUnlocked) {
        const silent = new SpeechSynthesisUtterance("");
        synth.speak(silent);
        speechUnlocked = true;
      }
    };

    window.addEventListener("click", unlockAndWelcome);
    return () => window.removeEventListener("click", unlockAndWelcome);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, bootLogs, isTyping]);

  // REDUCED BOOT TIMING: JARVIS-style rapid initialization
  const runBootSequence = (selectedMode: AssistantMode) => {
    const logs = ["CORE_INIT", "AUTH_VERIFIED", "ARC_ONLINE"];
    setIsBooting(true);
    let index = 0;

    const interval = setInterval(() => {
      if (index < logs.length) {
        setBootLogs(prev => [...prev, logs[index]]);
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsBooting(false);
          setBootLogs([]);
          const welcomeText = assistantResponses[selectedMode].greeting;
          typeMessage(welcomeText, selectedMode);
        }, 150); 
      }
    }, 120); 
  };

  const selectMode = (selectedMode: AssistantMode) => {
    setMode(selectedMode);
    setShowWelcome(false);
    setIsOpen(true);
    runBootSequence(selectedMode);
  };

  const typeMessage = (text: string, activeMode: AssistantMode) => {
    const speed = typingSpeedMap[activeMode];
    let index = 0;
    setIsTyping(true);

    speak(text);

    const interval = setInterval(() => {
      index++;
      setMessages(prev => {
        const last = prev[prev.length - 1];
        if (!last || last.sender !== "assistant" || !last.isStreaming) {
          return [
            ...prev,
            {
              id: Date.now().toString(),
              text: text.slice(0, index),
              sender: "assistant",
              timestamp: new Date(),
              isStreaming: true,
            },
          ];
        }
        const updated = [...prev];
        updated[updated.length - 1] = { ...last, text: text.slice(0, index) };
        return updated;
      });

      if (index === text.length) {
        clearInterval(interval);
        setIsTyping(false);
        setMessages(prev => {
          const updated = [...prev];
          if (updated.length > 0) updated[updated.length - 1].isStreaming = false;
          return updated;
        });
      }
    }, speed);
  };

  const handleSend = () => {
    if (!inputValue.trim() || !mode) return;
    const userText = inputValue;

    setMessages(prev => [
      ...prev,
      { id: Date.now().toString(), text: userText, sender: "user", timestamp: new Date() },
    ]);
    setInputValue("");

    setTimeout(() => {
      // Respond using the Jarvis-style logic from data.ts
      // Note: You can add logic here to switch between .projects, .skills, etc. based on keywords
      const response = assistantResponses[mode].projects; 
      typeMessage(response, mode);
    }, 600);
  };

  return (
    <>
      <AnimatePresence>
        
        {showWelcome && !isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="fixed bottom-24 right-6 z-50 flex flex-col items-end pointer-events-none"
          >
            <div className="bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-2 shadow-lg animate-bounce">
              Initialize ARC Uplink
            </div>
            <div className="bg-zinc-900/90 backdrop-blur-md border border-white/10 p-3 rounded-xl shadow-2xl text-xs text-gray-400 max-w-[180px] text-right">
              Select a <span className="text-indigo-400">Perspective</span> to analyze Sir's telemetry.
            </div>
          </motion.div>
        )}

        
        {showWelcome && isOpen && !mode && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-80 z-50 bg-zinc-900 border border-white/10 p-6 rounded-2xl shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 mb-4 text-indigo-400">
              <Terminal size={16} />
              <h3 className="text-white font-bold text-sm">ARC Command Center</h3>
            </div>
            <p className="text-gray-400 text-xs mb-4">Initialize the AI assistant by selecting your perspective.</p>
            <div className="grid grid-cols-2 gap-2">
              {(["recruiter", "developer", "founder", "research"] as AssistantMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => selectMode(m)}
                  className="px-3 py-2 bg-indigo-600/20 hover:bg-indigo-600 border border-indigo-500/30 text-white rounded-xl text-xs transition-all uppercase tracking-widest font-bold"
                >
                  {m}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center z-50 shadow-lg shadow-indigo-500/20"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="text-white" /> : <MessageCircle className="text-white" />}
        {!isOpen && !mode && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-black animate-pulse" />
        )}
      </motion.button>

      <AnimatePresence>
        {isOpen && mode && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-96 h-[550px] bg-zinc-950 border border-white/10 rounded-2xl z-50 flex flex-col shadow-2xl overflow-hidden font-mono"
          >
            <div className="p-4 border-b border-white/5 bg-white/5 flex justify-between items-center">
              <span className="text-indigo-400 text-xs tracking-tighter uppercase">ARC // STATUS: ONLINE // MODE: {mode}</span>
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm">
              {isBooting ? (
                <div className="space-y-1">
                  {bootLogs.map((log, i) => (
                    <div key={i} className="text-indigo-400">{`>> ${log}... OK`}</div>
                  ))}
                </div>
              ) : (
                messages.map(msg => (
                  <div key={msg.id} className={`${msg.sender === 'user' ? 'text-indigo-300 ml-4' : 'text-gray-300 mr-4'}`}>
                    <span className="opacity-30 mr-2 uppercase">{msg.sender === 'user' ? 'ID_USER:' : 'ID_ARC:'}</span>
                    {msg.text}
                  </div>
                ))
              )}
              {isTyping && <div className="text-indigo-500 animate-pulse inline-block ml-2">█</div>}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-white/5 border-t border-white/5 flex gap-2">
              <input
                autoFocus
                value={inputValue}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="EXECUTE COMMAND..."
                className="flex-1 bg-white/5 border border-white/10 px-4 py-2 text-white rounded-xl focus:outline-none focus:border-indigo-500 text-xs uppercase"
              />
              <button onClick={handleSend} className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;