import { LegalPage } from "@/components/legal-page";

export function FuentesEn() {
  return (
    <LegalPage
      title="Sources and attributions"
      updatedLabel="Last updated"
      updated="November 12, 2026"
    >
      <p>
        Candlevic uses third-party data and works. This page summarizes the main
        sources and their terms.
      </p>

      <h2>Market data</h2>
      <ul>
        <li>
          <strong>Binance</strong> and <strong>Binance Vision</strong>: crypto
          candlesticks for the lab and the included datasets.
        </li>
        <li>
          <strong>Coinbase Exchange</strong>: crypto data fallback when Binance
          is not available in the server&apos;s region.
        </li>
        <li>
          <strong>Yahoo Finance</strong>: historical stock and ETF data (SPY,
          TSLA, AAPL) included as datasets.
        </li>
      </ul>
      <p>
        The data may be delayed or contain errors and must not be used for
        trading with real money.
      </p>

      <h2>News</h2>
      <p>
        The radar links headlines from Criptonoticias, Investing.com and El País
        (Economía). Headlines and excerpts belong to their media outlets; the
        link always leads to the original source.
      </p>

      <h2>Books</h2>
      <p>
        The library entries summarize ideas from works by John J. Murphy, Steve
        Nison, Alexander Elder, Mark Douglas, Van Tharp, William O&apos;Neil,
        Edwin Lefèvre, Rubén Villahermosa, Benjamin Graham and Al Brooks. They
        are original, educational summaries, not reproductions. The rights
        belong to their authors and publishers.
      </p>

      <h2>Studies</h2>
      <p>
        The evidence entries summarize works by Barber and Odean, Chague and
        De-Losso, Barber, Lee, Liu and Odean, SPIVA (S&amp;P Dow Jones Indices)
        and Dalbar. Author, year and source are cited; the conclusions are our
        own.
      </p>

      <h2>Software and typography</h2>
      <ul>
        <li>Next.js and React: MIT licence.</li>
        <li>lightweight-charts (TradingView): Apache 2.0 licence.</li>
        <li>Inter: SIL Open Font License.</li>
        <li>Lucide: ISC licence.</li>
        <li>Tailwind CSS: MIT licence.</li>
      </ul>

      <h2>Attribution</h2>
      <p>
        If you reuse the code, keep the MIT licence and the dependency
        attributions. If you cite the content, link to the original lesson.
      </p>
    </LegalPage>
  );
}
