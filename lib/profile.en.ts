import type { ProfileQuestion, StyleInfo, TraderStyle } from "./profile";

export const STYLES_EN: Record<TraderStyle, StyleInfo> = {
  scalping: {
    id: "scalping",
    name: "Scalping",
    tagline: "Many trades, seconds or minutes",
    horizon: "Seconds to minutes",
    screenTime: "3–6 h a day, highly focused",
    stress: "Very high",
    capital: "Requires very low commissions and fast execution",
    description:
      "Aims to capture small moves many times a day. It depends on execution, the spread and discipline more than on analysis.",
    watchOut:
      "It is the style with the highest dropout rate and where commissions can eat any edge. It is not recommended for beginners.",
    lessons: ["costes", "estilos", "stop-loss"],
    plan: [
      { week: "Week 1", focus: "Understand costs", tasks: ["Calculate how much you pay per trade", "Simulate 20 trades without real money", "Measure how much the spread takes"] },
      { week: "Week 2", focus: "Reading flow", tasks: ["Study volume and spread on 1m", "Identify 10 false breakouts", "Note what made you doubt"] },
      { week: "Week 3", focus: "Process", tasks: ["Define entry and exit rules", "Set a maximum number of trades per day", "Log every trade in a journal"] },
      { week: "Week 4", focus: "Review", tasks: ["Calculate your expectancy", "Compare results with and without commissions", "Decide whether the style fits you"] },
    ],
    accent: "#ff5c6c",
  },
  day: {
    id: "day",
    name: "Day trading",
    tagline: "You open and close on the same day",
    horizon: "Minutes to hours",
    screenTime: "2–4 h a day",
    stress: "High",
    capital: "Needs margin for intraday volatility",
    description:
      "Trades within the session and closes before the end so you do not sleep with open risk. It requires routine and clear schedules.",
    watchOut:
      "Intraday noise generates many false signals. Without a written plan, it is easy to overtrade.",
    lessons: ["estilos", "temporalidades", "soporte-resistencia"],
    plan: [
      { week: "Week 1", focus: "Basics", tasks: ["Pick a single timeframe", "Mark support and resistance over 10 sessions", "Observe without trading"] },
      { week: "Week 2", focus: "Structure", tasks: ["Identify trend and range", "Note 10 breakouts and their outcome", "Measure daily ATR"] },
      { week: "Week 3", focus: "Plan", tasks: ["Write down entry, stop and target", "Set a maximum of 2 trades per day", "Test in the lab replay"] },
      { week: "Week 4", focus: "Metrics", tasks: ["Calculate win rate and average R", "Review the 3 worst trades", "Adjust one variable only"] },
    ],
    accent: "#f0b429",
  },
  swing: {
    id: "swing",
    name: "Swing trading",
    tagline: "Days or weeks, without living glued to the chart",
    horizon: "Days to weeks",
    screenTime: "30–60 min a day",
    stress: "Medium",
    capital: "Compatible with a small account",
    description:
      "Seeks moves lasting several days. It is analysed on the daily or 4h chart and can be combined with a job. It is the most reasonable entry point for most people.",
    watchOut:
      "Opening gaps and news can jump over the stop. You have to accept overnight risk.",
    lessons: ["tendencia", "medias-moviles", "ratio-riesgo-beneficio"],
    plan: [
      { week: "Week 1", focus: "Structure", tasks: ["Analyse 5 assets on the daily chart", "Mark trend, support and resistance", "Pick one and follow it"] },
      { week: "Week 2", focus: "Entries", tasks: ["Define what a valid pullback is", "Study 10 breakouts with volume", "Note the context of each one"] },
      { week: "Week 3", focus: "Risk", tasks: ["Calculate position size", "Set stops by ATR", "Simulate 5 complete trades"] },
      { week: "Week 4", focus: "Journal", tasks: ["Log every decision", "Compare plan vs. execution", "Write your 3 personal rules"] },
    ],
    accent: "#2fd47c",
  },
  position: {
    id: "position",
    name: "Position trading / DCA",
    tagline: "Months or years, with little noise",
    horizon: "Months to years",
    screenTime: "15 min a week",
    stress: "Low",
    capital: "Suitable to start with little",
    description:
      "Prioritises the long-term trend and periodic purchases. Fewer decisions, lower costs and more reliance on patience.",
    watchOut:
      "It requires tolerating large drawdowns without selling in panic. Patience is the strategy.",
    lessons: ["que-es-invertir", "expectativas-realistas", "costes"],
    plan: [
      { week: "Week 1", focus: "Expectations", tasks: ["Define your real horizon", "Calculate how much you can contribute per month", "Read about historical drawdowns"] },
      { week: "Week 2", focus: "Strategy", tasks: ["Choose 2–3 diversified assets", "Define a periodic contribution", "Avoid looking at price daily"] },
      { week: "Week 3", focus: "Custody", tasks: ["Review where you keep your assets", "Check annual fees", "Set up a simple record"] },
      { week: "Week 4", focus: "Review", tasks: ["Review the allocation once", "Write your plan for 30% drawdowns", "Do not change anything because of one news story"] },
    ],
    accent: "#5aa9ff",
  },
};

export const PROFILE_QUESTIONS_EN: ProfileQuestion[] = [
  {
    id: "tiempo",
    question: "How much real time can you dedicate to the market each day?",
    options: [
      { label: "Less than 30 minutes", scores: { position: 3, swing: 1 } },
      { label: "Between 30 minutes and 2 hours", scores: { swing: 3, position: 1 } },
      { label: "The whole market session", scores: { day: 3, swing: 1 } },
      { label: "I can stay glued to the screen for many hours", scores: { scalping: 3, day: 1 } },
    ],
  },
  {
    id: "estres",
    question: "How do you handle seeing your account in the red for hours?",
    options: [
      { label: "It makes me very nervous", scores: { position: 3, swing: 1 } },
      { label: "I can handle it if I have a plan", scores: { swing: 3, day: 1 } },
      { label: "It motivates me, but I need to close the day calm", scores: { day: 3 } },
      { label: "Adrenaline does not affect me", scores: { scalping: 3 } },
    ],
  },
  {
    id: "frecuencia",
    question: "How often would you like to make decisions?",
    options: [
      { label: "Once a month or less", scores: { position: 3 } },
      { label: "A few times a week", scores: { swing: 3, position: 1 } },
      { label: "Several times a day", scores: { day: 3 } },
      { label: "Dozens of times a day", scores: { scalping: 3 } },
    ],
  },
  {
    id: "capital",
    question: "What part of your savings are you going to dedicate to this?",
    options: [
      { label: "A small amount I can afford to lose", scores: { position: 2, swing: 2 } },
      { label: "A moderate part, with a separate cushion", scores: { swing: 3 } },
      { label: "Enough capital to trade actively", scores: { day: 2, swing: 1 } },
      { label: "I don't know yet; I want to learn first", scores: { position: 3 } },
    ],
  },
  {
    id: "motivacion",
    question: "What attracts you most about learning trading?",
    options: [
      { label: "Understanding and growing my savings calmly", scores: { position: 3 } },
      { label: "Taking advantage of moves lasting several days", scores: { swing: 3 } },
      { label: "Trading with a method during the session", scores: { day: 3 } },
      { label: "The intensity and speed of the market", scores: { scalping: 3 } },
    ],
  },
];
