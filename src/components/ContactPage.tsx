import { useState, FormEvent } from "react";
import { Send, Key, CheckCircle, Clock } from "lucide-react";

interface ContactPageProps {
  theme?: string;
}

export default function ContactPage({ theme = "dark" }: ContactPageProps) {
  const isLight = theme === "light";
  const [formData, setFormData] = useState({ name: "", email: "", projectType: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please specify Name, Email and Message values.");
      return;
    }
    setSending(true);
    setSentSuccess(false);

    const subject = encodeURIComponent(`Portfolio Contact: ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Category: ${formData.projectType || "Not Specified"}\n\n` +
      `Message:\n${formData.message}`
    );

    // Redirect to local mail client
    window.location.href = `mailto:ridambaranwal30@gmail.com?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setSending(false);
      setSentSuccess(true);
      setFormData({ name: "", email: "", projectType: "", message: "" });
    }, 1000);
  };

  const projectTypes = [
    "Backend Engineering Role",
    "Full-Stack Project",
    "Hackathon Collaboration",
    "Just saying hi!"
  ];

  return (
    <div className="w-full max-w-[90rem] mx-auto px-6 pt-4 pb-24 md:pt-8 md:pb-32 pointer-events-auto h-full overflow-y-auto">
      
      {/* Page Header */}
      <header className={`border-b pb-8 mb-16 ${isLight ? "border-neutral-250/80" : "border-white/10"}`}>
        <span className={`text-[10px] tracking-[0.4em] font-mono ${isLight ? "text-emerald-700 font-bold" : "text-blue-400"}`}>Contact</span>
        <h1 className={`text-4xl sm:text-5xl md:text-6xl font-sans font-bold mt-2 ${isLight ? "text-neutral-900" : "text-white"}`}>
          Let's Build Something
        </h1>
        <p className={`text-xs sm:text-sm font-mono tracking-widest mt-5 ${isLight ? "text-neutral-500" : "text-white/40"}`}>
          Have an idea? Let's talk.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start mt-8">
        
        {/* Left Hand: Office information coordinates */}
        <section className="col-span-1 lg:col-span-12 xl:col-span-4 lg:col-span-4 space-y-8">
          <div className="space-y-4">
            <h2 className={`text-[10px] font-mono tracking-[0.2em] ${isLight ? "text-neutral-500" : "text-white/45"}`}>
              Contact Details
            </h2>
            <div className={`space-y-2.5 text-xs sm:text-sm font-light leading-relaxed ${isLight ? "text-neutral-700" : "text-white/70"}`}>
              <p><a href="https://linkedin.com/in/ridam-baranwal" target="_blank" rel="noreferrer" className="hover:underline italic font-serif">LinkedIn Profile</a></p>
              <p><a href="https://github.com/ridam3010" target="_blank" rel="noreferrer" className="hover:underline italic font-serif">GitHub Profile</a></p>
              <p className={`font-mono text-xs mt-2 select-all ${isLight ? "text-emerald-700 font-semibold" : "text-blue-400"}`}>ridambaranwal30@gmail.com</p>
            </div>
          </div>

          <div className={`space-y-4 pt-6 border-t ${isLight ? "border-neutral-200" : "border-white/5"}`}>
            <h2 className={`text-[10px] font-mono tracking-[0.2em] flex items-center gap-2 ${
              isLight ? "text-neutral-500" : "text-white/45"
            }`}>
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              Response Time
            </h2>
            <p className={`text-xs font-light leading-relaxed ${isLight ? "text-neutral-605 text-neutral-600" : "text-white/60"}`}>
              I usually respond within 24 hours. Feel free to reach out for collaborations, opportunities, or just to say hi.
            </p>
          </div>
        </section>

        {/* Right Hand: Elegant custom input fields form */}
        <section className="col-span-1 lg:col-span-12 xl:col-span-8 lg:col-span-8">
          {sentSuccess ? (
            <div className={`border p-8 rounded text-center space-y-4 ${
              isLight ? "border-green-300 bg-green-50" : "border-green-500/30 bg-green-500/5"
            }`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto ${
                isLight ? "bg-green-100 border-green-205 text-green-700" : "bg-green-500/10 border-green-500/20 text-green-400"
              }`}>
                <CheckCircle className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className={`text-xl font-sans tracking-tight ${isLight ? "text-neutral-900" : "text-white"}`}>Message Sent</h3>
                <p className={`text-xs font-mono tracking-widest ${isLight ? "text-neutral-600" : "text-white/60"}`}>
                  Thank you! I've received your message.
                </p>
                <p className={`text-xs max-w-md mx-auto ${isLight ? "text-neutral-500" : "text-white/50"}`}>
                  I'll review it and get back to you as soon as possible.
                </p>
              </div>
              <button
                onClick={() => setSentSuccess(false)}
                className={`mt-4 px-4 py-1.5 border text-[10px] font-mono tracking-widest rounded transition-colors cursor-pointer ${
                  isLight 
                    ? "border-neutral-300 text-neutral-600 hover:bg-neutral-100 hover:border-neutral-400" 
                    : "border-white/10 hover:border-white/20 text-white/60 hover:text-white"
                }`}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <h2 className={`text-[10px] font-mono tracking-[0.2em] border-b pb-2 ${
                isLight ? "text-neutral-500 border-neutral-200" : "text-white/45 border-white/5"
              }`}>
                Send a Message
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Name */}
                <div className="space-y-1 group">
                  <label className={`block text-[9px] font-mono tracking-widest transition-colors ${
                    isLight 
                      ? "text-neutral-500 group-focus-within:text-emerald-700 font-medium" 
                      : "text-[#F0F0F0]/50 group-focus-within:text-blue-400"
                  }`}>
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Elon M."
                    className={`w-full bg-transparent border-b py-2.5 text-sm font-light focus:outline-none transition-all ${
                      isLight 
                        ? "border-neutral-305 border-neutral-300 text-neutral-900 focus:border-emerald-600 placeholder:text-neutral-350" 
                        : "border-white/10 text-white focus:border-blue-500 placeholder:text-white/25"
                    }`}
                  />
                </div>

                {/* Email */}
                <div className="space-y-1 group">
                  <label className={`block text-[9px] font-mono tracking-widest transition-colors ${
                    isLight 
                      ? "text-neutral-500 group-focus-within:text-emerald-700 font-medium" 
                      : "text-[#F0F0F0]/50 group-focus-within:text-blue-400"
                  }`}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g., operator@matrix.org"
                    className={`w-full bg-transparent border-b py-2.5 text-sm font-light focus:outline-none transition-all ${
                      isLight 
                        ? "border-neutral-305 border-neutral-300 text-neutral-900 focus:border-emerald-600 placeholder:text-neutral-350" 
                        : "border-white/10 text-white focus:border-blue-500 placeholder:text-white/25"
                    }`}
                  />
                </div>
              </div>

              {/* Project Category Selection */}
              <div className="space-y-3">
                <label className={`block text-[9px] font-mono tracking-widest ${
                  isLight ? "text-neutral-450" : "text-white/50"
                }`}>
                  What are you looking for?
                </label>
                <div className="flex flex-wrap gap-2.5 animate-fadeIn">
                  {projectTypes.map((type) => {
                    const isSelected = formData.projectType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormData({ ...formData, projectType: type })}
                        className={`px-3 py-1.5 border text-[10px] font-mono tracking-widest transition-all duration-300 rounded cursor-pointer ${
                          isSelected
                            ? isLight
                              ? "border-amber-605 bg-amber-50 text-amber-850 font-bold"
                              : "border-amber-500 bg-amber-500/10 text-white"
                            : isLight
                            ? "border-neutral-200 bg-white text-neutral-500 hover:text-neutral-900 hover:border-neutral-350 hover:bg-neutral-50/50"
                            : "border-white/5 bg-[#090909]/40 text-white/50 hover:text-white hover:border-white/15"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message Payload */}
              <div className="space-y-1.5 group">
                <label className={`block text-[9px] font-mono tracking-widest transition-all ${
                  isLight 
                    ? "text-neutral-500 group-focus-within:text-emerald-700 font-medium" 
                    : "text-[#F0F0F0]/40 group-focus-within:text-blue-400"
                }`}>
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Detail your request objectives, timelines, and spring integrations..."
                  className={`w-full bg-transparent border-b py-2 text-sm font-light focus:outline-none transition-all resize-none ${
                    isLight 
                      ? "border-neutral-305 border-neutral-300 text-neutral-900 focus:border-emerald-600 placeholder:text-neutral-350" 
                      : "border-white/10 text-white focus:border-blue-500 placeholder:text-white/25"
                  }`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={sending}
                className={`w-full py-4 font-mono tracking-widest text-xs text-white rounded transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:bg-neutral-300 disabled:text-neutral-500 disabled:cursor-not-allowed ${
                  isLight 
                    ? "bg-emerald-700 hover:bg-emerald-800" 
                    : "bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/10"
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                {sending ? "Sending Message..." : "Send Message"}
              </button>
            </form>
          )}
        </section>

      </div>
    </div>
  );
}
