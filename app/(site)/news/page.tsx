import type { Metadata } from 'next';
import NewsCard from '@/components/NewsCard';
import PageHeader from '@/components/PageHeader';
import { getNews } from '@/lib/cms';
import { SITE } from '@/lib/data/site';

export const revalidate = 3600;

const description = 'News and announcements from Vonlan Constructions, Sri Lanka.';

export const metadata: Metadata = {
  title: 'News',
  description,
  alternates: { canonical: '/news' },
  openGraph: { title: `News · ${SITE.shortName}`, description, url: `${SITE.url}/news` },
};

export default async function NewsPage() {
  const posts = await getNews();
  return (
    <>
      <PageHeader
        eyebrow="News"
        title="Latest from Vonlan"
        intro="Company news, project updates and announcements."
        image="/images/hero-construction.jpg"
      />
      <section className="section">
        <div className="container-x">
          {posts.length === 0 ? (
            <p className="py-10 text-center text-brand-muted">There is no news yet. Please check back soon.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <NewsCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
