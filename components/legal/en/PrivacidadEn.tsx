import { Link } from "@/i18n/navigation";
import { LegalPage } from "@/components/legal-page";

export function PrivacidadEn() {
  return (
    <LegalPage
      title="Privacy"
      updatedLabel="Last updated"
      updated="November 12, 2026"
    >
      <p>
        Candlevic is designed to work without accounts, without email and without
        advertising tracking. This page explains what is stored and where.
      </p>

      <h2>Data on your device</h2>
      <p>
        Lesson progress, reading preferences, your trading plan and the
        simulator portfolio are stored in your browser&apos;s local storage (
        <code>localStorage</code>). They are not sent to our servers.
      </p>
      <ul>
        <li>Progress: completed lessons, quiz results, streak and achievements.</li>
        <li>Preferences: theme, font size, line spacing, width and colour-blind mode.</li>
        <li>Trading plan: the fields you fill in in the plan builder.</li>
        <li>Demo portfolio: cash, positions, trades and simulator notes.</li>
      </ul>

      <h2>Optional encrypted backup</h2>
      <p>
        If you create a save code, your progress is encrypted in your browser
        with AES-GCM and a key derived from the code using PBKDF2. The server
        only stores an encrypted block and cannot read it. The code is not sent
        to the server.
      </p>
      <p>
        In the version without the cloud, the code is self-contained: it
        contains the encoded progress and does not depend on any server.
      </p>

      <h2>News and external links</h2>
      <p>
        The radar shows headlines and links to external media. When you click,
        you go to their website and their privacy policies apply. We do not send
        personal data to those media outlets.
      </p>

      <h2>Analytics</h2>
      <p>
        Candlevic may enable aggregate, cookie-free analytics (Umami) to learn
        which lessons are abandoned and improve the content. If enabled, no
        personal data is used, no profiles are created and no information is
        shared with advertisers. If the operator does not configure analytics,
        no script is loaded.
      </p>

      <h2>What we do not do</h2>
      <ul>
        <li>We do not sell data.</li>
        <li>We do not create accounts or ask for email.</li>
        <li>We do not use advertising pixels or tracking cookies.</li>
        <li>We do not share your progress with third parties.</li>
      </ul>

      <h2>How to delete your data</h2>
      <p>
        You can delete local progress from{" "}
        <Link href="/progreso">Progress</Link> or by clearing the site&apos;s
        data in your browser. The cloud backup, if it exists, is deleted when
        you stop using the code; it is not linked to your identity.
      </p>

      <h2>Contact</h2>
      <p>
        For any privacy questions, open an issue on{" "}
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
