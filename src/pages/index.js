import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {PrimaryLink, TextLink, Portrait, ResourceCard, FeaturedArticle, styles} from '../components/Editorial';
import {resources} from '../data/resources';
import {featuredWriting} from '../data/featuredWriting';

export default function Home() {
  return (
    <Layout title="Home" description="Making sense of AI, work, and everything breaking in between. Articles, experiments, and practical resources from Jen.">
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <Heading as="h1" className={styles.heroTitle}>
              Making sense of AI, work, and everything breaking in between.
            </Heading>
            <p className={styles.heroIntro}>
              I’m Jen. I work in AI transformation and spend a lot of time experimenting with how AI changes the way we work, learn, and build. This is where I share what I’m learning — and the practical tools I’m building along the way.
            </p>
            <div className={styles.heroActions}>
              <PrimaryLink to="/blog">Read the blog</PrimaryLink>
              <TextLink to="/resources">Explore projects &amp; resources</TextLink>
            </div>
          </div>
          <Portrait />
        </section>

        <section className={styles.section} aria-labelledby="ai-os-feature">
          <article className={styles.workFeature} style={{borderTopColor: '#6747b7'}}>
            <p className={styles.format}>Living field guide · Chapter 1</p>
            <Heading as="h2" id="ai-os-feature" className={styles.sectionTitle}>Creating Your AI Operating System</Heading>
            <p>Build AI capabilities that evolve with you. Start with your actual work, test what helps, and retain the knowledge you can reuse across tools.</p>
            <div className={styles.heroActions}>
              <PrimaryLink href="/ai-operating-system/">Start the field guide</PrimaryLink>
              <TextLink href="/ai-operating-system/downloads/ai-os-field-guide.pdf">Download the PDF</TextLink>
            </div>
          </article>
        </section>

        <section className={styles.section} aria-labelledby="start-here">
          <div className={styles.sectionHeader}>
            <div>
              <Heading as="h2" id="start-here" className={styles.sectionTitle}>Put it into practice</Heading>
              <p>Find a starting point for the work you’re trying to change.</p>
            </div>
            <TextLink to="/resources">All projects &amp; resources</TextLink>
          </div>
          <div className={styles.curatedGrid}>
            {resources.map(resource => <ResourceCard key={resource.id} resource={resource} compact />)}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="featured-writing">
          <div className={styles.sectionHeader}>
            <div>
              <Heading as="h2" id="featured-writing" className={styles.sectionTitle}>Featured writing</Heading>
              <p>Thoughts on redesigning work, developing judgment, and leading in the AI era.</p>
            </div>
            <TextLink to="/blog">All articles</TextLink>
          </div>
          <div className={styles.writingGrid}>
            {featuredWriting.map(article => <FeaturedArticle key={article.slug} article={article} />)}
          </div>
        </section>
      </main>
    </Layout>
  );
}
