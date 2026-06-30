import { useState, useEffect } from "react";
import { Download, Sparkles } from "lucide-react";
import { skills } from "../data";

interface AboutPageProps {
  theme?: string;
}

// Custom simple hook for animated counters
function AnimatedCounter({ endValue, duration = 1500, isLight }: { endValue: number; duration?: number; isLight: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = endValue;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.min(Math.abs(Math.floor(totalMiliseconds / end)), 50);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [endValue, duration]);

  return <span className={`font-sans font-bold text-4xl m-0 p-0 ${isLight ? "text-neutral-950" : "text-white"}`}>{count}</span>;
}

export default function AboutPage({ theme = "dark" }: AboutPageProps) {
  const isLight = theme === "light";
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setDownloadSuccess(false);

    // Simulate realistic editorial PDF compilation download, then trigger real download
    setTimeout(() => {
      setDownloading(false);
      setDownloadSuccess(true);
      
      const link = document.createElement("a");
      link.href = `${(import.meta as any).env.BASE_URL || '/'}${"ridamResume.pdf"}`;
      link.download = "Ridam_Baranwal_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Automatic reset hint after 5 seconds
      setTimeout(() => {
        setDownloadSuccess(false);
      }, 5000);
    }, 2400);
  };

  // Organize skills by category
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <div className="w-full max-w-[90rem] mx-auto px-6 pt-4 pb-24 md:pt-8 md:pb-32 overflow-y-auto h-full pointer-events-auto">
      
      {/* Editorial Title Block */}
      <header className={`border-b pb-8 mb-16 ${isLight ? "border-neutral-250/80" : "border-white/10"}`}>
        <span className={`text-[10px] tracking-[0.4em] font-mono ${isLight ? "text-emerald-700 font-bold" : "text-blue-400"}`}>About</span>
        <h1 className={`text-4xl sm:text-5xl md:text-6xl font-sans font-bold mt-2 ${isLight ? "text-neutral-900" : "text-white"}`}>
          About Me
        </h1>
        <p className={`text-xs sm:text-sm font-mono tracking-widest mt-5 ${isLight ? "text-neutral-500" : "text-white/40"}`}>
          Building systems, learning constantly.
        </p>
      </header>

      {/* Two-Column Editorial Magazine Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-16 items-start">
        
        {/* Left Side: Biography & CV Download */}
        <section className="col-span-1 md:col-span-7 space-y-6">
          <h2 className={`text-xs font-mono tracking-[0.3em] border-b pb-2 ${
            isLight ? "text-neutral-500 border-neutral-200" : "text-white/50 border-white/5"
          }`}>
            Introduction & Narrative
          </h2>
          
          <p className={`text-sm sm:text-base leading-relaxed font-light first-letter:text-5xl first-letter:font-sans first-letter:float-left first-letter:mr-3 first-letter:font-medium ${
            isLight 
              ? "text-neutral-800 first-letter:text-emerald-700" 
              : "text-white/80 first-letter:text-blue-400"
          }`}>
            I started coding because I liked solving problems. Then I discovered backend development and became obsessed with understanding how large systems work behind the scenes.
          </p>

          <p className={`text-sm sm:text-base leading-relaxed font-light ${
            isLight ? "text-neutral-700" : "text-white/70"
          }`}>
            My current focus is primarily on building robust APIs and scalable microservices using Java and Spring Boot. I am also working on DevGraph, a platform designed to simplify microservice architecture mapping.
          </p>

          <p className={`text-sm sm:text-base leading-relaxed font-light ${
            isLight ? "text-neutral-700" : "text-white/70"
          }`}>
            When I'm not studying or debugging NullPointerExceptions, you can find me participating in hackathons, contributing to our university's E-Cell, or tackling Data Structures and Algorithms problems. I'm currently looking for backend engineering internships where I can contribute to high-impact projects.
          </p>

          {/* Interactive Resume Download Area */}
          <div className={`pt-6 border-t ${isLight ? "border-neutral-200" : "border-white/5"}`}>
            <button
              onClick={handleDownload}
              disabled={downloading}
              className={`flex items-center gap-3 px-6 py-3 border rounded-full text-xs tracking-widest uppercase transition-all duration-300 ${
                downloadSuccess
                  ? isLight 
                    ? "border-green-600 bg-green-500/5 text-green-700 font-bold"
                    : "border-green-500 bg-green-500/10 text-green-400"
                  : isLight
                  ? "border-neutral-350 hover:border-emerald-600 hover:bg-neutral-100 cursor-pointer text-neutral-800"
                  : "border-white/15 hover:border-blue-400/50 hover:bg-white/5 cursor-pointer text-white"
              }`}
            >
              <Download className={`w-4 h-4 ${downloading ? "animate-bounce" : ""}`} />
              {downloading ? "Compiling Document..." : downloadSuccess ? "Curriculum Vitae Saved" : "Download Resume / CV"}
            </button>
            <p className={`text-[10px] font-mono mt-3 uppercase tracking-wider pl-1 ${isLight ? "text-neutral-500" : "text-white/35"}`}>
              {downloading 
                ? "Assembling educational credentials, projects, and publication index..." 
                : downloadSuccess 
                ? "Downloaded Baranwal_Portfolio.pdf successfully." 
                : "PDF compiled dynamically from active build logs."}
            </p>
          </div>
        </section>

        {/* Right Side: Analytical Skills Visualization & Counters */}
        <section className="col-span-1 md:col-span-5 space-y-10">
          
          {/* Animated Stats Block */}
          <div className={`border p-6 relative ${
            isLight 
              ? "bg-white border-neutral-250/80 shadow-md" 
              : "bg-white/[0.02] border-white/5 backdrop-blur-md"
          }`}>
            <div className={`absolute top-0 right-0 w-8 h-px ${isLight ? "bg-emerald-600" : "bg-blue-500"}`}></div>
            <div className={`absolute bottom-0 left-0 w-px h-8 ${isLight ? "bg-amber-800" : "bg-purple-500"}`}></div>
            
             <div className="grid grid-cols-2 gap-4">
              <div className={`space-y-1.5 border-r pr-4 ${isLight ? "border-neutral-200" : "border-white/5"}`}>
                <span className={`text-[9px] font-mono tracking-widest block ${isLight ? "text-neutral-500" : "text-white/40"}`}>Projects Built</span>
                <div className="flex items-baseline gap-1">
                  <AnimatedCounter endValue={12} isLight={isLight} />
                  <span className={`text-xs font-mono font-bold ${isLight ? "text-emerald-700" : "text-blue-400"}`}>+</span>
                </div>
                <p className={`text-[10px] ${isLight ? "text-neutral-500" : "text-white/50"}`}>Hackathons & personal</p>
              </div>

              <div className="space-y-1.5 pl-4">
                <span className={`text-[9px] font-mono tracking-widest block ${isLight ? "text-neutral-500" : "text-white/40"}`}>Problems Solved</span>
                <div className="flex items-baseline gap-1">
                  <AnimatedCounter endValue={300} isLight={isLight} />
                  <span className={`text-xs font-mono font-bold ${isLight ? "text-amber-600" : "text-amber-400"}`}>+</span>
                </div>
                <p className={`text-[10px] ${isLight ? "text-neutral-500" : "text-white/50"}`}>On LeetCode</p>
              </div>
            </div>
            
            <div className={`border-t pt-4 mt-4 grid grid-cols-2 ${isLight ? "border-neutral-200" : "border-white/5"}`}>
              <div className={`space-y-1 border-r pr-4 ${isLight ? "border-neutral-200" : "border-white/5"}`}>
                <span className={`text-[8px] font-mono tracking-widest block ${isLight ? "text-neutral-455" : "text-white/30"}`}>Current Year</span>
                <span className={`font-sans font-bold text-lg ${isLight ? "text-neutral-900" : "text-white"}`}>Final Year</span>
              </div>
              <div className="space-y-1 pl-4">
                <span className={`text-[8px] font-mono tracking-widest block ${isLight ? "text-neutral-455" : "text-white/30"}`}>Hackathons Participated</span>
                <span className={`font-sans font-bold text-lg ${isLight ? "text-neutral-900" : "text-white"}`}>3</span>
              </div>
            </div>
          </div>

          {/* Skill Metrics */}
          <div className="space-y-6">
            <h2 className={`text-xs font-mono tracking-[0.3em] border-b pb-2 ${
              isLight ? "text-neutral-500 border-neutral-200" : "text-white/50 border-white/5"
            }`}>
              System Capability Matrix
            </h2>

            <div className="space-y-5">
              {categories.map((cat) => (
                <div key={cat} className="space-y-3">
                  <h3 className={`text-[9px] font-mono tracking-widest font-bold ${
                    isLight ? "text-emerald-700" : "text-blue-400"
                  }`}>
                    {cat}
                  </h3>
                  <div className="space-y-2">
                    {skills
                      .filter((s) => s.category === cat)
                      .map((s) => (
                        <div key={s.name} className="space-y-1">
                          <div className="flex justify-between text-xs font-light">
                            <span className={isLight ? "text-neutral-800" : "text-white/80"}>{s.name}</span>
                            <span className={`font-mono text-[10px] ${isLight ? "text-neutral-500" : "text-white/40"}`}>{s.level}%</span>
                          </div>
                          <div className={`w-full h-[3px] rounded-full overflow-hidden relative ${
                            isLight ? "bg-neutral-200" : "bg-white/5"
                          }`}>
                            {/* Accent Line */}
                            <div 
                              className={`h-full rounded-full transition-all duration-1000 ease-out ${
                                isLight ? "bg-emerald-700" : "bg-blue-500/60"
                              }`} 
                              style={{ width: `${s.level}%` }}
                            ></div>
                            {/* Pulsing anchor point at current skill level */}
                            <div 
                              className={`absolute top-0 w-1 h-full bg-white transition-all duration-1000 ease-out`} 
                              style={{ left: `calc(${s.level}% - 2px)` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </section>
      </div>

      {/* Aesthetic Marquee Ribbon */}
      <section className={`mt-20 border-t border-b py-6 overflow-hidden relative ${
        isLight ? "border-neutral-200" : "border-white/10"
      }`}>
        <div className={`absolute top-0 left-0 w-12 h-full z-10 bg-gradient-to-r to-transparent ${
          isLight ? "from-[#FAF9F5]" : "from-[#050505]"
        }`}></div>
        <div className={`absolute top-0 right-0 w-12 h-full z-10 bg-gradient-to-l to-transparent ${
          isLight ? "from-[#FAF9F5]" : "from-[#050505]"
        }`}></div>
        
        <div className="flex whitespace-nowrap overflow-hidden select-none">
          <div className={`flex gap-16 text-[32px] sm:text-[40px] font-bold uppercase tracking-tighter animate-marquee ${
            isLight ? "opacity-15 text-neutral-900" : "opacity-10 text-white"
          }`}>
            <span>JAVA • SPRING BOOT • REACT • MICROSERVICES • MYSQL • DOCKER • POSTGRESQL • FASTAPI</span>
            <span>JAVA • SPRING BOOT • REACT • MICROSERVICES • MYSQL • DOCKER • POSTGRESQL • FASTAPI</span>
          </div>
        </div>
      </section>

    </div>
  );
}
