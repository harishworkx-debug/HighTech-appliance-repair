import { useParams, Link, Navigate } from 'react-router-dom';
import {
  Phone,
  AlertTriangle,
  Wrench,
  Info,
  HelpCircle,
  ArrowRight,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  BadgePercent,
  Clock,
  Award,
} from 'lucide-react';
import {
  SEO,
  Breadcrumbs,
  BreadcrumbJsonLd,
} from '@/components/SEO';
import { CallButton } from '@/components/Header';
import {
  business,
  getService,
  getServicesRelated,
  locations,
  serviceLocationPath,
} from '@/data/business';
import { ScrollToTop } from '@/components/ScrollToTop';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug || '');
  if (!service) return <Navigate to="/404" replace />;
  const related = getServicesRelated(service.slug);

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.name },
  ];

  return (
    <>
      <ScrollToTop />
      <SEO
        title={service.metaTitle}
        description={service.metaDescription}
        canonicalPath={`/${service.slug}`}
      />
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumbs items={crumbs} />

      {/* Hero Section - Pure Service Intent */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.image}
            alt={service.imageAlt}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070f1f] via-[#070f1f]/90 to-[#070f1f]/40" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <ShieldCheck className="h-4 w-4" />
              Specialized Appliance Diagnostics
            </span>
            <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
              {service.name} Services & Diagnostics
            </h1>
            <p className="mt-5 text-lg text-slate-300 leading-relaxed">
              {service.intro}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CallButton
                label={`Schedule ${service.name}`}
                className="!px-7 !py-4"
              />
              <a
                href="#local-areas"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-4 font-semibold text-white transition-colors hover:border-sky-400 hover:bg-white/5"
              >
                Find Local Service Area
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Highlights Bar */}
      <section className="border-b border-white/10 bg-slate-900/90 py-5">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white">90-Day Warranty</p>
                <p className="text-[11px] text-slate-400">Parts & Labor Covered</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <BadgePercent className="h-5 w-5 text-sky-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white">Diagnostic Fee Waived</p>
                <p className="text-[11px] text-slate-400">With completed repair</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-sky-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white">Licensed & Insured</p>
                <p className="text-[11px] text-slate-400">CA BHGS Registered</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-5 w-5 text-sky-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white">Same-Day Service</p>
                <p className="text-[11px] text-slate-400">Direct mobile dispatch</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Coverage Bar */}
      <section className="border-b border-white/10 bg-slate-900/80 py-6">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col items-center gap-3 md:flex-row md:justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Brands Serviced for {service.name}:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {service.brandCoverage.map((brand) => (
                <span
                  key={brand}
                  className="rounded-lg border border-white/10 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="space-y-12 lg:col-span-2">
            {/* Symptoms */}
            <section>
              <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
                <AlertTriangle className="h-6 w-6 text-sky-400" aria-hidden="true" />
                Common Symptoms Requiring {service.name}
              </h2>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.symptoms.map((s) => (
                  <li
                    key={s}
                    className="rounded-xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-300"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </section>

            {/* Urgent Booking Intent Problem Section */}
            {service.bookingKeywords && service.bookingKeywords.length > 0 && (
              <section className="rounded-2xl border border-sky-500/20 bg-gradient-to-br from-slate-900 via-[#0a1628] to-slate-900 p-6">
                <div className="flex items-center gap-2 text-sky-400">
                  <ShieldCheck className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Immediate Diagnostic Signals
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-white">
                  Common Failure Modes Requiring Prompt {service.name}
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  If your household unit is exhibiting any of these primary failure indicators, our technicians provide direct telephone dispatch and on-site testing:
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {service.bookingKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-300 capitalize"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Component Focus & Diagnostic Scope */}
            <section>
              <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
                <Cpu className="h-6 w-6 text-sky-400" aria-hidden="true" />
                Key Components Tested & Replaced
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Our technicians test each critical subsystem before recommending component replacement:
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.componentFocus.map((comp) => (
                  <div
                    key={comp}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900/60 p-4 text-sm font-medium text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                    <span>{comp}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Appliance Configurations Serviced */}
            {service.applianceTypes && service.applianceTypes.length > 0 && (
              <section className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
                <h2 className="text-xl font-bold text-white">
                  {service.name} Configurations We Service
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {service.applianceTypes.map((type) => (
                    <div
                      key={type}
                      className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-slate-800/60 px-3.5 py-2.5 text-xs font-medium text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                      <span>{type}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Causes */}
            <section>
              <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
                <Info className="h-6 w-6 text-sky-400" aria-hidden="true" />
                Possible Causes & Failure Modes
              </h2>
              <ul className="mt-5 space-y-3">
                {service.causes.map((c) => (
                  <li
                    key={c}
                    className="flex gap-3 rounded-xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-300"
                  >
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sky-400"
                      aria-hidden="true"
                    />
                    {c}
                  </li>
                ))}
              </ul>
            </section>

            {/* Process */}
            <section>
              <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
                <Wrench className="h-6 w-6 text-sky-400" aria-hidden="true" />
                Our Repair & Diagnostic Process
              </h2>
              <ol className="mt-5 space-y-4">
                {service.process.map((p, i) => (
                  <li
                    key={p}
                    className="flex gap-4 rounded-xl border border-white/10 bg-slate-900/60 p-5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sm font-bold text-sky-400">
                      {i + 1}
                    </span>
                    <p className="text-sm text-slate-300">{p}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Dedicated Local Service Hub Section */}
            <section id="local-areas" className="scroll-mt-24 rounded-2xl border border-sky-500/30 bg-gradient-to-br from-slate-900 via-[#0a1628] to-slate-900 p-6 sm:p-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-400 border border-sky-500/20">
                <MapPin className="h-3.5 w-3.5" />
                Local Service Pages
              </span>
              <h2 className="mt-3 text-2xl font-bold text-white">
                Find {service.name} Near You
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Select your city below for localized service details, neighborhood arrival times, and area-specific repair guides:
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {locations.map((loc) => (
                  <Link
                    key={loc.slug}
                    to={serviceLocationPath(service.slug, loc.slug)}
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-slate-800/60 p-4 transition-all hover:border-sky-400 hover:bg-slate-800"
                  >
                    <div>
                      <p className="font-semibold text-white group-hover:text-sky-300">
                        {service.name} in {loc.name}
                      </p>
                      <p className="text-xs text-slate-400">
                        Serving {loc.zipCodes.slice(0, 3).join(', ')} & more
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 group-hover:text-sky-400 transition-transform" />
                  </Link>
                ))}
              </div>
            </section>

            {/* Considerations */}
            <section>
              <h2 className="text-2xl font-bold text-white">
                Troubleshooting & Care Tips
              </h2>
              <ul className="mt-5 space-y-3">
                {service.considerations.map((c) => (
                  <li
                    key={c}
                    className="flex gap-3 text-sm text-slate-300"
                  >
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sky-400"
                      aria-hidden="true"
                    />
                    {c}
                  </li>
                ))}
              </ul>
            </section>

            {/* FAQs */}
            <section>
              <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
                <HelpCircle className="h-6 w-6 text-sky-400" aria-hidden="true" />
                {service.name} Technical FAQs
              </h2>
              <div className="mt-5 space-y-4">
                {service.faqs.map((f) => (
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
                    <p className="mt-3 text-sm text-slate-400">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="sticky top-24 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-[#0a1628] p-6">
              <p className="text-sm text-slate-400">Direct Phone Dispatch</p>
              <p className="mt-1 text-2xl font-extrabold text-white">
                {service.name}
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Call our certified team to describe the symptom and get immediate schedule options.
              </p>
              <div className="mt-5">
                <CallButton
                  label={`Call ${business.phoneDisplay}`}
                  className="w-full"
                />
              </div>
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
                <h3 className="font-bold text-white">Related Services</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link
                        to={`/${r.slug}`}
                        className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-400"
                      >
                        <ArrowRight
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                        {r.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <h3 className="font-bold text-white">Service Locations</h3>
              <p className="mt-1 text-xs text-slate-400">
                Explore local guides and neighborhood dispatch:
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {locations.map((l) => (
                  <li key={l.slug}>
                    <Link
                      to={serviceLocationPath(service.slug, l.slug)}
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-400"
                    >
                      <MapPin
                        className="h-4 w-4"
                        aria-hidden="true"
                      />
                      {service.name} in {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
