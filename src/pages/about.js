import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {PrimaryLink, TextLink, Portrait, styles} from '../components/Editorial';

export default function About() {
  return (
    <Layout title="About" description="Meet Jen: builder, lifelong learner, and the writer behind Fueled by Chaos & Coffee.">
      <main className={styles.page}>
        <section className={styles.aboutHero + ' ' + styles.aboutStoryHero}>
          <Portrait />
          <div className={styles.aboutCopy}>
            <Heading as="h1" className={styles.pageTitle}>Hi, I’m Jen.</Heading>
            <p className={styles.heroIntro}><strong>I make complexity useful.</strong></p>
            <p>My career hasn’t followed a particularly straight line. I’ve worked in finance, law, operations, program management, technology, and now AI transformation. Each pivot has taught me something different about how to approach problems, and spot interesting patterns.</p>
          </div>
        </section>
        <div className={styles.aboutNarrative}>
          <section className={styles.section + ' ' + styles.aboutBuilder} aria-labelledby="winding-road">
            <Heading as="h2" id="winding-road" className={styles.sectionTitle}>The winding road here</Heading>
            <p>I started my career in corporate accounting. What I enjoyed most wasn’t closing the books — it was investigating why something didn’t add up, uncovering problems, and figuring out how to fix them. Working with contracts and attorneys sparked my curiosity about law, so I went to law school.</p>
            <p>The 2008 recession took my career in an unexpected direction. I moved into program management at Thomson Reuters, helping attorneys build their online presence. That opened the door to an entirely different career.</p>
            <p>Around 2014, I sat down and wrote out every job I’d ever had, identifying what I loved and what I didn’t. A pattern emerged: I loved building things. I was happiest when I could take something from an idea through strategy and implementation.</p>
            <p>That combination of experiences eventually brought me to Amazon, where I helped scale the operations behind data center expansion and later worked in the Alexa ecosystem. Once again, I found myself learning entirely new domains.</p>
            <p>Then came Microsoft, and eventually AI transformation.</p>
          </section>
          <section className={styles.section + ' ' + styles.aboutBuilder} aria-labelledby="ai-next-chapter">
            <Heading as="h2" id="ai-next-chapter" className={styles.sectionTitle}>Why AI feels like a natural next chapter</Heading>
            <p>I’ve spent much of my career stepping into situations where I didn’t know all the answers. I’ve learned that confidence comes less from what I already know and more from trusting my ability to figure things out.</p>
            <p>I’m not a software engineer, yet I’m building applications. I’m experimenting with agents, redesigning workflows, questioning established ways of working, and helping others discover what they’re capable of building.</p>
            <p>What fascinates me about AI isn’t just what it can do. It’s what it enables us to do differently.</p>
          </section>
          <section className={styles.section + ' ' + styles.aboutBuilder} aria-labelledby="building">
            <Heading as="h2" id="building" className={styles.sectionTitle}>Building is how I learn</Heading>
            <p>Whether I’m helping an organization rethink how work gets done or turning my LEGO winter village into an interactive digital experience, I’m happiest when I’m creating something that didn’t exist before.</p>
            <p>This site is where I share those experiments, the lessons I’m learning, the things that didn’t work, and the practical tools that might help someone else figure things out a little faster.</p>
            <p>Fueled, as always, by chaos and coffee.</p>
            <p>— Jen</p>
            <div className={styles.heroActions}>
              <PrimaryLink to="/blog">Read the blog</PrimaryLink>
              <TextLink to="/resources">Explore projects &amp; resources</TextLink>
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}
