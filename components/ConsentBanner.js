import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { consentStatus, setConsent } from '../lib/analytics';
import styles from './ConsentBanner.module.css';

export default function ConsentBanner() {
  const [status, setStatus] = useState('off');

  useEffect(() => {
    setStatus(consentStatus());
  }, []);

  if (status !== 'pending') return null;

  const decide = (accepted) => {
    setConsent(accepted);
    setStatus(accepted ? 'granted' : 'denied');
  };

  return (
    <div className={styles.banner} role="dialog" aria-label="Privacy choice">
      <p>
        May I record how you use this blog (anonymous analytics and session
        replay, stored in the EU)? It helps me improve it.{' '}
        <Link href="/legal-notice/" legacyBehavior>
          <a>Details</a>
        </Link>
      </p>
      <div className={styles.buttons}>
        <button onClick={() => decide(false)}>No thanks</button>
        <button onClick={() => decide(true)} className={styles.primary}>
          Accept
        </button>
      </div>
    </div>
  );
}
