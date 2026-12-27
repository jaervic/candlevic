import { LegalPage } from "@/components/legal-page";

export function AccesibilidadEn() {
  return (
    <LegalPage
      title="Accessibility"
      updatedLabel="Last updated"
      updated="November 12, 2026"
    >
      <p>
        Candlevic aims to be a website that can be read and used on an ordinary
        phone, in low light, with tired eyes or with a screen reader. We do not
        always achieve it, but that is the goal.
      </p>

      <h2>What we include</h2>
      <ul>
        <li>Four themes: Night, Graphite, Paper and Sepia, with system detection.</li>
        <li>Adjustable font size, line spacing and reading width.</li>
        <li>Focus mode for reading without distractions.</li>
        <li>Respect for <code>prefers-reduced-motion</code> and a reduced motion option.</li>
        <li>Colour-blind mode with hollow and filled candlesticks, not just colour.</li>
        <li>OHLCV data table and textual summary on the charts.</li>
        <li>Visible focus, ARIA labels and keyboard navigation in dialogs and menus.</li>
        <li>Checked contrast for primary and secondary text.</li>
      </ul>

      <h2>Known limitations</h2>
      <ul>
        <li>Charts are canvas: we provide a table and summary, but they are not navigable candle by candle with the keyboard.</li>
        <li>Some headlines and external links depend on the source media outlets.</li>
        <li>The RSI/MACD panel shares a visual scale with the main chart; we are improving its separation.</li>
        <li>The app is primarily in Spanish; not all content is available in English yet.</li>
      </ul>

      <h2>Goal</h2>
      <p>
        We aim for WCAG 2.2 level AA. If you encounter a specific barrier, open
        an issue on{" "}
        <a
          href="https://github.com/jaervic/candlevic/issues"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>{" "}
        indicating the page and the problem. It is the quickest way to fix it.
      </p>

      <h2>Contact</h2>
      <p>
        You can also use the reading settings button to change the theme and
        font size without leaving the page.
      </p>
    </LegalPage>
  );
}
