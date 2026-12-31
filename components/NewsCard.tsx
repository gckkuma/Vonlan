import Link from 'next/link';
import { ArrowUpRight, Newspaper } from 'lucide-react';
import Image from '@/components/Img';
import { formatDate } from '@/lib/format';
import type { NewsPost } from '@/lib/cms';

export default function NewsCard({ post }: { post: NewsPost }) {
  return (
    <Link
      href={`/news/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-stone bg-white transition-all duration-200 hover:-translate-y-1 hover:border-brand-green hover:shadow-lg hover:shadow-brand-green/5"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-brand-forest">
        {post.photo ? (
          <Image
            src={post.photo}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-white/30">
            <Newspaper className="h-8 w-8" aria-hidden />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="line-clamp-2 text-base font-bold leading-snug text-brand-dark">{post.title}</h3>
        <p className="mt-2 line-clamp-2 text-left text-sm text-brand-muted">{post.text}</p>
        <div className="mt-auto flex items-center justify-between pt-5 text-sm">
          <span className="font-medium text-brand-muted">{formatDate(post.date)}</span>
          <ArrowUpRight
            className="h-5 w-5 text-brand-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-green"
            aria-hidden
          />
        </div>
      </div>
    </Link>
  );
}
