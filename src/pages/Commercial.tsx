import { Link } from 'react-router-dom';
import {
  Building2,
  Phone,
  Calendar,
  ShieldCheck,
  BadgeCheck,
  CheckCircle2,
  ThermometerSnowflake,
  Flame,
  Droplet,
  Clock,
  ArrowRight,
  Wrench,
} from 'lucide-react';
import { SEO, Breadcrumbs, BreadcrumbJsonLd } from '@/components/SEO';
import { CallButton } from '@/components/Header';
import { business } from '@/data/business';
import { openBookingModal } from '@/components/BookingModal';

export default function Commercial() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Commercial Appliance Repair' },
  ];

  const commercialEquipment = [
    {
      icon: ThermometerSnowflake,
      title: 'Commercial Refrigerator & Walk-In Coolers',
      items: [
        'Reach-in coolers & prep tables',
        'Under-counter bar & beverage coolers',
        'Walk-in cooler condenser & evaporator coils',
        'Digital thermostat & defrost control failures',
      ],
    },
    {
      icon: ThermometerSnowflake,
      title: 'Commercial Freezers & Ice Machines',
      items: [
        'Reach-in & chest commercial freezers',
        'Commercial ice makers & flakers',
        'Sealed-system refrigerant leaks (EPA 608)',
        'Compressor start relays & fan motors',
      ],
    },
    {
      icon: Flame,
      title: 'Restaurant Ovens, Ranges & Kitchens',
      items: [
        'Commercial convection & deck ovens',
        'Heavy-duty gas ranges & fryers',
        'Pilot light, thermocouple & gas valve issues',
        'High-limit thermostats & heating elements',
      ],
    },
    {
      icon: Droplet,
      title: 'Commercial Washers, Dryers & Dishwashers',
      items: [
        'Multi-housing & laundromat washers',
        'High-capacity commercial gas/electric dryers',
        'High-temp commercial dishwashers',
        'Drain pumps, heating boosters & inlet valves',
      ],
    },
  ];

  return (
    <>
      <SEO
        title={`Commercial Appliance Repair San Diego, CA | ${business.name}`}
        description={`Commercial appliance repair in San Diego, CA. Priority dispatch for commercial refrigerators, freezers, restaurant ovens, and commercial washers. Call ${business.phoneDisplay}.`}
        canonicalPath="/commercial-appliance-repair-san-diego"
      />
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumbs items={crumbs} />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <Building2 className="h-4 w-4" />
            Commercial &amp; Restaurant Dispatch
          </span>

          <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl leading-tight">
            Commercial Appliance Repair in San Diego, CA
          </h1>

          <p className="mt-4 text-lg text-slate-300 leading-relaxed">
            Equipment downtime costs San Diego restaurants, cafés, hotels, and property managers inventory and revenue.{' '}
            {business.name} provides priority commercial appliance repair across San Diego County for commercial refrigeration, restaurant cooking equipment, and heavy-duty laundry machines.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CallButton
              label={`Priority Dispatch: ${business.phoneDisplay}`}
              className="!px-7 !py-3.5 text-base font-bold"
            />
            <button
              type="button"
              onClick={() => openBookingModal()}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-emerald-500/20 hover:from-emerald-500 hover:to-teal-400"
            >
              <Calendar className="h-5 w-5" />
              <span>Request Commercial Service</span>
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-4 w-4 text-sky-400" />
              EPA Section 608 Universal Certified
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-sky-400" />
              {business.insurance}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-emerald-400" />
              Same-Day Emergency Response
            </span>
          </div>
        </div>

        {/* Commercial Equipment Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {commercialEquipment.map((cat) => (
            <div
              key={cat.title}
              className="rounded-3xl border border-white/10 bg-slate-900/60 p-7 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/20">
                  <cat.icon className="h-6 w-6" />
                </span>
                <h2 className="text-xl font-bold text-white">{cat.title}</h2>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Industries Served & Related Links */}
        <div className="mt-14 rounded-3xl border border-sky-500/25 bg-gradient-to-br from-[#0a1628] via-slate-900 to-[#070f1f] p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-white">
            San Diego Businesses We Support
          </h2>
          <p className="mt-2 text-sm text-slate-300 max-w-3xl">
            From Gaslamp Quarter restaurants and La Jolla cafés to multi-unit apartment laundry rooms and medical breakrooms, our technicians carry commercial-grade diagnostic tools and common OEM parts.
          </p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold text-slate-200">
            {[
              'Restaurants & Cafés',
              'Bars & Breweries',
              'Hotels & Hospitality',
              'Property Management & HOAs',
              'Senior Living Facilities',
              'Grocery & Convenience Stores',
              'Bakeries & Catering Kitchens',
              'Office & Medical Breakrooms',
            ].map((ind) => (
              <div
                key={ind}
                className="rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 text-center"
              >
                {ind}
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3 text-xs">
              <Link
                to="/refrigerator-repair-san-diego-ca"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-sky-300 hover:bg-white/5"
              >
                <Wrench className="h-3.5 w-3.5" />
                Refrigerator Repair San Diego
              </Link>
              <Link
                to="/freezer-repair-san-diego-ca"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-sky-300 hover:bg-white/5"
              >
                <Wrench className="h-3.5 w-3.5" />
                Freezer Repair San Diego
              </Link>
              <Link
                to="/oven-repair-san-diego-ca"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-sky-300 hover:bg-white/5"
              >
                <Wrench className="h-3.5 w-3.5" />
                Oven Repair San Diego
              </Link>
            </div>
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-bold text-sky-400 hover:underline"
            >
              <Phone className="h-4 w-4" />
              <span>Call {business.phoneDisplay}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
