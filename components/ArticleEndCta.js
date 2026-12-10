import React, { useEffect, useState } from 'react';
import { onFlag, track } from '../lib/analytics';

// Feature flag "article-end-cta" (multivariate: control / follow).
// "follow" shows a follow prompt at the end of an article; clicks are tracked.
export default function ArticleEndCta({ slug }) {
  const [variant, setVariant] = useState(null);

  useEffect(() => onFlag('article-end-cta', setVariant), []);

  if (variant !== 'follow') return null;

  return (
    <p>
      <strong>Enjoyed this?</strong> Follow along on{' '}
      <a
        href="https://github.com/manu-unter"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('cta_clicked', { slug, target: 'github' })}
      >
        GitHub
      </a>{' '}
      or subscribe via{' '}
      <a
        href="/rss.xml"
        onClick={() => track('cta_clicked', { slug, target: 'rss' })}
      >
        RSS
      </a>
      .
    </p>
  );
}
