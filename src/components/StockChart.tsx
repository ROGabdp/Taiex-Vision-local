import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Bar,
  ComposedChart,
} from "recharts";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useTheme } from "@/context/ThemeContext";

interface StockData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface StockChartProps {
  data: StockData[];
}

const CustomTooltip = ({ active, payload }: any) => {
  const { theme } = useTheme();

  if (!active || !payload || payload.length === 0) return null;

  const row = payload[0]?.payload;
  if (!row) return null;

  const isUp = row.close >= row.open;

  if (theme === "ikeda") {
    return (
      <div className="bg-black border border-white p-2 min-w-[150px]">
        <div className="border-b border-white pb-1 mb-2 flex justify-between">
          <span className="text-[9px] font-mono text-white tracking-widest">COORD</span>
          <span className="text-[9px] font-mono text-white tracking-widest">
            {format(new Date(row.date), "yyyyMMdd")}
          </span>
        </div>
        <div className="flex flex-col gap-1 text-[9px] font-mono text-white tracking-widest">
          <div className="flex justify-between"><span>O</span><span>{row.open.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>H</span><span>{row.high.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>L</span><span>{row.low.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>C</span><span>{row.close.toFixed(2)}</span></div>
        </div>
      </div>
    );
  }

  if (theme === "swiss") {
    return (
      <div className="bg-white border border-black p-6 min-w-[200px]">
        <div className="mb-4 border-b border-black pb-2">
          <p className="text-black text-xs font-swiss font-bold uppercase tracking-widest">
            {format(new Date(row.date), "dd.MM.yyyy")}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-swiss text-black">
          <span className="font-bold">OPEN</span><span className="text-right font-mono">{row.open.toFixed(2)}</span>
          <span className="font-bold">HIGH</span><span className="text-right font-mono">{row.high.toFixed(2)}</span>
          <span className="font-bold">LOW</span><span className="text-right font-mono">{row.low.toFixed(2)}</span>
          <span className="font-bold">CLOSE</span><span className="text-right font-mono font-bold">{row.close.toFixed(2)}</span>
        </div>
      </div>
    );
  }

  if (theme === "comic") {
    return (
      <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-lg">
        <div className="flex items-center justify-between mb-2 border-b-2 border-black pb-2">
          <p className="text-black text-sm font-comic-text font-bold">{format(new Date(row.date), "MMMM dd")}</p>
          <div className={cn("w-3 h-3 rounded-full border-2 border-black", isUp ? "bg-green-400" : "bg-comic-red")} />
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm font-comic-text font-bold text-black">
          <span>OPEN:</span><span className="text-right">{row.open.toFixed(0)}</span>
          <span>HIGH:</span><span className="text-right">{row.high.toFixed(0)}</span>
          <span>LOW:</span><span className="text-right">{row.low.toFixed(0)}</span>
          <span className="bg-black text-white px-1 -ml-1">CLOSE:</span><span className="text-right">{row.close.toFixed(0)}</span>
        </div>
      </div>
    );
  }

  if (theme === "cyberpunk") {
    return (
      <div className="bg-cyber-black/90 backdrop-blur-md border border-cyber-cyan/30 p-4 shadow-[0_0_20px_rgba(0,243,255,0.1)] cyber-clip-tl-br">
        <div className="flex items-center justify-between mb-2 border-b border-white/10 pb-2">
          <p className="text-cyber-cyan text-xs font-mono tracking-wider">{format(new Date(row.date), "yyyy.MM.dd")}</p>
          <div className={cn("w-2 h-2 rounded-full", isUp ? "bg-emerald-400" : "bg-cyber-pink")} />
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs font-mono">
          <span className="text-zinc-500 uppercase">Open</span><span className="text-white text-right">{row.open.toFixed(2)}</span>
          <span className="text-zinc-500 uppercase">High</span><span className="text-white text-right">{row.high.toFixed(2)}</span>
          <span className="text-zinc-500 uppercase">Low</span><span className="text-white text-right">{row.low.toFixed(2)}</span>
          <span className="text-zinc-500 uppercase">Close</span><span className={cn("text-right font-bold", isUp ? "text-emerald-400" : "text-cyber-pink")}>{row.close.toFixed(2)}</span>
          <span className="text-zinc-500 mt-2 uppercase">Vol</span><span className="text-cyber-cyan text-right mt-2">{(row.volume / 1000000).toFixed(1)}M</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-zinc-900/90 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl">
      <p className="text-zinc-400 text-xs mb-2 font-mono">{format(new Date(row.date), "MMM dd, yyyy")}</p>
      <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm font-mono">
        <span className="text-zinc-500">Open</span><span className="text-white text-right">{row.open.toFixed(2)}</span>
        <span className="text-zinc-500">High</span><span className="text-white text-right">{row.high.toFixed(2)}</span>
        <span className="text-zinc-500">Low</span><span className="text-white text-right">{row.low.toFixed(2)}</span>
        <span className="text-zinc-500">Close</span><span className={cn("text-right font-bold", isUp ? "text-emerald-400" : "text-rose-400")}>{row.close.toFixed(2)}</span>
        <span className="text-zinc-500 mt-2">Volume</span><span className="text-zinc-300 text-right mt-2">{(row.volume / 1000000).toFixed(1)}M</span>
      </div>
    </div>
  );
};

const Candle = (props: any) => {
  const { theme } = useTheme();
  const { x, y, width, height, payload } = props;

  if (!payload || width <= 0 || height <= 0) return null;

  const { open, close, high, low } = payload;
  if ([open, close, high, low].some((v) => typeof v !== "number")) return null;

  const isUp = close >= open;
  const valueRange = high - low;
  if (valueRange <= 0) return null;

  const pixelsPerUnit = height / valueRange;
  const openOffset = (high - open) * pixelsPerUnit;
  const closeOffset = (high - close) * pixelsPerUnit;
  const bodyTopOffset = Math.min(openOffset, closeOffset);
  const bodyHeight = Math.max(Math.abs(openOffset - closeOffset), 1);

  if (theme === "ikeda") {
    return (
      <g>
        <line x1={x + width / 2} y1={y} x2={x + width / 2} y2={y + height} stroke="#ffffff" strokeWidth={1} />
        <rect x={x} y={y + bodyTopOffset} width={width} height={bodyHeight} fill={isUp ? "#000000" : "#ffffff"} stroke="#ffffff" strokeWidth={1} />
      </g>
    );
  }

  if (theme === "comic") {
    const color = isUp ? "#4ade80" : "#FF6B6B";
    return (
      <g>
        <line x1={x + width / 2} y1={y} x2={x + width / 2} y2={y + height} stroke="#000" strokeWidth={2} strokeLinecap="round" />
        <rect x={x} y={y + bodyTopOffset} width={width} height={Math.max(bodyHeight, 4)} fill={color} stroke="#000" strokeWidth={2} rx={2} />
      </g>
    );
  }

  if (theme === "cyberpunk") {
    const color = isUp ? "#34d399" : "#ff0055";
    return (
      <g>
        <line x1={x + width / 2} y1={y} x2={x + width / 2} y2={y + height} stroke={color} strokeWidth={1} opacity={0.8} />
        <rect x={x} y={y + bodyTopOffset} width={width} height={bodyHeight} fill={isUp ? "transparent" : color} stroke={color} strokeWidth={1.5} />
        <rect x={x} y={y + bodyTopOffset} width={width} height={bodyHeight} fill={color} opacity={0.15} filter="blur(2px)" />
      </g>
    );
  }

  const color = isUp ? "#34d399" : "#fb7185";
  return (
    <g>
      <line x1={x + width / 2} y1={y} x2={x + width / 2} y2={y + height} stroke={color} strokeWidth={1.5} opacity={0.8} />
      <rect x={x} y={y + bodyTopOffset} width={width} height={bodyHeight} fill={color} rx={1} stroke={color} strokeWidth={1} />
      <rect x={x} y={y + bodyTopOffset} width={width} height={bodyHeight} fill={color} opacity={0.2} filter="blur(4px)" />
    </g>
  );
};

function NoDataPanel() {
  const { theme } = useTheme();
  const base = theme === "swiss" ? "bg-white text-black border-black" : "bg-black/40 text-zinc-400 border-white/10";
  return (
    <div className={cn("h-[500px] w-full border rounded-xl flex items-center justify-center text-sm font-mono", base)}>
      No market data available
    </div>
  );
}

export default function StockChart({ data }: StockChartProps) {
  const { theme } = useTheme();

  if (!data || data.length === 0) {
    return <NoDataPanel />;
  }

  const processedData = data.map((d) => ({ ...d, range: [d.low, d.high] as [number, number] }));

  const lows = data.map((d) => d.low).filter((v) => Number.isFinite(v));
  const highs = data.map((d) => d.high).filter((v) => Number.isFinite(v));
  const volumes = data.map((d) => d.volume).filter((v) => Number.isFinite(v));

  if (lows.length === 0 || highs.length === 0) {
    return <NoDataPanel />;
  }

  const minLow = Math.min(...lows);
  const maxHigh = Math.max(...highs);
  const span = Math.max(maxHigh - minLow, 1);
  const padding = span * 0.1;
  const volumeMax = Math.max(...volumes, 1);

  const axisTick = theme === "swiss" ? { fill: "#111", fontSize: 11, fontFamily: "Inter" } : { fill: "#71717a", fontSize: 11, fontFamily: "monospace" };
  const gridStroke = theme === "ikeda" ? "#ffffff" : theme === "swiss" ? "#d4d4d4" : "#27272a";

  return (
    <div className={cn("w-full h-[500px] relative group", theme === "comic" ? "bg-white border-4 border-black rounded-xl p-4" : "") }>
      {theme === "comic" && <div className="absolute inset-0 bg-halftone opacity-10 pointer-events-none" />}
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={processedData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="volumeGradientTheme" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={theme === "cyberpunk" ? "#00f3ff" : "#3f3f46"} stopOpacity={theme === "cyberpunk" ? 0.2 : 0.3} />
              <stop offset="95%" stopColor={theme === "cyberpunk" ? "#00f3ff" : "#3f3f46"} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray={theme === "ikeda" ? "1 1" : "3 3"} stroke={gridStroke} vertical={theme !== "default"} opacity={theme === "ikeda" ? 0.2 : 0.5} />
          <XAxis
            dataKey="date"
            tickFormatter={(date) => format(new Date(date), theme === "ikeda" ? "MM.dd" : "MMM dd")}
            stroke={theme === "ikeda" ? "#ffffff" : theme === "swiss" ? "#222" : "#52525b"}
            tick={axisTick}
            minTickGap={30}
            axisLine={theme === "ikeda"}
            tickLine={theme === "ikeda"}
            dy={10}
          />
          <YAxis
            domain={[minLow - padding, maxHigh + padding]}
            stroke={theme === "ikeda" ? "#ffffff" : theme === "swiss" ? "#222" : "#52525b"}
            tick={axisTick}
            tickFormatter={(val) => Number(val).toFixed(0)}
            axisLine={theme === "ikeda"}
            tickLine={theme === "ikeda"}
            orientation="right"
            dx={5}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: theme === "cyberpunk" ? "#00f3ff" : "#52525b", strokeWidth: 1, strokeDasharray: "4 4" }} />

          <Bar dataKey="volume" yAxisId="volumeAxis" fill="url(#volumeGradientTheme)" barSize={theme === "ikeda" ? 2 : 20} radius={theme === "default" ? [4, 4, 0, 0] : undefined} />
          <YAxis yAxisId="volumeAxis" orientation="left" show={false} domain={[0, volumeMax * 4]} />

          <Bar dataKey="range" shape={<Candle />} barSize={theme === "ikeda" ? 3 : theme === "comic" ? 14 : 12} isAnimationActive={theme !== "ikeda"} animationDuration={1000} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
