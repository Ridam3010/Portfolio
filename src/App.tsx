import { useState, useEffect, MouseEvent, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Terminal, 
  ArrowLeft, 
  Cpu, 
  Globe, 
  Wifi,
  X
} from "lucide-react";

import NavHeader from "./components/NavHeader";
import HeroHome from "./components/HeroHome";
import AboutPage from "./components/AboutPage";
import EducationTimeline from "./components/EducationTimeline";
import ProjectsPage from "./components/ProjectsPage";
import ProfilesPage from "./components/ProfilesPage";
import ContactPage from "./components/ContactPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState<string | null>(null);
  const [onUnlockSuccess, setOnUnlockSuccess] = useState<(() => void) | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 400, y: 300 });
  const [systemAlert, setSystemAlert] = useState<string | null>(null);

  // Global Theme Storage State loading dynamically from localStorage
  const [theme, setTheme] = useState<string>(() => {
    try {
      const saved = localStorage.getItem("ridam_portfolio_theme");
      return saved ? saved : "dark";
    } catch {
      return "dark";
    }
  });

  const isLight = theme === "light";

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    try {
      localStorage.setItem("ridam_portfolio_theme", nextTheme);
    } catch (err) {
      console.error("Theme storage failed:", err);
    }
    setSystemAlert(
      nextTheme === "light"
        ? "Theme changed to Light Gallery"
        : "Theme changed to Elegant Dark"
    );
  };

  // Tracks global mouse position for the ambient spotlight flow
  const handleMouseMove = (e: MouseEvent) => {
    // Only update if viewport is device-sized to save performance reflows
    if (window.innerWidth > 768) {
      setMousePosition({ x: e.clientX, y: e.clientY });
    }
  };

  const requestUnlock = (onSuccess: () => void) => {
    setShowPinModal(true);
    setPinInput("");
    setPinError(null);
    setOnUnlockSuccess(() => onSuccess);
  };

  const toggleLock = () => {
    if (isUnlocked) {
      setIsUnlocked(false);
      setSystemAlert("Developer compilation mode locked");
    } else {
      setShowPinModal(true);
      setPinInput("");
      setPinError(null);
      setOnUnlockSuccess(null);
    }
  };

  const handlePinSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (pinInput === "2026" || pinInput === "0240") {
      setIsUnlocked(true);
      setShowPinModal(false);
      setSystemAlert("Developer compilation mode initialized");
      if (onUnlockSuccess) {
        onUnlockSuccess();
      }
    } else {
      setPinError("Access Denied: Invalid security PIN code.");
    }
  };

  // Auto clear diagnostic system log lines
  useEffect(() => {
    if (systemAlert) {
      const timer = setTimeout(() => setSystemAlert(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [systemAlert]);

  // Return to Home via back button
  const handleBackToHome = () => {
    setCurrentPage("home");
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      className={`min-h-screen w-full font-sans relative overflow-x-hidden flex flex-col justify-between selection:bg-emerald-500/30 selection:text-[#1c3a27] dark:selection:bg-blue-500/30 dark:selection:text-white transition-colors duration-500 ${
        isLight ? "bg-[#FAF9F5] text-neutral-900" : "bg-[#050505] text-[#F0F0F0]"
      }`}
    >
      
      {/* Background Mesh Gradients (Matching Editorial Template) */}
      <div className={`absolute inset-0 pointer-events-none z-0 transition-opacity duration-700 ${isLight ? "opacity-[0.12]" : "opacity-20"}`}>
        <div className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[140px] animate-pulse ${
          isLight ? "bg-emerald-600" : "bg-blue-600"
        }`}></div>
        <div className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[140px] ${
          isLight ? "bg-amber-850 bg-amber-800" : "bg-purple-600"
        }`}></div>
      </div>

      {/* Dynamic Mouse Spotlight Glow */}
      <div 
        className={`absolute w-80 h-80 rounded-full blur-[100px] pointer-events-none transition-all duration-300 ease-out z-0 ${
          isLight ? "bg-emerald-700/[0.06]" : "bg-blue-500/[0.05]"
        }`}
        style={{ 
          top: `calc(${mousePosition.y}px - 160px)`, 
          left: `calc(${mousePosition.x}px - 160px)` 
        }}
      ></div>

      {/* Decorative Outer Grid Lines / Architectural Borders */}
      <div className={`absolute inset-x-8 top-0 bottom-0 border-l border-r pointer-events-none z-10 hidden sm:block ${
        isLight ? "border-neutral-900/[0.04]" : "border-white/[0.02]"
      }`}></div>

      {/* Top Header Navigation bar */}
      <NavHeader 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        isUnlocked={isUnlocked} 
        onToggleLock={toggleLock} 
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Dynamic Viewport Container */}
      <main className="flex-grow flex flex-col justify-center relative z-20 pt-20 pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full flex flex-col justify-center"
          >
            {currentPage === "home" && <HeroHome onNavigate={setCurrentPage} theme={theme} />}
            {currentPage === "about" && <AboutPage theme={theme} />}
            {currentPage === "education" && <EducationTimeline theme={theme} />}
            {currentPage === "projects" && <ProjectsPage theme={theme} isUnlocked={isUnlocked} requestUnlock={requestUnlock} />}
            {currentPage === "profiles" && <ProfilesPage theme={theme} />}
            {currentPage === "contact" && <ContactPage theme={theme} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Back button overlay if viewing inner pages */}
      {currentPage !== "home" && (
        <button
          onClick={handleBackToHome}
          className={`fixed bottom-8 left-6 sm:left-12 md:left-16 z-50 flex items-center gap-2 px-4 py-2 border text-[10px] font-mono uppercase tracking-widest rounded-full transition-all duration-300 cursor-pointer shadow-md hover:scale-105 ${
            isLight
              ? "border-neutral-300 bg-white/95 text-neutral-700 hover:text-neutral-950 hover:border-neutral-400 hover:bg-neutral-50 shadow-neutral-200/50"
              : "border-white/20 bg-zinc-900/95 backdrop-blur-md text-white/80 hover:text-white hover:border-white/40 hover:bg-zinc-800 shadow-black/40"
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </button>
      )}

      {/* Diagnostic Shell Logs Ticker (Shows on authorization Lock toggles) */}
      <AnimatePresence>
        {systemAlert && (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className={`fixed bottom-24 left-8 z-40 border p-3.5 rounded-xl max-w-sm pointer-events-none flex gap-3 items-start backdrop-blur-xl shadow-xl transition-colors ${
              isLight
                ? "bg-white/95 border-emerald-200 text-neutral-800"
                : "bg-[#080808]/90 border-blue-500/30 text-[#F0F0F0]"
            }`}
          >
            <Terminal className={`w-4 h-4 shrink-0 mt-0.5 ${isLight ? "text-emerald-700" : "text-blue-400"}`} />
            <div className="space-y-1">
              <span className={`text-[8px] font-mono font-bold uppercase tracking-widest block ${
                isLight ? "text-emerald-700" : "text-blue-400"
              }`}>
                System Notification
              </span>
              <p className="text-[10px] font-mono leading-normal uppercase">
                {systemAlert}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>



      {/* Bottom Horizontal Rail Timeline Miniature (Only active during Home) */}
      <div className={`w-full py-4 text-xs z-30 transition-all duration-500 select-all ${
        currentPage === "home" ? "opacity-100 translate-y-0" : "opacity-35 hover:opacity-100"
      }`}>
        <div className={`max-w-7xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 border-t pt-4 ${
          isLight ? "border-neutral-200" : "border-white/[0.04]"
        }`}>
          <div className={`flex gap-8 sm:gap-12 font-mono text-[9px] uppercase tracking-widest ${
            isLight ? "text-neutral-500" : "text-[#F0F0F0]/40"
          }`}>
            <span className="flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5" />
              Resource Archive
            </span>
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" />
              Updated: June 2026
            </span>
            <span className="flex items-center gap-1">
              <Wifi className={`w-3.5 h-3.5 ${isLight ? "text-emerald-700" : "text-blue-400"}`} />
              Sync: Online
            </span>
          </div>

          <div className="flex items-center gap-6 sm:gap-8 overflow-x-auto max-w-lg scrollbar-none no-scrollbar">
            <div 
              onClick={() => setCurrentPage("education")}
              className="group flex flex-col gap-1 items-start cursor-pointer hover:opacity-100 transition-opacity"
            >
              <div className="flex items-center gap-1.5">
                <span className={`w-px h-2.5 ${isLight ? "bg-amber-600/50" : "bg-amber-500/50"}`}></span>
                <span className={`text-[10px] font-sans font-bold ${
                  isLight ? "text-neutral-600 group-hover:text-amber-700" : "text-white/60 group-hover:text-amber-400"
                } transition-colors`}>Graduation</span>
              </div>
            </div>
            
            <div 
              onClick={() => setCurrentPage("education")}
              className="group flex flex-col gap-1 items-start cursor-pointer hover:opacity-100 transition-opacity"
            >
              <div className="flex items-center gap-1.5">
                <span className={`w-px h-2.5 ${isLight ? "bg-emerald-600/50" : "bg-blue-500/50"}`}></span>
                <span className={`text-[10px] font-sans font-bold ${
                  isLight ? "text-neutral-600 group-hover:text-emerald-700" : "text-white/60 group-hover:text-blue-400"
                } transition-colors`}>Year 1</span>
              </div>
            </div>

            <div 
              onClick={() => setCurrentPage("education")}
              className="group flex flex-col gap-1 items-start cursor-pointer hover:opacity-100 transition-opacity"
            >
              <div className="flex items-center gap-1.5">
                <span className={`text-[8px] font-mono tracking-tighter uppercase ${isLight ? "text-emerald-700" : "text-blue-400"}`}>Current</span>
                <span className={`w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping`}></span>
                <span className={`text-[10px] font-sans font-medium transition-colors ${
                  isLight ? "text-neutral-850 group-hover:text-emerald-700" : "text-[#F0F0F0] group-hover:text-blue-400"
                }`}>Engineering</span>
              </div>
            </div>
          </div>

          <div className={`text-[9px] font-mono uppercase tracking-widest text-center sm:text-right ${
            isLight ? "text-neutral-405 text-neutral-400" : "text-[#F0F0F0]/30"
          }`}>
            © 2026 Ridam Baranwal
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showPinModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#000]/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className={`w-full max-w-sm border p-6 sm:p-8 rounded-2xl relative space-y-6 shadow-2xl ${
                isLight 
                  ? "bg-[#FAF9F5] border-neutral-300 text-neutral-900" 
                  : "bg-[#0b0b0b] border-white/10 text-white"
              }`}
            >
              <button
                type="button"
                onClick={() => setShowPinModal(false)}
                className={`absolute top-4 right-4 p-2 rounded-full border transition-colors ${
                  isLight 
                    ? "border-neutral-200 text-neutral-600 hover:bg-neutral-100" 
                    : "border-white/10 text-white/55 hover:bg-white/5"
                }`}
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center space-y-2">
                <span className={`text-[9.5px] font-mono tracking-[0.25em] uppercase block ${
                  isLight ? "text-emerald-700 font-semibold" : "text-blue-400"
                }`}>
                  Security Verification
                </span>
                <h3 className="text-xl font-sans font-bold">Enter Security PIN</h3>
                <p className={`text-xs font-light ${isLight ? "text-neutral-500" : "text-white/40"}`}>
                  Access restricted. Please input your personal access passcode to proceed.
                </p>
              </div>

              {pinError && (
                <div className="p-3 border border-red-500/20 bg-red-500/5 text-red-500 rounded text-center text-xs font-mono">
                  {pinError}
                </div>
              )}

              <form onSubmit={handlePinSubmit} className="space-y-4">
                <input
                  type="password"
                  required
                  maxLength={6}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter passcode"
                  className={`w-full text-center tracking-[0.5em] bg-transparent border-b py-2.5 text-lg font-mono focus:outline-none transition-all ${
                    isLight 
                      ? "border-neutral-300 text-neutral-900 focus:border-emerald-600 placeholder:text-neutral-350" 
                      : "border-white/10 text-white focus:border-blue-500 placeholder:text-white/25"
                  }`}
                  autoFocus
                />

                <button
                  type="submit"
                  className={`w-full py-3 font-mono tracking-widest text-xs text-white rounded transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                    isLight 
                      ? "bg-emerald-700 hover:bg-emerald-800" 
                      : "bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/10"
                  }`}
                >
                  Authorize Access
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
