import { Phone, MapPin, ExternalLink, Clock, Calendar, ShieldCheck, BadgeCheck } from 'lucide-react';
import { SEO, Breadcrumbs, BreadcrumbJsonLd } from '@/components/SEO';
import { CallButton } from '@/components/Header';
import { business } from '@/data/business';
import { openBookingModal } from '@/components/BookingModal';

export default function Contact() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact' },
  ];

  return (
    <>
      <SEO
        title={`Contact Appliance Repair San Diego | ${business.name}`}
        description={`Contact HighTech Appliance Repair in San Diego, CA. Direct dispatch phone: ${business.phoneDisplay} or schedule online. Fast same-day diagnostic visits.`}
        canonicalPath="/contact"
      />
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumbs items={crumbs} />

      <section className="mx-auto max-w-5xl px-4 py-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
          <Phone className="h-3.5 w-3.5" />
          San Diego Mobile Dispatch
        </span>

        <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
          Contact HighTech Appliance Repair
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-300 leading-relaxed">
          Need prompt service for your refrigerator, washer, dryer, dishwasher, or oven?
          Reach our San Diego mobile dispatch team by direct phone call or submit an online diagnostic request below.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Call card */}
          <div className="rounded-3xl border border-sky-500/30 bg-gradient-to-br from-[#0a1628] via-slate-900 to-[#070f1f] p-8 shadow-xl flex flex-col justify-between">
            <div>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400 border border-sky-500/20">
                <Phone className="h-7 w-7" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-white">Call Dispatch Desk</h2>
              <p className="mt-2 text-slate-300 text-sm">
                Speak directly with our San Diego coordinators to describe your appliance issue and confirm immediate technician availability.
              </p>
              <a
                href={business.phoneHref}
                className="mt-4 block text-3xl font-extrabold text-sky-400 hover:text-sky-300 transition-colors"
              >
                {business.phoneDisplay}
              </a>
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
              <CallButton
                label={`Call ${business.phoneDisplay}`}
                className="w-full !py-3.5 font-bold"
              />
              <p className="flex items-center gap-2 text-xs text-slate-400">
                <Clock className="h-4 w-4 text-sky-400" />
                Same-day & next-day 2-hour arrival windows across San Diego County
              </p>
            </div>
          </div>

          {/* Online Booking Card */}
          <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/20 via-slate-900 to-[#070f1f] p-8 shadow-xl flex flex-col justify-between">
            <div>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                <Calendar className="h-7 w-7" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-white">Schedule Service Online</h2>
              <p className="mt-2 text-slate-300 text-sm">
                Prefer to book online? Select your appliance type, describe symptoms, and choose your preferred service arrival window.
              </p>

              <div className="mt-4 space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span><strong>{business.diagnosticPricing}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-emerald-400" />
                  <span><strong>{business.warranty}</strong></span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 py-3.5 text-center font-bold text-white shadow-lg shadow-emerald-500/25 transition-all hover:from-emerald-500 hover:to-teal-400"
              >
                Open Online Booking Form &rarr;
              </button>
              <p className="mt-3 text-center text-xs text-slate-400">
                Response within 15–30 minutes during normal dispatch hours
              </p>
            </div>
          </div>
        </div>

        {/* Map and Service Area Overview */}
        <div className="mt-8 rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-2xl font-bold text-white">Service Area & Mobile Coverage</h2>
              <p className="mt-1 text-slate-400 text-sm">
                We service residential households across San Diego, Chula Vista, La Jolla, Poway, El Cajon, and surrounding cities.
              </p>
            </div>
            <a
              href={business.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-800 border border-white/10 px-4 py-2.5 text-sm font-semibold text-sky-400 hover:text-sky-300 hover:border-sky-400 transition-colors"
            >
              Open Google Maps Listing
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
            <iframe
              src={business.mapsEmbed}
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title={`${business.name} location on Google Maps`}
              className="h-[350px] w-full"
            />
          </div>
        </div>
      </section>
    </>
  );
}
