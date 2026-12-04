import Link from 'next/link';
import { ArchiveFooter, ArchiveHeader, ProjectStatus } from '@/components/archive';

export default function Home() {
  return (
    <div className="archive-shell">
      <ArchiveHeader />
      <main id="main-content">
        <section className="introduction" aria-labelledby="intro-heading">
          <h1 id="intro-heading">Hi, I’m Richard Trinh.</h1>
          <p className="intro-lead">I build things on the internet. Sometimes they make money.</p>
          <p className="intro-copy">Side projects and small businesses. What I’m building, what I’ve tried, and what happened, including the failures.</p>
        </section>

        <section id="building" className="notebook-section" aria-labelledby="building-heading">
          <div className="section-heading"><h2 id="building-heading">Building now</h2></div>
          <div className="current-projects">
            <article className="current-project">
              <div className="project-heading"><h3>Cozy</h3><ProjectStatus status="Building" /></div>
              <p>Helping people reimagine their space on a budget.</p>
            </article>
            <article className="current-project">
              <div className="project-heading"><h3>Unloop</h3><ProjectStatus status="Building" /></div>
              <p>Less doomscrolling. More time for real life.</p>
            </article>
          </div>
        </section>

        <section id="past-attempts" className="notebook-section past-section" aria-labelledby="past-heading">
          <div className="section-heading"><h2 id="past-heading">Past attempts</h2></div>
          <div>
            <article className="past-project">
              <div className="project-heading"><h3><Link href="/projects/koetalk">KoeTalk <span aria-hidden="true">↗</span></Link></h3><ProjectStatus status="Closed" /></div>
              <p>Practice Japanese through conversations with an AI tutor.</p>
              <p className="project-note">My first app shipped end to end. Building it was one lesson; getting it in front of people was another.</p>
              <div className="project-bottom"><span className="outcome">Business outcome: Failed</span><Link className="text-link" href="/projects/koetalk">What happened <span aria-hidden="true">→</span><span className="sr-only"> with KoeTalk</span></Link></div>
            </article>
            <article className="past-project">
              <div className="project-heading"><h3><Link href="/projects/senbetsu">Senbetsu <span aria-hidden="true">↗</span></Link></h3><ProjectStatus status="Closed" /></div>
              <p>An AI-powered tab manager for a less cluttered browser.</p>
              <p className="project-note">A Chrome extension that reached 11 users. I still use it myself, but I’m no longer growing it as a business.</p>
              <div className="project-bottom"><span className="outcome">Business outcome: Failed</span><Link className="text-link" href="/projects/senbetsu">What happened <span aria-hidden="true">→</span><span className="sr-only"> with Senbetsu</span></Link></div>
            </article>
          </div>
        </section>

      </main>
      <ArchiveFooter />
    </div>
  );
}
