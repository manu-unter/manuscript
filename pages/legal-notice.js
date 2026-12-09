import React from 'react';

export default function LegalNotice() {
  return (
    <main>
      <h1>Legal Notice</h1>
      <p>
        Manuel Unterhofer
        <br />
        Feldmochinger Str. 21 <br />
        80992 Munich <br />
        Germany <br />
        Tel.: 0049 162 4254113 <br />
        E-Mail: manuel.unterhofer@hey.com
      </p>

      <h2>Privacy Policy</h2>
      <p>
        Only if you click &ldquo;Accept&rdquo; in the banner, this blog uses{' '}
        <a href="https://posthog.com" target="_blank" rel="noopener noreferrer">
          PostHog
        </a>{' '}
        (PostHog Inc., data stored in the EU, Frankfurt) to understand how it is
        used: page views, clicks, errors and session recordings with all form
        inputs masked. This uses cookies or local storage. Legal basis is your
        consent (Art. 6(1)(a) GDPR); you can withdraw it any time by clearing
        this site&rsquo;s data in your browser. Data is kept only as long as my
        PostHog plan retains it.
      </p>
      <p>
        If you decline, nothing is stored on your device and nothing is
        recorded.
      </p>
    </main>
  );
}
