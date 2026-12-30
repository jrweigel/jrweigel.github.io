import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import {TextLink, FeaturedArticle, styles} from '../components/Editorial';
import {resources} from '../data/resources';
import {featuredWriting} from '../data/featuredWriting';

export default function Home() {
  const moveTheWork = resources.find(resource => resource.id === 'move-the-work');
  return (
    <Layout title="Home" description="Making sense of AI, work, and everything breaking in between. Articles, experiments, and practical resources from Jen.">
      <main className={styles.page}>
        <section className={styles.hero} aria-labelledby="home-title">
          <Heading as="h1" id="home-title" className={styles.heroTitle}>Making sense of AI, work, and everything breaking in between.</Heading>
          <p className={styles.homeIntro}>Experiments, ideas and things worth building.</p>
          <div className={styles.featureTiles}>
            <Link to="/resources#ai-os-field-guide" className={styles.featureTile + ' ' + styles.tileLime}>
              <Heading as="h2" className={styles.tileTitle}>The AI OS<br />Field Guide</Heading>
              <div className={styles.tileMeta}>
                <span>First chapter in development</span>
                <span aria-hidden="true" className={styles.tileArrow}>↗</span>
              </div>
            </Link>
            <a href={moveTheWork.href} className={styles.featureTile + ' ' + styles.tileGreen}>
              <Heading as="h2" className={styles.tileTitle}>Move the Work</Heading>
              <div className={styles.tileMeta}>
                <span>Choose one workflow to redesign</span>
                <span aria-hidden="true" className={styles.tileArrow}>↗</span>
              </div>
            </a>
          </div>
          <div className={styles.homeLinks}>
            <TextLink to="/resources">All projects &amp; resources</TextLink>
            <TextLink to="/resources#attention-funnel">The Attention Funnel</TextLink>
          </div>
          <div className={styles.homeAuthor}>
            <Link to="/about" aria-label="About Jen"><img src="/img/jen-headshot.webp" alt="Jen" width="52" height="52" className={styles.homeAuthorPhoto} /></Link>
            <p>I’m <Link to="/about">Jen</Link>. I work in AI transformation and share what I’m learning about how AI changes the way we work, learn, and build.</p>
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
