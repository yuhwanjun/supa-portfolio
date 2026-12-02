import { getPayload } from 'payload';
import config from '@payload-config';
import './portfolio.css';

export const dynamic = 'force-dynamic';

export default async function Portfolio() {
  const cms = await getPayload({ config });
  const { docs: projects } = await cms.find({ collection: 'projects', pagination: false, sort: 'slug', overrideAccess: false });
  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <h1 className="mb-12 text-5xl font-semibold tracking-tight">포트폴리오</h1>
      <section aria-label="프로젝트">
        {projects.map(({ slug, title, summary }) => (
          <article key={slug} className="border-t border-stone-300 py-8">
            <h2 className="text-2xl font-medium">{title}</h2>
            <p className="mt-3 whitespace-pre-line text-stone-600">{summary}</p>
          </article>
        ))}
        {!projects.length && <p>프로젝트를 준비하고 있습니다.</p>}
      </section>
    </main>
  );
}
