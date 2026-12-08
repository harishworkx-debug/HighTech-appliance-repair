import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Star,
  MapPin,
  Wrench,
  ShieldCheck,
  Clock,
  HelpCircle,
  ArrowRight,
  AlertTriangle,
  Info,
  ChevronDown,
  CheckCircle2,
  Sparkles,
  Zap,
  Droplet,
  Flame,
  ThermometerSnowflake,
  ShieldAlert,
  Calendar,
  ThumbsUp,
  Truck,
  Layers,
  DollarSign,
  FileText,
  BadgeCheck,
  Building,
} from 'lucide-react';
import { SEO, LocalBusinessJsonLd } from '@/components/SEO';
import { CallButton } from '@/components/Header';
import { ServiceCard } from '@/components/ServiceCard';
import {
  business,
  services,
  locations,
  heroImage,
  sanDiegoImage,
  serviceLocationPath,
} from '@/data/business';
import { reviews, reviewSummary } from '@/data/reviews';
import { openBookingModal } from '@/components/BookingModal';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'refrigeration' | 'laundry' | 'cooking' | 'dishwasher'>('refrigeration');

  return (
    <>
      <SEO
        title={`Appliance Repair San Diego, CA | ${business.name}`}
        description={`Reliable appliance repair in San Diego, CA. EPA 608 Universal Certified & CA BHGS registered technicians for refrigerator, washer, dryer, dishwasher, & oven repair. Call ${business.phoneDisplay}.`}
        canonicalPath="/"
      />
      <LocalBusinessJsonLd />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="HighTech appliance technician troubleshooting residential kitchen appliances in San Diego"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070f1f] via-[#070f1f]/95 to-[#070f1f]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070f1f] via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-sky-300 backdrop-blur-md">
                <MapPin className="h-4 w-4 text-sky-400" aria-hidden="true" />
                Serving Greater San Diego County, CA
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-300">
                <Clock className="h-3.5 w-3.5 text-sky-400" />
                Same-Day & Next-Day Mobile Dispatch
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl tracking-tight">
              Reliable Appliance Repair in{' '}
              <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                San Diego, CA
              </span>
            </h1>

            <p className="mt-3 text-base sm:text-lg font-semibold text-sky-300">
              Refrigerator, Washer, Dryer, Oven &amp; Dishwasher Repair
            </p>

            <p className="mt-5 text-lg text-slate-300 leading-relaxed">
              Searching for trusted <strong>appliance repair in San Diego</strong> or certified <strong>appliance repair near me</strong>? When your refrigerator stops cooling, washer refuses to drain, or oven won’t heat, {business.name} provides direct telephone diagnostic dispatch, transparent flat-rate pricing, and certified same-day repair across San Diego and surrounding communities.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CallButton
                label={`Call ${business.phoneDisplay}`}
                className="!px-7 !py-4 text-base font-bold shadow-xl shadow-sky-500/30"
              />
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-7 py-4 text-base font-bold text-white shadow-lg shadow-emerald-500/25 transition-all hover:from-emerald-500 hover:to-teal-400"
              >
                <Calendar className="h-5 w-5" />
                <span>Book Diagnostic Online</span>
              </button>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-slate-900/60 px-5 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-sky-400 hover:bg-white/10"
              >
                Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Credibility highlights */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                <strong className="text-white">{business.rating} Stars</strong> · {business.reviewCount} Verified Reviews
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="h-4 w-4 text-sky-400" aria-hidden="true" />
                {business.diagnosticPricing}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <BadgeCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                {business.warranty}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Certification Bar (Surpassing Competitors) */}
      <section className="border-y border-white/10 bg-slate-900/80 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-white/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {[
            {
              icon: BadgeCheck,
              title: 'EPA 608 Universal',
              text: 'Refrigerant & Sealed System Certified',
            },
            {
              icon: ShieldCheck,
              title: 'CA BHGS Registered',
              text: 'Fully Licensed, Bonded & $2M Insured',
            },
            {
              icon: DollarSign,
              title: '$0 Diagnostic Fee',
              text: 'Waived with any completed repair',
            },
            {
              icon: Clock,
              title: '90-Day Guarantee',
              text: 'Full warranty on all parts & labor',
            },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3.5 px-4 py-5 sm:px-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400 shadow-sm border border-sky-500/20">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-white text-sm">{item.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Flagship Refrigeration & Cooling Diagnostic Center (Brand Positioning Module) */}
      <section className="mx-auto max-w-6xl px-4 pt-14">
        <div className="relative overflow-hidden rounded-3xl border border-sky-500/30 bg-gradient-to-br from-[#0c1f38] via-slate-900 to-[#071324] p-8 sm:p-12 shadow-2xl">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-500/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-300">
                  <ThermometerSnowflake className="h-3.5 w-3.5 text-sky-400" />
                  Flagship Specialty Focus
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  Topical Authority: {business.domain}
                </span>
              </div>

              <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                San Diego’s Dedicated Refrigeration & Cooling Diagnostic Center
              </h2>

              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                As our domain <strong>{business.domain}</strong> reflects, precision refrigeration diagnostics is our core technical specialty. Modern refrigerators and freezers utilize delicate dual-evaporator loops, variable-speed digital inverter compressors, and eco-friendly R-600a and R-134a refrigerants that demand specialized testing instruments and EPA-certified credentials.
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                <div className="flex items-start gap-2 rounded-xl bg-slate-900/60 p-3 border border-white/5">
                  <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                  <span><strong>Sealed-System Diagnostics:</strong> Inverter boards, PTC relays, capillary clogs, and micro-leak leak detection.</span>
                </div>
                <div className="flex items-start gap-2 rounded-xl bg-slate-900/60 p-3 border border-white/5">
                  <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                  <span><strong>Luxury & Standard Makes:</strong> Sub-Zero, Viking, Thermador, Samsung French Door, LG Linear, Whirlpool, & GE.</span>
                </div>
              </div>

              {/* Scope Clarification */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/40 p-4 text-xs text-slate-300">
                <p>
                  <strong className="text-sky-300">Full Multi-Appliance Repair Scope:</strong> While refrigeration engineering is our flagship hallmark, our licensed mobile technicians are equipped with diagnostic equipment and parts inventory to service <strong>all major household appliances</strong> across San Diego County — including washers, dryers, dishwashers, ranges, and ovens.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to={serviceLocationPath('refrigerator-repair', 'san-diego-ca')}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-sky-400 transition-colors shadow-lg shadow-sky-500/20"
                >
                  <span>Refrigerator Repair San Diego</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={serviceLocationPath('freezer-repair', 'san-diego-ca')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
                >
                  Freezer Repair
                </Link>
                <Link
                  to={serviceLocationPath('ice-maker-repair', 'san-diego-ca')}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
                >
                  Ice Maker Repair
                </Link>
                <button
                  type="button"
                  onClick={() => openBookingModal('refrigerator-repair')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:underline px-2 py-2"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book Refrigerator Diagnostic &rarr;</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="rounded-2xl border border-sky-500/20 bg-slate-900/90 p-5 shadow-inner">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-sky-400" />
                  Refrigeration Credentials
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    <span>EPA Section 608 Universal Certification</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    <span>Certified for R-134a & Low-GWP R-600a</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    <span>Electronic refrigerant leak detectors</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    <span>Factory OEM compressor replacement</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/20 p-5">
                <p className="text-xs text-emerald-300 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  Food Loss Prevention Guarantee
                </p>
                <p className="mt-1 text-[11px] text-slate-300">
                  Warm refrigerator or thawing freezer? We prioritize same-day cooling calls to save perishable food.
                </p>
                <a
                  href={business.phoneHref}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 rounded-lg transition-colors"
                >
                  <Phone className="h-3 w-3" />
                  <span>Call {business.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency & Urgent Notice Banner */}
      <section className="mx-auto max-w-6xl px-4 pt-10">
        <div className="rounded-2xl border border-sky-500/30 bg-gradient-to-r from-sky-950/40 via-slate-900 to-sky-950/40 p-6 shadow-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
                <AlertTriangle className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-white">
                  Facing an Urgent Appliance Breakdown?
                </h2>
                <p className="text-sm text-slate-300 mt-1">
                  Water leaking across hardwood floors, burning electrical odors, or rapid food thawing in a warm freezer require prompt action. Call our dispatch desk or book an emergency slot immediately.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap sm:flex-nowrap gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-slate-800 border border-white/20 hover:bg-slate-700 px-5 py-3 font-semibold text-white transition-all text-sm"
              >
                <Calendar className="h-4 w-4 text-emerald-400" />
                Book Online
              </button>
              <a
                href={business.phoneHref}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-6 py-3 font-bold text-slate-950 transition-all shadow-lg shadow-amber-500/20 text-sm"
              >
                <Phone className="h-4 w-4" />
                Emergency: {business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Services Grid with Dropdowns */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-400 border border-sky-500/20">
            <Wrench className="h-3.5 w-3.5" />
            Verified Repair Services
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            Major Household Appliance Services
          </h2>
          <p className="mt-3 text-slate-300 leading-relaxed">
            Every card below connects directly to our primary San Diego service hub and includes a city dropdown to view coverage in your neighborhood.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} locations={locations} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-bold text-sky-400 hover:text-sky-300 hover:underline text-base"
          >
            Explore all appliance services and technical overviews
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Mobile Dispatch Hubs (Local Authority Benchmark) */}
      <section className="bg-slate-900/60 py-16 sm:py-20 border-y border-white/10">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-400 border border-sky-500/20">
              <Truck className="h-3.5 w-3.5" />
              County-Wide Rapid Response
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              San Diego Mobile Dispatch Hubs
            </h2>
            <p className="mt-3 text-slate-300">
              To minimize travel delays and arrive promptly within promised 2-hour arrival windows, {business.name} dispatches mobile service vans from 3 primary regional centers:
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {business.dispatchHubs.map((hub) => (
              <div
                key={hub.name}
                className="rounded-3xl border border-white/10 bg-[#0a1628] p-6 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/20">
                      <Building className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-white text-base">{hub.name}</h3>
                      <p className="text-xs text-sky-400 font-semibold">{hub.hub}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs text-slate-300 leading-relaxed">
                    <strong className="text-white">Primary Coverage:</strong> {hub.area}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Same-Day Mobile Dispatch
                  </span>
                  <button
                    type="button"
                    onClick={() => openBookingModal()}
                    className="text-sky-400 hover:underline font-semibold"
                  >
                    Check Slot &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Symptom Diagnosis Matrix (Tabs) */}
      <section className="bg-[#070f1f] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-400 border border-sky-500/20">
              <Info className="h-3.5 w-3.5" />
              Symptom Guide
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Diagnose What’s Wrong With Your Appliance
            </h2>
            <p className="mt-3 text-slate-300">
              Select your appliance category below to identify typical symptoms, probable root causes, and our proven repair steps.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {[
              { id: 'refrigeration', label: 'Refrigerators & Freezers', icon: ThermometerSnowflake },
              { id: 'laundry', label: 'Washers & Dryers', icon: Droplet },
              { id: 'cooking', label: 'Ovens, Ranges & Stoves', icon: Flame },
              { id: 'dishwasher', label: 'Dishwashers & Ice Makers', icon: Wrench },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/30'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Panels */}
          <div className="mt-8 rounded-3xl border border-white/10 bg-[#0a1628] p-6 sm:p-10 shadow-2xl">
            {activeTab === 'refrigeration' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-2xl border border-white/5 bg-slate-900/80 p-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    Not Cooling or Warm Fresh Food
                  </h3>
                  <p className="text-sm text-slate-300 mt-2">
                    Often caused by dirty condenser coils, failed evaporator fan motor, defrost system malfunction, or faulty inverter board.
                  </p>
                  <Link
                    to={serviceLocationPath('refrigerator-repair', 'san-diego-ca')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:underline"
                  >
                    Refrigerator Repair Details &rarr;
                  </Link>
                </div>

                <div className="rounded-2xl border border-white/5 bg-slate-900/80 p-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    Heavy Frost or Ice Sheet on Floor
                  </h3>
                  <p className="text-sm text-slate-300 mt-2">
                    Indicates a frozen defrost drain tube, cracked drain pan, torn door seal gasket, or a bimetal defrost thermostat defect.
                  </p>
                  <Link
                    to={serviceLocationPath('freezer-repair', 'san-diego-ca')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:underline"
                  >
                    Freezer Repair Details &rarr;
                  </Link>
                </div>

                <div className="rounded-2xl border border-white/5 bg-slate-900/80 p-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    Clicking or Loud Humming Noise
                  </h3>
                  <p className="text-sm text-slate-300 mt-2">
                    Clicking every 2-3 minutes usually signals an overheating compressor struggling with a burned PTC start relay or capacitor.
                  </p>
                  <Link
                    to="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:underline"
                  >
                    Speak with a Technician &rarr;
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'laundry' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-2xl border border-white/5 bg-slate-900/80 p-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    Washer Standing Water / No Drain
                  </h3>
                  <p className="text-sm text-slate-300 mt-2">
                    Common in front-load & top-load machines when coins, socks, or debris jam the impeller, or the drain pump motor burns out.
                  </p>
                  <Link
                    to={serviceLocationPath('washer-repair', 'san-diego-ca')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:underline"
                  >
                    Washer Repair Details &rarr;
                  </Link>
                </div>

                <div className="rounded-2xl border border-white/5 bg-slate-900/80 p-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    Dryer Runs But No Heat
                  </h3>
                  <p className="text-sm text-slate-300 mt-2">
                    Frequent in electric dryers with a blown thermal fuse or broken heating element, and in gas dryers with dead solenoid coils or igniters.
                  </p>
                  <Link
                    to={serviceLocationPath('dryer-repair', 'san-diego-ca')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:underline"
                  >
                    Dryer Repair Details &rarr;
                  </Link>
                </div>

                <div className="rounded-2xl border border-white/5 bg-slate-900/80 p-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    Dryer Drum Won't Spin
                  </h3>
                  <p className="text-sm text-slate-300 mt-2">
                    Snapped drive belt, seized idler pulley roller, or burned drive motor capacitor preventing drum rotation despite heating up.
                  </p>
                  <Link
                    to={serviceLocationPath('dryer-repair', 'san-diego-ca')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:underline"
                  >
                    Dryer Belt Diagnostics &rarr;
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'cooking' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-2xl border border-white/5 bg-slate-900/80 p-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    Gas Oven Igniter Glows But No Flame
                  </h3>
                  <p className="text-sm text-slate-300 mt-2">
                    A weak hot surface igniter cannot draw enough amperage (3.2–3.6 amps) to open the bi-metal safety gas valve.
                  </p>
                  <Link
                    to={serviceLocationPath('oven-repair', 'san-diego-ca')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:underline"
                  >
                    Oven Repair Details &rarr;
                  </Link>
                </div>

                <div className="rounded-2xl border border-white/5 bg-slate-900/80 p-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    Burner Clicking Continuously
                  </h3>
                  <p className="text-sm text-slate-300 mt-2">
                    Moisture from pot spillover, grease buildup around the spark electrode, or a shorted ignition switch harness.
                  </p>
                  <Link
                    to={serviceLocationPath('stove-repair', 'san-diego-ca')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:underline"
                  >
                    Stove Repair Details &rarr;
                  </Link>
                </div>

                <div className="rounded-2xl border border-white/5 bg-slate-900/80 p-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    Microwave Turntable Spins But No Heat
                  </h3>
                  <p className="text-sm text-slate-300 mt-2">
                    Points to a blown high-voltage diode, failed magnetron, or defective door microswitch interlock assembly.
                  </p>
                  <Link
                    to={serviceLocationPath('microwave-repair', 'san-diego-ca')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:underline"
                  >
                    Microwave Repair Details &rarr;
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'dishwasher' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-2xl border border-white/5 bg-slate-900/80 p-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    Dishwasher Not Draining After Cycle
                  </h3>
                  <p className="text-sm text-slate-300 mt-2">
                    Dirty standing water at the bottom is usually caused by a clogged air gap, blocked filter mesh, or failed drain circulation pump.
                  </p>
                  <Link
                    to={serviceLocationPath('dishwasher-repair', 'san-diego-ca')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:underline"
                  >
                    Dishwasher Repair Details &rarr;
                  </Link>
                </div>

                <div className="rounded-2xl border border-white/5 bg-slate-900/80 p-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    Ice Maker Stopped Producing Cubes
                  </h3>
                  <p className="text-sm text-slate-300 mt-2">
                    Often a frozen water fill tube, defective dual water inlet valve, jammed ejector blades, or bad optical bin sensor.
                  </p>
                  <Link
                    to={serviceLocationPath('ice-maker-repair', 'san-diego-ca')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:underline"
                  >
                    Ice Maker Repair Details &rarr;
                  </Link>
                </div>

                <div className="rounded-2xl border border-white/5 bg-slate-900/80 p-6">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    Cloudy Film on Glasses & Dishes
                  </h3>
                  <p className="text-sm text-slate-300 mt-2">
                    Weak spray arm pressure, broken diverter valve, or defective heating element failing to reach sanitizing rinse temperatures.
                  </p>
                  <Link
                    to={serviceLocationPath('dishwasher-repair', 'san-diego-ca')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:underline"
                  >
                    Troubleshoot Dishwashers &rarr;
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Repair vs Replace Guide Table */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-400 border border-sky-500/20">
            <DollarSign className="h-3.5 w-3.5" />
            Decision Framework
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            Should You Repair or Replace Your Appliance?
          </h2>
          <p className="mt-3 text-slate-300">
            We believe in honest recommendations. We apply the industry-standard <strong>50% Rule</strong>:
            If the repair cost is less than 50% of buying a new machine and your appliance is within its expected lifespan, repairing is almost always the smart economic choice.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-3xl border border-white/10 bg-slate-900/60 shadow-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-[#0a1628] text-xs font-bold uppercase tracking-wider text-sky-400">
                <th className="py-4 px-6">Appliance Type</th>
                <th className="py-4 px-6">Average Lifespan</th>
                <th className="py-4 px-6">When to Repair</th>
                <th className="py-4 px-6">When to Replace</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm text-slate-300">
              <tr className="hover:bg-white/5 transition-colors">
                <td className="py-4 px-6 font-bold text-white flex items-center gap-2">
                  <ThermometerSnowflake className="h-4 w-4 text-sky-400" /> Refrigerator
                </td>
                <td className="py-4 px-6 font-medium text-slate-200">10 – 15 Years</td>
                <td className="py-4 px-6 text-emerald-400">Under 8 years old; fan, relay, gasket, or defrost issues</td>
                <td className="py-4 px-6 text-slate-400">Over 12 years with a sealed system compressor failure</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="py-4 px-6 font-bold text-white flex items-center gap-2">
                  <Droplet className="h-4 w-4 text-sky-400" /> Washing Machine
                </td>
                <td className="py-4 px-6 font-medium text-slate-200">10 – 13 Years</td>
                <td className="py-4 px-6 text-emerald-400">Drain pump, belt, lid switch, water valve, suspension rods</td>
                <td className="py-4 px-6 text-slate-400">Cracked outer tub or severe transmission gear failure on older units</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="py-4 px-6 font-bold text-white flex items-center gap-2">
                  <Flame className="h-4 w-4 text-sky-400" /> Clothes Dryer
                </td>
                <td className="py-4 px-6 font-medium text-slate-200">12 – 15 Years</td>
                <td className="py-4 px-6 text-emerald-400">Blown thermal fuse, heating coil, gas coil, idler roller</td>
                <td className="py-4 px-6 text-slate-400">Extensive rust inside cabinet or obsolete motor harness</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="py-4 px-6 font-bold text-white flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-sky-400" /> Dishwasher
                </td>
                <td className="py-4 px-6 font-medium text-slate-200">9 – 12 Years</td>
                <td className="py-4 px-6 text-emerald-400">Clogged drain pump, inlet valve, door seal, spray arm</td>
                <td className="py-4 px-6 text-slate-400">Rusted stainless tub, obsolete control board, or severe age</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="py-4 px-6 font-bold text-white flex items-center gap-2">
                  <Zap className="h-4 w-4 text-sky-400" /> Oven & Range
                </td>
                <td className="py-4 px-6 font-medium text-slate-200">13 – 17 Years</td>
                <td className="py-4 px-6 text-emerald-400">Bake element, gas igniter, spark switch, door hinges</td>
                <td className="py-4 px-6 text-slate-400">Deformed chassis cavity or unavailable main logic board</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* San Diego Regional Micro-Climate & Appliance Care Tips */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="rounded-3xl border border-sky-500/25 bg-gradient-to-br from-[#0a1628] via-slate-900 to-[#070f1f] p-8 sm:p-12 shadow-2xl">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300 border border-sky-500/20">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              Local San Diego Insights
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
              Why Appliances in San Diego Face Unique Strains
            </h2>
            <p className="mt-4 text-slate-300 leading-relaxed">
              Living in Southern California brings distinct environmental challenges that affect home appliances differently across our region:
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Droplet className="h-5 w-5 text-sky-400" />
                Coastal Salt Air & Humidity
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                In beach communities like <strong>La Jolla, Encinitas, and Ocean Beach</strong>, airborne salt accelerates rust on outdoor dryer vents, oxidizes electronic connectors, and deteriorates door rubber gaskets.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Flame className="h-5 w-5 text-amber-400" />
                Inland Valley Summer Heat
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                In East County cities like <strong>El Cajon, Santee, and Poway</strong>, scorching summer ambient temperatures force refrigerators and freezers to run overtime, putting extreme heat stress on compressor start relays and condenser fan motors.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-cyan-400" />
                Mineral & Hard Water Buildup
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                San Diego’s hard municipal water frequently causes calcium and magnesium mineral scale to clog dishwasher spray jets, ice maker solenoids, and washing machine water inlet valves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Major Brands Supported */}
      <section className="bg-slate-900/60 py-16 sm:py-20 border-y border-white/10">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Major Appliance Brands We Service
            </h2>
            <p className="mt-3 text-slate-300">
              Our technicians troubleshoot both domestic and imported appliances across popular residential makes.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { name: 'Whirlpool', note: 'Refrigerators & Washers' },
              { name: 'Samsung', note: 'Digital Inverter & French Door' },
              { name: 'LG', note: 'Linear Compressors & Steam' },
              { name: 'GE & GE Profile', note: 'Kitchen Suites & Dryers' },
              { name: 'Maytag', note: 'Commercial Technology' },
              { name: 'KitchenAid', note: 'Dishwashers & Built-In' },
              { name: 'Bosch', note: 'Quiet Series Dishwashers' },
              { name: 'Frigidaire', note: 'Gallery & Professional' },
              { name: 'Kenmore', note: 'Elite Series Models' },
              { name: 'Sub-Zero', note: 'Built-in Refrigeration' },
              { name: 'Viking', note: 'Professional Ranges' },
              { name: 'Amana', note: 'Cooling & Laundry' },
            ].map((brand) => (
              <div
                key={brand.name}
                className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-slate-900/80 p-4 text-center transition-all hover:border-sky-500/40 hover:bg-slate-900"
              >
                <p className="font-bold text-white text-base">{brand.name}</p>
                <p className="text-[11px] text-slate-400 mt-1">{brand.note}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            Have a different brand or specialty European unit? Call {business.phoneDisplay} with your model number sticker details to confirm compatibility.
          </p>
        </div>
      </section>

      {/* Real Google Maps Reviews Showcase */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300 border border-amber-500/20">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              Real Google Maps Reviews
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              What San Diego Homeowners Say About Us
            </h2>
            <p className="mt-3 text-slate-300">
              Rated <strong>{reviewSummary.rating} out of 5 stars</strong> across {reviewSummary.totalReviews} verified Google reviews. Real feedback from local customers.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-800 border border-white/10 px-5 py-3 text-sm font-semibold text-white hover:border-sky-400 hover:bg-slate-700 transition-all"
            >
              <span>View All {reviewSummary.totalReviews} Reviews</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 6).map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/70 p-6 shadow-lg hover:border-sky-500/30 hover:bg-slate-900/90 transition-all"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-white text-base">{rev.author}</h3>
                    <p className="text-xs text-slate-400">{rev.badges}</p>
                  </div>
                  <span className="text-xs text-slate-400">{rev.date}</span>
                </div>

                <div className="mt-3 flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < rev.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified
                  </span>
                </div>

                <p className="mt-3 text-sm text-slate-300 leading-relaxed line-clamp-4">
                  "{rev.content}"
                </p>
              </div>

              {rev.ownerResponse && (
                <div className="mt-4 pt-3 border-t border-white/5 text-xs text-slate-400">
                  <span className="font-semibold text-sky-400">Response from Owner: </span>
                  <span className="line-clamp-2">{rev.ownerResponse.text}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Coverage Service Areas Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-400 border border-sky-500/20">
            <MapPin className="h-3.5 w-3.5" />
            Local Communities
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            Serving 10 Neighborhoods Across San Diego
          </h2>
          <p className="mt-3 text-slate-300">
            Click on any community below to view localized service coverage, common neighborhood calls, and dispatch information:
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {locations.map((l) => (
            <Link
              key={l.slug}
              to={`/appliance-repair-${l.slug}`}
              className="group rounded-2xl border border-white/10 bg-slate-900/60 p-5 text-center transition-all duration-200 hover:border-sky-500/40 hover:bg-slate-800/80 hover:shadow-lg"
            >
              <MapPin className="mx-auto h-6 w-6 text-sky-400 transition-transform group-hover:scale-110" aria-hidden="true" />
              <p className="mt-3 font-bold text-white group-hover:text-sky-300">
                {l.name}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">{l.county}</p>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/service-areas"
            className="inline-flex items-center gap-2 font-bold text-sky-400 hover:text-sky-300 hover:underline"
          >
            Explore all service area profiles & directory
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Expanded FAQ Section */}
      <section className="bg-slate-900/60 py-16 sm:py-20 border-t border-white/10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-400 border border-sky-500/20">
              <HelpCircle className="h-3.5 w-3.5" />
              Frequently Asked Questions
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Common Questions About Appliance Repair
            </h2>
            <p className="mt-3 text-slate-300">
              Everything you need to know about our scheduling, diagnostic visits, and warranty terms.
            </p>
          </div>

          <div className="mt-10 space-y-4">
            {[
              {
                q: 'How do I schedule an appliance repair with HighTech?',
                a: `You can schedule either by direct phone call at ${business.phoneDisplay} or through our online booking portal. Our mobile dispatch desk confirms arrival windows promptly.`,
              },
              {
                q: 'Is there a diagnostic service fee?',
                a: `We provide a comprehensive diagnostic evaluation by a certified technician. Your diagnostic fee is completely waived when you proceed with any completed repair service.`,
              },
              {
                q: 'Are your technicians licensed and certified?',
                a: `Yes. All HighTech technicians are EPA Section 608 Universal Certified for refrigerant handling and sealed system work, and our business is fully registered with the California Bureau of Household Goods and Services (BHGS) with $2,000,000 general liability insurance.`,
              },
              {
                q: 'What warranty is provided on completed appliance repairs?',
                a: `We back our work with a full 90-Day Parts & Labor Warranty on all completed repairs. If any installed OEM part fails within 90 days, we return and replace it at zero cost.`,
              },
              {
                q: 'What occurs during a diagnostic service call?',
                a: 'A qualified technician examines the appliance, performs electrical continuity tests, inspects mechanical linkages, reads stored error codes, and diagnoses the root cause. You receive an upfront written estimate before any repair work commences.',
              },
              {
                q: 'Do your technicians carry common replacement parts?',
                a: 'Yes. Our mobile dispatch vans carry a broad stock of universal and high-failure components, including thermostats, thermal fuses, start relays, drain pumps, igniters, and inlet valves. This enables us to resolve many repairs during the very first visit.',
              },
              {
                q: 'Should I unplug my refrigerator if it stops cooling?',
                a: 'If you hear loud clicking or buzzing noises, unplugging prevents further electrical strain on the compressor start relay. Keep the doors tightly shut to preserve internal temperatures until your technician arrives.',
              },
              {
                q: 'Do you work on luxury built-in brands like Sub-Zero or Viking?',
                a: 'Yes. We specialize in luxury built-in refrigeration and commercial-style cooking ranges, including Sub-Zero, Viking, Thermador, and Monogram, alongside standard residential brands.',
              },
            ].map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-white/10 bg-[#0a1628] p-5 transition-all hover:border-sky-500/30"
              >
                <summary className="cursor-pointer list-none font-bold text-white marker:content-none text-base">
                  <span className="flex items-center justify-between gap-4">
                    {f.q}
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-sky-400 transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="relative overflow-hidden">
        <img
          src={sanDiegoImage}
          alt="San Diego skyline at twilight"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070f1f] via-[#070f1f]/90 to-[#070f1f]/75" />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/20 px-4 py-1.5 text-xs font-bold text-sky-300 uppercase tracking-widest backdrop-blur-md">
            Direct Dispatch
          </span>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl tracking-tight">
            Ready to Get Your Appliance Working Again?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300 leading-relaxed">
            Call {business.name} directly or schedule your diagnostic appointment online. Fast same-day arrival windows across all 10 San Diego service areas.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <CallButton
              label={`Call ${business.phoneDisplay}`}
              className="!px-8 !py-4 text-base font-bold shadow-xl shadow-sky-500/30"
            />
            <button
              type="button"
              onClick={() => openBookingModal()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-7 py-4 text-base font-bold text-white shadow-xl shadow-emerald-500/25 transition-all hover:from-emerald-500 hover:to-teal-400"
            >
              <Calendar className="h-5 w-5" />
              <span>Book Diagnostic Online</span>
            </button>
            <Link
              to="/service-areas"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-slate-900/80 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:border-sky-400"
            >
              <MapPin className="h-4 w-4 text-sky-400" />
              Check Service Areas
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
