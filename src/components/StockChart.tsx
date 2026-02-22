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
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const isUp = data.close >= data.open;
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
  const { x, y, width, height, low, high, open, close } = props;
  const isUp = close >= open;
  const color = isUp ? "#34d399" : "#fb7185"; // emerald-400 : rose-400
  const bodyTop = isUp ? close : open;
  const bodyBottom = isUp ? open : close;
  
  // Calculate pixel positions for high/low wicks
  // Recharts passes scaled values, but we need to be careful. 
  // Actually, Recharts 'y' is the top of the bar, 'height' is the height.
  // But for a custom shape in a Bar chart or Composed chart, it's tricky to get exact wick coords without scale.
  // A better approach for Candles in Recharts is using the 'ErrorBar' or composed shapes, 
  // OR just drawing SVG lines if we have the scale.
  
  // Alternative: Use two bars? No.
  // Let's stick to a simplified approach:
  // We will use a ComposedChart.
  // The "Bar" will represent the Body (Open-Close).
  // We need a way to draw the Wicks (High-Low).
  // We can use 'ErrorBar' but it's finicky.
  // Let's try a custom shape that draws the whole candle.
  
  // However, props.y and props.height in a Bar chart correspond to the value passed to dataKey.
  // If we pass [min, max] to dataKey, it's a range bar.
  // Recharts doesn't natively support Candlestick easily without a library wrapper or custom SVG.
  // Let's use the Custom Shape approach with the YAxis scale.
  
  // Wait, Recharts doesn't pass the scale function to the shape prop directly easily.
  // A common hack is to use a Bar for the body and ErrorBar for wicks, or just SVG paths.
  
  // Let's try a standard trick: 
  // 1. Bar for the range between Open and Close.
  // 2. ErrorBar for High/Low? No, ErrorBar is symmetric.
  
  // Better plan:
  // Use a ComposedChart.
  // Series 1: Bar (Range: [Min(Open, Close), Max(Open, Close)]) - This is the Body.
  // Series 2: Line? No.
  
  // Actually, let's just use a custom shape on a Bar that covers the whole range [Low, High]
  // and draws the body inside it? No, that messes up the scale.
  
  // Let's use the "Bar with custom shape" method where we pass all OHLC data to the shape.
  // We need to know the Y-scale.
  
  // SIMPLER VISUALIZATION FOR "EYE-CATCHING":
  // A beautiful Area Chart with a gradient is often more "eye-catching" than a raw candlestick for general audiences,
  // but "OHLC" was requested.
  // Let's do a Candlestick chart properly.
  
  // To do Candlestick in Recharts:
  // We need to calculate the coordinates.
  // Let's assume we use a Bar chart where the bar represents the High-Low range (invisible?) 
  // and we draw the candle on top?
  
  // Actually, there is a simpler way.
  // We can use `recharts` <Bar dataKey="high" /> ... this is getting complicated.
  // Let's use a standard library pattern:
  // We will use a ComposedChart.
  // We will use a <Bar> for the body. The dataKey will be an array [min, max].
  // We will use <ErrorBar> for wicks? No.
  
  // Let's go with a custom shape.
  // The Bar will accept `dataKey` as the `high` value to set the top, but that's wrong.
  
  // Okay, let's look at how to do it robustly.
  // We will use a <Bar> with `dataKey="range"` where range is `[low, high]`.
  // Inside the custom shape, we will draw the wicks and the body.
  // BUT, we need `open` and `close` in the shape props.
  // We can pass them in the data payload.
  
  const { payload, yAxis } = props; // yAxis scale might not be available directly in all versions.
  
  // Let's try a different visual:
  // A "Hollow Candle" effect using SVG.
  // We will use a Bar chart where the bar is the full Low-High range, but invisible (opacity 0).
  // Then we render a custom shape that draws the wick and body.
  
  // Props received by custom shape in Bar:
  // x, y, width, height (of the bar defined by dataKey).
  // If dataKey is [low, high], then y is top (high), height is (high-low).
  
  // So:
  // 1. Prepare data: add `range: [low, high]` to each data point.
  // 2. Bar dataKey="range".
  // 3. Shape draws the wick (center line) and body (rect).
  
  // Coordinates:
  // y is the top pixel (High).
  // height is the pixel height (High - Low).
  // bottom pixel is y + height (Low).
  
  // We need pixel positions for Open and Close.
  // Since we don't have the scale function easily, we can estimate relative position?
  // No, that's inaccurate.
  
  // Trick:
  // We can't easily get the scale in the shape.
  // HOWEVER, we can calculate the ratio.
  // pixel_per_unit = height / (high - low)
  // open_offset = (high - open) * pixel_per_unit
  // close_offset = (high - close) * pixel_per_unit
  
  // This works perfectly!
  
  const pixelHeight = height;
  const valueRange = high - low;
  if (valueRange === 0) return null;
  
  const pixelsPerUnit = pixelHeight / valueRange;
  
  const openOffset = (high - open) * pixelsPerUnit;
  const closeOffset = (high - close) * pixelsPerUnit;
  
  const bodyTopOffset = Math.min(openOffset, closeOffset);
  const bodyHeight = Math.abs(openOffset - closeOffset);
  const bodyBottomOffset = bodyTopOffset + bodyHeight;
  
  // Wick is a line from 0 to pixelHeight in the center.
  // Body is a rect from bodyTopOffset to bodyBottomOffset.
  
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
  // Prepare data for the chart
  const processedData = data.map((d) => ({
    ...d,
    range: [d.low, d.high] as [number, number], // For the candle range
  }));

  // Calculate domain for Y axis to zoom in
  const minLow = Math.min(...data.map((d) => d.low));
  const maxHigh = Math.max(...data.map((d) => d.high));
  const padding = (maxHigh - minLow) * 0.1;

  return (
    <div className="w-full h-[500px] relative group">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={processedData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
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
            fill="url(#volumeGradient)"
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
