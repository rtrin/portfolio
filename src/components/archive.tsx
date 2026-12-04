import Link from 'next/link';
import type { ReactNode } from 'react';

// Lifecycle is independent of whether a project succeeded as a business.
export type LifecycleStatus = 'Building' | 'Live' | 'Paused' | 'Closed' | 'Sold';
export type BusinessOutcome = 'Failed' | 'Succeeded' | 'Undetermined';

export function ProjectStatus({ status }: { status: LifecycleStatus }) {
  return <span className={`project-status status-${status.toLowerCase()}`}><span aria-hidden="true" className="status-mark" />{status}</span>;
}

export function ArchiveHeader() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <Link href="/" className="wordmark" aria-label="trinhdev home">trinh<span>dev</span></Link>
        <nav aria-label="Social links"><a href="https://www.linkedin.com/in/rtrin/">LinkedIn <span aria-hidden="true">↗</span></a><a href="https://x.com/trinh_dev">X <span aria-hidden="true">↗</span></a></nav>
      </header>
    </>
  );
}

export function ArchiveFooter() {
  return <footer className="site-footer"><p>Richard Trinh</p><p>A record of attempts. Not just highlights.</p><a href="mailto:richardtrinh452@gmail.com">Say hello <span aria-hidden="true">↗</span></a></footer>;
}

export function ProjectStory({ name, description, outcome, links, children, next }: {
  name: string;
  description: string;
  outcome: BusinessOutcome;
  links?: ReactNode;
  children: ReactNode;
  next: { href: string; name: string };
}) {
  return (
    <div className="archive-shell">
      <ArchiveHeader />
      <main id="main-content" className="story">
        <Link className="text-link back-link" href="/#past-attempts"><span aria-hidden="true">←</span> All attempts</Link>
        <header className="story-header"><p className="eyebrow">From the archive</p><h1>{name}</h1><p className="story-description">{description}</p></header>
        <div className="story-layout">
          <aside className="story-margin" aria-label="Project facts"><dl><div><dt>Lifecycle</dt><dd><ProjectStatus status="Closed" /></dd></div><div><dt>Business outcome</dt><dd>{outcome}</dd></div></dl>{links && <div className="story-links">{links}</div>}</aside>
          <div className="story-prose">{children}<div className="story-next"><span>Another attempt</span><Link className="text-link" href={next.href}>{next.name} <span aria-hidden="true">→</span></Link></div></div>
        </div>
      </main>
      <ArchiveFooter />
    </div>
  );
}
