import { LegalPage } from "@/components/legal-page";

export function TerminosEn() {
  return (
    <LegalPage
      title="Terms of use"
      updatedLabel="Last updated"
      updated="November 12, 2026"
    >
      <p>
        By using Candlevic you accept these terms. If you do not agree, do not
        use the website.
      </p>

      <h2>Educational content, not advice</h2>
      <p>
        All content is educational and informative. It does not constitute
        financial, legal or tax advice, nor a recommendation to buy or sell any
        asset. The decisions you make are your own and your responsibility.
      </p>

      <h2>Risk</h2>
      <p>
        Trading in financial markets involves the risk of loss. You may lose
        part or all of your capital. Leverage and derivative products can
        amplify losses. Do not invest money you cannot afford to lose.
      </p>

      <h2>Data and availability</h2>
      <p>
        Market data may be delayed, contain errors or be interrupted. Live
        prices depend on external providers (Binance, Coinbase) and the stock
        datasets are historical. The simulator uses virtual money and does not
        send real orders.
      </p>
      <p>
        We do not guarantee that the website will be available without
        interruption or that the content will be free of errors.
      </p>

      <h2>No guarantee of results</h2>
      <p>
        We do not promise profitability or results. Examples, backtests and
        historical cases do not guarantee future market behaviour.
      </p>

      <h2>Permitted use</h2>
      <ul>
        <li>You may use the website to learn and practise.</li>
        <li>You may not resell the content as if it were your own.</li>
        <li>You may not attempt to disrupt the service or extract data abusively.</li>
        <li>You may not use the website for illegal activities.</li>
      </ul>

      <h2>Intellectual property</h2>
      <p>
        The code is open source under the MIT licence. The texts, graphics and
        entries are original to Candlevic. Trademarks, books, studies and news
        belong to their authors and media outlets. Book summaries are educational
        interpretations and not reproductions.
      </p>

      <h2>Links to third parties</h2>
      <p>
        The website links to external media outlets, data providers and
        repositories. We do not control their content or policies and are not
        responsible for them.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms and the content. The date at the top indicates
        the last revision. If a change is relevant, it will be reflected on this
        page.
      </p>

      <h2>Contact</h2>
      <p>
        For questions about these terms, open an issue on{" "}
        <a
          href="https://github.com/jaervic/candlevic/issues"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        .
      </p>
    </LegalPage>
  );
}
