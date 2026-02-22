import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  ComposedChart,
  Cell,
  ReferenceLine,
} from "recharts";
import { format } from "date-fns";
import { motion } from "motion/react";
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

const CustomTooltip = ({ active, payload, label }: any) => {
  const { theme } = useTheme();

  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const isUp = data.close >= data.open;

    if (theme === "ikeda") {
      return (
        <div className="bg-black border border-white p-2 min-w-[150px]">
          <div className="border-b border-white pb-1 mb-2 flex justify-between">
             <span className="text-[9px] font-mono text-white tracking-widest">COORD</span>
             <span className="text-[9px] font-mono text-white tracking-widest">{format(new Date(data.date), "yyyyMMdd")}</span>
          </div>
          <div className="flex flex-col gap-1 text-[9px] font-mono text-white tracking-widest">
            <div className="flex justify-between"><span>O</span><span>{data.open.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>H</span><span>{data.high.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>L</span><span>{data.low.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>C</span><span>{data.close.toFixed(2)}</span></div>
          </div>
        </div>
      );
    }

  if (theme === "ikeda") {
    return (
      <g>
        <line
          x1={x + width / 2}
          y1={y}
          x2={x + width / 2}
          y2={y + height}
          stroke="#ffffff"
          strokeWidth={1}
        />
        <rect
          x={x}
          y={y + bodyTopOffset}
          width={width}
          height={Math.max(bodyHeight, 1)}
          fill={isUp ? "#000000" : "#ffffff"}
          stroke="#ffffff"
          strokeWidth={1}
        />
      </g>
    );
  }

  if (theme === "swiss") {
      return (
        <div className="bg-white border border-black p-6 shadow-none min-w-[200px]">
          <div className="mb-4 border-b border-black pb-2">
            <p className="text-black text-xs font-swiss font-bold uppercase tracking-widest">
              {format(new Date(data.date), "dd.MM.yyyy")}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-swiss text-black">
            <span className="font-bold">OPEN</span>
            <span className="text-right font-mono">{data.open.toFixed(2)}</span>
            <span className="font-bold">HIGH</span>
            <span className="text-right font-mono">{data.high.toFixed(2)}</span>
            <span className="font-bold">LOW</span>
            <span className="text-right font-mono">{data.low.toFixed(2)}</span>
            <span className="font-bold">CLOSE</span>
            <span className="text-right font-mono font-bold">{data.close.toFixed(2)}</span>
          </div>
        </div>
      );
    }

    if (theme === "comic") {
      return (
        <div className="bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-lg">
          <div className="flex items-center justify-between mb-2 border-b-2 border-black pb-2">
            <p className="text-black text-sm font-comic-text font-bold">
              {format(new Date(data.date), "MMMM dd")}
            </p>
            <div className={cn("w-3 h-3 rounded-full border-2 border-black", isUp ? "bg-green-400" : "bg-comic-red")} />
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm font-comic-text font-bold text-black">
            <span>OPEN:</span>
            <span className="text-right">{data.open.toFixed(0)}</span>
            <span>HIGH:</span>
            <span className="text-right">{data.high.toFixed(0)}</span>
            <span>LOW:</span>
            <span className="text-right">{data.low.toFixed(0)}</span>
            <span className="bg-black text-white px-1 -ml-1">CLOSE:</span>
            <span className="text-right underline decoration-2 decoration-black">{data.close.toFixed(0)}</span>
          </div>
        </div>
      );
    }

    if (theme === "cyberpunk") {
      return (
        <div className="bg-cyber-black/90 backdrop-blur-md border border-cyber-cyan/30 p-4 shadow-[0_0_20px_rgba(0,243,255,0.1)] cyber-clip-tl-br">
          <div className="flex items-center justify-between mb-2 border-b border-white/10 pb-2">
            <p className="text-cyber-cyan text-xs font-mono tracking-wider">
              {format(new Date(data.date), "yyyy.MM.dd")}
            </p>
            <div className={cn("w-2 h-2 rounded-full", isUp ? "bg-emerald-400" : "bg-cyber-pink")} />
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs font-mono">
            <span className="text-zinc-500 uppercase">Open</span>
            <span className="text-white text-right">{data.open.toFixed(2)}</span>
            <span className="text-zinc-500 uppercase">High</span>
            <span className="text-white text-right">{data.high.toFixed(2)}</span>
            <span className="text-zinc-500 uppercase">Low</span>
            <span className="text-white text-right">{data.low.toFixed(2)}</span>
            <span className="text-zinc-500 uppercase">Close</span>
            <span
              className={cn(
                "text-right font-bold",
                isUp ? "text-emerald-400" : "text-cyber-pink"
              )}
            >
              {data.close.toFixed(2)}
            </span>
            <span className="text-zinc-500 mt-2 uppercase">Vol</span>
            <span className="text-cyber-cyan text-right mt-2">
              {(data.volume / 1000000).toFixed(1)}M
            </span>
          </div>
        </div>
      );
    }

    // Default Tooltip
    return (
      <div className="bg-zinc-900/90 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl">
        <p className="text-zinc-400 text-xs mb-2 font-mono">
          {format(new Date(data.date), "MMM dd, yyyy")}
        </p>
        <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm font-mono">
          <span className="text-zinc-500">Open</span>
          <span className="text-white text-right">{data.open.toFixed(2)}</span>
          <span className="text-zinc-500">High</span>
          <span className="text-white text-right">{data.high.toFixed(2)}</span>
          <span className="text-zinc-500">Low</span>
          <span className="text-white text-right">{data.low.toFixed(2)}</span>
          <span className="text-zinc-500">Close</span>
          <span
            className={cn(
              "text-right font-bold",
              isUp ? "text-emerald-400" : "text-rose-400"
            )}
          >
            {data.close.toFixed(2)}
          </span>
          <span className="text-zinc-500 mt-2">Volume</span>
          <span className="text-zinc-300 text-right mt-2">
            {(data.volume / 1000000).toFixed(1)}M
          </span>
        </div>
      </div>
    );
  }
  return null;
};

// Custom Candle Shape
const Candle = (props: any) => {
  const { theme } = useTheme();
  const { x, y, width, height, low, high, open, close } = props;
  const isUp = close >= open;
  
  const { payload } = props;
  
  const pixelHeight = height;
  const valueRange = high - low;
  if (valueRange === 0) return null;
  
  const pixelsPerUnit = pixelHeight / valueRange;
  
  const openOffset = (high - open) * pixelsPerUnit;
  const closeOffset = (high - close) * pixelsPerUnit;
  
  const bodyTopOffset = Math.min(openOffset, closeOffset);
  const bodyHeight = Math.abs(openOffset - closeOffset);
  
  if (theme === "comic") {
    const color = isUp ? "#4ade80" : "#FF6B6B"; // green-400 : comic-red
    return (
      <g>
        {/* Wick */}
        <line
          x1={x + width / 2}
          y1={y}
          x2={x + width / 2}
          y2={y + height}
          stroke="#000"
          strokeWidth={2}
          strokeLinecap="round"
        />
        {/* Body */}
        <rect
          x={x}
          y={y + bodyTopOffset}
          width={width}
          height={Math.max(bodyHeight, 4)} // Thicker min height for comic look
          fill={color}
          stroke="#000"
          strokeWidth={2}
          rx={2}
        />
      </g>
    );
  }
  
  if (theme === "cyberpunk") {
    const color = isUp ? "#34d399" : "#ff0055"; // emerald-400 : cyber-pink
    return (
      <g>
        {/* Wick */}
        <line
          x1={x + width / 2}
          y1={y}
          x2={x + width / 2}
          y2={y + height}
          stroke={color}
          strokeWidth={1}
          opacity={0.8}
        />
        {/* Body */}
        <rect
          x={x}
          y={y + bodyTopOffset}
          width={width}
          height={Math.max(bodyHeight, 1)}
          fill={isUp ? "transparent" : color}
          stroke={color}
          strokeWidth={1.5}
          className={cn(isUp ? "shadow-[0_0_10px_#34d399]" : "shadow-[0_0_10px_#ff0055]")}
        />
        {/* Neon Glow for Body */}
        <rect
          x={x}
          y={y + bodyTopOffset}
          width={width}
          height={Math.max(bodyHeight, 1)}
          fill={color}
          opacity={0.15}
          filter="blur(2px)"
        />
      </g>
    );
  }

  // Default Candle
  const color = isUp ? "#34d399" : "#fb7185"; // emerald-400 : rose-400
  return (
    <g>
      {/* Wick */}
      <line
        x1={x + width / 2}
        y1={y}
        x2={x + width / 2}
        y2={y + height}
        stroke={color}
        strokeWidth={1.5}
        opacity={0.8}
      />
      {/* Body */}
      <rect
        x={x}
        y={y + bodyTopOffset}
        width={width}
        height={Math.max(bodyHeight, 1)} // Ensure at least 1px
        fill={color}
        rx={1}
        stroke={color}
        strokeWidth={1}
        className="drop-shadow-[0_0_3px_rgba(0,0,0,0.5)]"
      />
      {/* Glow effect for eye-catching look */}
      <rect
        x={x}
        y={y + bodyTopOffset}
        width={width}
        height={Math.max(bodyHeight, 1)}
        fill={color}
        opacity={0.2}
        filter="blur(4px)"
      />
    </g>
  );
};

export default function StockChart({ data }: StockChartProps) {
  const { theme } = useTheme();

  // Prepare data for the chart
  const processedData = data.map((d) => ({
    ...d,
    range: [d.low, d.high] as [number, number], // For the candle range
  }));

  // Calculate domain for Y axis to zoom in
  const minLow = Math.min(...data.map((d) => d.low));
  const maxHigh = Math.max(...data.map((d) => d.high));
  const padding = (maxHigh - minLow) * 0.1;

  if (theme === "ikeda") {
    return (
      <div className="w-full h-[500px] relative border border-white bg-black">
        {/* Data Noise Overlay */}
        <div className="absolute top-2 right-2 flex flex-col items-end pointer-events-none z-10">
           {Array.from({ length: 5 }).map((_, i) => (
             <div key={i} className="text-[9px] font-mono text-white tracking-widest leading-tight">
               {Math.random().toString(36).substring(7).toUpperCase()}
             </div>
           ))}
        </div>

        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={processedData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="1 1"
              stroke="#ffffff"
              vertical={true}
              horizontal={true}
              opacity={0.2}
            />
            <XAxis
              dataKey="date"
              tickFormatter={(date) => format(new Date(date), "MM.dd")}
              stroke="#ffffff"
              tick={{ fill: "#ffffff", fontSize: 9, fontFamily: "monospace", letterSpacing: "2px" }}
              minTickGap={50}
              axisLine={{ stroke: "#ffffff", strokeWidth: 1 }}
              tickLine={{ stroke: "#ffffff", strokeWidth: 1 }}
              dy={10}
            />
            <YAxis
              domain={[minLow - padding, maxHigh + padding]}
              stroke="#ffffff"
              tick={{ fill: "#ffffff", fontSize: 9, fontFamily: "monospace", letterSpacing: "2px" }}
              tickFormatter={(val) => val.toFixed(0)}
              axisLine={{ stroke: "#ffffff", strokeWidth: 1 }}
              tickLine={{ stroke: "#ffffff", strokeWidth: 1 }}
              orientation="right"
              dx={10}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#ffffff", strokeWidth: 1 }} />
            
            {/* Volume Bar */}
            <Bar
              dataKey="volume"
              yAxisId="volumeAxis"
              fill="#ffffff"
              opacity={0.1}
              barSize={2}
            />
            
            <YAxis
              yAxisId="volumeAxis"
              orientation="left"
              show={false}
              domain={[0, Math.max(...data.map(d => d.volume)) * 5]}
            />

            {/* Candlesticks */}
            <Bar
              dataKey="range"
              shape={<Candle />}
              barSize={3}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (theme === "comic") {
    return (
      <div className="w-full h-[500px] relative group bg-white border-4 border-black rounded-xl p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="absolute top-0 left-0 w-full h-full bg-halftone opacity-10 pointer-events-none" />
        <h3 className="absolute top-4 left-4 font-comic text-2xl text-black bg-comic-yellow px-3 py-1 border-2 border-black rotate-[-1deg] z-10 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          MARKET MOVES!
        </h3>
        
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={processedData} margin={{ top: 40, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="0"
              stroke="#000"
              vertical={false}
              opacity={0.1}
              strokeWidth={2}
            />
            <XAxis
              dataKey="date"
              tickFormatter={(date) => format(new Date(date), "MM/dd")}
              stroke="#000"
              tick={{ fill: "#000", fontSize: 12, fontFamily: "Comic Neue", fontWeight: "bold" }}
              minTickGap={30}
              axisLine={{ stroke: "#000", strokeWidth: 3 }}
              tickLine={{ stroke: "#000", strokeWidth: 2 }}
              dy={10}
            />
            <YAxis
              domain={[minLow - padding, maxHigh + padding]}
              stroke="#000"
              tick={{ fill: "#000", fontSize: 12, fontFamily: "Comic Neue", fontWeight: "bold" }}
              tickFormatter={(val) => val.toFixed(0)}
              axisLine={{ stroke: "#000", strokeWidth: 3 }}
              tickLine={{ stroke: "#000", strokeWidth: 2 }}
              orientation="right"
              dx={5}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#000", strokeWidth: 2, strokeDasharray: "5 5" }} />
            
            {/* Volume Bar */}
            <Bar
              dataKey="volume"
              yAxisId="volumeAxis"
              fill="#e5e7eb"
              stroke="#000"
              strokeWidth={1}
              barSize={20}
              radius={[4, 4, 0, 0]}
            />
            
            <YAxis
              yAxisId="volumeAxis"
              orientation="left"
              show={false}
              domain={[0, Math.max(...data.map(d => d.volume)) * 4]}
            />

            {/* Candlesticks */}
            <Bar
              dataKey="range"
              shape={<Candle />}
              barSize={14}
              isAnimationActive={true}
              animationDuration={1000}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (theme === "cyberpunk") {
    return (
      <div className="w-full h-[500px] relative group">
        {/* Grid Background Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
        
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={processedData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#00f3ff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="2 2"
              stroke="#1a1a1a"
              vertical={true}
              horizontal={true}
              opacity={0.5}
            />
            <XAxis
              dataKey="date"
              tickFormatter={(date) => format(new Date(date), "MM.dd")}
              stroke="#333"
              tick={{ fill: "#555", fontSize: 10, fontFamily: "Share Tech Mono" }}
              minTickGap={30}
              axisLine={false}
              tickLine={{ stroke: "#333" }}
              dy={10}
            />
            <YAxis
              domain={[minLow - padding, maxHigh + padding]}
              stroke="#333"
              tick={{ fill: "#00f3ff", fontSize: 10, fontFamily: "Share Tech Mono", opacity: 0.7 }}
              tickFormatter={(val) => val.toFixed(0)}
              axisLine={false}
              tickLine={false}
              orientation="right"
              dx={5}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#00f3ff", strokeWidth: 1, strokeDasharray: "4 4", opacity: 0.5 }} />
            
            {/* Volume Bar */}
            <Bar
              dataKey="volume"
              yAxisId="volumeAxis"
              fill="url(#volumeGradient)"
              barSize={20}
            />
            
            <YAxis
              yAxisId="volumeAxis"
              orientation="left"
              show={false}
              domain={[0, Math.max(...data.map(d => d.volume)) * 4]}
            />

            {/* Candlesticks */}
            <Bar
              dataKey="range"
              shape={<Candle />}
              barSize={10}
              isAnimationActive={true}
              animationDuration={1000}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    );
  }

  // Default Theme Chart
  return (
    <div className="w-full h-[500px] relative group">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={processedData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="volumeGradientDefault" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3f3f46" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3f3f46" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#27272a"
            vertical={false}
            opacity={0.5}
          />
          <XAxis
            dataKey="date"
            tickFormatter={(date) => format(new Date(date), "MMM dd")}
            stroke="#52525b"
            tick={{ fill: "#71717a", fontSize: 11, fontFamily: "monospace" }}
            minTickGap={30}
            axisLine={false}
            tickLine={false}
            dy={10}
          />
          <YAxis
            domain={[minLow - padding, maxHigh + padding]}
            stroke="#52525b"
            tick={{ fill: "#71717a", fontSize: 11, fontFamily: "monospace" }}
            tickFormatter={(val) => val.toFixed(0)}
            axisLine={false}
            tickLine={false}
            orientation="right"
            dx={5}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#52525b", strokeWidth: 1, strokeDasharray: "4 4" }} />
          
          {/* Volume Bar (Background) */}
          <Bar
            dataKey="volume"
            yAxisId="volumeAxis"
            fill="url(#volumeGradientDefault)"
            barSize={20}
            radius={[4, 4, 0, 0]}
          />
          
          {/* Invisible Y Axis for Volume to scale it down */}
          <YAxis
            yAxisId="volumeAxis"
            orientation="left"
            show={false}
            domain={[0, Math.max(...data.map(d => d.volume)) * 4]} // Push volume down
          />

          {/* Candlesticks */}
          <Bar
            dataKey="range"
            shape={<Candle />}
            barSize={12}
            isAnimationActive={true}
            animationDuration={1000}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
