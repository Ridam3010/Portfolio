import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FolderGit2, 
  ExternalLink, 
  ShieldAlert, 
  Plus, 
  X, 
  Grid, 
  List, 
  ChevronDown, 
  ChevronUp, 
  ArrowUpRight
} from "lucide-react";
import { Project } from "../types";
import { projects as defaultProjects } from "../data";

interface ProjectsPageProps {
  theme?: string;
  isUnlocked?: boolean;
  requestUnlock: (onSuccess: () => void) => void;
}

export default function ProjectsPage({ theme = "dark", isUnlocked = false, requestUnlock }: ProjectsPageProps) {
  const isLight = theme === "light";
  
  // Storage key for custom state
  const STORAGE_KEY = "ridam_portfolio_projects_v2";

  // Persistent projects list
  const [projectList, setProjectList] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : defaultProjects;
    } catch {
      return defaultProjects;
    }
  });

  // Layout selection: "bento" (grid) or "ledger" (technical list table)
  const [layoutMode, setLayoutMode] = useState<"bento" | "ledger">("bento");

  // Track selected project ID (expanded bento card or expanded ledger row)
  const [selectedProjectId, setSelectedProjectId] = useState<string>("aethelgard");
  
  // Categorization filter
  const [filterStack, setFilterStack] = useState<string>("All");

  // Show dynamic form console entry
  const [isAddingProject, setIsAddingProject] = useState(false);

  // Form states for custom item creation
  const [formData, setFormData] = useState({
    title: "",
    tagline: "",
    description: "",
    year: "2026",
    role: "Full-Stack Engineer",
    tech: [] as string[],
    detail1: "",
    detail2: "",
    detail3: "",
  });

  const [formError, setFormError] = useState<string | null>(null);

  // Categories derived for quick index tabs
  const filterCategories = ["All", "React", "Spring Boot", "Supabase", "Three.js", "GSAP"];

  // Filter list by selected technology item
  const filteredProjects = filterStack === "All"
    ? projectList
    : projectList.filter((p) => p.tech.includes(filterStack));

  // Switch card focus or collapse if already selected
  const handleSelectProject = (id: string) => {
    setSelectedProjectId(prev => prev === id ? "" : id);
  };

  // Add project to catalog list persistence
  const handleAddProject = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.title.trim() || !formData.tagline.trim() || !formData.description.trim()) {
      setFormError("Compilation Failure: Please provide Title, Tagline, and Description.");
      return;
    }

    const selectedTechs = [...formData.tech];
    if (selectedTechs.length === 0) {
      selectedTechs.push("React");
    }

    const customDetails: string[] = [];
    if (formData.detail1.trim()) customDetails.push(formData.detail1.trim());
    if (formData.detail2.trim()) customDetails.push(formData.detail2.trim());
    if (formData.detail3.trim()) customDetails.push(formData.detail3.trim());

    if (customDetails.length === 0) {
      customDetails.push("Instantiated custom interface adhering to requested parameters.");
    }

    const generatedId = formData.title.toLowerCase().replace(/[^a-z0-9]/g, "-");

    const newProject: Project = {
      id: generatedId,
      title: formData.title.trim(),
      tagline: formData.tagline.trim(),
      description: formData.description.trim(),
      role: formData.role.trim(),
      year: formData.year.trim(),
      tech: selectedTechs,
      details: customDetails,
    };

    const updatedList = [newProject, ...projectList];
    setProjectList(updatedList);
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
    } catch (err) {
      console.error("Local storage sync error:", err);
    }

    setSelectedProjectId(newProject.id);
    setIsAddingProject(false);

    // Clean inputs
    setFormData({
      title: "",
      tagline: "",
      description: "",
      year: "2026",
      role: "Full-Stack Engineer",
      tech: [],
      detail1: "",
      detail2: "",
      detail3: "",
    });
  };

  const handleCloseAddProject = () => {
    setIsAddingProject(false);
  };

  const handleOpenAddProject = () => {
    if (isUnlocked) {
      setIsAddingProject(true);
    } else {
      requestUnlock(() => setIsAddingProject(true));
    }
  };

  const toggleTechTag = (label: string) => {
    if (formData.tech.includes(label)) {
      setFormData({
        ...formData,
        tech: formData.tech.filter((t) => t !== label),
      });
    } else {
      setFormData({
        ...formData,
        tech: [...formData.tech, label],
      });
    }
  };

  const resetToDefault = () => {
    if (confirm("Reset layout catalogue database back to original curated assets?")) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
      setProjectList(defaultProjects);
      setSelectedProjectId(defaultProjects[0].id);
      setIsAddingProject(false);
    }
  };

  return (
    <div className="w-full max-w-[90rem] mx-auto px-6 pt-4 pb-24 md:pt-8 md:pb-32 pointer-events-auto h-full overflow-y-auto">
      
      {/* Page Header */}
      <header className={`border-b pb-8 mb-16 ${isLight ? "border-neutral-200" : "border-white/10"}`}>
        <span className={`text-[10px] tracking-[0.4em] font-mono ${isLight ? "text-emerald-700 font-bold" : "text-blue-400"}`}>Portfolio Projects</span>
        
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mt-2">
          <h1 className={`text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight ${isLight ? "text-neutral-900" : "text-white"}`}>
            Production Repositories.
          </h1>
          
          {/* Quick Clear Console Button */}
          {projectList.length !== defaultProjects.length && (
            <button
               onClick={resetToDefault}
               className={`text-[9px] font-mono tracking-widest px-4 py-2 border rounded-full transition-all shrink-0 cursor-pointer ${
                 isLight 
                   ? "border-red-200 bg-red-50 text-red-700 hover:bg-neutral-100/50" 
                   : "border-red-500/25 bg-red-500/10 text-red-400 hover:bg-red-500/20"
               }`}
            >
              Reset to Default
            </button>
          )}
        </div>
        <p className={`text-xs sm:text-sm font-mono tracking-widest mt-5 ${isLight ? "text-neutral-500" : "text-white/40"}`}>
          A collection of creative repositories combining graphics pipelines, design architecture, and backend systems.
        </p>
      </header>

      {/* Grid Controller, Filters & Switch Grid Strip */}
      <div className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-3 border-b pb-1.5 ${
        isLight ? "border-neutral-200/80" : "border-white/5"
      }`}>
        
        {/* Technologies Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <span className={`text-[8px] font-mono tracking-widest mr-1 ${isLight ? "text-neutral-450" : "text-white/30"}`}>
            Filter by Tech:
          </span>
          <div className="flex flex-wrap gap-1 bg-[#000]/10 dark:bg-white/[0.02] p-0.5 rounded-lg border dark:border-white/5 border-neutral-200">
            {filterCategories.map((tech) => (
              <button
                key={tech}
                onClick={() => {
                  setFilterStack(tech);
                  // Auto focus first matching item
                  const matches = projectList.filter((p) => tech === "All" || p.tech.includes(tech));
                  if (matches.length > 0) {
                    setSelectedProjectId(matches[0].id);
                  }
                }}
                className={`px-2 py-0.5 text-[9px] font-mono transition-all duration-300 rounded-md cursor-pointer ${
                  filterStack === tech
                    ? isLight
                      ? "bg-emerald-700 text-white font-bold"
                      : "bg-blue-600 text-white font-bold"
                    : isLight
                    ? "text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100"
                    : "text-white/55 hover:text-white hover:bg-white/5"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* Layout Switcher Core Controls & Dynamic Action Trigger */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          
          {/* Aesthetic Toggle pill */}
          <div className="flex items-center self-stretch gap-0.5 bg-[#000]/10 dark:bg-[#fff]/[0.02] p-0.5 rounded-full border dark:border-white/5 border-neutral-200">
            <button
              onClick={() => setLayoutMode("bento")}
              title="Switch to Interactive Bento Grid"
              className={`px-2.5 py-1 rounded-full transition-all flex items-center justify-center cursor-pointer ${
                layoutMode === "bento"
                  ? isLight
                    ? "bg-white text-emerald-700 shadow-sm border border-neutral-200"
                    : "bg-white/10 text-white border border-white/5"
                  : isLight ? "text-neutral-400 hover:text-neutral-800" : "text-white/40 hover:text-white"
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span className="text-[8px] font-mono tracking-widest ml-1.5 hidden sm:inline">Bento Grid</span>
            </button>

            <button
              onClick={() => setLayoutMode("ledger")}
              title="Switch to Technical Spec Ledger"
              className={`px-2.5 py-1 rounded-full transition-all flex items-center justify-center cursor-pointer ${
                layoutMode === "ledger"
                  ? isLight
                    ? "bg-white text-emerald-700 shadow-sm border border-neutral-200"
                    : "bg-white/10 text-white border border-white/5"
                  : isLight ? "text-neutral-400 hover:text-neutral-800" : "text-white/40 hover:text-white"
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span className="text-[8px] font-mono tracking-widest ml-1.5 hidden sm:inline">Spec Ledger</span>
            </button>
          </div>

          {/* New Custom App Adder button */}
          <button
            onClick={isAddingProject ? handleCloseAddProject : handleOpenAddProject}
            className={`px-3 py-1.5 text-[9px] font-mono tracking-[0.15em] border transition-all duration-300 rounded-full flex items-center gap-1.5 cursor-pointer shadow-sm ${
              isAddingProject
                ? isLight
                  ? "border-neutral-400 bg-neutral-100 text-neutral-850"
                  : "border-white/30 bg-white/10 text-white"
                : isLight
                ? "border-emerald-600 bg-emerald-700 text-white hover:bg-neutral-900 shadow-md"
                : "border-blue-500 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 hover:text-white"
            }`}
          >
            {isAddingProject ? (
              <>
                <X className="w-3.5 h-3.5" />
                <span>Close Panel</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Add New Project</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Layout Area */}
      <div className="relative">
        <AnimatePresence mode="wait">
          {layoutMode === "bento" ? (
            
            /* ========================================================
               MODE 1: ASYMMETRICAL INTERACTIVE BENTO CARD CANVAS
               ======================================================== */
            <motion.div
              key="grid-bento"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProjects.map((proj, idx) => {
                const isExpanded = selectedProjectId === proj.id;
                
                return (
                  <motion.div
                    key={proj.id}
                    layout="position"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    onClick={() => handleSelectProject(proj.id)}
                    className={`border rounded-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden relative cursor-pointer group ${
                      isExpanded
                        ? isLight
                          ? "md:col-span-2 bg-[#FCFCFA] border-emerald-600 shadow-xl p-8"
                          : "md:col-span-2 bg-neutral-950/90 border-blue-500/60 shadow-2xl p-8 shadow-blue-950/20"
                        : isLight
                        ? "bg-white border-neutral-250/80 hover:border-neutral-400 hover:shadow p-6"
                        : "bg-white/[0.015] border-white/5 hover:bg-white/[0.035] hover:border-white/15 p-6"
                    } ${
                      // Distribute sizing rhythm asymmetrically based on index
                      !isExpanded && idx === 0 
                        ? "md:col-span-2" 
                        : ""
                    }`}
                  >
                    
                    {/* Header Spec Block inside Card */}
                    <div>
                      <div className="flex justify-between items-start border-b pb-3 border-dashed dark:border-white/5 border-neutral-250 mb-4 opacity-85">
                        <div className="space-y-0.5">
                          <span className={`text-[9px] font-mono uppercase tracking-[0.2em] font-semibold ${
                            isLight ? "text-emerald-700" : "text-blue-400"
                          }`}>
                            Year: {proj.year}
                          </span>
                        </div>
                        <div className={`flex items-center gap-1 text-[9px] font-mono ${
                          isLight ? "text-neutral-500 bg-neutral-100" : "text-[#fff]/40 bg-[#fff]/5"
                        } px-2 py-1 rounded-lg`}>
                          <FolderGit2 className={`w-3 h-3 ${isLight ? "text-emerald-700" : "text-blue-400"}`} />
                          <span>{proj.role}</span>
                        </div>
                        {proj.link && (
                          <a 
                            href={proj.link}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className={`flex items-center gap-1 text-[9px] font-mono transition-colors ${
                              isLight ? "text-neutral-600 hover:text-emerald-700 bg-neutral-100 hover:bg-emerald-50" : "text-[#fff]/60 hover:text-blue-400 bg-[#fff]/5 hover:bg-blue-500/10"
                            } px-2 py-1 rounded-lg`}
                            title="View Repository"
                          >
                            <ExternalLink className="w-3 h-3" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>

                      {/* Project image */}
                      {proj.image && (
                        <div className={`w-full overflow-hidden rounded-xl mb-4 ${isExpanded ? "h-52 sm:h-64" : "h-36 sm:h-44"} transition-all duration-500`}>
                          <img
                            src={`${(import.meta as any).env.BASE_URL || '/'}${proj.image.replace(/^\//, '')}`}
                            alt={proj.title}
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                      )}

                      <h3 className={`font-sans font-bold tracking-tight ${
                        isExpanded ? "text-2xl sm:text-3xl mt-1 mb-2" : "text-lg sm:text-xl mt-1 mb-1.5"
                      } ${isLight ? "text-neutral-900" : "text-white"}`}>
                        {proj.title}
                      </h3>

                      <p className={`text-xs sm:text-sm leading-relaxed ${
                        isLight ? "text-neutral-600" : "text-white/70"
                      } ${isExpanded ? "border-l-2 pl-3 dark:border-blue-400 border-emerald-600 mb-6 py-1" : "mb-4"}`}>
                        {proj.tagline}
                      </p>

                      {/* Display extended specs and structural points dynamically if expanded */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-6 pt-2 border-t mt-4 dark:border-white/5 border-neutral-200"
                          >
                            <div className="space-y-2">
                              <span className={`text-[9px] font-mono uppercase tracking-widest block font-bold ${
                                  isLight ? "text-emerald-700" : "text-blue-400"
                                }`}>
                                Project Description
                              </span>
                              <p className={`text-xs sm:text-sm leading-relaxed font-light ${
                                isLight ? "text-neutral-700" : "text-white/80"
                              }`}>
                                {proj.description}
                              </p>
                            </div>

                            {/* Accomplishments details bullet indexes */}
                            <div className="space-y-3">
                              <span className={`text-[9px] font-mono uppercase tracking-widest block ${
                                isLight ? "text-neutral-450" : "text-white/40"
                              }`}>
                                Key Engineering Highlights
                              </span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {proj.details.map((detail, dIdx) => (
                                  <div 
                                    key={dIdx}
                                    className={`p-3 rounded-xl border flex items-start gap-2.5 transition-all ${
                                      isLight 
                                        ? "bg-neutral-50/50 border-neutral-200 text-neutral-800 hover:border-neutral-300" 
                                        : "bg-white/[0.01] border-white/5 text-white/70 hover:border-white/10"
                                    }`}
                                  >
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-2"></div>
                                    <p className="text-xs leading-normal font-light">{detail}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Bottom strip within bento card */}
                    <div className="pt-6 mt-6 border-t dark:border-white/5 border-neutral-200 flex flex-wrap items-center justify-between gap-3 relative z-10">
                      
                      {/* Tech highlight capsules */}
                      <div className="flex flex-wrap items-center gap-1.5 max-w-xs sm:max-w-md">
                        {proj.tech.map((b) => (
                          <span
                            key={b}
                            className={`px-2 py-1 text-[8.5px] tracking-widest uppercase font-mono rounded-md ${
                              isLight 
                                ? "bg-neutral-100 border border-neutral-200 text-neutral-600" 
                                : "bg-white/5 border border-white/5 text-white/60"
                            }`}
                          >
                            {b}
                          </span>
                        ))}
                      </div>

                      {/* Launch direct links / Chevron guide */}
                      <div className="flex items-center gap-2">
                        {isExpanded ? (
                          <div className="flex items-center gap-3">
                            <button
                               onClick={(e) => {
                                 e.stopPropagation();
                                 alert(`Redirecting to live preview environment for ${proj.title}...`);
                               }}
                               className={`flex items-center gap-1 pb-0.5 border-b text-[9px] font-mono tracking-widest uppercase transition-all ${
                                 isLight 
                                   ? "text-emerald-700 border-emerald-700 hover:border-emerald-700" 
                                   : "text-blue-400 border-blue-500/30 hover:text-white hover:border-blue-400"
                               }`}
                            >
                              <span>LAUNCH DEMO</span>
                              <ExternalLink className="w-3 h-3" />
                            </button>
                            <button
                              title="Collapse Specifications"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProjectId("");
                              }}
                              className={`p-1.5 border rounded-full ${
                                isLight ? "border-neutral-200 text-neutral-600" : "border-white/10 text-white/50"
                              }`}
                            >
                              <ChevronUp className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <span className={`text-[9px] font-mono tracking-widest uppercase group-hover:underline flex items-center gap-1 ${
                            isLight ? "text-neutral-500" : "text-white/40"
                          }`}>
                            <span>VIEW DETAILS</span>
                            <ChevronDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
                          </span>
                        )}
                      </div>
                    </div>

                  </motion.div>
                );
              })}

              {filteredProjects.length === 0 && (
                <div className={`col-span-full border border-dashed p-12 text-center rounded ${
                  isLight ? "border-neutral-300" : "border-white/10"
                }`}>
                  <ShieldAlert className={`w-8 h-8 mx-auto mb-3 ${isLight ? "text-neutral-400" : "text-white/20"}`} />
                  <h3 className={`text-base font-sans font-bold ${isLight ? "text-neutral-800" : "text-white/70"}`}>Filtered Cluster Empty</h3>
                  <p className={`text-xs font-mono uppercase mt-1 tracking-widest ${isLight ? "text-neutral-500" : "text-white/40"}`}>No components match your category query.</p>
                </div>
              )}
            </motion.div>
          ) : (
            
            /* ========================================================
               MODE 2: RETRO ARCHITECTURAL SPECIFICATION LEDGER
               ======================================================== */
            <motion.div
              key="ledger-table"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-1"
            >
              {/* Table Column Labels Head */}
              <div className={`grid grid-cols-12 gap-4 px-4 py-3 text-[9px] font-mono uppercase tracking-[0.25em] border-b pb-2 ${
                isLight ? "text-neutral-400 border-neutral-200" : "text-white/30 border-white/10"
              } hidden md:grid`}>
                <div className="col-span-1">RELEASE</div>
                <div className="col-span-3">PROJECT MODULE TITLE</div>
                <div className="col-span-3">ROLE / FOCUS</div>
                <div className="col-span-3">TECHNOLOGY CLUSTER</div>
                <div className="col-span-2 text-right">SPECIFICATION</div>
              </div>

              {/* Rows */}
              <div className="divide-y dark:divide-white/5 divide-neutral-200">
                {filteredProjects.map((proj, idx) => {
                  const isExpanded = selectedProjectId === proj.id;
                  
                  return (
                    <div 
                      key={proj.id} 
                      className={`transition-all ${
                        isLight ? "hover:bg-neutral-100/50" : "hover:bg-white/[0.015]"
                      }`}
                    >
                      {/* Interactive row element */}
                      <div
                        onClick={() => handleSelectProject(proj.id)}
                        className={`grid grid-cols-1 md:grid-cols-12 gap-4 px-4 py-5 items-center cursor-pointer transition-all ${
                          isExpanded 
                            ? isLight ? "bg-amber-50/40 text-neutral-900 font-medium" : "bg-blue-500/5 text-white" 
                            : isLight ? "text-neutral-700" : "text-white/70"
                        }`}
                      >
                        {/* Year */}
                        <div className="col-span-1 font-mono text-xs font-semibold">
                          <span className="md:hidden text-[9px] uppercase tracking-wider text-white/35 block mr-2">RELEASE CYCLE:</span>
                          {proj.year}
                        </div>

                        {/* Title */}
                        <div className="col-span-1 md:col-span-3">
                          <div className="flex items-center gap-1.5 md:gap-0 select-text">
                            <h4 className={`text-sm font-sans font-bold ${
                              isLight ? "text-neutral-900" : "text-white"
                            }`}>{proj.title}</h4>
                          </div>
                        </div>

                        {/* Role focus */}
                        <div className="col-span-1 md:col-span-3 font-mono text-xs">
                          <span className="md:hidden text-[9px] uppercase tracking-wider text-white/35 block mr-2">Role:</span>
                          {proj.role}
                        </div>

                        {/* Tech layout stack */}
                        <div className="col-span-1 md:col-span-3 flex flex-wrap gap-1 items-center">
                          <span className="md:hidden text-[9px] uppercase tracking-wider text-[#FAF9F5]/35 block w-full">Stack:</span>
                          {proj.tech.slice(0, 3).map((t) => (
                            <span 
                              key={t}
                              className={`text-[8px] font-mono px-2 py-0.5 rounded-lg border md:hidden ${
                                isLight ? "bg-neutral-50 border-neutral-200" : "bg-white/[0.02] border-white/5 text-white/50"
                              }`}
                            >
                              {t}
                            </span>
                          ))}
                          {proj.tech.length > 3 && (
                            <span className="text-[8px] font-mono text-white/30 px-1 md:hidden">+{proj.tech.length - 3}</span>
                          )}
                          
                          {/* Tech Stack Bubbles (Hidden on small) */}
                          <div className="hidden md:flex flex-wrap items-center gap-1 border-l pl-4 dark:border-white/10 border-neutral-200">
                            {proj.tech.slice(0, 3).map((t) => (
                              <span key={t} className={`text-[8px] font-mono px-1.5 py-0.5 rounded-sm uppercase tracking-widest ${
                                isLight ? "bg-neutral-100 text-neutral-500" : "bg-white/5 text-white/40"
                              }`}>{t}</span>
                            ))}
                            {proj.tech.length > 3 && (
                              <span className={`text-[8px] font-mono px-1 py-0.5 rounded-sm ${
                                isLight ? "text-neutral-400" : "text-white/30"
                              }`}>+{proj.tech.length - 3}</span>
                            )}
                          </div>
                          
                          {/* Github Link */}
                          {proj.link && (
                            <a
                              href={proj.link}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className={`ml-2 hidden sm:flex items-center gap-1 text-[9px] font-mono transition-colors ${
                                isLight ? "text-neutral-500 hover:text-emerald-700" : "text-white/40 hover:text-blue-400"
                              }`}
                              title="View Repository"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>

                        {/* Action details toggle trigger */}
                        <div className="col-span-1 md:col-span-2 text-left md:text-right flex md:justify-end items-center gap-2">
                          <span className={`text-[9px] font-mono uppercase tracking-wider ${isLight ? "text-neutral-400" : "text-white/30"}`}>
                            {isExpanded ? "Collapse Details" : "Open Details"}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className={`w-4 h-4 ${isLight ? "text-emerald-700" : "text-blue-400"}`} />
                          ) : (
                            <ChevronDown className={`w-4 h-4 ${isLight ? "text-neutral-400" : "text-white/30"}`} />
                          )}
                        </div>
                      </div>

                      {/* Expandable specs sub drawer block */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className={`px-6 sm:px-12 py-6 border-l-4 dark:border-blue-500 border-emerald-650 rounded-xl relative overflow-hidden ${
                              isLight ? "bg-neutral-50/55" : "bg-white/[0.005]"
                            }`}
                          >
                            {/* Two Column details description block */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                              
                              {/* Left Side detail specs */}
                              <div className="lg:col-span-5 space-y-4">
                                {/* Project image in ledger view */}
                                {proj.image && (
                                  <div className="w-full h-44 overflow-hidden rounded-xl mb-2">
                                    <img
                                      src={`${(import.meta as any).env.BASE_URL || '/'}${proj.image.replace(/^\//, '')}`}
                                      alt={proj.title}
                                      className="w-full h-full object-cover object-center"
                                    />
                                  </div>
                                )}
                                <h5 className={`text-[9px] font-mono tracking-widest uppercase ${isLight ? "text-neutral-500" : "text-white/40"}`}>
                                  Project Description
                                </h5>
                                <p className={`text-xs sm:text-sm leading-relaxed font-light ${isLight ? "text-neutral-700" : "text-white/80"}`}>
                                  {proj.description}
                                </p>
                                
                                <div className="pt-2">
                                  <button
                                    onClick={() => alert(`Redirecting to live repository preview for ${proj.title}...`)}
                                    className={`inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest border px-3 py-1.5 rounded-full transition-all ${
                                      isLight 
                                        ? "border-neutral-300 text-neutral-700 hover:bg-neutral-100" 
                                        : "border-white/10 hover:border-white/20 text-white/75"
                                    }`}
                                  >
                                    <span>Launch Live Application</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>

                              {/* Right Side accomplished bullet columns */}
                              <div className="lg:col-span-7 space-y-3">
                                <h5 className={`text-[9px] font-mono tracking-widest uppercase ${isLight ? "text-neutral-500" : "text-white/40"}`}>
                                  Engineering Highlights
                                </h5>
                                <div className="space-y-2.5">
                                  {proj.details.map((desc, dIdx) => (
                                    <div 
                                      key={dIdx} 
                                      className={`p-3 rounded-xl border text-xs font-light flex items-start gap-2.5 ${
                                        isLight 
                                          ? "bg-white border-neutral-200 text-neutral-800" 
                                          : "bg-white/[0.015] border-white/5 text-white/70"
                                      }`}
                                    >
                                      <span className="text-emerald-500 font-mono text-[9px] font-bold mt-0.5">✔</span>
                                      <p className="leading-relaxed">{desc}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>

                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {filteredProjects.length === 0 && (
                <div className={`border border-dashed p-12 text-center rounded ${
                  isLight ? "border-neutral-300" : "border-white/10"
                }`}>
                  <ShieldAlert className={`w-8 h-8 mx-auto mb-3 ${isLight ? "text-neutral-400" : "text-white/20"}`} />
                  <h3 className={`text-base font-sans font-bold ${isLight ? "text-neutral-800" : "text-white/70"}`}>Filtered Cluster Empty</h3>
                  <p className={`text-xs font-mono uppercase mt-1 tracking-widest ${isLight ? "text-neutral-500" : "text-white/40"}`}>No components match your category query.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ========================================================
         ADD CUSTOM ELEMENT OVERLAY MODAL FORM WINDOW
         ======================================================== */}
      <AnimatePresence>
        {isAddingProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#000]/60 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className={`w-full max-w-2xl border p-6 sm:p-8 rounded-2xl relative space-y-6 max-h-[90vh] overflow-y-auto ${
                isLight 
                  ? "bg-[#FAF9F5] border-neutral-300 text-neutral-900 shadow-2xl" 
                  : "bg-[#0b0b0b] border-white/10 text-white shadow-2xl"
              }`}
            >
              
              {/* Close Button UI */}
              <button
                onClick={handleCloseAddProject}
                className={`absolute top-4 right-4 p-2 rounded-full border transition-colors ${
                  isLight 
                    ? "border-neutral-200 text-neutral-600 hover:bg-neutral-100" 
                    : "border-white/10 text-white/55 hover:bg-white/5"
                }`}
              >
                <X className="w-4 h-4" />
              </button>

                  {/* Title Header */}
                  <div className="border-b pb-4 border-neutral-200/50 dark:border-white/5">
                    <span className={`text-[9.5px] font-mono tracking-[0.25em] uppercase block ${
                      isLight ? "text-emerald-700 font-semibold" : "text-blue-400 font-bold"
                    }`}>
                      PROJECT SPECIFICATION CREATOR
                    </span>
                    <h2 className="text-2xl font-sans font-bold mt-1">Register New Project</h2>
                    <p className={`text-xs font-light mt-1 ${isLight ? "text-neutral-500" : "text-white/40"}`}>
                      Provide the details below to add a custom project to your live showcase.
                    </p>
                  </div>

                  {formError && (
                    <div className="p-3.5 border border-red-500/20 bg-red-500/5 text-red-500 rounded text-xs font-mono">
                      {formError}
                    </div>
                  )}

                  {/* Input grid */}
                  <form onSubmit={handleAddProject} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Title */}
                      <div className="space-y-1.5">
                        <label className={`block text-[9px] font-mono tracking-widest ${isLight ? "text-neutral-500" : "text-white/40"}`}>
                          Project Title *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          placeholder="e.g. Spectral Physics Engine"
                          className={`w-full bg-transparent border-b py-2 text-sm focus:outline-none transition-all ${
                            isLight 
                              ? "border-neutral-300 text-neutral-900 focus:border-emerald-600 placeholder:text-neutral-350" 
                              : "border-white/10 text-white focus:border-blue-500 placeholder:text-white/25"
                          }`}
                        />
                      </div>

                      {/* Year / Role */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className={`block text-[9px] font-mono tracking-widest ${isLight ? "text-neutral-500" : "text-white/40"}`}>
                            Launch Year *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.year}
                            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                            placeholder="e.g. 2026"
                            className={`w-full bg-transparent border-b py-2 text-sm focus:outline-none transition-all ${
                              isLight 
                                ? "border-neutral-300 text-neutral-900 focus:border-emerald-600" 
                                : "border-white/10 text-white focus:border-blue-500"
                            }`}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className={`block text-[9px] font-mono tracking-widest ${isLight ? "text-neutral-500" : "text-white/40"}`}>
                            Operational Role
                          </label>
                          <input
                            type="text"
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            placeholder="e.g. Lead Dev"
                            className={`w-full bg-transparent border-b py-2 text-sm focus:outline-none transition-all ${
                              isLight 
                                ? "border-neutral-300 text-neutral-900 focus:border-emerald-600" 
                                : "border-white/10 text-white focus:border-blue-500"
                            }`}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Tagline */}
                    <div className="space-y-1.5">
                      <label className={`block text-[9px] font-mono tracking-widest ${isLight ? "text-neutral-500" : "text-white/40"}`}>
                        Tagline (One sentence abstract) *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={130}
                        value={formData.tagline}
                        onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                        placeholder="e.g. Robust decentralized browser sandbox compiling spring boot configurations"
                        className={`w-full bg-transparent border-b py-2 text-sm focus:outline-none transition-all ${
                          isLight 
                            ? "border-neutral-300 text-neutral-900 focus:border-emerald-600 placeholder:text-neutral-350" 
                            : "border-white/10 text-white focus:border-blue-500 placeholder:text-white/25"
                        }`}
                      />
                    </div>

                    {/* Long description */}
                    <div className="space-y-1.5">
                      <label className={`block text-[9px] font-mono tracking-widest ${isLight ? "text-neutral-500" : "text-white/40"}`}>
                        Detailed Project Description *
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Developed high-performance visuals and combined clean API logic..."
                        className={`w-full bg-transparent border-b py-2 text-sm focus:outline-none transition-all resize-none ${
                          isLight 
                            ? "border-neutral-300 text-neutral-900 focus:border-emerald-600 placeholder:text-neutral-350" 
                            : "border-white/10 text-white focus:border-blue-500 placeholder:text-white/25"
                        }`}
                      />
                    </div>

                    {/* Tech tags selectors */}
                    <div className="space-y-2.5">
                      <label className={`block text-[9px] font-mono tracking-widest ${isLight ? "text-neutral-500" : "text-white/40"}`}>
                        Select Stack Tags *
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {filterCategories.filter(f => f !== "All").map((tech) => {
                          const isSelected = formData.tech.includes(tech);
                          return (
                            <button
                              key={tech}
                              type="button"
                              onClick={() => toggleTechTag(tech)}
                              className={`text-[9px] font-mono px-3 py-1.5 rounded-xl transition-all cursor-pointer border ${
                                isSelected
                                  ? isLight 
                                    ? "bg-emerald-700 border-emerald-700 text-white font-medium" 
                                    : "bg-blue-500/20 border-blue-400 text-blue-300 font-bold"
                                  : isLight 
                                  ? "bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300" 
                                  : "bg-white/[0.02]/30 border-white/5 text-white/50 hover:border-white/15"
                              }`}
                            >
                              {isSelected ? "✔ " : "+ "}
                              {tech}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Custom details logger entries */}
                    <div className="space-y-3 pt-2">
                      <label className={`block text-[9px] font-mono tracking-widest ${isLight ? "text-neutral-500" : "text-white/40"}`}>
                        Project Accomplishments & Key Milestones
                      </label>
                      <div className="space-y-2.5">
                        <input
                          type="text"
                          value={formData.detail1}
                          onChange={(e) => setFormData({ ...formData, detail1: e.target.value })}
                          placeholder="e.g. Accelerated shader calculation frames by 35% using local GLSL matrix."
                          className={`w-full bg-transparent border-b py-2 text-xs focus:outline-none transition-all ${
                            isLight 
                              ? "border-neutral-200 text-neutral-800 focus:border-emerald-600 placeholder:text-neutral-350" 
                              : "border-white/10 text-white focus:border-blue-500 placeholder:text-white/20"
                          }`}
                        />
                        <input
                          type="text"
                          value={formData.detail2}
                          onChange={(e) => setFormData({ ...formData, detail2: e.target.value })}
                          placeholder="e.g. Synced distributed Postgres metrics layers through real-time Supabase integrations."
                          className={`w-full bg-transparent border-b py-2 text-xs focus:outline-none transition-all ${
                            isLight 
                              ? "border-neutral-200 text-neutral-800 focus:border-emerald-600 placeholder:text-neutral-350" 
                              : "border-white/10 text-white focus:border-blue-500 placeholder:text-white/20"
                          }`}
                        />
                        <input
                          type="text"
                          value={formData.detail3}
                          onChange={(e) => setFormData({ ...formData, detail3: e.target.value })}
                          placeholder="e.g. Outlined procedural layout guidelines conforming to premium specifications."
                          className={`w-full bg-transparent border-b py-2 text-xs focus:outline-none transition-all ${
                            isLight 
                              ? "border-neutral-250/80 text-neutral-800 focus:border-emerald-700 placeholder:text-neutral-350" 
                              : "border-white/10 text-white focus:border-blue-500 placeholder:text-white/20"
                          }`}
                        />
                      </div>
                    </div>

                    {/* Drawer Footer controls */}
                    <div className="pt-6 border-t dark:border-white/10 border-neutral-200 flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={handleCloseAddProject}
                        className={`px-5 py-2.5 text-[10px] font-mono tracking-widest rounded-xl border transition-all cursor-pointer ${
                          isLight 
                            ? "border-neutral-300 text-neutral-600 hover:bg-neutral-100" 
                            : "border-white/10 text-white/70 hover:bg-white/5"
                        }`}
                      >
                        Discard Draft
                      </button>
                      <button
                        type="submit"
                        className={`px-6 py-2.5 text-[10px] font-mono tracking-widest rounded-xl transition-all text-white cursor-pointer ${
                          isLight 
                            ? "bg-emerald-700 hover:bg-emerald-800" 
                            : "bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/10"
                        }`}
                      >
                        Deploy Project
                      </button>
                    </div>
                  </form>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
