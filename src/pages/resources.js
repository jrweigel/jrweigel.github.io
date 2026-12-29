import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {resources} from '../data/resources';
import {ResourceCard, styles} from '../components/Editorial';

export default function Resources() {
  return (
    <Layout title="Tools & Resources" description="Practical tools, frameworks, and worksheets to help you rethink your work with AI.">
      <main className={styles.page}>
        <header className={styles.pageHeader}>
          <Heading as="h1" className={styles.pageTitle}>Tools &amp; Resources</Heading>
          <p className={styles.heroIntro}>Practical starting points for redesigning the way you work with AI. Choose a tool based on what you’re trying to accomplish, experiment on a small piece of real work, and adapt it to fit.</p>
        </header>
        <section className={styles.librarySection} aria-labelledby="work-questions">
          <Heading as="h2" id="work-questions" className={styles.sectionTitle}>What are you trying to change?</Heading>
          <div className={styles.resourceGrid}>
            {resources.map(resource => <ResourceCard key={resource.id} resource={resource} />)}
          </div>
        </section>
      </main>
    </Layout>
  );
}
