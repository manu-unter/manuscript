import React, { useEffect } from 'react';
import posthog from 'posthog-js';

function NotFoundPage() {
  useEffect(() => {
    posthog.logger?.warn('page not found', {
      path: window.location.pathname,
    });
  }, []);

  return (
    <main>
      <h1>Not Found</h1>
      <p>I haven’t written this post yet. Will you help me write it?</p>
    </main>
  );
}

export default NotFoundPage;
