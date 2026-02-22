import { useEffect, useState } from "react";
import StockChart from "./components/StockChart";
import StatCard from "./components/StatCard";
import { Activity, BarChart3, TrendingUp, Zap, Clock, Palette } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";

interface TaiexData {
  history: any[];
  quote: any;
}

function AppContent() {
  const [data, setData] = useState<TaiexData | null>(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState("3mo");
  const { theme, setTheme } = useTheme();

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
          <div className={cn("w-12 h-12 border-4 rounded-full animate-spin", theme === 'cyberpunk' ? "border-cyber-cyan/30 border-t-cyber-cyan" : "border-emerald-500/30 border-t-emerald-500")} />
          <p className={cn("font-mono text-sm animate-pulse", theme === 'cyberpunk' ? "text-cyber-cyan/50" : "text-emerald-500/50")}>INITIALIZING TAIEX STREAM...</p>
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

  // Theme Switcher Component
  const ThemeSwitcher = () => (
    <div className="fixed top-6 right-6 z-50 flex gap-2">
      <button
        onClick={() => setTheme('default')}
        className={cn(
          "px-3 py-1.5 rounded-lg text-xs font-medium transition-all border",
          theme === 'default'
            ? "bg-zinc-800 text-white border-white/20"
            : "bg-black/50 text-zinc-500 border-transparent hover:text-white"
        )}
      >
        Default
      </button>
      <button
        onClick={() => setTheme('cyberpunk')}
        className={cn(
          "px-3 py-1.5 rounded-sm text-xs font-mono font-bold transition-all border skew-x-[-10deg]",
          theme === 'cyberpunk'
            ? "bg-cyber-cyan/20 text-cyber-cyan border-cyber-cyan/50 shadow-[0_0_10px_rgba(0,243,255,0.2)]"
            : "bg-black/50 text-zinc-500 border-transparent hover:text-cyber-cyan"
        )}
      >
        <span className="block skew-x-[10deg]">CYBER</span>
      </button>
      <button
        onClick={() => setTheme('comic')}
        className={cn(
          "px-3 py-1.5 rounded-lg text-xs font-comic font-bold transition-all border-2",
          theme === 'comic'
            ? "bg-comic-yellow text-black border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -translate-y-0.5"
            : "bg-white text-black border-black/50 hover:border-black hover:bg-comic-yellow/50"
        )}
      >
        COMIC
      </button>
      <button
        onClick={() => setTheme('swiss')}
        className={cn(
          "px-3 py-1.5 text-xs font-swiss font-bold uppercase tracking-widest transition-all",
          theme === 'swiss'
            ? "bg-swiss-red text-white"
            : "bg-white text-black hover:bg-gray-100"
        )}
      >
        Swiss
      </button>
      <button
        onClick={() => setTheme('ikeda')}
        className={cn(
          "px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest transition-all border",
          theme === 'ikeda'
            ? "bg-white text-black border-white"
            : "bg-black text-white border-white hover:bg-white hover:text-black"
        )}
      >
        DATA.SET
      </button>
    </div>
  );

  if (theme === "ikeda") {
    return (
      <div className="min-h-screen bg-black text-white font-mono selection:bg-white selection:text-black relative">
        <ThemeSwitcher />
        
        {/* Ryoji Ikeda Style Data Noise */}
        <div className="fixed inset-0 pointer-events-none z-0">
           {/* Horizontal Lines */}
           <div className="absolute top-[10%] left-0 w-full h-[1px] bg-white/20" />
           <div className="absolute top-[90%] left-0 w-full h-[1px] bg-white/20" />
           
           {/* Vertical Lines */}
           <div className="absolute top-0 left-[10%] h-full w-[1px] bg-white/20" />
           <div className="absolute top-0 right-[10%] h-full w-[1px] bg-white/20" />

           {/* Random Data Blocks */}
           <div className="absolute top-4 left-4 text-[9px] tracking-widest opacity-50">
             SYS.ROOT.User<br/>
             BUFFER_SIZE: 1024<br/>
             LATENCY: 0.00ms
           </div>
           
           <div className="absolute bottom-4 right-4 text-[9px] tracking-widest opacity-50 text-right">
             COORD: {Math.random().toFixed(4)}<br/>
             VECTOR: {Math.random().toFixed(4)}<br/>
             STATUS: 0x00
           </div>
        </div>

        <main className="relative z-10 max-w-7xl mx-auto p-8 lg:p-12 min-h-screen flex flex-col">
          {/* Header */}
          <header className="flex justify-between items-end mb-12 border-b border-white pb-4">
            <div>
              <h1 className="text-4xl font-normal tracking-[0.2em] mb-2">TAIEX</h1>
              <p className="text-[10px] tracking-[0.4em] uppercase">Taiwan Capitalization Weighted Stock Index</p>
            </div>
            <div className="text-right">
              <h2 className="text-4xl font-normal tracking-widest">
                {currentPrice.toFixed(2)}
              </h2>
              <div className="flex justify-end gap-4 mt-1">
                 <span className="text-[10px] tracking-widest border border-white px-2 py-0.5">
                   {isUp ? "+" : ""}{change.toFixed(2)}
                 </span>
                 <span className="text-[10px] tracking-widest border border-white px-2 py-0.5 bg-white text-black">
                   {changePercent.toFixed(2)}%
                 </span>
              </div>
            </div>
          </header>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-px bg-white border border-white mb-12">
            <div className="bg-black">
              <StatCard 
                label="VOL.24H" 
                value={(volume / 1000000).toFixed(2)} 
                icon={Activity} 
                isUp={true}
              />
            </div>
            <div className="bg-black">
              <StatCard 
                label="HIGH.DAY" 
                value={dayHigh.toLocaleString()} 
                icon={TrendingUp} 
              />
            </div>
            <div className="bg-black">
              <StatCard 
                label="LOW.DAY" 
                value={dayLow.toLocaleString()} 
                icon={TrendingUp} 
              />
            </div>
            <div className="bg-black">
              <StatCard 
                label="SYS.STAT" 
                value="1" 
                icon={Zap} 
                isUp={true} 
              />
            </div>
          </div>

          {/* Chart Section */}
          <div className="flex-1 border border-white p-4 relative">
             <div className="absolute top-0 left-0 bg-white text-black text-[9px] px-2 py-1 tracking-widest">
               VISUALIZATION.01
             </div>
             
             <div className="absolute top-0 right-0 flex">
                {periods.map((p) => (
                  <button
                    key={p.value}
                    onClick={() => setPeriod(p.value)}
                    className={cn(
                      "text-[9px] font-mono uppercase tracking-widest py-1 px-3 border-l border-b border-white transition-colors",
                      period === p.value 
                        ? "bg-white text-black" 
                        : "bg-black text-white hover:bg-white hover:text-black"
                    )}
                  >
                    {p.label}
                  </button>
                ))}
             </div>
             
             <div className="h-full pt-8">
               <StockChart data={history} />
             </div>
          </div>

          {/* Footer */}
          <footer className="mt-4 flex justify-between text-[9px] tracking-[0.2em] uppercase opacity-70">
            <div>
               SOURCE: YAHOO_FINANCE_API<br/>
               TIMESTAMP: {new Date().toISOString()}
            </div>
            <div className="text-right">
               RYOJI_IKEDA_STYLE<br/>
               RENDER_MODE: MONO
            </div>
          </footer>
        </main>
      </div>
    );
  }

  if (theme === "swiss") {
    return (
      <div className="min-h-screen bg-white text-black font-swiss selection:bg-swiss-red selection:text-white">
        <ThemeSwitcher />
        <div className="fixed inset-0 pointer-events-none bg-swiss-grid opacity-30" />

        <main className="relative z-10 max-w-7xl mx-auto p-8 lg:p-16">
          {/* Header */}
          <header className="grid grid-cols-12 gap-8 mb-24">
            <div className="col-span-12 lg:col-span-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 className="text-8xl md:text-9xl font-black tracking-tighter leading-[0.85] mb-8">
                  TAIEX<br/>INDEX
                </h1>
                <div className="w-24 h-2 bg-swiss-red mb-8" />
                <p className="text-sm font-bold uppercase tracking-widest max-w-md leading-relaxed">
                  The Taiwan Capitalization Weighted Stock Index (TAIEX) is a stock market index for companies traded on the Taiwan Stock Exchange (TWSE).
                </p>
              </motion.div>
            </div>

            <div className="col-span-12 lg:col-span-4 flex flex-col justify-end items-start lg:items-end">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-left lg:text-right"
              >
                <p className="text-xs font-bold uppercase tracking-widest mb-2 text-gray-500">Current Value</p>
                <h2 className="text-6xl md:text-7xl font-black tracking-tighter mb-4">
                  {currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h2>
                <div className={cn("inline-flex items-center text-lg font-bold", isUp ? "text-black" : "text-swiss-red")}>
                  <span className="mr-2">{isUp ? "↑" : "↓"}</span>
                  <span>{change.toFixed(2)} ({changePercent.toFixed(2)}%)</span>
                </div>
              </motion.div>
            </div>
          </header>

          {/* Stats Grid - Asymmetric Layout */}
          <div className="grid grid-cols-12 gap-8 mb-24 border-t border-black pt-8">
            <div className="col-span-12 md:col-span-6 lg:col-span-3">
              <StatCard 
                label="Volume (24h)" 
                value={(volume / 1000000).toFixed(2) + "M"} 
                icon={Activity} 
                delay={0.3}
                change="+12.5%" 
                isUp={true}
              />
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-3">
              <StatCard 
                label="Day High" 
                value={dayHigh.toLocaleString()} 
                icon={TrendingUp} 
                delay={0.4}
              />
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-3">
              <StatCard 
                label="Day Low" 
                value={dayLow.toLocaleString()} 
                icon={TrendingUp} 
                delay={0.5}
              />
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-3">
              <StatCard 
                label="Status" 
                value="OPEN" 
                icon={Zap} 
                delay={0.6}
                isUp={true} 
              />
            </div>
          </div>

          {/* Chart Section */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="grid grid-cols-12 gap-8"
          >
            <div className="col-span-12 lg:col-span-3">
              <h3 className="text-2xl font-black tracking-tight mb-8">MARKET<br/>PERFORMANCE</h3>
              <div className="flex flex-col items-start gap-2">
                {periods.map((p) => (
                  <button
                    key={p.value}
                    onClick={() => setPeriod(p.value)}
                    className={cn(
                      "text-sm font-bold uppercase tracking-widest py-2 px-4 w-full text-left transition-all border-l-4",
                      period === p.value 
                        ? "border-swiss-red bg-gray-100 text-black" 
                        : "border-transparent text-gray-400 hover:text-black hover:border-gray-200"
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="col-span-12 lg:col-span-9">
              <div className="relative border border-black p-8 h-[600px]">
                {loading && (
                   <div className="absolute inset-0 z-20 bg-white flex items-center justify-center">
                     <div className="w-12 h-12 bg-swiss-red animate-pulse" />
                   </div>
                )}
                <StockChart data={history} />
              </div>
            </div>
          </motion.div>

          {/* Footer */}
          <footer className="mt-24 border-t-4 border-black pt-12 grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-6">
              <h4 className="font-bold text-sm uppercase tracking-widest mb-4">Data Source</h4>
              <p className="text-sm text-gray-600 max-w-xs">
                Financial market data provided by Yahoo Finance API. Data may be delayed by 15 minutes.
              </p>
            </div>
            <div className="col-span-12 md:col-span-6 text-left md:text-right">
              <h4 className="font-bold text-sm uppercase tracking-widest mb-4">Design System</h4>
              <p className="text-sm text-gray-600">
                International Typographic Style<br/>
                Helvetica / Inter<br/>
                Grid System
              </p>
            </div>
          </footer>
        </main>
      </div>
    );
  }

  if (theme === "comic") {
    return (
      <div className="min-h-screen bg-comic-blue/10 text-black font-comic-text selection:bg-comic-yellow">
        <ThemeSwitcher />
        <div className="fixed inset-0 pointer-events-none bg-halftone opacity-5" />

        <main className="relative z-10 max-w-7xl mx-auto p-6 lg:p-12">
          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div className="relative">
              {/* Comic Speech Bubble Background */}
              <div className="absolute -top-6 -left-6 bg-white border-4 border-black px-6 py-4 rounded-[2rem] rounded-bl-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] -z-10 w-[120%] h-[120%] rotate-[-2deg]" />
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                className="flex items-center gap-3 mb-2"
              >
                <h1 className="text-6xl md:text-8xl font-comic tracking-wider text-black drop-shadow-[3px_3px_0px_rgba(0,0,0,0.2)]">
                  TAIEX <span className="text-comic-blue">INDEX</span>
                </h1>
              </motion.div>
              <div className="flex gap-2">
                <span className="bg-black text-white font-bold px-2 py-1 rotate-2 text-sm">^TWII</span>
                <span className="bg-comic-yellow text-black border-2 border-black font-bold px-2 py-1 -rotate-1 text-sm">TAIWAN</span>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-right bg-white border-4 border-black p-6 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rotate-1"
            >
              <div className="flex items-baseline justify-end gap-2">
                <h2 className="text-6xl md:text-7xl font-comic font-bold text-black">
                  {currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h2>
              </div>
              <div className={cn("flex items-center justify-end gap-2 text-xl font-bold mt-2", isUp ? "text-green-600" : "text-comic-red")}>
                {isUp ? <TrendingUp size={28} className="stroke-[3]" /> : <TrendingUp size={28} className="rotate-180 stroke-[3]" />}
                <span className="bg-black text-white px-2 py-0.5 rounded transform -skew-x-6">{change > 0 ? "+" : ""}{change.toFixed(2)}</span>
                <span className={cn("border-2 border-black px-2 py-0.5 rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] bg-white text-black")}>
                  {changePercent > 0 ? "+" : ""}{changePercent.toFixed(2)}%
                </span>
              </div>
            </motion.div>
          </header>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <StatCard 
              label="Volume" 
              value={(volume / 1000000).toFixed(2) + "M"} 
              icon={Activity} 
              delay={0.3}
              change="HUGE!" 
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
              label="Status" 
              value="OPEN!" 
              icon={Zap} 
              delay={0.6}
              isUp={true} 
            />
          </div>

          {/* Chart Section */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="relative"
          >
            {/* Chart Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="bg-black text-white px-4 py-2 font-comic text-xl rotate-[-1deg] shadow-[4px_4px_0px_0px_#FFD93D]">
                PRICE ACTION
              </div>
              
              <div className="flex gap-2 bg-white p-2 border-2 border-black rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                {periods.map((p) => (
                  <button
                    key={p.value}
                    onClick={() => setPeriod(p.value)}
                    className={cn(
                      "px-3 py-1 font-bold text-sm transition-all border-2 rounded-md",
                      period === p.value 
                        ? "bg-comic-blue text-white border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -translate-y-0.5" 
                        : "bg-transparent border-transparent text-gray-500 hover:border-black/20"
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
                 <div className="absolute inset-0 z-20 bg-white/80 backdrop-blur-sm flex items-center justify-center rounded-xl border-4 border-black">
                   <div className="flex flex-col items-center gap-4">
                     <div className="w-16 h-16 border-8 border-black border-t-comic-yellow rounded-full animate-spin" />
                     <p className="font-comic text-2xl animate-bounce">LOADING...</p>
                   </div>
                 </div>
              )}
              <StockChart data={history} />
            </div>
          </motion.div>

          {/* Footer */}
          <footer className="mt-16 border-t-4 border-black pt-8 flex justify-between items-center font-bold">
            <div className="bg-white border-2 border-black px-4 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
               DATA: YAHOO FINANCE
            </div>
            <div className="text-right font-comic text-xl">
              <p>THEME: COMIC BOOK</p>
            </div>
          </footer>
        </main>
      </div>
    );
  }

  if (theme === "cyberpunk") {
    return (
      <div className="min-h-screen bg-cyber-black text-white font-sans selection:bg-cyber-cyan/30 scanlines">
        <ThemeSwitcher />
        {/* Background Gradients & Grid */}
        <div className="fixed inset-0 pointer-events-none bg-grid-pattern opacity-20" />
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyber-cyan/5 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-cyber-pink/5 blur-[120px] rounded-full" />
        </div>

        <main className="relative z-10 max-w-7xl mx-auto p-6 lg:p-12">
          {/* Header HUD */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 border-b border-white/10 pb-6 relative">
            <div className="absolute bottom-0 left-0 w-32 h-[2px] bg-cyber-cyan box-glow-cyan" />
            <div className="absolute bottom-0 right-0 w-8 h-[2px] bg-cyber-pink" />
            
            <div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 mb-2"
              >
                <div className="flex flex-col gap-1">
                  <div className="w-2 h-2 bg-cyber-cyan" />
                  <div className="w-2 h-2 bg-cyber-cyan/50" />
                  <div className="w-2 h-2 bg-cyber-cyan/20" />
                </div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter font-sans text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">
                  TAIEX <span className="text-cyber-cyan font-light text-glow-cyan">VISION</span>
                </h1>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-4 pl-5"
              >
                <p className="text-cyber-cyan/70 font-mono text-xs tracking-widest uppercase border border-cyber-cyan/30 px-2 py-0.5 rounded-sm">
                  SYSTEM: ONLINE
                </p>
                <p className="text-zinc-500 font-mono text-xs tracking-widest uppercase">
                  TARGET: ^TWII
                </p>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="text-right"
            >
              <div className="flex items-baseline justify-end gap-4">
                <h2 className="text-6xl md:text-8xl font-mono font-bold tracking-tight text-white relative">
                  {currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  <span className="absolute -top-4 -right-4 text-xs text-cyber-cyan font-sans tracking-widest opacity-50">LIVE_FEED</span>
                </h2>
              </div>
              <div className={cn("flex items-center justify-end gap-3 text-xl font-medium mt-2 font-mono", isUp ? "text-emerald-400" : "text-cyber-pink")}>
                {isUp ? <TrendingUp size={24} /> : <TrendingUp size={24} className="rotate-180" />}
                <span className="text-glow-cyan">{change > 0 ? "+" : ""}{change.toFixed(2)}</span>
                <span className={cn("px-2 py-0.5 text-sm border", isUp ? "border-emerald-500/30 bg-emerald-500/10" : "border-cyber-pink/30 bg-cyber-pink/10")}>
                  {changePercent > 0 ? "+" : ""}{changePercent.toFixed(2)}%
                </span>
              </div>
            </motion.div>
          </header>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <StatCard 
              label="Volume (24h)" 
              value={(volume / 1000000).toFixed(2) + "M"} 
              icon={Activity} 
              delay={0.3}
              change="+12.5%" 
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
              label="System Status" 
              value="ACTIVE" 
              icon={Zap} 
              delay={0.6}
              isUp={true} 
            />
          </div>

          {/* Chart Section */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="relative"
          >
            {/* Decorative Chart Frame */}
            <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-cyber-cyan" />
            <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-cyber-cyan" />
            <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-cyber-cyan" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-cyber-cyan" />

            <div className="bg-cyber-dark/80 backdrop-blur-md border border-white/5 p-6 cyber-clip-tl-br shadow-2xl relative overflow-hidden">
              {/* Chart Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8 border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-cyber-cyan/10 rounded-sm border border-cyber-cyan/30">
                    <BarChart3 size={20} className="text-cyber-cyan" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-sans tracking-wide">MARKET_DATA_VISUALIZATION</h3>
                </div>
                
                <div className="flex gap-1">
                  {periods.map((p) => (
                    <button
                      key={p.value}
                      onClick={() => setPeriod(p.value)}
                      className={cn(
                        "px-4 py-1 text-xs font-mono font-bold transition-all border border-transparent skew-x-[-10deg]",
                        period === p.value 
                          ? "bg-cyber-cyan/20 text-cyber-cyan border-cyber-cyan/50 shadow-[0_0_10px_rgba(0,243,255,0.2)]" 
                          : "text-zinc-500 hover:text-white hover:bg-white/5"
                      )}
                    >
                      <span className="block skew-x-[10deg]">{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Chart */}
              <div className="relative">
                {loading && (
                   <div className="absolute inset-0 z-20 bg-cyber-black/80 backdrop-blur-sm flex items-center justify-center">
                     <div className="flex flex-col items-center gap-4">
                       <div className="w-16 h-16 border-4 border-cyber-cyan/20 border-t-cyber-cyan rounded-full animate-spin shadow-[0_0_20px_rgba(0,243,255,0.2)]" />
                       <p className="text-cyber-cyan font-mono text-xs animate-pulse">LOADING_DATA_STREAM...</p>
                     </div>
                   </div>
                )}
                <StockChart data={history} />
              </div>
            </div>
          </motion.div>

          {/* Footer */}
          <footer className="mt-16 border-t border-white/5 pt-8 flex justify-between items-center text-zinc-600 text-xs font-mono">
            <div className="flex gap-4">
               <span>SECURE_CONNECTION: ENCRYPTED</span>
               <span>LATENCY: 12ms</span>
            </div>
            <div className="text-right">
              <p>DATA_SOURCE: YAHOO_FINANCE_API</p>
              <p className="mt-1 opacity-50">DESIGN: CYBER_FUI_V1.0</p>
            </div>
          </footer>
        </main>
      </div>
    );
  }

  // Default Theme Layout
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-emerald-500/30">
      <ThemeSwitcher />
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
            change="+12.5%" 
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
            isUp={true} 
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

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
