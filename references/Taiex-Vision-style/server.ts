import express from "express";
import { createServer as createViteServer } from "vite";
import yahooFinance from "yahoo-finance2";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API Route for Taiex Data
  app.get("/api/taiex", async (req, res) => {
    try {
      const period = (req.query.period as string) || "1mo"; // 1d, 5d, 1mo, 3mo, 6mo, 1y, 2y, 5y, 10y, ytd, max
      const interval = (req.query.interval as string) || "1d"; // 1m, 2m, 5m, 15m, 30m, 60m, 90m, 1h, 1d, 5d, 1wk, 1mo, 3mo

      // ^TWII is the symbol for Taiwan Weighted Index
      const queryOptions = { period1: "2024-01-01", interval: interval as any }; // Default fallback
      
      // Calculate start date based on period for better control if needed, 
      // but yahoo-finance2 'period1' can be a date string. 
      // Actually query() takes 'period1' (start) and 'period2' (end), OR 'period' (range).
      // Let's use historical() which is more robust for OHLC.
      
      // Map simple periods to start dates if we want precise control, 
      // or just use the library's query options.
      // Let's use `historical` with a calculated start date for simplicity and robustness.
      
      const now = new Date();
      let startDate = new Date();
      
      switch(period) {
        case '1w': startDate.setDate(now.getDate() - 7); break;
        case '1mo': startDate.setMonth(now.getMonth() - 1); break;
        case '3mo': startDate.setMonth(now.getMonth() - 3); break;
        case '6mo': startDate.setMonth(now.getMonth() - 6); break;
        case '1y': startDate.setFullYear(now.getFullYear() - 1); break;
        case 'ytd': startDate = new Date(now.getFullYear(), 0, 1); break;
        default: startDate.setMonth(now.getMonth() - 3); // Default 3 months
      }

      const result: any[] = await yahooFinance.historical("^TWII", {
        period1: startDate,
        interval: interval as any, 
      });

      // Filter out any null values
      const validResult = result.filter(d => d.open !== null && d.close !== null && d.high !== null && d.low !== null);

      // Also get current quote for the header
      const quote = await yahooFinance.quote("^TWII");

      res.json({
        history: validResult,
        quote: quote
      });
    } catch (error) {
      console.error("Error fetching Taiex data:", error);
      
      // Fallback Mock Data for Demo purposes if API fails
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
          volume: 200000000 + Math.random() * 100000000
        };
      });
      
      const mockQuote = {
        regularMarketPrice: mockHistory[mockHistory.length - 1].close,
        regularMarketPreviousClose: mockHistory[mockHistory.length - 2].close,
        regularMarketVolume: mockHistory[mockHistory.length - 1].volume,
        regularMarketDayHigh: mockHistory[mockHistory.length - 1].high,
        regularMarketDayLow: mockHistory[mockHistory.length - 1].low,
      };

      res.json({
        history: mockHistory,
        quote: mockQuote,
        isMock: true
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static file serving would go here
    app.use(express.static('dist'));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
