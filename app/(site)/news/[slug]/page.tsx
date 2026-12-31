import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { ArrowLeft } from 'lucide-react';
import Image from '@/components/Img';
import Paragraphs from '@/components/Paragraphs';
import { getNews } from '@/lib/cms';
import { SITE } from '@/lib/data/site';
import { formatDate } from '@/lib/format';

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

const getPost = cache(async (slug: string) => (await getNews()).find((p) => p.slug === slug));

export async function generateStaticParams() {
  return (await getNews()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: 'News' };
  const description = post.text.replace(/\s+/g, ' ').slice(0, 160);
  const url = `/news/${post.slug}`;
  const images = post.photo ? [post.photo] : undefined;
  return {
    title: post.title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'article', title: post.title, description, url: `${SITE.url}${url}`, publishedTime: post.date, images },
    ...(images && { twitter: { card: 'summary_large_image', title: post.title, description, images } }),
  };
}

export default async function NewsPostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return (
    <>
      <section className="bg-brand-forest py-16 text-white sm:py-20">
        <div className="container-x">
          <Link href="/news" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden /> All news
          </Link>
          <h1 className="mt-6 max-w-4xl break-words text-3xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-sm text-white/60">{formatDate(post.date)}</p>
        </div>
      </section>
      <article className="section">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
          {post.photo && (
            <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-3xl">
              <Image src={post.photo} alt={post.title} fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
            </div>
          )}
          <Paragraphs text={post.text} className="text-lg leading-relaxed text-brand-dark" />
        </div>
      </article>
    </>
  );
}
