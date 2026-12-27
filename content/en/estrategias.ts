import type {
  Strategy,
  StrategyFamily,
  StrategyDifficulty,
} from "../estrategias";

export const STRATEGY_FAMILIES_EN: {
  id: StrategyFamily | "todas";
  label: string;
}[] = [
  { id: "todas", label: "All" },
  { id: "tendencia", label: "Trend" },
  { id: "ruptura", label: "Breakout" },
  { id: "reversion", label: "Reversion" },
  { id: "rango", label: "Range" },
  { id: "pasiva", label: "Passive" },
  { id: "cripto", label: "Crypto" },
];

export const STRATEGY_DIFFICULTIES_EN: {
  id: StrategyDifficulty | "todas";
  label: string;
}[] = [
  { id: "todas", label: "All" },
  { id: "principiante", label: "Beginner" },
  { id: "intermedio", label: "Intermediate" },
  { id: "avanzado", label: "Advanced" },
];

export const STRATEGIES_EN: Strategy[] = [
  {
    slug: "cruce-de-medias",
    name: "Moving average crossover",
    family: "tendencia",
    familyLabel: "Trend",
    horizon: "Swing / position",
    difficulty: "principiante",
    tagline: "Two moving averages cross to detect a shift in momentum.",
    summary:
      "When the fast average crosses above the slow one, recent momentum improves. It is simple, but it arrives late and struggles in ranges.",
    context: [
      "Markets with sustained trends.",
      "Liquid assets and higher timeframes (daily or 4-hour).",
      "When you can tolerate entering and exiting late.",
    ],
    avoid: [
      "Sideways ranges: crossovers multiply and so do commissions.",
      "Minute timeframes without experience.",
      "Optimising periods until the past looks perfect.",
    ],
    entry: [
      "The 20-period average crosses above the 50-period average.",
      "Price closes above both averages.",
      "Volume above average, if available.",
    ],
    stop: "Below the last relevant low or at 1.5–2 ATR.",
    exit: [
      "Reverse crossover of the averages.",
      "Stop or trailing stop.",
      "Minimum target of 2R.",
    ],
    size: "1% of capital per trade. Size is calculated from the stop.",
    risk: {
      winRate: "35–45%",
      rr: "1:2 – 1:3",
      drawdown: "15–25%",
      costs: "Moderate: few trades on the daily chart.",
    },
    mistakes: [
      "Changing periods so the last year looks better.",
      "Trading every crossover inside a range.",
      "Entering without a stop because 'the average protects'.",
      "Ignoring costs.",
    ],
    chart: {
      dataset: "btc-1d",
      from: 500,
      to: 700,
      overlays: [
        { type: "sma", period: 20, color: "#f0b429" },
        { type: "sma", period: 50, color: "#5aa9ff" },
      ],
      showVolume: true,
      caption:
        "Daily BTC with SMA 20 (amber) and SMA 50 (blue). The crossover describes the shift in momentum, not the top or the bottom.",
    },
    related: ["medias-moviles", "tendencia", "backtesting"],
    backtest: { strategy: "sma", dataset: "btc-1d", label: "SMA 20/50 crossover" },
    quiz: {
      question: "In which context does a moving average crossover fail most?",
      options: [
        "In a strong trend",
        "In a sideways range",
        "In an asset with high liquidity",
        "On a daily timeframe",
      ],
      correct: 1,
      explanation:
        "In a range, the averages cross again and again and each crossover generates a trade with costs. Context is what decides.",
      wrong: [
        "In a strong trend it can work, even if it arrives late.",
        "",
        "Liquidity helps execution, not whether the signal works.",
        "The daily chart is a valid timeframe; the problem is the context.",
      ],
    },
    accent: "#f0b429",
  },
  {
    slug: "pullback-media",
    name: "Pullback to the moving average",
    family: "tendencia",
    familyLabel: "Trend",
    horizon: "Swing",
    difficulty: "intermedio",
    tagline: "Buy the retracement, not the breakout.",
    summary:
      "In a trend, price usually returns to the average before continuing. A pullback seeks a better entry and a closer risk.",
    context: [
      "Clear uptrend, with price above the SMA 50.",
      "Retracement to the SMA 20 on declining volume.",
      "Confirmation: close back above the average.",
    ],
    avoid: [
      "Exhausted trends or trends without structure.",
      "Vertical drops: the pullback may be the start of a trend change.",
      "Averages that are too short and stick to price.",
    ],
    entry: [
      "Price above the SMA 50.",
      "Retracement to the SMA 20.",
      "Close back above the SMA 20 or a rejection candle.",
    ],
    stop: "Below the pullback low or the SMA 50.",
    exit: [
      "Target of 2R.",
      "Trailing if the trend continues.",
      "Exit if price loses the SMA 50.",
    ],
    size: "1% of capital. A closer stop allows more size, not more risk.",
    risk: {
      winRate: "40–50%",
      rr: "1:2",
      drawdown: "10–20%",
      costs: "Moderate.",
    },
    mistakes: [
      "Buying any touch of the average.",
      "Not waiting for confirmation.",
      "Setting the stop too tight.",
      "Averaging down when the pullback fails.",
    ],
    chart: {
      dataset: "btc-1d",
      from: 560,
      to: 700,
      overlays: [
        { type: "sma", period: 20, color: "#f0b429" },
        { type: "sma", period: 50, color: "#5aa9ff" },
      ],
      showVolume: true,
      caption:
        "Daily BTC. The trend leans on the SMA 50 while pullbacks reach the SMA 20.",
    },
    related: ["medias-moviles", "tendencia", "soporte-resistencia"],
    backtest: { strategy: "pullback", dataset: "btc-1d", label: "SMA 20 pullback" },
    quiz: {
      question: "What makes a pullback valid?",
      options: [
        "Price touching the average",
        "The trend remains intact and there is confirmation",
        "RSI being high",
        "Volume disappearing",
      ],
      correct: 1,
      explanation:
        "Touching the average is not a signal by itself. The trend must remain intact and price must show confirmation of turning back up.",
      wrong: [
        "Touching the average does not guarantee the retracement is over.",
        "",
        "A high RSI does not confirm a pullback; it can indicate strength or exhaustion.",
        "Low volume can accompany the retracement, but it does not confirm the entry.",
      ],
    },
    accent: "#34d399",
  },
  {
    slug: "ruptura-donchian",
    name: "Donchian breakout",
    family: "ruptura",
    familyLabel: "Breakout",
    horizon: "Swing",
    difficulty: "intermedio",
    tagline: "Price leaves the range and you follow the breakout.",
    summary:
      "Donchian buys when price exceeds the N-period high and sells when it loses the M-period low. It is the basis of many trend systems.",
    context: [
      "Ranges or compressions that precede a move.",
      "Volume above average on the breakout.",
      "Trends that are starting or resuming.",
    ],
    avoid: [
      "Very narrow ranges with false breakouts.",
      "Illiquid markets.",
      "Chasing an already extended candle.",
    ],
    entry: [
      "Close above the 20-period high.",
      "Volume above average.",
      "Confirmation with a close, not just a wick.",
    ],
    stop: "10-period low or 2 ATR.",
    exit: [
      "10-period low.",
      "Trailing stop.",
      "Target of 2–3R.",
    ],
    size: "1% of capital.",
    risk: {
      winRate: "30–40%",
      rr: "1:2 – 1:3",
      drawdown: "15–25%",
      costs: "Medium: more trades than a slow crossover.",
    },
    mistakes: [
      "Buying the wick instead of the close.",
      "Not filtering by volume.",
      "Not accepting that there will be fakeouts.",
      "Moving the stop when the breakout fails.",
    ],
    chart: {
      dataset: "btc-1d",
      from: 560,
      to: 700,
      priceLines: [61825, 87396],
      showVolume: true,
      caption:
        "Daily BTC with two reference zones. The breakout is confirmed by a close and volume, not by a wick.",
    },
    related: ["patrones", "soporte-resistencia", "tendencia"],
    backtest: {
      strategy: "donchian",
      dataset: "btc-1d",
      label: "Donchian 20/10",
    },
    quiz: {
      question: "What distinguishes a breakout from a fakeout?",
      options: [
        "A green candle",
        "A close outside the level with volume",
        "A high RSI",
        "A social media post",
      ],
      correct: 1,
      explanation:
        "The breakout is confirmed by a close outside the level and participation. Without volume, it may be a trap.",
      wrong: [
        "An isolated candle confirms nothing.",
        "",
        "RSI can be high in a healthy trend or in exhaustion.",
        "News does not replace structure or volume.",
      ],
    },
    accent: "#5aa9ff",
  },
  {
    slug: "ruptura-patron-volumen",
    name: "Pattern breakout with volume",
    family: "ruptura",
    familyLabel: "Breakout",
    horizon: "Swing",
    difficulty: "intermedio",
    tagline: "Patterns that resolve with participation.",
    summary:
      "Head and shoulders, triangles and flags describe compression or exhaustion. The breakout with volume is the signal; the pattern is just the map.",
    context: [
      "Clear pattern with at least two touches.",
      "Rising volume on the breakout.",
      "Defined prior trend.",
    ],
    avoid: [
      "Patterns forced with imagination.",
      "Breakouts without volume.",
      "Patterns on very low timeframes.",
    ],
    entry: [
      "Close outside the pattern.",
      "Volume above the 20-period average.",
      "Optional retest of the broken level.",
    ],
    stop: "Inside the pattern, on the other side of the broken level.",
    exit: [
      "Measured target: the height of the pattern.",
      "Trailing stop.",
      "Minimum of 2R.",
    ],
    size: "1% of capital.",
    risk: {
      winRate: "35–45%",
      rr: "1:2",
      drawdown: "15–25%",
      costs: "Medium.",
    },
    mistakes: [
      "Anticipating the breakout before the close.",
      "Ignoring volume.",
      "Not defining the measured target.",
      "Turning a failed pattern into a long-term thesis.",
    ],
    chart: {
      dataset: "btc-1d",
      from: 600,
      to: 700,
      pattern: "hch",
      overlays: [{ type: "sma", period: 50, color: "#5aa9ff" }],
      showVolume: true,
      caption:
        "Head-and-shoulders schematic and real context. The neckline and volume are the reference, not the drawing.",
    },
    related: ["patrones", "tendencia", "soporte-resistencia"],
    backtest: {
      strategy: "donchian",
      dataset: "btc-1d",
      label: "Donchian breakout (approximation)",
    },
    quiz: {
      question: "What confirms the breakout of a pattern?",
      options: [
        "The pattern itself",
        "A close outside the level and volume",
        "A wick piercing it",
        "A low RSI",
      ],
      correct: 1,
      explanation:
        "The pattern describes tension; the confirmation is the close outside the level with participation.",
      wrong: [
        "A pattern without confirmation is just a drawing.",
        "",
        "A wick can be a rejection, not a breakout.",
        "RSI does not confirm a pattern breakout.",
      ],
    },
    accent: "#a78bfa",
  },
  {
    slug: "reversion-rsi-bollinger",
    name: "Reversion with RSI/Bollinger",
    family: "reversion",
    familyLabel: "Reversion",
    horizon: "Swing",
    difficulty: "intermedio",
    tagline: "Buy the excess, not the trend.",
    summary:
      "In a range, extremes in RSI or the bands can offer bounces. In a trend, they tend to be continuation signals.",
    context: [
      "Sideways range with clear extremes.",
      "RSI below 30 or price at the lower band.",
      "Reversal confirmation before entering.",
    ],
    avoid: [
      "Strong trends: oversold conditions can last for weeks.",
      "Illiquid assets.",
      "Averaging down when price keeps falling.",
    ],
    entry: [
      "RSI crosses 30 upward or price moves back inside the band.",
      "Confirmation candle.",
      "Range context, not trend context.",
    ],
    stop: "Below the range low or the last swing.",
    exit: [
      "Middle of the bands or RSI 50–70.",
      "Target of 1–1.5R.",
      "Close if the range breaks.",
    ],
    size: "0.5–1% of capital.",
    risk: {
      winRate: "50–60%",
      rr: "1:1 – 1:1.5",
      drawdown: "10–20%",
      costs: "High: many trades and commissions.",
    },
    mistakes: [
      "Using it in a strong trend.",
      "Buying without confirmation.",
      "Not accepting that the bounce can fail.",
      "Increasing size to make up for losses.",
    ],
    chart: {
      dataset: "btc-1d",
      from: 580,
      to: 700,
      showRsi: true,
      showBollinger: true,
      caption:
        "Daily BTC with RSI and Bollinger Bands. In a trend, oversold can be a pause, not a reversal.",
    },
    related: ["rsi", "macd-bollinger", "soporte-resistencia"],
    backtest: { strategy: "rsi", dataset: "btc-1d", label: "RSI 30/70" },
    quiz: {
      question: "When does mean reversion make the most sense?",
      options: [
        "In a strong trend",
        "In a sideways range",
        "In an earnings gap",
        "In an illiquid asset",
      ],
      correct: 1,
      explanation:
        "Reversion seeks price returning to the mean. In a range, that return is part of normal behaviour.",
      wrong: [
        "In a strong trend, oversold conditions can last a long time.",
        "",
        "A gap can change the structure and not return to the mean.",
        "Lack of liquidity increases execution risk.",
      ],
    },
    accent: "#22d3ee",
  },
  {
    slug: "rango-soporte-resistencia",
    name: "Range with support and resistance",
    family: "rango",
    familyLabel: "Range",
    horizon: "Swing / intraday",
    difficulty: "principiante",
    tagline: "Buy near the floor of the range, sell near the ceiling.",
    summary:
      "In a clear range, price bounces between two zones. The strategy seeks to buy near support and sell near resistance, with a stop outside the range.",
    context: [
      "Range with at least two touches at each extreme.",
      "Stable volume.",
      "Higher timeframe so the range is significant.",
    ],
    avoid: [
      "Ranges that are compressing to break out.",
      "Macro news that can break the range.",
      "Ranges that are too narrow to cover costs.",
    ],
    entry: [
      "Price at the support zone.",
      "Rejection or confirmation candle.",
      "Target at resistance.",
    ],
    stop: "Outside the range, with enough margin.",
    exit: [
      "Resistance or 1.5R.",
      "Close if the range breaks with volume.",
      "Do not move the stop to 'give it room'.",
    ],
    size: "1% of capital.",
    risk: {
      winRate: "45–55%",
      rr: "1:1 – 1:1.5",
      drawdown: "10–15%",
      costs: "High if you trade many times.",
    },
    mistakes: [
      "Buying at support without confirmation.",
      "Holding the position when the range breaks.",
      "Not adjusting the stop to the width of the range.",
      "Trading ranges that are too narrow.",
    ],
    chart: {
      dataset: "btc-1d",
      from: 560,
      to: 700,
      priceLines: [61825, 87396],
      showVolume: true,
      caption:
        "Daily BTC with two reference zones. The range is a hypothesis that is invalidated when price breaks it.",
    },
    related: ["soporte-resistencia", "tendencia", "patrones"],
    backtest: { strategy: "range", dataset: "btc-1d", label: "Range 20" },
    quiz: {
      question: "What do you do if price breaks the range with volume?",
      options: [
        "Buy closer to support",
        "Close and rethink the hypothesis",
        "Ignore it and wait",
        "Move the stop to the other side",
      ],
      correct: 1,
      explanation:
        "A breakout with volume invalidates the range idea. The right move is to close and analyse again, not to insist.",
      wrong: [
        "Buying more on a breakout increases risk against the new structure.",
        "",
        "Ignoring the breakout can turn a controlled loss into an open-ended loss.",
        "Moving the stop does not change market structure.",
      ],
    },
    accent: "#fb923c",
  },
  {
    slug: "dca",
    name: "DCA / periodic contributions",
    family: "pasiva",
    familyLabel: "Passive",
    horizon: "Months / years",
    difficulty: "principiante",
    tagline: "Spread out your entry timing and stop guessing.",
    summary:
      "DCA invests a fixed amount each period. It reduces the impact of entering on a bad day, but it does not eliminate the asset's risk.",
    context: [
      "Long-term horizon.",
      "Diversified assets, such as indices or a basket of crypto.",
      "When you do not want to spend time on timing.",
    ],
    avoid: [
      "Individual assets without a thesis.",
      "Money you need in the short term.",
      "Using leverage.",
    ],
    entry: [
      "Fixed contribution every month or week, regardless of price.",
      "Automate the purchase if you can.",
      "Keep to the plan during drawdowns.",
    ],
    stop: "There is no technical stop. Control lies in size and diversification.",
    exit: [
      "When your goal changes or you need the money.",
      "Periodic rebalancing.",
      "Do not sell out of panic.",
    ],
    size: "An amount you can sustain over time without compromising your cushion.",
    risk: {
      winRate: "Depends on the asset",
      rr: "Not applicable",
      drawdown: "30–50% in volatile assets",
      costs: "Low.",
    },
    mistakes: [
      "Stopping contributions during drawdowns.",
      "Concentrating everything in a single crypto.",
      "Confusing DCA with a guarantee.",
      "Using money you need soon.",
    ],
    chart: {
      dataset: "spy-1d",
      from: 0,
      to: 501,
      overlays: [{ type: "sma", period: 50, color: "#5aa9ff" }],
      caption:
        "SPY: even a diversified index has drawdowns. DCA spreads out entry timing; it does not eliminate risk.",
    },
    related: ["dca-vs-trading", "expectativas-realistas", "costes"],
    backtest: { strategy: "dca", dataset: "spy-1d", label: "DCA $500/month" },
    quiz: {
      question: "What does DCA do?",
      options: [
        "Buy everything at once at the best moment",
        "Buy a fixed amount periodically",
        "Sell at the highs",
        "Use leverage to average in",
      ],
      correct: 1,
      explanation:
        "DCA spreads purchases over time with a fixed amount. It reduces timing risk, not asset risk.",
      wrong: [
        "DCA gives up on guessing the best moment.",
        "",
        "DCA does not sell at highs: it buys on a time-based rule.",
        "Leverage contradicts the logic of DCA.",
      ],
    },
    accent: "#2fd47c",
  },
  {
    slug: "carry-funding",
    name: "Carry and funding in perpetuals",
    family: "cripto",
    familyLabel: "Crypto",
    horizon: "Days / weeks",
    difficulty: "avanzado",
    tagline: "Collect funding, do not predict price.",
    summary:
      "In perpetuals, funding pays one side of the market. A delta-neutral position can collect it, but it takes on exchange, liquidation and funding-change risk.",
    context: [
      "Persistent positive funding.",
      "Ability to hedge spot and perpetual.",
      "Solvent exchange with liquidity.",
    ],
    avoid: [
      "Without a full hedge.",
      "With high leverage.",
      "On exchanges without a reputation.",
      "If you do not understand liquidation.",
    ],
    entry: [
      "Buy spot and sell the same amount in the perpetual.",
      "Or the reverse if funding is negative.",
      "Check funding each period.",
    ],
    stop: "It is not a price stop: it is control of delta, margin and counterparty.",
    exit: [
      "When funding stops compensating.",
      "If the basis narrows.",
      "If the exchange risk changes.",
    ],
    size: "A small fraction. Never all your capital on a single exchange.",
    risk: {
      winRate: "Depends on funding",
      rr: "Not applicable",
      drawdown: "High operational risk",
      costs: "Commissions and variable funding.",
    },
    mistakes: [
      "Calling it 'risk-free'.",
      "Not hedging the full delta.",
      "Ignoring exchange risk.",
      "Using too much leverage.",
    ],
    chart: {
      dataset: "btc-1d",
      from: 580,
      to: 700,
      showVolume: true,
      caption:
        "Funding is not visible on the price chart: it is paid every period. The main risk is not direction, it is the counterparty.",
    },
    related: ["perpetuos-funding", "apalancamiento", "stablecoins"],
    quiz: {
      question: "What risk still exists in a delta-neutral carry?",
      options: [
        "None: it is hedged",
        "Price only",
        "Exchange, liquidation and funding",
        "Volume",
      ],
      correct: 2,
      explanation:
        "Delta-neutral reduces directional risk, but it does not eliminate exchange risk, hedge liquidation risk or the risk that funding changes.",
      wrong: [
        "No hedge eliminates all risks.",
        "Price is hedged if the hedge is complete.",
        "",
        "Volume is not the main risk.",
      ],
    },
    accent: "#f59e0b",
  },
];
