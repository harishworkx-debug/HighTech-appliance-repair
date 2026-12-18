import { Link } from 'react-router-dom';
import { FolderOpen, MapPin, ArrowRight, Phone } from 'lucide-react';
import { SEO, Breadcrumbs, BreadcrumbJsonLd } from '@/components/SEO';
import { CallButton } from '@/components/Header';
import { business } from '@/data/business';
import { LOCATION_GROUPS } from '@/data/directoryLocations';

export default function LocationsDirectory() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Locations Directory' },
  ];

  const totalCities = LOCATION_GROUPS.reduce((sum, g) => sum + g.cities.length, 0);

  return (
    <>
      <SEO
        title={`Locations Directory | ${business.name}`}
        description={`Browse our nationwide appliance & refrigerator repair locations directory organized alphabetically (${totalCities}+ cities). Call ${business.phoneDisplay}.`}
        canonicalPath="/locations"
      />
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumbs items={crumbs} />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <MapPin className="h-4 w-4" />
            Alphabetical City Directory
          </span>
          <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
            Service Locations Directory
          </h1>
          <p className="mt-4 text-lg text-slate-300 leading-relaxed">
            Select an alphabetical city group below to view local refrigerator and appliance repair pages across {totalCities}+ communities.
          </p>
        </div>

        {/* Clean Folder/Group Cards Only (8 Groups) */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LOCATION_GROUPS.map((group) => (
            <Link
              key={group.slug}
              to={`/locations/${group.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-6 transition-all hover:border-sky-500/40 hover:bg-slate-800/80 hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/20">
                    <FolderOpen className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
                    {group.cities.length} Cities
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-bold text-white group-hover:text-sky-300">
                  {group.label}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Browse cities starting with {group.range}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-sky-400 group-hover:text-sky-300">
                <span>View {group.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-[#0a1628] p-8 text-center sm:p-10">
          <h2 className="text-2xl font-bold text-white">
            Need Immediate Refrigerator or Appliance Repair?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            Call our dispatch desk directly for same-day and next-day technician availability.
          </p>
          <div className="mt-6 flex justify-center">
            <CallButton label={`Call ${business.phoneDisplay}`} className="!px-7 !py-3.5" />
          </div>
        </div>
      </section>
    </>
  );
}
