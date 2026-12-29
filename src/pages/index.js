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
              <TextLink to="/resources">Explore tools &amp; resources</TextLink>
            </div>
          </div>
          <Portrait />
        </section>

        <section className={styles.section} aria-labelledby="start-here">
          <div className={styles.sectionHeader}>
            <div>
              <Heading as="h2" id="start-here" className={styles.sectionTitle}>Put it into practice</Heading>
              <p>Find a starting point for the work you’re trying to change.</p>
            </div>
            <TextLink to="/resources">All tools &amp; resources</TextLink>
          </div>
          <div className={styles.curatedGrid}>
            {resources.map(resource => <ResourceCard key={resource.id} resource={resource} compact />)}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="selected-work">
          <div className={styles.sectionHeader}>
            <div>
              <Heading as="h2" id="selected-work" className={styles.sectionTitle}>Selected work</Heading>
              <p>What I’ve built, what I learned, and how those experiments shape what I’m building next.</p>
            </div>
            <TextLink to="/selected-work">Explore selected work</TextLink>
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
