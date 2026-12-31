import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Briefcase, CalendarDays } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import CareersForm from '@/components/CareersForm';
import Paragraphs from '@/components/Paragraphs';
import Reveal from '@/components/Reveal';
import { getOpenVacancies } from '@/lib/cms';
import { formatDate } from '@/lib/format';
import { CAREERS, ROLES } from '@/lib/data/careers';
import { META_DESCRIPTIONS, SITE } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Careers',
  description: META_DESCRIPTIONS.careers,
  alternates: { canonical: '/careers' },
  openGraph: { title: `Careers · ${SITE.shortName}`, description: META_DESCRIPTIONS.careers, url: `${SITE.url}/careers` },
};

export const revalidate = 3600;

export default async function CareersPage() {
  const vacancies = await getOpenVacancies();
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title={CAREERS.headline}
        intro={CAREERS.intro}
        image="/images/hero/careers.jpg"
        imagePosition="center 62%"
      />

      {/* Why Vonlan */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Why Vonlan" title="Build something that matters" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAREERS.why.map((w) => (
              <li key={w} className="flex gap-3 rounded-2xl border border-brand-stone bg-white p-6">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-greenLight text-brand-green">
                  <Check className="h-3.5 w-3.5" aria-hidden />
                </span>
                <span className="text-sm leading-relaxed text-brand-dark">{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Current vacancies — from the admin panel, until their closing date */}
      {vacancies.length > 0 && (
        <section id="vacancies" className="section scroll-mt-20 border-t border-brand-stone">
          <div className="container-x">
            <SectionHeading eyebrow="Now hiring" title="Current vacancies" />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {vacancies.map((v) => (
                <article key={v.id} className="flex flex-col rounded-2xl border border-brand-stone bg-white p-6 sm:p-8">
                  <h3 className="break-words text-xl font-bold text-brand-dark">{v.title}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm font-medium text-brand-greenDark">
                    <CalendarDays className="h-4 w-4 shrink-0" aria-hidden /> Apply by {formatDate(v.closingDate)}
                  </p>
                  <Paragraphs text={v.description} className="mb-6 mt-4 text-sm leading-relaxed text-brand-muted" />
                  <Link
                    href={`/careers?position=${encodeURIComponent(v.title)}#apply`}
                    className="btn-green mt-auto self-start"
                    aria-label={`Apply for ${v.title}`}
                  >
                    Apply <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Roles */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Open disciplines" title="Roles we recruit for" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ROLES.map((r) => (
              <Reveal key={r.title}>
                <div className="flex h-full flex-col rounded-2xl border border-brand-stone bg-brand-offwhite p-6">
                  <Briefcase className="h-6 w-6 text-brand-green" aria-hidden />
                  <h3 className="mt-4 text-base font-bold text-brand-dark">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">{r.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="section scroll-mt-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <SectionHeading
            eyebrow="Apply now"
            title="Send us your application"
            description="Tell us about yourself and attach your CV. Our HR team reviews every application and will be in touch if your profile matches a current opening."
          />
          <Suspense>
            <CareersForm vacancies={vacancies.map((v) => v.title)} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
