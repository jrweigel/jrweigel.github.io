import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {PrimaryLink, TextLink, styles} from '../components/Editorial';

export default function SelectedWork() {
  return (
    <Layout title="Selected Work" description="Projects and experiments by Jen Weigel, from redesigning work with AI to building a digital winter village.">
      <main className={styles.page}>
        <header className={styles.pageHeader}>
          <Heading as="h1" className={styles.pageTitle}>Selected Work</Heading>
          <p className={styles.heroIntro}>I make complexity useful. These are a few things I’ve built to solve real problems, test an idea, or learn something by making it.</p>
        </header>

        <section className={styles.workFeature} id="ai-workflow-designer" aria-labelledby="workflow-title">
          <p className={styles.format}>Early prototype · Re-evaluation in progress</p>
          <Heading as="h2" id="workflow-title" className={styles.sectionTitle}>AI Workflow Designer</Heading>
          <p>I wanted to get beyond asking people how they use AI and understand the work they actually do. I built an interview that maps responsibilities, recurring work, friction, and the decisions that still need human judgment. The outputs helped identify opportunities for AI and design a team of agents through Agency Squad.</p>
          <p>That interview is the original inspiration for my current AI operating system reset. My goals, tools, and understanding of what AI can do have changed. Rather than carry all of my old instructions and workflows forward, I’m using the interview again to reconsider what belongs in my system.</p>
          <p><strong>What I’m exploring now:</strong> How do we build portable context, choose the simplest capability that fits the job, test it against real work, and keep the system current? The original prototype is part of the story, not a finished prescription.</p>
          <div className={styles.heroActions}>
            <PrimaryLink href="https://github.com/jrweigel/ai-workflow-designer">Explore the original prototype</PrimaryLink>
            <TextLink to="/resources">Find practical resources</TextLink>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="other-work" style={{marginTop: '3rem'}}>
          <Heading as="h2" id="other-work" className={styles.sectionTitle}>More experiments</Heading>
          <div className={styles.workGrid}>
            <article className={styles.resourceCard} id="move-the-work">
              <p className={styles.format}>Workflow redesign · Interactive tool</p>
              <Heading as="h3" className={styles.cardTitle}>Move the Work</Heading>
              <p className={styles.cardDescription}>Instead of starting with a tool or a prompt, start with the work. I built a way to inventory tasks, distinguish what AI can automate or assist with from what needs human judgment, and choose one workflow to change.</p>
              <p className={styles.cardDescription}><strong>The lesson:</strong> A useful experiment changes the way work gets done, not just the time spent on a step.</p>
              <div className={styles.cardActions}>
                <PrimaryLink href="https://jrweigel.github.io/move-the-work/">Try Move the Work</PrimaryLink>
                <TextLink to="/blog/move-the-work">Read the original article</TextLink>
              </div>
            </article>
            <article className={styles.resourceCard} id="attention-funnel">
              <p className={styles.format}>Human judgment · Guide and worksheet</p>
              <Heading as="h3" className={styles.cardTitle}>The Attention Funnel</Heading>
              <p className={styles.cardDescription}>A framework for deciding where AI can filter, frame, and assist, so people spend their attention where it matters most.</p>
              <p className={styles.cardDescription}><strong>The lesson:</strong> The goal isn’t to eliminate human involvement. It’s to be intentional about where humans need to engage.</p>
              <div className={styles.cardActions}>
                <PrimaryLink href="https://jrweigel.github.io/downloads/attention-funnel.pdf">Download the guide (PDF)</PrimaryLink>
                <TextLink to="/blog/attention-funnel">Read the original article</TextLink>
              </div>
            </article>
            <article className={styles.resourceCard} id="choosing-the-right-tool">
              <p className={styles.format}>Work-specific learning tool</p>
              <Heading as="h3" className={styles.cardTitle}>Choosing the Right AI Tool for the Job</Heading>
              <p className={styles.cardDescription}>I built a decision aid for a particular work environment, where different AI tools have different access, capabilities, and constraints. The tool itself is specific to that environment; the way of thinking about the decision is more transferable.</p>
              <p className={styles.cardDescription}><strong>The lesson:</strong> Start with the outcome. Consider where the context lives, whether you need advice or action, what access is permitted, and how much setup the work justifies. Choose the simplest option that meets those needs, not the most sophisticated one.</p>
            </article>
            <article className={styles.resourceCard} id="frostenburg">
              <p className={styles.format}>Personal build · Interactive experience</p>
              <Heading as="h3" className={styles.cardTitle}>Frostenburg</Heading>
              <p className={styles.cardDescription}>I turned my real, hand-built LEGO winter village into a digital place to explore, with a map, stories, and an interactive village experience.</p>
              <p className={styles.cardDescription}><strong>The lesson:</strong> Building something because you want it to exist is a useful way to learn what new tools make possible.</p>
              <div className={styles.cardActions}>
                <PrimaryLink href="https://www.frostenburg.com/">Visit Frostenburg</PrimaryLink>
                <TextLink to="/blog/frostenburg">Read the building story</TextLink>
              </div>
            </article>
          </div>
        </section>
      </main>
    </Layout>
  );
}
