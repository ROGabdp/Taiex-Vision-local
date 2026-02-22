import { ArrowUp, ArrowDown, TrendingUp, Activity, BarChart3, DollarSign } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  isUp?: boolean;
  icon: any;
  delay?: number;
}

export default function StatCard({ label, value, change, isUp, icon: Icon, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-6 rounded-2xl relative overflow-hidden group hover:border-white/10 transition-colors"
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
