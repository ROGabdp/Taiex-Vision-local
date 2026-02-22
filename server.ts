import express from "express";
import path from "node:path";
import { existsSync } from "node:fs";
import { createServer as createViteServer } from "vite";
import yahooFinance from "yahoo-finance2";

type TaiexPeriod = "1w" | "1mo" | "3mo" | "6mo" | "1y" | "ytd";
type TaiexInterval = "1d" | "1wk" | "1mo";

const PERIODS: TaiexPeriod[] = ["1w", "1mo", "3mo", "6mo", "1y", "ytd"];
const INTERVALS: TaiexInterval[] = ["1d", "1wk", "1mo"];

function toStartDate(period: TaiexPeriod): Date {
  const now = new Date();
  const start = new Date(now);

  switch (period) {
    case "1w":
      start.setDate(now.getDate() - 7);
      return start;
    case "1mo":
      start.setMonth(now.getMonth() - 1);
      return start;
    case "3mo":
      start.setMonth(now.getMonth() - 3);
      return start;
    case "6mo":
      start.setMonth(now.getMonth() - 6);
      return start;
    case "1y":
      start.setFullYear(now.getFullYear() - 1);
      return start;
    case "ytd":
      return new Date(now.getFullYear(), 0, 1);
  }
}

function parsePeriod(value: string | undefined): TaiexPeriod {
  return PERIODS.includes(value as TaiexPeriod) ? (value as TaiexPeriod) : "3mo";
}

function parseInterval(value: string | undefined): TaiexInterval {
  return INTERVALS.includes(value as TaiexInterval) ? (value as TaiexInterval) : "1d";
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT ?? 3000);
  const symbol = process.env.TAIEX_SYMBOL ?? "^TWII";

  app.get("/api/taiex", async (req, res) => {
    try {
      const period = parsePeriod(req.query.period as string | undefined);
      const interval = parseInterval(req.query.interval as string | undefined);
      const period1 = toStartDate(period);

      const history = (await yahooFinance.historical(symbol, { period1, interval })) as Array<any>;
      const validHistory = history.filter(
        (d) => d.open !== null && d.close !== null && d.high !== null && d.low !== null,
      );

      const quote = await yahooFinance.quote(symbol);

      res.json({
        history: validHistory,
        quote,
        symbol,
      });
    } catch (error) {
      console.error("Failed to fetch Yahoo Finance data:", error);

      const mockHistory = Array.from({ length: 90 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (90 - i));
        const basePrice = 22000 + Math.sin(i * 0.1) * 1000 + Math.random() * 500;

        return {
          date: date.toISOString(),
          open: basePrice,
          high: basePrice + Math.random() * 200,
          low: basePrice - Math.random() * 200,
          close: basePrice + (Math.random() - 0.5) * 300,
          volume: 200000000 + Math.random() * 100000000,
        };
      });

      const last = mockHistory[mockHistory.length - 1];
      const prev = mockHistory[mockHistory.length - 2] ?? last;

      res.json({
        history: mockHistory,
        quote: {
          regularMarketPrice: last.close,
          regularMarketPreviousClose: prev.close,
          regularMarketVolume: last.volume,
          regularMarketDayHigh: last.high,
          regularMarketDayLow: last.low,
        },
        symbol,
        isMock: true,
      });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), "dist");
    app.use(express.static(distPath));

    app.get("*", (_req, res) => {
      const indexPath = path.join(distPath, "index.html");
      if (!existsSync(indexPath)) {
        res.status(500).send("dist/index.html not found. Run `npm run build` first.");
        return;
      }
      res.sendFile(indexPath);
    });
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error("Server bootstrap failed:", err);
  process.exit(1);
});

