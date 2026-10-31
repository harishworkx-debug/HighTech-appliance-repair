import { useParams, Link, Navigate } from 'react-router-dom';
import {
  Phone,
  AlertTriangle,
  Info,
  HelpCircle,
  ArrowRight,
  MapPin,
  Wrench,
  ShieldCheck,
  CheckCircle2,
  Star,
  Sparkles,
  Thermometer,
  Calendar,
  Building2,
  Clock,
  Award,
  Layers,
  FileCheck2,
  BadgePercent,
  Check,
} from 'lucide-react';
import { SEO, Breadcrumbs, BreadcrumbJsonLd } from '@/components/SEO';
import { CallButton } from '@/components/Header';
import {
  business,
  getService,
  getLocation,
  getServicesRelated,
  locations,
  services,
  serviceLocationPath,
  getServiceLocationMeta,
  getServiceLocationKeywords,
  getLocalApplianceInsight,
  getCompletedRepairFor,
} from '@/data/business';
import { reviews, type Review } from '@/data/reviews';
import { ScrollToTop } from '@/components/ScrollToTop';
import ServiceDetail from '@/pages/ServiceDetail';

export default function ServiceLocation() {
  const { slug } = useParams();
  const raw = slug || '';

  // If the slug is exactly a service slug, render the service detail page.
  if (services.some((s) => s.slug === raw)) {
    return <ServiceDetail />;
  }

  let serviceSlug = '';
  let locationSlug = '';
  for (const s of services.map((s) => s.slug)) {
    if (raw.startsWith(`${s}-`)) {
      const rest = raw.slice(s.length + 1);
      if (locations.some((l) => l.slug === rest)) {
        serviceSlug = s;
        locationSlug = rest;
        break;
      }
    }
  }

  const service = getService(serviceSlug);
  const location = getLocation(locationSlug);
  if (!service || !location) return <Navigate to="/404" replace />;

  const meta = getServiceLocationMeta(service, location);
  const semanticKeywords = getServiceLocationKeywords(service, location);
  const localInsight = getLocalApplianceInsight(service, location);
  const completedJob = getCompletedRepairFor(service.slug, location.slug);

  const related = getServicesRelated(service.slug).slice(0, 3);
  const otherAreas = locations
    .filter((l) => l.slug !== location.slug)
    .slice(0, 6);

  // Filter reviews matching this service or high ratings
  const serviceReviewMatches = reviews.filter((r) => {
    const text = `${r.content} ${(r.tags || []).join(' ')}`.toLowerCase();
    if (service.slug === 'refrigerator-repair' || service.slug === 'freezer-repair' || service.slug === 'ice-maker-repair') {
      return text.includes('fridge') || text.includes('refrigerator') || text.includes('compressor');
    }
    if (service.slug === 'washer-repair' || service.slug === 'dryer-repair') {
      return text.includes('washer') || text.includes('dryer');
    }
    if (service.slug === 'oven-repair' || service.slug === 'stove-and-range-repair') {
      return text.includes('oven') || text.includes('stove');
    }
    if (service.slug === 'microwave-repair') {
      return text.includes('microwave');
    }
    return r.rating === 5;
  });

  const displayReviews: Review[] =
    serviceReviewMatches.length >= 2
      ? serviceReviewMatches.slice(0, 2)
      : reviews.slice(0, 2);

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.name, path: `/${service.slug}` },
    { name: `${service.name} in ${location.name}` },
  ];

  // Dynamic FAQs matching customer intent
  const dynamicLocalFaqs = [
    {
      q: `How quickly can a ${service.synonyms[0]?.toLowerCase() || 'technician'} arrive in ${location.name}?`,
      a: `We offer same-day and next-day appointment availability throughout ${location.name}. Our mobile service vehicles carry calibrated diagnostic equipment and common OEM replacement parts, with technicians providing a 30-minute arrival call before arriving in ${location.neighborhoods.slice(0, 3).join(', ')}.`,
    },
    {
      q: `How does your diagnostic fee work?`,
      a: `We provide complete diagnostic evaluation with upfront flat-rate quotes. If you approve the repair, your diagnostic service fee is 100% waived into the completed job cost.`,
    },
    {
      q: `What warranty do you provide on ${service.name.toLowerCase()} in ${location.name}?`,
      a: `All completed repairs in ${location.name} include our comprehensive 90-Day Parts & Labor Warranty. If the replaced component fails within 90 days, we return and resolve it at zero additional cost.`,
    },
    {
      q: `Do you service all neighborhoods across ${location.name}?`,
      a: `Yes, we cover all residential neighborhoods across ${location.name}, including ${location.neighborhoods.join(', ')}, and postal zip codes ${location.zipCodes.join(', ')}.`,
    },
    {
      q: `What brands of ${service.name.toLowerCase()} do you service?`,
      a: `We service all major brands including ${service.brandCoverage.join(', ')}, as well as luxury built-in configurations.`,
    },
    ...location.faqs,
  ];

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.name,
    name: `${service.name} in ${location.name}, CA`,
    description: meta.description,
    provider: {
      '@type': 'LocalBusiness',
      name: business.name,
      telephone: business.phoneDisplay,
      url: `https://${business.domain}`,
      areaServed: {
        '@type': 'City',
        name: location.name,
        containedInPlace: {
          '@type': 'AdministrativeArea',
          name: location.county,
        },
        postalCode: location.zipCodes,
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: business.rating,
        reviewCount: business.reviewCount,
      },
    },
    areaServed: {
      '@type': 'City',
      name: location.name,
      postalCode: location.zipCodes,
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: dynamicLocalFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <ScrollToTop />
      <SEO
        title={meta.title}
        description={meta.description}
        canonicalPath={serviceLocationPath(service.slug, location.slug)}
      />
      <BreadcrumbJsonLd items={crumbs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Breadcrumbs items={crumbs} />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.image}
            alt={`${service.name} in ${location.name}, CA`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070f1f] via-[#070f1f]/95 to-[#070f1f]/55" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-300">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {location.name}, CA · {location.county}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                {business.warranty}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                <Clock className="h-3.5 w-3.5 text-sky-400" />
                Same-Day Mobile Dispatch
              </span>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl tracking-tight">
              {meta.h1}
            </h1>

            <p className="mt-3 text-lg font-medium text-sky-300">
              {meta.tagline}
            </p>

            <p className="mt-4 text-base text-slate-300 leading-relaxed sm:text-lg">
              {meta.description} {business.name} connects {location.name} households with licensed master technicians, transparent upfront quotes, and full warranty protection.
            </p>

            {/* Semantic Keywords Badges */}
            <div className="mt-5 flex flex-wrap gap-2 text-xs">
              {semanticKeywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-md border border-white/10 bg-slate-900/80 px-2.5 py-1 text-slate-300"
                >
                  {kw}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CallButton
                label={`Call ${business.phoneDisplay}`}
                className="!px-7 !py-4"
              />
              <Link
                to={`/${service.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-4 font-semibold text-white transition-colors hover:border-sky-400 hover:bg-white/5"
              >
                Technical Guide for {service.name}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Highlights Bar */}
      <section className="border-y border-white/10 bg-slate-900/80 py-5">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Licensed & Insured</p>
                <p className="text-[11px] text-slate-400">CA BHGS Registered</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">90-Day Warranty</p>
                <p className="text-[11px] text-slate-400">Parts & Labor Covered</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
                <BadgePercent className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Waived Diagnostic</p>
                <p className="text-[11px] text-slate-400">Free with any repair</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Star className="h-5 w-5 fill-current" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">4.5-Star Rated</p>
                <p className="text-[11px] text-slate-400">35+ Verified Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Body with Exact Recommended H2 Hierarchy */}
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="space-y-14 lg:col-span-2">
            
            {/* 1. Services in Location */}
            <section className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-sky-400">
                <Wrench className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Service Specialization
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-white">
                {service.name} Services in {location.name}
              </h2>
              <p className="mt-4 text-slate-300 leading-relaxed">
                {location.localInfo} When unexpected failures occur, HighTech Appliance Repair provides fast, comprehensive diagnostics for residential kitchens and laundry rooms across {location.name}.
              </p>

              <div className="mt-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {service.name} Configurations We Service:
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {service.applianceTypes.map((type) => (
                    <div
                      key={type}
                      className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-slate-800/60 px-3.5 py-2.5 text-xs font-medium text-slate-200"
                    >
                      <Check className="h-4 w-4 shrink-0 text-sky-400" />
                      <span>{type}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 2. Common Problems We Repair */}
            <section className="space-y-6">
              <div>
                <div className="flex items-center gap-2 text-sky-400">
                  <AlertTriangle className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Symptom Diagnosis
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-white">
                  Common {service.name} Problems We Repair
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  Our technicians identify and resolve both straightforward component wear and complex electrical or cooling breakdowns in {location.name}:
                </p>
              </div>

              {/* High-Priority Booking Problem Cards */}
              <div className="rounded-2xl border border-sky-500/30 bg-gradient-to-br from-slate-900 via-[#0a1628] to-slate-900 p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-sky-400">
                  Urgent Booking Symptoms in {location.name}:
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {service.bookingKeywords.slice(1).map((phrase) => (
                    <div
                      key={phrase}
                      className="flex items-center gap-2.5 rounded-lg border border-sky-500/20 bg-sky-500/10 px-3.5 py-2.5 text-xs font-medium text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                      <span className="capitalize">{phrase} in {location.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.symptoms.map((s) => (
                  <div
                    key={s}
                    className="rounded-xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-300"
                  >
                    <span className="font-semibold text-white">Symptom:</span> {s}
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-white/10 bg-slate-900/60 p-5">
                <h3 className="text-sm font-bold text-white">
                  Underlying Causes We Test & Replace:
                </h3>
                <ul className="mt-3 space-y-2">
                  {service.causes.map((c) => (
                    <li key={c} className="flex items-center gap-2 text-xs text-slate-300">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 3. Brands We Service */}
            <section className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-sky-400">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Manufacturer Coverage
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-white">
                {service.name} Brands We Service
              </h2>
              <p className="mt-3 text-sm text-slate-300">
                We service all leading domestic, European, and luxury appliance brands using factory-certified OEM replacement parts:
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {service.brandCoverage.map((brand) => (
                  <div
                    key={brand}
                    className="flex items-center justify-center rounded-xl border border-white/10 bg-slate-800/80 p-3.5 text-center text-xs font-bold text-slate-200 hover:border-sky-400 hover:text-white transition-colors"
                  >
                    {brand}
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                *Have a boutique or specialty brand not listed? Call {business.phoneDisplay} to verify part availability and schedule service.
              </p>
            </section>

            {/* 4. Our Repair Process */}
            <section>
              <div className="flex items-center gap-2 text-sky-400">
                <Wrench className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Service Protocol
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Our {service.name} Repair Process
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                We follow a rigorous, 4-step diagnostic and repair process designed to respect your home and schedule:
              </p>

              <ol className="mt-6 space-y-4">
                {[
                  {
                    step: 1,
                    title: 'Direct Dispatch & Arrival Courtesy Call',
                    desc: `Call our local line at ${business.phoneDisplay} to describe the issue and select your preferred arrival window. Our technician calls 30 minutes prior to arrival in ${location.name}.`,
                  },
                  {
                    step: 2,
                    title: 'Multi-Point Mechanical & Electrical Diagnosis',
                    desc: `We conduct systematic diagnostic testing — measuring electrical resistance, component voltage, thermal sensors, and mechanical assemblies to pinpoint root failure.`,
                  },
                  {
                    step: 3,
                    title: 'Upfront Flat-Rate Quote (No Hidden Fees)',
                    desc: `You receive a clear, printed quote detailing the needed OEM parts and labor. Your initial diagnostic fee is 100% applied toward the repair cost upon approval.`,
                  },
                  {
                    step: 4,
                    title: 'OEM Part Replacement & 90-Day Warranty',
                    desc: `We install factory-authorized components and run complete functional test cycles. All workmanship and parts are protected by our 90-Day Parts & Labor Warranty.`,
                  },
                ].map((item) => (
                  <li
                    key={item.step}
                    className="flex gap-4 rounded-xl border border-white/10 bg-slate-900/60 p-5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sm font-bold text-sky-400">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-xs text-slate-300 leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* 5. Why Choose Our Technicians */}
            <section className="space-y-6">
              <div>
                <div className="flex items-center gap-2 text-sky-400">
                  <Award className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Trust & Transparency
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-white">
                  Why Choose Our {location.name} Technicians
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  How HighTech Appliance Repair provides a superior repair experience compared to traditional contractors:
                </p>
              </div>

              {/* Trust Matrix */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-slate-900/60 p-5">
                  <FileCheck2 className="h-6 w-6 text-sky-400" />
                  <h3 className="mt-3 text-sm font-bold text-white">California BHGS Registered</h3>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    {business.license}. We carry active commercial general liability insurance up to $2,000,000 for your peace of mind.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-slate-900/60 p-5">
                  <ShieldCheck className="h-6 w-6 text-emerald-400" />
                  <h3 className="mt-3 text-sm font-bold text-white">90-Day Parts & Labor Warranty</h3>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    Every completed repair is covered by our ironclad warranty. If the same issue recurs within 90 days, we fix it for free.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-slate-900/60 p-5">
                  <BadgePercent className="h-6 w-6 text-sky-400" />
                  <h3 className="mt-3 text-sm font-bold text-white">Diagnostic Fee Waived</h3>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    When you choose to have us complete the repair, the diagnostic evaluation fee is 100% credited toward your bill.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-slate-900/60 p-5">
                  <Thermometer className="h-6 w-6 text-sky-400" />
                  <h3 className="mt-3 text-sm font-bold text-white">Local Climate Engineering</h3>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    {localInsight.headline}: {localInsight.environmentalChallenge.slice(0, 110)}...
                  </p>
                </div>
              </div>

              {/* Real Completed Repair Case Study */}
              {completedJob && (
                <div className="rounded-2xl border border-sky-500/30 bg-gradient-to-br from-slate-900 via-[#0b1b36] to-slate-900 p-6 sm:p-7 shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300 border border-sky-500/20">
                      <Wrench className="h-3.5 w-3.5" />
                      Recent Local Completed Repair
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {completedJob.turnaround} On-Site
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-white">
                    {completedJob.title}
                  </h3>
                  <p className="text-xs text-sky-300 font-medium">
                    {completedJob.brand} {completedJob.appliance} · {completedJob.neighborhood}
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs">
                    <div className="rounded-lg bg-slate-800/70 p-3 border border-white/5">
                      <p className="font-semibold text-slate-400 uppercase text-[10px] tracking-wider">Reported Issue</p>
                      <p className="mt-1 text-slate-200">{completedJob.issue}</p>
                    </div>
                    <div className="rounded-lg bg-slate-800/70 p-3 border border-white/5">
                      <p className="font-semibold text-slate-400 uppercase text-[10px] tracking-wider">Technical Diagnosis</p>
                      <p className="mt-1 text-slate-200">{completedJob.diagnosis}</p>
                    </div>
                    <div className="rounded-lg bg-slate-800/70 p-3 border border-white/5">
                      <p className="font-semibold text-slate-400 uppercase text-[10px] tracking-wider">Solution & Warranty</p>
                      <p className="mt-1 text-slate-200">{completedJob.solution} ({completedJob.warranty})</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Real Verified Customer Evidence */}
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white">
                      Verified Customer Testimonials
                    </h3>
                    <p className="text-xs text-slate-400">
                      Google Maps feedback from local homeowners:
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-amber-400">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-sm font-bold text-white">{business.rating}</span>
                    <span className="text-xs text-slate-400">({business.reviewCount} reviews)</span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {displayReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="flex flex-col justify-between rounded-xl border border-white/10 bg-slate-800/70 p-4 text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-1 text-amber-400">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>
                        <p className="mt-2.5 text-slate-300 italic leading-relaxed">
                          "{rev.content}"
                        </p>
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-white/10 flex justify-between items-center text-[11px]">
                        <span className="font-semibold text-white">{rev.author}</span>
                        <span className="text-slate-400">{rev.badges || 'Verified Review'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. Service Areas in Location */}
            <section className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-sky-400">
                <MapPin className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Geographic Coverage
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-white">
                {service.name} Service Areas in {location.name}
              </h2>
              <p className="mt-3 text-sm text-slate-300">
                We provide mobile diagnostic dispatch throughout all residential communities in {location.name}:
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Key Neighborhoods in {location.name}:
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
                    Postal Zip Codes Serviced:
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

                <p className="text-xs text-slate-400 mt-2">
                  {location.serviceRadiusNotes}
                </p>
              </div>
            </section>

            {/* 7. Frequently Asked Questions */}
            <section>
              <div className="flex items-center gap-2 text-sky-400">
                <HelpCircle className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Customer Clarifications
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Frequently Asked Questions
              </h2>
              <div className="mt-5 space-y-4">
                {dynamicLocalFaqs.map((f) => (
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
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="sticky top-24 rounded-2xl border border-sky-500/30 bg-gradient-to-br from-slate-900 via-[#0a1628] to-slate-900 p-6 shadow-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-2.5 py-0.5 text-xs font-semibold text-sky-400 border border-sky-500/20">
                <MapPin className="h-3 w-3" />
                {location.name} Dispatch
              </span>
              <p className="mt-3 text-xl font-bold text-white">
                Schedule {service.name} in {location.name}
              </p>
              <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                Same-day & next-day slots open. Diagnostic fee is waived when repair is completed.
              </p>
              <div className="mt-5">
                <CallButton
                  label={`Call ${business.phoneDisplay}`}
                  className="w-full !py-3.5"
                />
              </div>
              <p className="mt-3 text-center text-[11px] text-slate-400">
                Protected by our 90-Day Parts & Labor Warranty
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <h3 className="font-bold text-white">Other Services in {location.name}</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      to={serviceLocationPath(r.slug, location.slug)}
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-400"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      {r.name} in {location.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <h3 className="font-bold text-white">
                {service.name} in Nearby Cities
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {otherAreas.map((l) => (
                  <li key={l.slug}>
                    <Link
                      to={serviceLocationPath(service.slug, l.slug)}
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-400"
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" />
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
