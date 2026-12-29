import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {PrimaryLink, TextLink, Portrait, styles} from '../components/Editorial';

export default function About() {
  return (
    <Layout title="About" description="Meet Jen, the builder and writer behind Fueled by Chaos & Coffee.">
      <main className={styles.page}>
        <section className={styles.aboutHero}>
          <Portrait />
          <div className={styles.aboutCopy}>
            <Heading as="h1" className={styles.pageTitle}>Hi, I’m Jen.</Heading>
            <p className={styles.heroIntro}>I make complexity useful. I work in AI transformation and help people rethink how work gets done — not just how to do more of it.</p>
            <p>For me, that means getting hands-on: experimenting with real work, figuring out what’s worth delegating, and learning where human judgment and relationships matter most.</p>
            <p>I started writing to share the questions I’m wrestling with, the things I’m trying, and the practical tools I’m building. I don’t have all the answers. The point is to keep experimenting, learn from what doesn’t work, and get more deliberate about what comes next.</p>
            <div className={styles.heroActions}>
              <PrimaryLink to="/blog">Read the blog</PrimaryLink>
              <TextLink to="/selected-work">Explore selected work</TextLink>
            </div>
          </div>
        </section>
        <section className={styles.section + ' ' + styles.aboutBuilder} aria-labelledby="building">
          <Heading as="h2" id="building" className={styles.sectionTitle}>Building is how I learn</Heading>
          <p>That extends well beyond my day job. Sometimes the project is a tool to help someone rethink their work. Sometimes it’s a LEGO winter village that becomes an interactive digital adventure. There’s something satisfying about imagining something that doesn’t exist and finding a way to make it real.</p>
          <TextLink to="/blog/frostenburg">Read about Frostenburg</TextLink>
          <div className={styles.aboutExternal}><TextLink href="https://www.frostenburg.com/">Explore the village</TextLink></div>
        </section>
      </main>
    </Layout>
  );
}
