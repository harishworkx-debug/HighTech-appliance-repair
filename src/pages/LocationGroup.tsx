import { Link, useParams } from 'react-router-dom';
import { MapPin, ArrowLeft, ExternalLink } from 'lucide-react';
import { SEO, Breadcrumbs, BreadcrumbJsonLd } from '@/components/SEO';
import { CallButton } from '@/components/Header';
import { business } from '@/data/business';
import { LOCATION_GROUPS } from '@/data/directoryLocations';
import NotFound from '@/pages/NotFound';

export default function LocationGroup() {
  const { group: groupSlug } = useParams();
  const group = LOCATION_GROUPS.find((g) => g.slug === groupSlug);

  if (!group) {
    return <NotFound />;
  }

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Locations', path: '/locations' },
    { name: group.label },
  ];

  return (
    <>
      <SEO
        title={`${group.label} — Appliance Repair Locations | ${business.name}`}
        description={`Browse ${group.cities.length} local refrigerator and appliance repair city pages (${group.label}). Call ${business.phoneDisplay}.`}
        canonicalPath={`/locations/${group.slug}`}
      />
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumbs items={crumbs} />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              to="/locations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Location Groups
            </Link>
            <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              {group.label} ({group.cities.length} Cities)
            </h1>
            <p className="mt-2 text-slate-300 text-sm">
              Select your city below to visit the dedicated local appliance repair page.
            </p>
          </div>
          <CallButton label={`Call ${business.phoneDisplay}`} />
        </div>

        {/* City Links Grid */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {group.cities.map((city) => (
            <a
              key={city.slug}
              href={city.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:border-sky-500/40 hover:bg-slate-800/80 hover:text-white"
            >
              <span className="flex items-center gap-2 truncate">
                <MapPin className="h-4 w-4 shrink-0 text-sky-400" />
                <span className="truncate">{city.name}</span>
              </span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-sky-400" />
            </a>
          ))}
        </div>

        {/* Other Groups Navigation */}
        <div className="mt-14 border-t border-white/10 pt-8">
          <h2 className="text-lg font-bold text-white">Browse Other City Groups</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {LOCATION_GROUPS.map((g) => (
              <Link
                key={g.slug}
                to={`/locations/${g.slug}`}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  g.slug === group.slug
                    ? 'bg-sky-500 text-white'
                    : 'border border-white/10 bg-slate-900/60 text-slate-300 hover:border-sky-400 hover:text-white'
                }`}
              >
                {g.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
