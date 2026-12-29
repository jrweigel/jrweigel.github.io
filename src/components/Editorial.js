import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './Editorial.module.css';

export function PrimaryLink({to, href, children}) {
  return to
    ? <Link className={styles.primaryLink} to={to}>{children}</Link>
    : <a className={styles.primaryLink} href={href}>{children}</a>;
}

export function TextLink({to, href, children}) {
  return to
    ? <Link className={styles.textLink} to={to}>{children} <span aria-hidden="true">→</span></Link>
    : <a className={styles.textLink} href={href}>{children} <span aria-hidden="true">→</span></a>;
}

export function Portrait({className = ''}) {
  return (
    <div className={styles.portraitFrame + ' ' + className}>
      <img
        src="/img/jen-headshot.webp"
        alt="Jen"
        width="1536"
        height="864"
        className={styles.portrait}
      />
    </div>
  );
}

export function ResourceCard({resource, compact = false}) {
  return (
    <article className={styles.resourceCard} id={resource.id}>
      <p className={styles.format}>{resource.format}</p>
      <Heading as="h3" className={styles.cardTitle}>{resource.title}</Heading>
      <p className={styles.question}>{resource.question}</p>
      <p className={styles.cardDescription}>{resource.description}</p>
      {!compact && resource.lesson && <p className={styles.cardDescription}><strong>The lesson:</strong> {resource.lesson}</p>}
      {!compact && resource.note && <p className={styles.note}>{resource.note}</p>}
      <div className={styles.cardActions}>
        <PrimaryLink href={resource.href}>{resource.action}</PrimaryLink>
        {resource.article && <TextLink to={resource.article}>{resource.articleLabel}</TextLink>}
      </div>
    </article>
  );
}

export function FeaturedArticle({article}) {
  return (
    <article className={styles.writingCard}>
      <p className={styles.format}>{article.topic}</p>
      <Heading as="h3" className={styles.cardTitle}>
        <Link to={article.slug}>{article.title}</Link>
      </Heading>
      <p className={styles.cardDescription}>{article.summary}</p>
      <time className={styles.note}>{article.date}</time>
    </article>
  );
}

export {styles};
