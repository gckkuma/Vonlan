import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import AwardsSlider from '@/components/AwardsSlider';
import CountUp from '@/components/CountUp';
import Reveal from '@/components/Reveal';
import { AWARDS } from '@/lib/data/credentials';
import { CIDA_GRADES, META_DESCRIPTIONS, SITE } from '@/lib/data/site';

export const metadata: Metadata = {
  title: 'Credentials',
  description: META_DESCRIPTIONS.credentials,
  alternates: { canonical: '/credentials' },
  openGraph: { title: `Credentials · ${SITE.shortName}`, description: META_DESCRIPTIONS.credentials, url: `${SITE.url}/credentials` },
};

const CRED_STATS = [
  { value: 18, suffix: '+', label: 'Years of operation', sub: 'Since 2007' },
  { value: 3, suffix: '', label: 'Awards & honours', sub: 'National recognition' },
  { value: 4, suffix: '', label: 'CIDA-graded sectors', sub: 'C1 & C3' },
];

export default function CredentialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Credentials"
        title="Awarded and accredited"
        intro="CIDA C1 graded and recognised at national level for construction performance."
        image="/images/hero/sobhadanavi.jpg"
        imagePosition="center 55%"
      />

      {/* Credentials at a glance */}
      <section className="border-b border-brand-stone bg-white">
        <div className="container-x grid grid-cols-3 gap-6 py-10 sm:py-12">
          {CRED_STATS.map((s) => (
            <div key={s.label} className="text-center">
              <CountUp value={s.value} suffix={s.suffix} className="font-display text-3xl font-bold text-brand-green sm:text-4xl" />
              <div className="mt-1.5 text-sm font-semibold text-brand-dark">{s.label}</div>
              <div className="text-xs text-brand-muted">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CIDA grades */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="CIDA accreditation" title="Graded at the highest national level" />
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {CIDA_GRADES.map((c) => (
              <div key={c.sector} className="rounded-2xl border border-brand-stone bg-white p-6 text-center">
                <div className="text-3xl font-bold text-brand-green">CIDA {c.grade}</div>
                <div className="mt-2 text-sm font-medium text-brand-dark">{c.sector}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Awards" title="Recognised at national level" />
          <AwardsSlider awards={AWARDS} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-forest text-white">
        <div className="container-x flex flex-col items-start gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="max-w-xl text-2xl font-bold sm:text-3xl">Build with an award-winning team</h2>
          <Link href="/contact" className="btn-green">
            Get in touch <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
