import { ArrowUp, ArrowDown, Activity, TrendingUp, Zap, Clock } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/context/ThemeContext";

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  isUp?: boolean;
  icon: any;
  delay?: number;
}

export default function StatCard({ label, value, change, isUp, icon: Icon, delay = 0 }: StatCardProps) {
  const { theme } = useTheme();

  if (theme === "ikeda") {
    return (
      <div className="border border-white p-4 hover:bg-white hover:text-black transition-colors duration-0 cursor-crosshair group h-full flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em]">{label}</p>
          <div className="w-1 h-1 bg-white group-hover:bg-black" />
        </div>
        
        <div>
          <h3 className="text-2xl font-mono font-normal tracking-widest mb-2">{value}</h3>
          
          {change && (
            <div className="flex items-center justify-between border-t border-white group-hover:border-black pt-2 mt-2">
              <span className="font-mono text-[10px] tracking-widest">
                {isUp ? "+" : "-"}{Math.abs(parseFloat(change))}
              </span>
              <span className="font-mono text-[10px] tracking-widest">
                DATA.0{Math.floor(Math.random() * 9)}
              </span>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (theme === "swiss") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
        className="h-full flex flex-col justify-between border-t-4 border-black pt-4 group hover:bg-swiss-gray/50 transition-colors p-4"
      >
        <div className="flex justify-between items-start mb-8">
          <p className="font-swiss font-bold text-xs uppercase tracking-widest text-black">{label}</p>
          <Icon size={20} strokeWidth={1.5} className="text-black opacity-50" />
        </div>
        
        <div>
          <h3 className="text-4xl font-swiss font-black tracking-tighter text-black leading-none mb-2">{value}</h3>
          
          {change && (
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "font-swiss font-medium text-sm flex items-center",
                  isUp ? "text-black" : "text-swiss-red"
                )}
              >
                {isUp ? "↑" : "↓"} {change}
              </span>
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  if (theme === "comic") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: "spring", bounce: 0.5, delay }}
        className="relative group h-full"
      >
        <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 rounded-xl" />
        <div className="bg-white border-4 border-black p-5 rounded-xl relative h-full flex flex-col justify-between hover:-translate-y-1 hover:-translate-x-1 transition-transform">
          <div className="absolute -top-3 -right-3 bg-comic-yellow border-4 border-black p-2 rounded-full z-20">
             <Icon size={24} className="text-black" strokeWidth={2.5} />
          </div>
          
          <div>
            <p className="text-black font-comic-text font-bold text-sm uppercase tracking-wider mb-1 bg-comic-blue/20 inline-block px-2 py-0.5 rounded-md border-2 border-black/10">{label}</p>
            <h3 className="text-4xl font-comic text-black mt-1 leading-none">{value}</h3>
          </div>
          
          {change && (
            <div className="flex items-center mt-3">
              <span
                className={cn(
                  "flex items-center text-sm font-bold px-2 py-1 rounded-lg border-2 border-black font-comic-text",
                  isUp 
                    ? "bg-green-400 text-black" 
                    : "bg-comic-red text-black"
                )}
              >
                {isUp ? <ArrowUp size={16} className="mr-1 stroke-[3]" /> : <ArrowDown size={16} className="mr-1 stroke-[3]" />}
                {change}
              </span>
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  if (theme === "cyberpunk") {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay }}
        className="relative group"
      >
        {/* Decorative borders */}
        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyber-cyan opacity-50 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyber-cyan opacity-50 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyber-cyan opacity-50 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyber-cyan opacity-50 group-hover:opacity-100 transition-opacity" />

        <div className="bg-cyber-dark/80 backdrop-blur-sm border border-white/5 p-5 cyber-clip-tl-br hover:bg-white/5 transition-colors relative overflow-hidden h-full">
          {/* Background Grid Accent */}
          <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
             <Icon size={64} strokeWidth={1} />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-1 bg-cyber-cyan rounded-full animate-pulse" />
              <p className="text-cyber-cyan/70 text-xs font-mono tracking-widest uppercase">{label}</p>
            </div>
            
            <h3 className="text-3xl font-bold text-white font-sans tracking-tight text-glow-cyan">{value}</h3>
            
            {change && (
              <div className="flex items-center mt-2 gap-2">
                <span
                  className={cn(
                    "flex items-center text-xs font-bold px-1.5 py-0.5 font-mono border",
                    isUp 
                      ? "border-emerald-500/50 text-emerald-400 bg-emerald-500/10" 
                      : "border-cyber-pink/50 text-cyber-pink bg-cyber-pink/10"
                  )}
                >
                  {isUp ? <ArrowUp size={12} className="mr-1" /> : <ArrowDown size={12} className="mr-1" />}
                  {change}
                </span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    );
  }

  // Default Theme
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-6 rounded-2xl relative overflow-hidden group hover:border-white/10 transition-colors h-full"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Icon size={48} />
      </div>
      <div className="relative z-10">
        <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1">{label}</p>
        <h3 className="text-2xl font-bold text-white font-mono tracking-tight">{value}</h3>
        {change && (
          <div className="flex items-center mt-2 gap-1">
            <span
              className={cn(
                "flex items-center text-xs font-bold px-1.5 py-0.5 rounded",
                isUp ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
              )}
            >
              {isUp ? <ArrowUp size={12} className="mr-1" /> : <ArrowDown size={12} className="mr-1" />}
              {change}
            </span>
            <span className="text-zinc-600 text-xs">vs last period</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
