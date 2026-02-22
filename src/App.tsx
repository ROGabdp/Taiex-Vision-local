import { useEffect, useState } from "react";
import StockChart from "./components/StockChart";
import StatCard from "./components/StatCard";
import { Activity, BarChart3, TrendingUp, Zap, Clock } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface TaiexData {
  history: any[];
  quote: any;
}

export default function App() {
  const [data, setData] = useState<TaiexData | null>(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState("3mo");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const res = await fetch(`/api/taiex?period=${period}`);
        const json = await res.json();
        setData(json);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [period]);

  const periods = [
    { label: "1W", value: "1w" },
    { label: "1M", value: "1mo" },
    { label: "3M", value: "3mo" },
    { label: "6M", value: "6mo" },
    { label: "1Y", value: "1y" },
    { label: "YTD", value: "ytd" },
  ];

  if (loading && !data) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
          <p className="text-emerald-500/50 font-mono text-sm animate-pulse">INITIALIZING TAIEX STREAM...</p>
        </div>
      </div>
    );
  }

  const quote = data?.quote || {};
  const history = data?.history || [];
  
  // Calculate stats
  const currentPrice = quote.regularMarketPrice || history[history.length - 1]?.close || 0;
  const prevClose = quote.regularMarketPreviousClose || history[history.length - 2]?.close || 0;
  const change = currentPrice - prevClose;
  const changePercent = (change / prevClose) * 100;
  const isUp = change >= 0;

  const volume = quote.regularMarketVolume || history[history.length - 1]?.volume || 0;
  const dayHigh = quote.regularMarketDayHigh || history[history.length - 1]?.high || 0;
  const dayLow = quote.regularMarketDayLow || history[history.length - 1]?.low || 0;

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-emerald-500/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-emerald-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-900/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto p-6 lg:p-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-2"
            >
              <div className="w-2 h-8 bg-emerald-500 rounded-full" />
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
                TAIEX <span className="text-zinc-600 font-light">INDEX</span>
              </h1>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-zinc-400 font-mono text-sm tracking-widest uppercase pl-5"
            >
              Taiwan Weighted Index • ^TWII
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="text-right"
          >
            <div className="flex items-baseline justify-end gap-4">
              <h2 className="text-5xl md:text-7xl font-mono font-bold tracking-tight">
                {currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h2>
            </div>
            <div className={cn("flex items-center justify-end gap-2 text-lg font-medium mt-2", isUp ? "text-emerald-400" : "text-rose-400")}>
              {isUp ? <TrendingUp size={20} /> : <TrendingUp size={20} className="rotate-180" />}
              <span>{change > 0 ? "+" : ""}{change.toFixed(2)}</span>
              <span className="bg-white/5 px-2 py-0.5 rounded text-sm">
                ({changePercent > 0 ? "+" : ""}{changePercent.toFixed(2)}%)
              </span>
            </div>
            <p className="text-zinc-500 text-xs mt-2 font-mono">
              LAST UPDATE: {new Date().toLocaleTimeString()}
            </p>
          </motion.div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard 
            label="Volume" 
            value={(volume / 1000000).toFixed(2) + "M"} 
            icon={Activity} 
            delay={0.3}
            change="+12.5%" // Mock change for demo
            isUp={true}
          />
          <StatCard 
            label="Day High" 
            value={dayHigh.toLocaleString()} 
            icon={TrendingUp} 
            delay={0.4}
          />
          <StatCard 
            label="Day Low" 
            value={dayLow.toLocaleString()} 
            icon={TrendingUp} 
            delay={0.5}
          />
          <StatCard 
            label="Market Status" 
            value="OPEN" 
            icon={Clock} 
            delay={0.6}
            isUp={true} // Green text for OPEN
          />
        </div>

        {/* Chart Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="bg-[#0A0A0A] border border-white/5 rounded-3xl p-6 shadow-2xl relative overflow-hidden"
        >
          {/* Chart Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-zinc-900 rounded-lg border border-white/5">
                <BarChart3 size={20} className="text-zinc-400" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-200">Price Action</h3>
            </div>
            
            <div className="flex bg-zinc-900/50 p-1 rounded-xl border border-white/5">
              {periods.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setPeriod(p.value)}
                  className={cn(
                    "px-4 py-1.5 rounded-lg text-sm font-medium transition-all",
                    period === p.value 
                      ? "bg-zinc-800 text-white shadow-sm" 
                      : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div className="relative">
            {loading && (
               <div className="absolute inset-0 z-20 bg-black/50 backdrop-blur-sm flex items-center justify-center">
                 <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
               </div>
            )}
            <StockChart data={history} />
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-12 border-t border-white/5 pt-8 text-center text-zinc-600 text-sm">
          <p>Data provided by Yahoo Finance API. Delayed by 15 minutes.</p>
          <p className="mt-2 text-xs opacity-50">Designed for AI Studio Demo</p>
        </footer>
      </main>
    </div>
  );
}
