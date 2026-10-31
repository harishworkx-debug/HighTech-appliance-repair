import { Link } from 'react-router-dom';
import { BookOpen, Clock, ArrowRight, ShieldCheck, Wrench, Sparkles } from 'lucide-react';
import { SEO, Breadcrumbs, BreadcrumbJsonLd } from '@/components/SEO';
import { guides } from '@/data/guides';
import { business, services } from '@/data/business';

export default function Guides() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Repair Guides' },
  ];

  return (
    <>
      <SEO
        title={`Appliance Troubleshooting & Repair Guides | ${business.name}`}
        description="Explore expert troubleshooting guides for refrigerators, washers, dryers, dishwashers, and ovens. Practical maintenance advice and DIY diagnostic checks."
        canonicalPath="/guides"
      />
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumbs items={crumbs} />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <BookOpen className="h-4 w-4" />
            Homeowner Knowledge Hub
          </span>
          <h1 className="mt-4 text-4xl font-extrabold text-white sm:text-5xl">
            Appliance Troubleshooting & Repair Guides
          </h1>
          <p className="mt-4 text-lg text-slate-300 leading-relaxed">
            Written by our certified field technicians to help homeowners understand common appliance failure symptoms, maintenance routines, and repair vs. replace decisions.
          </p>
        </div>

        {/* Guides Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <article
              key={guide.slug}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-6 shadow-lg transition-all duration-300 hover:border-sky-500/40 hover:shadow-xl hover:shadow-sky-500/10"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="rounded-md border border-sky-500/20 bg-sky-500/10 px-2.5 py-0.5 font-semibold text-sky-300">
                    {guide.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {guide.readTime}
                  </span>
                </div>

                <h2 className="mt-3.5 text-xl font-bold text-white transition-colors hover:text-sky-300">
                  <Link to={`/guides/${guide.slug}`}>
                    {guide.title}
                  </Link>
                </h2>

                <p className="mt-3 text-xs text-slate-300 leading-relaxed line-clamp-3">
                  {guide.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10">
                <Link
                  to={`/guides/${guide.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300 group"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

