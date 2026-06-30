import { MouseEvent } from "react";
import { ArrowRight, Sparkles, FolderGit2, BookOpen, User, Eye, Mail, Code } from "lucide-react";

interface HeroHomeProps {
  onNavigate: (page: string) => void;
  theme?: string;
}

export default function HeroHome({ onNavigate, theme = "dark" }: HeroHomeProps) {
  const isLight = theme === "light";

  const handleNavClick = (page: string) => (e: MouseEvent) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-center items-center select-none z-10 overflow-y-auto md:overflow-hidden min-h-screen md:min-h-[720px] lg:min-h-[800px] py-24 md:py-12">
      {/* Centered Editorial Profile */}
      <div className="text-center pointer-events-none px-4 max-w-4xl z-20 relative">
        <span className={`block text-[10px] sm:text-[12px] lg:text-[13px] xl:text-[14px] tracking-widest uppercase mb-6 font-mono flex items-center justify-center gap-2 ${
          isLight ? "text-neutral-500 opacity-80" : "text-white/40 opacity-40"
        }`}>
          <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" />
          Backend Engineer • Java • Spring Boot • DSA
        </span>
        
        <h1 className={`text-[42px] sm:text-[72px] md:text-[100px] lg:text-[120px] xl:text-[140px] 2xl:text-[160px] font-sans font-bold leading-none select-all cursor-default ${
          isLight ? "text-neutral-950" : "text-[#F0F0F0]"
        }`}>
          Ridam Baranwal
        </h1>
        
        <p className={`max-w-md mx-auto mt-6 text-sm sm:text-base lg:text-[17px] xl:text-[18px] leading-relaxed font-sans px-8 select-text pointer-events-auto ${
          isLight ? "text-neutral-600" : "text-[#F0F0F0]/80 opacity-90"
        }`}>
          Building systems, solving problems, and occasionally winning battles against NullPointerExceptions.
        </p>

        <div className="mt-8 flex justify-center gap-4 pointer-events-auto">
          <button
            onClick={() => onNavigate("about")}
            className={`group flex items-center gap-2 px-5 py-2.5 border rounded-full text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer ${
              isLight 
                ? "border-neutral-350 bg-neutral-100 hover:bg-neutral-200 hover:border-neutral-500 text-neutral-800" 
                : "border-white/10 bg-white/5 hover:bg-white/10 text-white"
            }`}
          >
            Explore Profile
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Floating Polaroid Cards (Interactivity points) */}
      <div className="absolute inset-0 pointer-events-none z-10">
        
        {/* Polaroid 1: Project (Left Top) */}
        <div 
          onClick={handleNavClick("projects")}
          className={`hidden md:block absolute top-[4%] left-[8%] sm:left-[10%] md:left-[12%] w-[18vw] min-w-[120px] max-w-[380px] p-3 rounded-2xl shadow-xl pointer-events-auto cursor-pointer transition-all duration-500 hover:scale-105 hover:rotate-[-4deg] group animate-float-1 ${
            isLight 
              ? "bg-white border border-neutral-250 text-neutral-800 hover:border-emerald-500/50 hover:shadow-emerald-100/50" 
              : "bg-[#0d0d0d]/90 backdrop-blur-md border border-white/10 hover:border-blue-500/40 text-white"
          }`}
        >
          {/* Aesthetic mock graphic representing code node */}
          <div className={`w-full aspect-square mb-3 relative overflow-hidden flex items-center justify-center border rounded-xl ${
            isLight
              ? "bg-gradient-to-br from-emerald-50 to-neutral-50 border-neutral-100"
              : "bg-gradient-to-br from-blue-950/40 to-neutral-900 border-white/5"
          }`}>
            <div className={`absolute inset-x-0 top-1/2 h-px ${isLight ? "bg-neutral-200" : "bg-white/10"}`}></div>
            <div className={`absolute inset-y-0 left-1/2 w-px ${isLight ? "bg-neutral-200" : "bg-white/10"}`}></div>
            <div className={`w-12 h-12 rounded-full border flex items-center justify-center p-1 ${isLight ? "border-emerald-300" : "border-blue-500/30"}`}>
              <div className={`w-full h-full rounded-full animate-pulse bg-emerald-500/20 dark:bg-blue-500/20`}></div>
            </div>
            <span className={`absolute bottom-2 right-2 text-[8px] font-mono ${isLight ? "text-neutral-400" : "text-white/30"}`}>ED_V2.1</span>
          </div>
          <div className="flex justify-between items-center">
            <p className={`text-[10px] font-medium tracking-wide ${isLight ? "text-neutral-800 group-hover:text-emerald-700" : "text-white/80 group-hover:text-blue-400"} transition-colors`}>Select Projects</p>
            
          </div>
        </div>

        {/* Polaroid 2: Education (Right Bottom) */}
        <div 
          onClick={handleNavClick("education")}
          className={`hidden md:block absolute top-[60%] right-[6%] sm:right-[8%] md:right-[10%] w-[18vw] min-w-[120px] max-w-[380px] p-3 rounded-2xl shadow-xl pointer-events-auto cursor-pointer transition-all duration-500 hover:scale-105 hover:rotate-[6deg] group animate-float-2 ${
            isLight 
              ? "bg-white border border-neutral-250 text-neutral-800 hover:border-amber-500/50 hover:shadow-amber-100/50" 
              : "bg-[#0d0d0d]/90 backdrop-blur-md border border-white/10 hover:border-amber-500/40 text-white"
          }`}
        >
          {/* Scientific timeline symbol design */}
          <div className={`w-full aspect-square mb-3 relative overflow-hidden flex flex-col justify-end p-2 border rounded-xl ${
            isLight 
              ? "bg-gradient-to-br from-amber-50 to-neutral-50 border-neutral-100" 
              : "bg-gradient-to-br from-amber-950/20 to-neutral-900 border-white/5"
          }`}>
            <div className={`w-1.5 h-12 rounded-full mb-1 ${isLight ? "bg-amber-500/70" : "bg-amber-500/50"}`}></div>
            <div className={`w-1.5 h-6 rounded-full mb-1 ${isLight ? "bg-neutral-300" : "bg-white/20"}`}></div>
            <div className="w-1.5 h-16 bg-gradient-to-t from-amber-500 to-transparent rounded-full"></div>
            <span className={`absolute top-2 right-2 text-[8px] font-mono ${isLight ? "text-neutral-400" : "text-white/30"}`}>EDU_CT</span>
          </div>
          <div className="flex justify-between items-center">
            <p className={`text-[10px] font-medium tracking-wide ${isLight ? "text-neutral-800 group-hover:text-amber-800" : "text-white/80 group-hover:text-amber-400"} transition-colors`}>Education Timeline</p>
            
          </div>
        </div>

        {/* Polaroid 3: Profiles (Right Top) */}
        <div 
          onClick={handleNavClick("profiles")}
          className={`hidden md:block absolute top-[4%] right-[8%] sm:right-[10%] md:right-[12%] w-[18vw] min-w-[120px] max-w-[380px] p-3.5 rounded-2xl shadow-xl pointer-events-auto cursor-pointer transition-all duration-500 hover:scale-105 hover:rotate-[2deg] group animate-float-3 ${
            isLight 
              ? "bg-white border border-neutral-250 text-neutral-800 hover:border-emerald-500/50 hover:shadow-emerald-100/50" 
              : "bg-[#0d0d0d]/90 backdrop-blur-md border border-white/10 hover:border-emerald-500/40 text-white"
          }`}
        >
          {/* Technical network flow schematic */}
          <div className={`w-full aspect-[4/3] mb-3 relative overflow-hidden flex items-center justify-center border rounded-xl ${
            isLight 
              ? "bg-gradient-to-br from-emerald-50 to-neutral-50 border-neutral-100" 
              : "bg-gradient-to-br from-emerald-950/20 to-neutral-900 border-white/5"
          }`}>
            <div className={`absolute top-1/4 left-1/4 w-2 h-2 rounded-full ${isLight ? "bg-emerald-500/60" : "bg-emerald-500/40"}`}></div>
            <div className={`absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full border ${isLight ? "bg-white border-neutral-300" : "bg-white/10 border-white/20"}`}></div>
            <svg className={`w-full h-full ${isLight ? "opacity-35 text-emerald-600" : "opacity-25 text-white"}`} viewBox="0 0 100 80">
              <path d="M 25 20 Q 50 60 75 50" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
            <span className={`absolute bottom-2 left-2 text-[8px] font-mono ${isLight ? "text-neutral-400" : "text-white/30"}`}>SYS_ACT</span>
          </div>
          <div className="flex justify-between items-center">
            <p className={`text-[10px] font-medium tracking-wide ${isLight ? "text-neutral-800 group-hover:text-emerald-700" : "text-white/80 group-hover:text-emerald-400"} transition-colors`}>Digital Profiles</p>
            
          </div>
        </div>

        {/* Polaroid 4: About / Philosophy (Left Bottom) */}
        <div 
          onClick={handleNavClick("about")}
          className={`hidden md:block absolute top-[60%] left-[6%] sm:left-[8%] md:left-[10%] w-[18vw] min-w-[120px] max-w-[380px] p-3 rounded-2xl shadow-xl pointer-events-auto cursor-pointer transition-all duration-500 hover:scale-105 hover:rotate-[-5deg] group animate-float-3 ${
            isLight 
              ? "bg-white border border-neutral-250 text-neutral-800 hover:border-emerald-500/50 hover:shadow-emerald-150/50" 
              : "bg-[#0d0d0d]/90 backdrop-blur-md border border-white/10 hover:border-blue-500/40 text-white"
          }`}
        >
          {/* Aesthetic geometric circles representation */}
          <div className={`w-full aspect-square mb-3 relative overflow-hidden flex items-center justify-center border rounded-xl ${
            isLight 
              ? "bg-gradient-to-br from-amber-50 to-neutral-50 border-neutral-100" 
              : "bg-gradient-to-br from-amber-905/20 to-neutral-900 border-white/5"
          }`}>
            <svg className="w-16 h-16 opacity-40 animate-spin" style={{ animationDuration: '40s' }} viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4,4" className={isLight ? "text-neutral-500" : "text-white"} />
              <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="1.5" className={isLight ? "text-amber-605 text-amber-700" : "text-amber-400"} />
              <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1,1" className={isLight ? "text-neutral-800" : "text-white"} />
            </svg>
            <span className={`absolute bottom-2 right-2 text-[8px] font-mono ${isLight ? "text-neutral-400" : "text-white/30"}`}>CORE_PT</span>
          </div>
          <div className="flex justify-between items-center">
            <p className={`text-[10px] font-medium tracking-wide ${isLight ? "text-neutral-800 group-hover:text-emerald-700" : "text-white/80 group-hover:text-blue-400"} transition-colors`}>My Philosophy</p>
            
          </div>
        </div>

        {/* Polaroid 5: Contact (Center Left) */}
        <div 
          onClick={handleNavClick("contact")}
          className={`hidden md:block absolute top-[32%] left-[2%] sm:left-[3%] md:left-[4%] w-[18vw] min-w-[120px] max-w-[380px] p-3 rounded-2xl shadow-xl pointer-events-auto cursor-pointer transition-all duration-500 hover:scale-105 hover:rotate-[4deg] group animate-float-1 ${
            isLight 
              ? "bg-white border border-neutral-250 text-neutral-800 hover:border-emerald-500/50 hover:shadow-emerald-150/50" 
              : "bg-[#0d0d0d]/90 backdrop-blur-md border border-white/10 hover:border-blue-500/40 text-white"
          }`}
        >
          {/* Aesthetic secure envelope representation */}
          <div className={`w-full aspect-[4/3] mb-3 relative overflow-hidden flex items-center justify-center border rounded-xl ${
            isLight 
              ? "bg-gradient-to-br from-emerald-50 to-neutral-50 border-neutral-100" 
              : "bg-gradient-to-br from-emerald-950/20 to-neutral-900 border-white/5"
          }`}>
            <svg className="w-16 h-10 opacity-30" viewBox="0 0 100 60">
              <path d="M10,10 L50,40 L90,10 L90,50 L10,50 Z" fill="none" stroke="currentColor" strokeWidth="1" className={isLight ? "text-neutral-600" : "text-white"} />
              <line x1="10" y1="10" x2="90" y2="10" stroke="currentColor" strokeWidth="1" className={isLight ? "text-neutral-600" : "text-white"} />
              <circle cx="50" cy="35" r="4" className={isLight ? "fill-emerald-600" : "fill-emerald-400"} />
            </svg>
            <span className={`absolute bottom-2 left-2 text-[8px] font-mono ${isLight ? "text-neutral-400" : "text-white/30"}`}>INT_CT</span>
          </div>
          <div className="flex justify-between items-center">
            <p className={`text-[10px] font-medium tracking-wide ${isLight ? "text-neutral-800 group-hover:text-emerald-700" : "text-white/80 group-hover:text-blue-400"} transition-colors`}>Contact Me</p>
            
          </div>
        </div>

        {/* Polaroid 6: Blueprint Terminal / Curator console (Center Right) */}
        <div 
          onClick={handleNavClick("projects")}
          className={`hidden md:block absolute top-[32%] right-[2%] sm:right-[3%] md:right-[4%] w-[18vw] min-w-[120px] max-w-[380px] p-3 rounded-2xl shadow-xl pointer-events-auto cursor-pointer transition-all duration-500 hover:scale-105 hover:rotate-[-3deg] group animate-float-3 ${
            isLight 
              ? "bg-white border border-neutral-250 text-neutral-800 hover:border-emerald-500/50 hover:shadow-emerald-150/50" 
              : "bg-[#0d0d0d]/90 backdrop-blur-md border border-white/10 hover:border-blue-500/40 text-white"
          }`}
        >
          {/* Technical ledger mockup matrix */}
          <div className={`w-full aspect-[4/3] mb-3 relative overflow-hidden flex flex-col justify-center gap-1.5 p-3 border rounded-xl ${
            isLight 
              ? "bg-gradient-to-br from-amber-50 to-neutral-50 border-neutral-100" 
              : "bg-gradient-to-br from-amber-950/20 to-neutral-900 border-white/5"
          }`}>
            <div className={`h-1.5 w-4/5 rounded ${isLight ? "bg-emerald-600/60" : "bg-emerald-500/40"}`}></div>
            <div className={`h-1.5 w-3/5 rounded ${isLight ? "bg-neutral-300" : "bg-white/25"}`}></div>
            <div className={`h-1.5 w-5/6 rounded ${isLight ? "bg-neutral-200" : "bg-white/10"}`}></div>
            <span className={`absolute bottom-2 right-2 text-[8px] font-mono ${isLight ? "text-neutral-400" : "text-white/30"}`}>REG_CR</span>
          </div>
          <div className="flex justify-between items-center">
            <p className={`text-[10px] font-medium tracking-wide ${isLight ? "text-neutral-800 group-hover:text-amber-700" : "text-white/80 group-hover:text-blue-400"} transition-colors`}>Project Creator</p>
            
          </div>
        </div>

      </div>

      {/* Mobile grid for clean navigation entry points on narrow screens */}
      <div className="w-full px-6 mt-16 md:hidden z-20 pointer-events-auto">
        <h3 className={`text-[10px] font-mono tracking-[0.25em] uppercase text-center mb-6 ${
          isLight ? "text-neutral-500" : "text-white/40"
        }`}>
          Explore Sections
        </h3>
        
        <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
          {/* Projects */}
          <div 
            onClick={() => onNavigate("projects")}
            className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
              isLight 
                ? "bg-white border-neutral-250 hover:border-emerald-500" 
                : "bg-[#0d0d0d]/80 border-white/10 hover:border-blue-500/40"
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${isLight ? "bg-emerald-50 text-emerald-600" : "bg-blue-500/10 text-blue-400"}`}>
              <FolderGit2 className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-mono tracking-wider">Projects</span>
          </div>

          {/* Education */}
          <div 
            onClick={() => onNavigate("education")}
            className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
              isLight 
                ? "bg-white border-neutral-250 hover:border-amber-500" 
                : "bg-[#0d0d0d]/80 border-white/10 hover:border-amber-500/40"
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${isLight ? "bg-amber-50 text-amber-600" : "bg-amber-500/10 text-amber-400"}`}>
              <BookOpen className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-mono tracking-wider">Journey</span>
          </div>

          {/* Profiles */}
          <div 
            onClick={() => onNavigate("profiles")}
            className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
              isLight 
                ? "bg-white border-neutral-250 hover:border-emerald-500" 
                : "bg-[#0d0d0d]/80 border-white/10 hover:border-emerald-500/40"
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/10 text-emerald-400"}`}>
              <User className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-mono tracking-wider">Profiles</span>
          </div>

          {/* About */}
          <div 
            onClick={() => onNavigate("about")}
            className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
              isLight 
                ? "bg-white border-neutral-250 hover:border-emerald-500" 
                : "bg-[#0d0d0d]/80 border-white/10 hover:border-blue-500/40"
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${isLight ? "bg-emerald-50 text-emerald-600" : "bg-blue-500/10 text-blue-400"}`}>
              <Eye className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-mono tracking-wider">About Me</span>
          </div>

          {/* Contact */}
          <div 
            onClick={() => onNavigate("contact")}
            className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
              isLight 
                ? "bg-white border-neutral-250 hover:border-emerald-500" 
                : "bg-[#0d0d0d]/80 border-white/10 hover:border-blue-500/40"
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${isLight ? "bg-emerald-50 text-emerald-600" : "bg-blue-500/10 text-blue-400"}`}>
              <Mail className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-mono tracking-wider">Contact</span>
          </div>

          {/* Project Creator */}
          <div 
            onClick={() => onNavigate("projects")}
            className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
              isLight 
                ? "bg-white border-neutral-250 hover:border-amber-500" 
                : "bg-[#0d0d0d]/80 border-white/10 hover:border-amber-500/40"
            }`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${isLight ? "bg-amber-50 text-amber-600" : "bg-amber-500/10 text-amber-400"}`}>
              <Code className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-mono tracking-wider">Creator Console</span>
          </div>
        </div>
      </div>
    </div>
  );
}
