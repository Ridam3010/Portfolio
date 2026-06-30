import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

interface ProfilesPageProps {
  theme?: string;
}

function LeetcodeBar({ label, val, max, color, count }: { label: string; val: number; max: number; color: string; count: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`text-[10px] font-mono w-10 ${color.includes("emerald") ? "text-emerald-400" : color.includes("amber") ? "text-amber-400" : "text-red-400"}`}>{label}</span>
      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(val / max) * 100}%` }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
      <span className="text-[10px] font-mono text-white/50 w-6 text-right">{count}</span>
    </div>
  );
}

function GithubContribBar({ isLight }: { isLight: boolean }) {
  const weeks = [2, 4, 1, 6, 3, 7, 2, 5, 4, 8, 3, 6, 9, 4, 7, 5, 3, 8, 6, 5, 4, 7, 3, 6];
  const max = Math.max(...weeks);
  return (
    <div className="flex items-end gap-[3px] h-8 mt-2">
      {weeks.map((h, i) => (
        <div
          key={i}
          className={`flex-1 rounded-sm ${
            h > 6 ? isLight ? "bg-emerald-500" : "bg-blue-400"
            : h > 3 ? isLight ? "bg-emerald-300" : "bg-blue-600/60"
            : isLight ? "bg-neutral-200" : "bg-white/10"
          }`}
          style={{ height: `${(h / max) * 100}%` }}
        />
      ))}
    </div>
  );
}

export default function ProfilesPage({ theme = "dark" }: ProfilesPageProps) {
  const isLight = theme === "light";

  const card = `rounded-2xl border flex flex-col gap-3 relative overflow-hidden transition-all duration-300 group cursor-pointer`;
  const dark = `bg-[#0d0d0d] border-white/8 hover:border-white/20`;
  const light = `bg-white border-neutral-200 shadow-sm hover:shadow-md hover:border-neutral-300`;
  const cv = isLight ? light : dark;

  return (
    <div className="w-full max-w-[90rem] mx-auto px-6 pt-4 pb-24 md:pt-8 md:pb-32 pointer-events-auto h-full overflow-y-auto">

      {/* Page Header */}
      <header className={`border-b pb-8 mb-16 ${isLight ? "border-neutral-200" : "border-white/10"}`}>
        <span className={`text-[10px] tracking-[0.4em] font-mono ${isLight ? "text-emerald-700 font-bold" : "text-blue-400"}`}>Profiles</span>
        <h1 className={`text-4xl sm:text-5xl md:text-6xl font-sans font-bold mt-2 ${isLight ? "text-neutral-900" : "text-white"}`}>
          Where I Exist Online
        </h1>
        <p className={`text-xs sm:text-sm font-mono mt-5 ${isLight ? "text-neutral-500" : "text-white/40"}`}>
          DSA enthusiast · Backend engineer · Always solving, always building.
        </p>
      </header>

      {/* ─── Main Bento Grid ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

        {/* ════════════════════════════════════════════════════════
            HERO: LeetCode — spans 2 cols on lg, full on md
        ════════════════════════════════════════════════════════ */}
        <motion.a
          href="https://leetcode.com/u/ridambaranwal/"
          target="_blank" rel="noreferrer"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
          className={`${card} lg:col-span-2 md:col-span-2 p-6 ${isLight ? "bg-amber-50 border-amber-200 hover:border-amber-400" : "bg-[#141008] border-amber-500/15 hover:border-amber-500/40"}`}
        >
          {/* Top row */}
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-amber-500/15">
                <svg className="w-7 h-7 text-amber-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H19.8a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
                </svg>
              </div>
              <div>
                <p className={`text-[10px] font-mono tracking-widest ${isLight ? "text-amber-700/60" : "text-amber-400/50"}`}>LeetCode</p>
                <p className={`text-xl font-bold ${isLight ? "text-neutral-900" : "text-white"}`}>@ridambaranwal</p>
              </div>
            </div>
            <span className="text-[9px] font-mono px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 self-start">
              Top 20%
            </span>
          </div>

          {/* Big stat + difficulty bars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
            {/* Left: big number */}
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className={`text-6xl sm:text-7xl font-black tracking-tight leading-none ${isLight ? "text-neutral-900" : "text-white"}`}
              >
                300+
              </motion.p>
              <p className={`text-sm font-mono mt-1 ${isLight ? "text-amber-700/70" : "text-amber-400/70"}`}>Problems Solved</p>

              <div className={`mt-4 space-y-1 text-[11px] font-mono ${isLight ? "text-neutral-500" : "text-white/40"}`}>
                <div className="flex justify-between">
                  <span>Global Rank</span>
                  <span className={isLight ? "text-neutral-700 font-bold" : "text-white/80 font-bold"}>Top 20%</span>
                </div>
                <div className="flex justify-between">
                  <span>Streak</span>
                  <span className={isLight ? "text-neutral-700 font-bold" : "text-white/80 font-bold"}>Active</span>
                </div>
                <div className="flex justify-between">
                  <span>Contests</span>
                  <span className={isLight ? "text-neutral-700 font-bold" : "text-white/80 font-bold"}>10+</span>
                </div>
              </div>
            </div>

            {/* Right: difficulty bars */}
            <div className="space-y-3 justify-center flex flex-col">
              <p className={`text-[9px] font-mono tracking-widest mb-1 ${isLight ? "text-neutral-400" : "text-white/30"}`}>Difficulty Breakdown</p>
              <LeetcodeBar label="Easy" val={120} max={300} color="bg-emerald-400" count={120} />
              <LeetcodeBar label="Med" val={140} max={300} color="bg-amber-400" count={140} />
              <LeetcodeBar label="Hard" val={40} max={300} color="bg-red-400" count={40} />

              <div className={`pt-3 border-t mt-2 ${isLight ? "border-neutral-200" : "border-white/5"}`}>
                <div className="flex gap-4 flex-wrap">
                  {["Arrays", "Trees", "DP", "Graphs", "Strings"].map(tag => (
                    <span key={tag} className={`text-[9px] font-mono px-2 py-0.5 rounded border ${
                      isLight ? "bg-neutral-50 border-neutral-200 text-neutral-600" : "bg-white/5 border-white/10 text-white/50"
                    }`}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-2">
            <p className={`text-[10px] font-mono ${isLight ? "text-neutral-400" : "text-white/25"}`}>Actively solving daily challenges</p>
            <ArrowUpRight className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${isLight ? "text-amber-700" : "text-amber-400"}`} />
          </div>
        </motion.a>

        {/* ── GitHub ── */}
        <motion.a
          href="https://github.com/Ridam3010"
          target="_blank" rel="noreferrer"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className={`${card} p-5 ${cv}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`p-2 rounded-lg ${isLight ? "bg-neutral-100" : "bg-white/5"}`}>
                <svg className={`w-5 h-5 ${isLight ? "text-neutral-800" : "text-white"}`} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </div>
              <div>
                <p className={`text-[9px] font-mono tracking-widest ${isLight ? "text-neutral-400" : "text-white/30"}`}>GitHub</p>
                <p className={`text-sm font-bold ${isLight ? "text-neutral-900" : "text-white"}`}>@ridam3010</p>
              </div>
            </div>
            <ArrowUpRight className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${isLight ? "text-neutral-500" : "text-white/40"}`} />
          </div>
          <div className="flex gap-5">
            <div>
              <p className={`text-2xl font-bold ${isLight ? "text-neutral-900" : "text-white"}`}>120+</p>
              <p className={`text-[9px] font-mono ${isLight ? "text-neutral-400" : "text-white/30"}`}>Commits</p>
            </div>
            <div>
              <p className={`text-2xl font-bold ${isLight ? "text-neutral-900" : "text-white"}`}>12</p>
              <p className={`text-[9px] font-mono ${isLight ? "text-neutral-400" : "text-white/30"}`}>Repos</p>
            </div>
          </div>
          <GithubContribBar isLight={isLight} />
        </motion.a>

        {/* ── LinkedIn ── */}
        <motion.a
          href="https://linkedin.com/in/ridam-baranwal"
          target="_blank" rel="noreferrer"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className={`${card} p-5 ${cv}`}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-[#0a66c2]/10">
                <svg className="w-5 h-5 text-[#0a66c2]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <div>
                <p className={`text-[9px] font-mono tracking-widest ${isLight ? "text-neutral-400" : "text-white/30"}`}>LinkedIn</p>
                <p className={`text-sm font-bold ${isLight ? "text-neutral-900" : "text-white"}`}>Ridam Baranwal</p>
              </div>
            </div>
            <span className="text-[8px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">Open to Work</span>
          </div>
          <p className={`text-xs leading-relaxed ${isLight ? "text-neutral-600" : "text-white/55"}`}>
            B.Tech · Backend Engineer · Java &amp; Spring Boot
          </p>
          <div>
            <p className={`text-2xl font-bold ${isLight ? "text-neutral-900" : "text-white"}`}>500+</p>
            <p className={`text-[9px] font-mono ${isLight ? "text-neutral-400" : "text-white/30"}`}>Connections</p>
          </div>
        </motion.a>

        {/* ── GeeksForGeeks ── */}
        <motion.a
          href="https://www.geeksforgeeks.org/profile/ridambaranwal/"
          target="_blank" rel="noreferrer"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className={`${card} p-5 ${cv}`}
        >
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10">
              <svg className="w-5 h-5 text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.45 14.315c-.143.28-.334.532-.565.745a3.691 3.691 0 0 1-1.104.695 4.51 4.51 0 0 1-3.116-.016 3.79 3.79 0 0 1-1.09-.71 3.533 3.533 0 0 1-.77-1.095H10.192a3.545 3.545 0 0 1-.772 1.095 3.79 3.79 0 0 1-1.089.71 4.51 4.51 0 0 1-3.116.017 3.702 3.702 0 0 1-1.104-.695 3.37 3.37 0 0 1-.565-.745C2.882 13.476 2.72 12.758 2.77 12c.05-.76.285-1.414.688-1.94a3.6 3.6 0 0 1 1.815-1.233l.027-.006a3.782 3.782 0 0 1 1.007-.13c.584 0 1.117.13 1.58.362.422.21.8.504 1.108.871H14.992c.31-.367.686-.66 1.109-.871.463-.232.996-.362 1.58-.362.354 0 .69.046 1.007.13l.027.007a3.6 3.6 0 0 1 1.815 1.232c.403.526.638 1.18.688 1.941.05.758-.112 1.476-.768 2.314z"/>
              </svg>
            </div>
            <div>
              <p className={`text-[9px] font-mono tracking-widest ${isLight ? "text-neutral-400" : "text-white/30"}`}>GeeksForGeeks</p>
              <p className={`text-sm font-bold ${isLight ? "text-neutral-900" : "text-white"}`}>@ridambaranwal</p>
            </div>
          </div>
          <div className="flex gap-5">
            <div>
              <p className={`text-2xl font-bold ${isLight ? "text-neutral-900" : "text-white"}`}>36</p>
              <p className={`text-[9px] font-mono ${isLight ? "text-neutral-400" : "text-white/30"}`}>Problems Solved</p>
            </div>
            <div>
              <p className={`text-2xl font-bold text-emerald-400`}>96</p>
              <p className={`text-[9px] font-mono ${isLight ? "text-neutral-400" : "text-white/30"}`}>Coding Score</p>
            </div>
            <div>
              <p className={`text-2xl font-bold ${isLight ? "text-neutral-900" : "text-white"}`}>1873</p>
              <p className={`text-[9px] font-mono ${isLight ? "text-neutral-400" : "text-white/30"}`}>Institute Rank</p>
            </div>
          </div>
        </motion.a>

        {/* ── Resume ── */}
        <motion.a
          href={`${(import.meta as any).env.BASE_URL || '/'}${"ridamResume.pdf"}`}
          target="_blank" rel="noreferrer"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}
          className={`${card} p-5 ${cv}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`p-2 rounded-lg bg-red-500/10`}>
                <svg className="w-5 h-5 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3 3m0 0l3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </div>
              <div>
                <p className={`text-[9px] font-mono tracking-widest ${isLight ? "text-neutral-450" : "text-white/30"}`}>Resume</p>
                <p className={`text-sm font-bold ${isLight ? "text-neutral-900" : "text-white"}`}>Ridam_Resume.pdf</p>
              </div>
            </div>
            <ArrowUpRight className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${isLight ? "text-neutral-500" : "text-white/40"}`} />
          </div>
          <p className={`text-xs leading-relaxed ${isLight ? "text-neutral-600" : "text-white/55"}`}>
            View my complete professional background, academic credentials, and core competencies.
          </p>
          <div className="mt-auto">
            <span className={`text-[10px] font-mono border px-2.5 py-1 rounded-full transition-all ${
              isLight ? "border-neutral-250 text-neutral-605 bg-neutral-50 text-neutral-600" : "border-white/10 text-white/60 bg-white/5"
            }`}>
              Click to Open PDF
            </span>
          </div>
        </motion.a>

        {/* ── Email CTA ── */}
        <motion.a
          href="mailto:ridambaranwal30@gmail.com"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className={`${card} p-5 lg:col-span-3 flex-row items-center justify-between ${
            isLight
              ? "bg-emerald-50 border-emerald-200 hover:border-emerald-400"
              : "bg-blue-500/5 border-blue-500/20 hover:border-blue-500/40"
          }`}
        >
          <div>
            <p className={`text-[10px] font-mono tracking-widest mb-1 ${isLight ? "text-emerald-700" : "text-blue-400"}`}>Email</p>
            <p className={`text-lg sm:text-xl font-bold ${isLight ? "text-neutral-900" : "text-white"}`}>ridambaranwal30@gmail.com</p>
            <p className={`text-xs mt-0.5 ${isLight ? "text-neutral-500" : "text-white/40"}`}>Usually responds within 24 hours.</p>
          </div>
          <div className={`flex items-center gap-2 text-xs font-mono tracking-widest shrink-0 px-4 py-2 rounded-full border transition-all ${
            isLight
              ? "border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white"
              : "border-blue-500/40 text-blue-400 hover:bg-blue-500/10"
          }`}>
            <span>Send Email</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </motion.a>

      </div>
    </div>
  );
}
