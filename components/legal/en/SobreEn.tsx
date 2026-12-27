import { Link } from "@/i18n/navigation";
import { LegalPage } from "@/components/legal-page";

export function SobreEn() {
  return (
    <LegalPage
      title="About Candlevic"
      updatedLabel="Last updated"
      updated="November 12, 2026"
    >
      <p>
        Candlevic was born from a simple idea: learning to trade should not depend
        on an expensive course, a signal group or a video that promises
        impossible returns.
      </p>
      <p>
        It is a free educational website with no sign-up for learning stock and
        crypto trading through short lessons, interactive charts, exercises and
        a practice lab.
      </p>

      <h2>What it is</h2>
      <ul>
        <li>A structured course on fundamentals, technical analysis, risk and psychology.</li>
        <li>A lab for practising with real data and a simulator with virtual money.</li>
        <li>A news radar with context, not a source of signals.</li>
        <li>A library of ideas from classic books, summarized and cited.</li>
      </ul>

      <h2>What it is not</h2>
      <ul>
        <li>It is not financial advice or an investment recommendation.</li>
        <li>It does not sell signals, courses, fund management or affiliate links.</li>
        <li>It does not promise returns or results.</li>
        <li>It does not replace reading the original sources or your own judgement.</li>
      </ul>

      <h2>How the content is created</h2>
      <p>
        Each lesson is written from public sources, reference books and market
        data. Book summaries are original and do not reproduce text from the
        works. Technical claims are checked against the charts and, where
        applicable, against published evidence.
      </p>
      <p>
        The content may change when we find an error or a better explanation. If
        you spot one, you can open an issue on{" "}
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

      <h2>Independence</h2>
      <p>
        Candlevic has no advertising, sponsorships or affiliate links. The code
        is open source under the MIT licence. That does not guarantee it is
        perfect, but it does mean you can review how it works and reuse it.
      </p>

      <h2>Start here</h2>
      <p>
        If this is your first time, read{" "}
        <Link href="/aprender/que-es-invertir">
          Investing, speculating or gambling?
        </Link>{" "}
        and then follow the beginner path.
      </p>

      <p className="text-[12px] text-faint">
        Candlevic is educational content. It is not financial advice. Never
        invest money you cannot afford to lose.
      </p>
    </LegalPage>
  );
}
