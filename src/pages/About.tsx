import { Phone, MapPin, Star, HelpCircle, ShieldCheck, BadgeCheck, DollarSign, Clock, Calendar } from 'lucide-react';
import { SEO, Breadcrumbs, BreadcrumbJsonLd } from '@/components/SEO';
import { CallButton } from '@/components/Header';
import { business, aboutImage } from '@/data/business';
import { openBookingModal } from '@/components/BookingModal';

export default function About() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'About' },
  ];

  return (
    <>
      <SEO
        title={`About HighTech Appliance Repair | San Diego's Certified Technicians`}
        description={`Learn about HighTech Appliance Repair. EPA 608 Universal Certified and CA BHGS registered appliance repair service serving San Diego County with 90-day warranties.`}
        canonicalPath="/about"
      />
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumbs items={crumbs} />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <BadgeCheck className="h-4 w-4" />
              Certified San Diego Technicians
            </span>

            <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
              About HighTech Appliance Repair
            </h1>
            <p className="mt-5 text-lg text-slate-300 leading-relaxed">
              {business.name} is an independent appliance repair service dedicated to households across {business.primaryArea}. We specialize in precision diagnostics and reliable component repairs for refrigerators, washers, dryers, dishwashers, and cooking appliances.
            </p>
            <p className="mt-4 text-slate-400 leading-relaxed">
              We operate with transparent flat-rate pricing, full 90-day parts and labor guarantees, and certified mobile vans equipped with genuine OEM replacement parts to resolve issues during the initial service visit.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CallButton label={`Call ${business.phoneDisplay}`} />
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-2.5 font-semibold text-white shadow-md shadow-emerald-500/20 hover:from-emerald-500 hover:to-teal-400"
              >
                <Calendar className="h-4 w-4" />
                <span>Book Diagnostic Online</span>
              </button>
              <span className="inline-flex items-center gap-2 text-sm text-slate-400">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                {business.rating} stars · {business.reviewCount} reviews
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
            <img
              src={aboutImage}
              alt="HighTech certified appliance repair technician diagnosing appliances"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Credibility & Licensing Highlights */}
        <div className="mt-16 rounded-3xl border border-sky-500/30 bg-gradient-to-br from-slate-900 to-[#0a1628] p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-white text-center">
            Our Professional Credentials & Standards
          </h2>
          <p className="mt-2 text-sm text-slate-400 text-center max-w-2xl mx-auto">
            We hold ourselves to the highest technical, environmental, and business transparency standards in Southern California.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                <BadgeCheck className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-base font-bold text-white">EPA Section 608 Universal</h3>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                Federally certified to service all low-, high-, and very-high-pressure refrigerants, including modern eco-friendly R-600a isobutane and standard R-134a sealed refrigeration loops.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-base font-bold text-white">CA BHGS Registered</h3>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                Compliant with the California Bureau of Household Goods and Services. Fully bonded with $2,000,000 general liability insurance protecting your home.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                <DollarSign className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-base font-bold text-white">Waived Diagnostic Fee</h3>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                Our comprehensive diagnostic examination fee is credited 100% toward any completed repair. Upfront pricing with zero hidden surcharges or travel fees.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              icon: Phone,
              title: 'Direct Phone & Online Dispatch',
              text: `Reach us by phone at ${business.phoneDisplay} or schedule online 24/7. Our dispatch desk confirms arrival windows promptly.`,
            },
            {
              icon: Clock,
              title: '90-Day Parts & Labor Warranty',
              text: 'Every completed repair is covered by our unconditional 90-day warranty on installed parts and labor.',
            },
            {
              icon: MapPin,
              title: '10 Regional Communities',
              text: `We maintain 3 mobile dispatch hubs serving San Diego, Chula Vista, La Jolla, Poway, El Cajon, and surrounding cities.`,
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-6"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
