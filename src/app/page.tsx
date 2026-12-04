import Link from 'next/link';
import { ArchiveFooter, ArchiveHeader, ProjectStatus } from '@/components/archive';

export default function Home() {
  return (
    <div className="archive-shell">
      <ArchiveHeader />
      <main id="main-content">
        <section className="introduction" aria-labelledby="intro-heading">
          <p className="eyebrow">Richard Trinh · A personal project archive</p>
          <h1 id="intro-heading">I build things on the internet.<br /><em>Sometimes they make money.</em></h1>
          <p className="intro-copy">Side projects and small businesses. What I’m building, what I’ve tried, and what happened—including the failures.</p>
          <a className="text-link intro-link" href="#building">Here’s what I’m working on <span aria-hidden="true">↓</span></a>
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
          <div className="section-heading"><h2 id="past-heading">Past attempts</h2><p>Not every project<br /> becomes a business.</p></div>
          <div>
            <p className="section-intro">These didn’t work out as businesses.<br />They still belong here.</p>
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

        <section className="notebook-section closing-note" aria-labelledby="learning-heading">
          <div className="section-heading"><h2 id="learning-heading">A note to myself</h2></div>
          <p>I’ve learned to build and ship.<br /><em>Now I need to get better at getting things in front of people.</em></p>
        </section>
      </main>
      <ArchiveFooter />
    </div>
  );
}
