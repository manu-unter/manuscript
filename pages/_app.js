import Head from 'next/head';
import { useEffect } from 'react';
import ConsentBanner from '../components/ConsentBanner';
import Layout from '../components/Layout';
import { initAnalytics } from '../lib/analytics';
import config from '../config';
import './global.css';

export default function CustomApp({ Component, pageProps }) {
  useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <Layout title={config.title}>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
      </Head>
      <Component {...pageProps} />
      <ConsentBanner />
    </Layout>
  );
}
