import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {resources} from '../data/resources';
import {PrimaryLink, ResourceCard, TextLink, styles} from '../components/Editorial';

export default function Resources() {
  return (
    <Layout title="Projects & Resources" description="Practical tools, frameworks, and experiments for redesigning work with AI.">
      <main className={styles.page}>
        <header className={styles.pageHeader}>
          <Heading as="h1" className={styles.pageTitle}>Projects &amp; Resources</Heading>
          <p className={styles.heroIntro}>Things I’ve built, ways to put what I’m learning into practice, and the experiments that inform what I’m building next.</p>
        </header>

        <section className={styles.section} aria-labelledby="ai-os-field-guide">
          <div className={styles.guideIntro}>
            <div>
              <Heading as="h2" id="ai-os-field-guide" className={styles.sectionTitle}>The AI OS Field Guide</Heading>
              <p>A growing, tool-agnostic guide to designing, testing, and maintaining your own AI operating system. Start with how you actually work, then decide what context, instructions, workflows, and agents you need.</p>
            </div>
            <div className={styles.heroActions}>
              <PrimaryLink href="/ai-operating-system/">Read the field guide</PrimaryLink>
              <TextLink href="/ai-operating-system/downloads/ai-os-field-guide.pdf">Download PDF</TextLink>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="work-questions">
          <div className={styles.sectionHeader}>
            <div>
              <Heading as="h2" id="work-questions" className={styles.sectionTitle}>Practical Tools &amp; Frameworks</Heading>
              <p>Choose a starting point, then try it on a real piece of work.</p>
            </div>
          </div>
          <div className={styles.curatedGrid}>
            {resources.map(resource => <ResourceCard key={resource.id} resource={resource} />)}
          </div>
        </section>

        <section className={styles.section} id="earlier-experiments" aria-labelledby="selected-projects">
          <Heading as="h2" id="selected-projects" className={styles.sectionTitle}>Selected Projects &amp; Experiments</Heading>
          <article className={styles.workFeature} id="ai-workflow-designer" aria-labelledby="workflow-title">
          <p className={styles.format}>Early prototype · Re-evaluation in progress</p>
          <Heading as="h3" id="workflow-title" className={styles.cardTitle}>AI Workflow Designer</Heading>
          <p>I wanted to get beyond asking people how they use AI and understand the work they actually do. I built an interview that maps responsibilities, recurring work, friction, and the decisions that still need human judgment. The outputs helped identify opportunities for AI and design a team of agents through Agency Squad.</p>
          <p>That interview is the original inspiration for my current AI operating system reset. My goals, tools, and understanding of what AI can do have changed. Rather than carry all of my old instructions and workflows forward, I’m using the interview again to reconsider what belongs in my system.</p>
          <p><strong>What I’m exploring now:</strong> How do we build portable context, choose the simplest capability that fits the job, test it against real work, and keep the system current? The original prototype is part of the story, not a finished prescription.</p>
          <div className={styles.heroActions}>
            <PrimaryLink href="https://github.com/jrweigel/ai-workflow-designer">Explore the original prototype</PrimaryLink>
          </div>
          </article>
          <div className={styles.workGrid}>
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
