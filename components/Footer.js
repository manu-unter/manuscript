import Link from 'next/link';
import React from 'react';
import posthog from 'posthog-js';

import { rhythm } from '../utils/typography';

const trackFooterLink = link => () =>
  posthog.capture('footer_link_clicked', { link });

class Footer extends React.Component {
  render() {
    return (
      <footer
        style={{
          marginTop: rhythm(2.5),
          paddingTop: rhythm(1),
        }}
      >
        <div style={{ float: 'right' }}>
          <Link href="/legal-notice" legacyBehavior>
            <a>legal notice</a>
          </Link>{' '}
          &bull;{' '}
          <a
            href="/rss.xml"
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackFooterLink('rss')}
          >
            rss
          </a>
        </div>
        <Link href="/about" legacyBehavior>
          <a>about</a>
        </Link>{' '}
        &bull;{' '}
        <a
          href="https://mobile.twitter.com/manu_unter"
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackFooterLink('twitter')}
        >
          twitter
        </a>{' '}
        &bull;{' '}
        <a
          href="https://github.com/manu-unter"
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackFooterLink('github')}
        >
          github
        </a>{' '}
        &bull;{' '}
        <a
          href="https://stackoverflow.com/users/4887966/manu-unter"
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackFooterLink('stack_overflow')}
        >
          stack overflow
        </a>
      </footer>
    );
  }
}

export default Footer;
