import { MouseEvent } from "react";
import { Lock, Unlock, Sun, Moon } from "lucide-react";

interface NavHeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isUnlocked: boolean;
  onToggleLock: () => void;
  theme?: string;
  onToggleTheme?: () => void;
}

export default function NavHeader({
  currentPage,
  onNavigate,
  isUnlocked,
  onToggleLock,
  theme = "dark",
  onToggleTheme,
}: NavHeaderProps) {
  const isLight = theme === "light";

  const navItems = [
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "profiles", label: "Profiles" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate("home");
  };

  return (
    <nav className="absolute top-0 left-0 w-full p-4 sm:p-6 md:p-8 flex flex-col md:flex-row gap-4 md:gap-0 justify-between items-center z-50">
      {/* Brand logo and mobile controls container */}
      <div className="w-full md:w-auto flex justify-between items-center px-2">
        <a
          href="#"
          onClick={handleLogoClick}
          className={`text-xs tracking-[0.4em] font-bold uppercase border-b pb-1 transition-all ${
            isLight
              ? "text-neutral-900 border-neutral-300 hover:border-neutral-900"
              : "text-[#F0F0F0] border-white/20 hover:border-white"
          }`}
        >
          Home
        </a>

        {/* Mobile-only theme/lock indicators */}
        <div className="flex md:hidden items-center gap-2">
          {onToggleTheme && (
            <button
              onClick={onToggleTheme}
              className={`w-8 h-8 border rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ${
                isLight
                  ? "border-neutral-300 text-neutral-700 bg-neutral-100/30"
                  : "border-white/20 text-white/70 bg-white/5"
              }`}
            >
              {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            </button>
          )}

          <button
            onClick={onToggleLock}
            className={`w-8 h-8 border rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ${
              isUnlocked
                ? isLight
                  ? "border-green-600 bg-green-100/40 text-green-700"
                  : "border-green-500/50 bg-green-500/10 text-green-400"
                : isLight
                ? "border-neutral-300 text-neutral-700 bg-neutral-100/30"
                : "border-white/20 text-white/70 bg-white/5"
            }`}
          >
            {isUnlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Navigation links */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-12 text-[9px] sm:text-[10px] tracking-wider sm:tracking-[0.3em] uppercase">
        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`transition-all duration-300 uppercase cursor-pointer relative pb-1 ${
                isActive
                  ? isLight
                    ? "text-neutral-900 opacity-100 font-bold"
                    : "text-[#F0F0F0] opacity-100 font-bold"
                  : isLight
                  ? "text-neutral-500 hover:text-neutral-900 hover:opacity-100"
                  : "text-white/60 hover:text-white hover:opacity-100"
              }`}
            >
              {item.label}
              {isActive && (
                <span className={`absolute bottom-0 left-0 w-full h-[1px] ${isLight ? "bg-emerald-700" : "bg-blue-400"}`} />
              )}
            </button>
          );
        })}
      </div>

      {/* Desktop-only Theme Switcher and Lock Controls */}
      <div className="hidden md:flex items-center gap-3">
        {/* Light/Dark mode switcher */}
        {onToggleTheme && (
          <div className="relative group">
            <button
              onClick={onToggleTheme}
              className={`w-10 h-10 border rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ${
                isLight
                  ? "border-neutral-300 text-neutral-700 bg-neutral-100/30 hover:bg-neutral-100 hover:border-neutral-500"
                  : "border-white/20 text-white/70 hover:bg-white/10 hover:border-white/40"
              }`}
              title={isLight ? "Enable Dark Theme" : "Enable Light Theme"}
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <span className={`absolute right-0 top-12 scale-0 group-hover:scale-100 transition-all duration-200 border text-[9px] tracking-widest uppercase px-2.5 py-1 rounded-md whitespace-nowrap z-50 ${
              isLight 
                ? "bg-white border-neutral-200 text-neutral-600 shadow-sm"
                : "bg-[#0c0c0c] border-white/10 text-white/50"
            }`}>
              {isLight ? "Mode: Lights Off" : "Mode: Lights On"}
            </span>
          </div>
        )}

        {/* Key-Lock Status Button */}
        <div className="relative group">
          <button
            onClick={onToggleLock}
            className={`w-10 h-10 border rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 ${
              isUnlocked
                ? isLight
                  ? "border-green-600 bg-green-100/40 text-green-700"
                  : "border-green-500/50 bg-green-500/10 text-green-400"
                : isLight
                ? "border-neutral-300 text-neutral-700 bg-neutral-100/30 hover:bg-neutral-100 hover:border-neutral-500"
                : "border-white/20 text-white/70 hover:bg-white/10 hover:border-white/40"
            }`}
            title={isUnlocked ? "System Unlocked" : "Authorize Console"}
          >
            {isUnlocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
          </button>
          <span className={`absolute right-0 top-12 scale-0 group-hover:scale-100 transition-all duration-200 border text-[9px] tracking-widest uppercase px-2.5 py-1 rounded-md whitespace-nowrap z-50 ${
            isLight 
              ? "bg-white border-neutral-200 text-neutral-600 shadow-sm"
              : "bg-[#0c0c0c] border-white/10 text-white/50"
          }`}>
            {isUnlocked ? "Status: Authorized Creator" : "Developer Mode Tool"}
          </span>
        </div>
      </div>
    </nav>
  );
}
