import type { Metadata } from 'next';
import { Suspense } from 'react';
import PageHeader from '@/components/PageHeader';
import HeroPhotoWall from '@/components/HeroPhotoWall';
import ProjectsExplorer from '@/components/ProjectsExplorer';
import BlueprintStats from '@/components/BlueprintStats';
import ProjectRegisterTable from '@/components/ProjectRegisterTable';
import SectionHeading from '@/components/SectionHeading';
import { META_DESCRIPTIONS, SITE } from '@/lib/data/site';
import { getAllProjects } from '@/lib/cms';
import { PORTFOLIO_VALUE, sectorTotals } from '@/lib/data/projects';
import { SECTOR_MAP, type SectorSlug } from '@/lib/data/sectors';

export const metadata: Metadata = {
  title: 'Projects',
  description: META_DESCRIPTIONS.projects,
  alternates: { canonical: '/projects' },
  openGraph: { title: `Projects · ${SITE.shortName}`, description: META_DESCRIPTIONS.projects, url: `${SITE.url}/projects` },
};

const BAR_ORDER: SectorSlug[] = ['water-supply', 'buildings', 'highways-bridges', 'power-energy'];

// A cross-sector mix of real project photos for the hero backdrop wall.
const HERO_PHOTOS = [
  'alila-aerial',
  'sobhadanavi-power-1',
  'premadasa-stadium-1',
  'cargills-square',
  'galadari-ballroom-1',
  'live-kaduwela-bridge',
  'live-300mw',
  'araliya-lounge',
  'live-panama-tower',
  'ritz-carlton-villa',
  'och-viaduct2',
  'live-negombo-wtp',
];

export const revalidate = 3600;

export default async function ProjectsPage() {
  const projects = await getAllProjects();
  const totals = sectorTotals(projects);
  const total = projects.length;
  const valueBn = (PORTFOLIO_VALUE / 1e9).toFixed(1);
  const bars = BAR_ORDER.map((s) => ({
    label: SECTOR_MAP[s].shortName,
    value: (totals[s]?.value ?? 0) / 1e9,
    count: totals[s]?.count ?? 0,
  }));

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Projects delivered across Sri Lanka & the Maldives"
        intro={`${total} infrastructure projects spanning water, buildings, roads & bridges, and power — over Rs ${valueBn} billion in contract value. Filter by sector or view our international work.`}
        backdrop={<HeroPhotoWall dir="/images/work" photos={HERO_PHOTOS} />}
        lightBackdrop
      />

      {/* Figures — the real numbers behind the portfolio */}
      <section className="relative isolate overflow-hidden bg-brand-forest py-16 text-white sm:py-20">
        <div className="bp-grid absolute inset-0 opacity-40" aria-hidden />
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-brand-green/15 blur-[120px]" aria-hidden />
        <div className="container-x relative">
          <SectionHeading
            dark
            eyebrow="The numbers"
            title="A portfolio measured in billions"
            description="Every figure below is taken from our project records — contract values in Sri Lankan Rupees, across four delivery sectors."
          />
          <div className="mt-10">
            <BlueprintStats projects={total} valueBn={PORTFOLIO_VALUE / 1e9} sectors={6} years={18} bars={bars} />
          </div>
        </div>
      </section>

      {/* Showcase — filterable cards */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Selected work"
            title="Explore the portfolio"
            description="Filter by sector, status or international work."
          />
          <div className="mt-10">
            <Suspense fallback={<div className="py-20 text-center text-brand-muted">Loading projects…</div>}>
              <ProjectsExplorer projects={projects} />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Full register — every project, like the source records */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Complete register"
            title="Every project, by sector"
            description="The full record of valued contracts — names, clients, values, years and status."
          />
          <div className="mt-10">
            <Suspense fallback={<div className="py-10 text-center text-brand-muted">Loading register…</div>}>
              <ProjectRegisterTable projects={projects} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
