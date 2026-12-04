import type { Metadata } from 'next';
import { ProjectStory } from '@/components/archive';

export const metadata: Metadata = {
  title: 'Senbetsu by Richard Trinh',
  description: 'A tab-management Chrome extension that reached 11 users. What I learned about shipping an extension, and why I closed it as a business.',
  alternates: { canonical: '/projects/senbetsu' },
  openGraph: { title: 'Senbetsu by Richard Trinh', description: '11 users, a shipped Chrome extension, and more to learn about distribution.', url: '/projects/senbetsu', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Richard Trinh: A record of attempts' }] },
  twitter: { card: 'summary_large_image', title: 'Senbetsu by Richard Trinh', description: '11 users, a shipped Chrome extension, and more to learn about distribution.', images: ['/opengraph-image'] },
};

export default function SenbetsuPage() {
  return (
    <ProjectStory name="Senbetsu" description="An AI-powered tab manager for a less cluttered browser." outcome="Failed" next={{ href: '/projects/koetalk', name: 'KoeTalk' }} links={<a className="text-link" href="https://github.com/rtrin/senbetsu">Public source <span aria-hidden="true">↗</span></a>}>
      <section><h2>The idea</h2><p>A Chrome extension for organizing tabs, saving groups, and freeing memory by offloading inactive tabs.</p></section>
      <section><h2>What happened</h2><p>Senbetsu got further than KoeTalk in finding users: it reached 11. I was still learning while building, this time figuring out how to ship an extension to the Chrome Web Store.</p><p>It ran into much the same problems: rough edges in the experience, and not knowing how to market and distribute it well enough. I consider it a failed business attempt.</p><p>The project is closed as a business, but I still use it personally. I’m not planning regular updates, just occasional changes if I need something myself. Closed doesn’t mean the website is necessarily offline.</p></section>
      <section><h2>What I’m taking with me</h2><p>Shipping an extension was a different kind of end-to-end learning. Alongside KoeTalk, it helped me learn how to build, deploy, and set up payments.</p><p className="lesson">I can get a product out the door. Next, I need to get better at helping people find it.</p></section>
    </ProjectStory>
  );
}
