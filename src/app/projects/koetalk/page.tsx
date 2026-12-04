import type { Metadata } from 'next';
import { ProjectStory } from '@/components/archive';

export const metadata: Metadata = {
  title: 'KoeTalk by Richard Trinh',
  description: 'My first app built and shipped end to end: an AI Japanese tutor, and a lesson in the difference between shipping and distribution.',
  alternates: { canonical: '/projects/koetalk' },
  openGraph: { title: 'KoeTalk by Richard Trinh', description: 'What I learned from building and shipping my first app end to end.', url: '/projects/koetalk', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Richard Trinh: A record of attempts' }] },
  twitter: { card: 'summary_large_image', title: 'KoeTalk by Richard Trinh', description: 'What I learned from building and shipping my first app end to end.', images: ['/opengraph-image'] },
};

export default function KoeTalkPage() {
  return (
    <ProjectStory name="KoeTalk" description="Practice Japanese through conversations with an AI tutor." outcome="Failed" next={{ href: '/projects/senbetsu', name: 'Senbetsu' }} links={<a className="text-link" href="https://koetalk.com">Visit KoeTalk <span aria-hidden="true">↗</span></a>}>
      <section><h2>The idea</h2><p>KoeTalk was a way to practice speaking Japanese with an AI tutor through voice conversations, roleplay, and free-form practice.</p></section>
      <section><h2>What happened</h2><p>This was the first app I built end to end and deployed to production. I was learning as I went, vibe coding, and juggling schoolwork at the same time.</p><p>Some parts felt clunky to use. I also struggled with marketing: getting the app built didn’t mean I knew how to get it in front of people.</p><p>I consider it a failed business attempt, and I’ve closed the project.</p></section>
      <section><h2>What I’m taking with me</h2><p>Between KoeTalk and Senbetsu, I learned how to take something from an idea to a shipped product, including setting up payments.</p><p className="lesson">Shipping is something I’ve learned to do. Marketing and distribution are what I need to learn next.</p></section>
    </ProjectStory>
  );
}
