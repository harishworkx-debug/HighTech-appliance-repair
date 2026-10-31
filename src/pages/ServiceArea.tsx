import { useParams, Link, Navigate } from 'react-router-dom';
import {
  MapPin,
  HelpCircle,
  ArrowRight,
  Wrench,
  ShieldCheck,
  Building2,
  Thermometer,
} from 'lucide-react';
import { SEO, Breadcrumbs, BreadcrumbJsonLd } from '@/components/SEO';
import { CallButton } from '@/components/Header';
import {
  business,
  getLocation,
  locations,
  services,
  serviceLocationPath,
} from '@/data/business';
import { ScrollToTop } from '@/components/ScrollToTop';

export default function ServiceArea() {
  const { slug } = useParams();
  const areaSlug = slug?.replace(/^appliance-repair-/, '') || '';
  const location = getLocation(areaSlug);
  if (!location) return <Navigate to="/404" replace />;

  const isSanDiego = location.slug === 'san-diego-ca';
  const h1Title = isSanDiego
    ? 'Appliance Repair Service in San Diego, CA'
    : `Appliance Repair in ${location.name}, CA`;

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas' },
    { name: `${location.name}, CA` },
  ];

  return (
    <>
      <ScrollToTop />
      <SEO
        title={location.metaTitle}
        description={location.metaDescription}
        canonicalPath={`/appliance-repair-${location.slug}`}
      />
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumbs items={crumbs} />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-sm font-medium text-sky-300">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          {location.county} Service Area
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
          {h1Title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-300 leading-relaxed">
          {location.blurb}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <CallButton
            label={`Call ${business.phoneDisplay}`}
            className="!px-7 !py-4"
          />
          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-4 font-semibold text-white transition-colors hover:border-sky-400 hover:bg-white/5"
          >
            Browse All Services
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>

        {/* Coverage Highlights: Neighborhoods & Zip Codes */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-sky-400">
            <Building2 className="h-5 w-5" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              {location.name} Coverage Grid
            </span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Key Neighborhoods Covered:
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {location.neighborhoods.map((n) => (
                  <span
                    key={n}
                    className="rounded-lg border border-white/10 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Zip Codes Serviced:
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {location.zipCodes.map((z) => (
                  <span
                    key={z}
                    className="rounded-lg border border-sky-500/20 bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-300"
                  >
                    {z}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Local info & Services Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-10">
            <section>
              <h2 className="text-2xl font-bold text-white">
                About Appliance Repair in {location.name}
              </h2>
              <p className="mt-4 text-slate-300 leading-relaxed">{location.localInfo}</p>
              
              <div className="mt-5 rounded-xl border border-sky-500/20 bg-slate-900/40 p-4">
                <div className="flex items-start gap-3">
                  <Thermometer className="h-5 w-5 shrink-0 text-sky-400 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Local Climate & Water Considerations:
                    </h3>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                      {location.climateContext} {location.waterProfile}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
                <Wrench className="h-6 w-6 text-sky-400" aria-hidden="true" />
                Individual Appliance Services in {location.name}
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Select a specific appliance below for specialized symptoms, diagnostic tips, and local dispatch in {location.name}:
              </p>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    to={serviceLocationPath(s.slug, location.slug)}
                    className="group rounded-xl border border-white/10 bg-slate-900/60 p-5 transition-all hover:border-sky-500/40 hover:bg-slate-800/60"
                  >
                    <p className="font-semibold text-white group-hover:text-sky-400 flex items-center justify-between">
                      <span>{s.name} in {location.name}</span>
                      <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 transition-all" />
                    </p>
                    <p className="mt-2 text-xs text-slate-400 line-clamp-2">
                      {s.short}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            {/* FAQs */}
            <section>
              <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
                <HelpCircle className="h-6 w-6 text-sky-400" aria-hidden="true" />
                {location.name} Appliance Repair FAQs
              </h2>
              <div className="mt-5 space-y-4">
                {location.faqs.map((f) => (
                  <details
                    key={f.q}
                    className="group rounded-xl border border-white/10 bg-slate-900/60 p-5"
                  >
                    <summary className="cursor-pointer list-none font-semibold text-white marker:content-none">
                      <span className="flex items-center justify-between gap-4">
                        {f.q}
                        <span className="text-sky-400 transition-transform group-open:rotate-45">
                          +
                        </span>
                      </span>
                    </summary>
                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="sticky top-24 rounded-2xl border border-sky-500/30 bg-gradient-to-br from-slate-900 via-[#0a1628] to-slate-900 p-6 shadow-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-2.5 py-0.5 text-xs font-semibold text-sky-400 border border-sky-500/20">
                <ShieldCheck className="h-3 w-3" />
                Licensed Technician Dispatch
              </span>
              <p className="mt-3 text-2xl font-extrabold text-white">
                In {location.name}?
              </p>
              <p className="mt-2 text-xs text-slate-300">
                Call to check real-time schedule openings and arrange a mobile diagnostic visit today.
              </p>
              <div className="mt-5">
                <CallButton
                  label={`Call ${business.phoneDisplay}`}
                  className="w-full !py-3.5"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <h3 className="font-bold text-white">Other Service Areas</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {locations
                  .filter((l) => l.slug !== location.slug)
                  .map((l) => (
                    <li key={l.slug}>
                      <Link
                        to={`/appliance-repair-${l.slug}`}
                        className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-400"
                      >
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                        {l.name}, CA
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
