import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {resources} from '../data/resources';
import {ResourceCard, TextLink, styles} from '../components/Editorial';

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
          <div className={styles.curatedGrid}>
            {resources.map(resource => <ResourceCard key={resource.id} resource={resource} />)}
          </div>
        </section>
        <section className={styles.section} aria-labelledby="earlier-experiments">
          <Heading as="h2" id="earlier-experiments" className={styles.sectionTitle}>Earlier experiments</Heading>
          <article className={styles.workFeature}>
            <p className={styles.format}>Prototype under review</p>
            <Heading as="h3" className={styles.cardTitle}>AI Workflow Designer</Heading>
            <p>An interview-driven way to map your responsibilities and identify where AI could help. It was the starting point for Agency Squad and the inspiration for my current AI operating system reset. I’m revisiting the original approach in light of what I’ve learned.</p>
            <TextLink to="/selected-work#ai-workflow-designer">Read the story behind the prototype</TextLink>
          </article>
        </section>
      </main>
    </Layout>
  );
}
