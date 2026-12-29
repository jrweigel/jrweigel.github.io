import {useEffect} from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {PrimaryLink, styles} from '../components/Editorial';

// Keep old Selected Work links (including deep links) working after consolidation.
export default function SelectedWorkRedirect() {
  useEffect(() => {
    const hash = window.location.hash;
    const target = hash === '#other-work' || !hash ? '#selected-projects' : hash;
    window.location.replace('/resources' + window.location.search + target);
  }, []);

  return (
    <Layout title="Projects & Resources">
      <Head><meta name="robots" content="noindex" /></Head>
      <main className={styles.page}>
        <header className={styles.pageHeader}>
          <Heading as="h1" className={styles.pageTitle}>Projects &amp; Resources</Heading>
          <p>Selected Work is now part of Projects &amp; Resources.</p>
          <PrimaryLink to="/resources#selected-projects">Explore selected projects</PrimaryLink>
        </header>
      </main>
    </Layout>
  );
}
