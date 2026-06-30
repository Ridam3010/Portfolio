import { useState } from "react";
import { GraduationCap, Award, CheckCircle2, ChevronRight, Calendar } from "lucide-react";
import { educationTimeline } from "../data";

interface EducationTimelineProps {
  theme?: string;
}

export default function EducationTimeline({ theme = "dark" }: EducationTimelineProps) {
  const isLight = theme === "light";
  const [selectedEventId, setSelectedEventId] = useState<string>("btech-start");

  const selectedEvent = educationTimeline.find((e) => e.id === selectedEventId) || educationTimeline[0];

  return (
    <div className="w-full max-w-[90rem] mx-auto px-6 pt-4 pb-24 md:pt-8 md:pb-32 pointer-events-auto h-full overflow-y-auto">
      
      {/* Page Title */}
      <header className={`border-b pb-8 mb-16 ${isLight ? "border-neutral-250/80" : "border-white/10"}`}>
        <span className={`text-[10px] tracking-[0.4em] font-mono ${isLight ? "text-emerald-700 font-bold" : "text-blue-400"}`}>Journey</span>
        <h1 className={`text-4xl sm:text-5xl md:text-6xl font-sans font-bold mt-2 ${isLight ? "text-neutral-900" : "text-white"}`}>
          Journey Timeline
        </h1>
        <p className={`text-xs sm:text-sm font-mono tracking-widest mt-5 ${isLight ? "text-neutral-500" : "text-white/40"}`}>
          Tracking my journey from learning the basics to building production-ready backend systems.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
        
        {/* Left Aspect: Interactive Steps Column */}
        <section className="col-span-1 lg:col-span-12 xl:col-span-5 space-y-4 lg:col-span-5">
          <h2 className={`text-[10px] font-mono tracking-[0.2em] mb-4 border-b pb-2 ${
            isLight ? "text-neutral-500 border-neutral-200" : "text-white/45 border-white/5"
          }`}>
            Select Milestones
          </h2>
          
          <div className={`space-y-3 relative before:absolute before:left-6 before:top-4 before:bottom-4 before:w-px ${
            isLight ? "before:bg-neutral-200" : "before:bg-white/10"
          }`}>
            {educationTimeline.map((item) => {
              const isActive = selectedEventId === item.id;
              const isCurrent = item.year === "In Progress" || item.year.includes("Current");

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedEventId(item.id)}
                  className={`relative pl-12 pr-4 py-3 border rounded transition-all duration-300 cursor-pointer flex items-center justify-between ${
                    isActive
                      ? isLight
                        ? "border-amber-600 bg-amber-50/50 text-neutral-950 font-medium shadow-sm shadow-amber-50"
                        : "border-amber-500/50 bg-amber-500/5 text-white"
                      : isLight
                      ? "border-neutral-200 bg-white/40 text-neutral-600 hover:text-neutral-900 hover:border-neutral-350 hover:bg-neutral-50/50"
                      : "border-white/5 bg-[#090909]/40 text-white/60 hover:text-white hover:border-white/15"
                  }`}
                >
                  {/* Circle marker */}
                  <div className="absolute left-[19px] top-1/2 -translate-y-1/2 flex items-center justify-center">
                    <div className={`w-2.5 h-2.5 rounded-full border-2 transition-all duration-300 ${
                      isActive 
                        ? isLight ? "bg-amber-600 border-amber-605 scale-125" : "bg-amber-500 border-amber-500 scale-125" 
                        : isCurrent 
                        ? isLight ? "bg-[#FAF9F5] border-emerald-600 animate-pulse" : "bg-[#050505] border-blue-400 animate-pulse" 
                        : isLight ? "bg-white border-neutral-300" : "bg-[#050505] border-white/30"
                    }`}></div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] font-mono tracking-wider font-bold ${isLight ? "text-neutral-450" : "text-white/40"}`}>
                        {item.dateStr}
                      </span>
                      {isCurrent && (
                        <span className={`text-[8px] px-1.5 py-0.5 border font-mono tracking-widest rounded ${
                          isLight 
                            ? "bg-emerald-50 border-emerald-200 text-emerald-750 text-emerald-700 font-semibold" 
                            : "bg-blue-500/15 border-blue-500/30 text-blue-400"
                        }`}>
                          Active
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-sans font-semibold">{item.title}</h3>
                  </div>

                  <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                    isActive ? "translate-x-1 " + (isLight ? "text-amber-650" : "text-amber-400") : "opacity-0"
                  }`} />
                </div>
              );
            })}
          </div>
        </section>

        {/* Right Aspect: Milestone Specifications & Accomplishments Card */}
        <section className="col-span-1 lg:col-span-12 xl:col-span-7 lg:col-span-7 space-y-6">
          
          {/* Detailed Display Box */}
          <div className={`border rounded p-6 relative space-y-5 ${
            isLight 
              ? "bg-white border-neutral-200 shadow-xl" 
              : "bg-white/[0.02]/80 backdrop-blur-md border-white/10"
          }`}>
            <div className={`absolute top-0 left-0 w-12 h-px ${isLight ? "bg-amber-600" : "bg-amber-500"}`}></div>

            <div className="flex gap-4 items-start pt-4">
              <div className={`p-3 rounded border ${
                isLight 
                  ? "bg-amber-50 border-amber-200 text-amber-600" 
                  : "bg-amber-500/10 border-amber-500/20 text-amber-500"
              }`}>
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className={`text-xs font-mono font-semibold tracking-widest ${
                  isLight ? "text-emerald-700 font-semibold" : "text-blue-400"
                }`}>
                  {selectedEvent.institution}
                </span>
                <h1 className={`text-2xl font-sans ${isLight ? "text-text-neutral-900" : "text-white"}`}>{selectedEvent.title}</h1>
                <div className={`flex items-center gap-1.5 text-[11px] font-mono ${
                  isLight ? "text-neutral-500" : "text-white/50"
                }`}>
                  <Calendar className={`w-3 h-3 ${isLight ? "text-neutral-450" : "text-white/30"}`} />
                  <span>Timeline Block: {selectedEvent.dateStr}</span>
                </div>
              </div>
            </div>

            <div className={`border-t border-b py-4 my-2 ${isLight ? "border-neutral-200" : "border-white/5"}`}>
              <span className={`text-[9px] font-mono tracking-widest block mb-1 ${
                isLight ? "text-neutral-450" : "text-[#F0F0F0]/40"
              }`}>
                Coursework Summary
              </span>
              <p className={`text-sm leading-relaxed font-light ${
                isLight ? "text-neutral-700 font-light" : "text-white/80"
              }`}>
                {selectedEvent.description}
              </p>
            </div>

            {selectedEvent.grade && (
              <div className="flex items-center gap-2 py-1">
                <span className={`text-sm tracking-wider font-mono ${isLight ? "text-neutral-500" : "text-white/50"}`}>
                  Performance Metric / Grade:
                </span>
                <span className={`text-sm font-sans font-bold ${
                  isLight ? "text-amber-850 text-amber-800" : "text-amber-400"
                }`}>
                  {selectedEvent.grade}
                </span>
              </div>
            )}

            {selectedEvent.details && selectedEvent.details.length > 0 && (
              <div className="space-y-2">
                <span className={`text-[9px] font-mono tracking-widest block ${
                  isLight ? "text-neutral-450" : "text-white/40"
                }`}>
                  Select Contributions & Honors
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedEvent.details.map((detail, index) => (
                    <div 
                      key={index} 
                      className={`flex items-start gap-2.5 p-3 rounded border ${
                        isLight 
                          ? "bg-neutral-50/50 border-neutral-200 text-neutral-800" 
                          : "bg-white/[0.01] border-white/5 text-white/70"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <p className="text-xs leading-normal">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Academic Honors Summary Card */}
          <div className={`border p-5 rounded relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-4 ${
            isLight 
              ? "border-emerald-100 bg-emerald-50/20 shadow-neutral-100" 
              : "border-blue-500/10 bg-blue-950/5"
          }`}>
            {/* Background vector glow */}
            <div className="absolute top-[-50%] left-[-20%] w-[120px] h-[120px] rounded-full bg-emerald-500/10 dark:bg-blue-500/10 blur-[30px]"></div>

            <div className="space-y-1 relative z-10 text-center md:text-left">
              <span className={`text-[9px] font-mono tracking-widest font-bold block ${
                isLight ? "text-emerald-700" : "text-blue-400"
              }`}>
                Current Focus
              </span>
              <h4 className={`text-base font-sans ${isLight ? "text-neutral-900" : "text-white"}`}>
                "Microservices Architecture & Distributed Systems"
              </h4>
              <p className={`text-[11px] ${isLight ? "text-neutral-600" : "text-white/50"} max-w-md`}>
                Deep diving into Spring Boot, Docker, and enterprise backend patterns to build highly scalable architectures.
              </p>
            </div>

            <div className={`flex items-center gap-2 px-4 py-2 border rounded-full shrink-0 ${
              isLight 
                ? "border-amber-200 bg-amber-50 text-amber-800" 
                : "border-white/10 bg-white/5 text-white"
            }`}>
              <Award className="w-4 h-4 text-amber-400" />
              <span className="text-[10px] font-mono tracking-widest">Backend Engineer</span>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
