import { useParams, Link, Navigate } from 'react-router-dom';
import { BookOpen, Clock, Calendar, ArrowRight, ShieldCheck, Wrench, CheckCircle2, Phone } from 'lucide-react';
import { SEO, Breadcrumbs, BreadcrumbJsonLd } from '@/components/SEO';
import { CallButton } from '@/components/Header';
import { getGuide } from '@/data/guides';
import { business, getService } from '@/data/business';
import { ScrollToTop } from '@/components/ScrollToTop';

export default function GuideDetail() {
  const { slug } = useParams();
  const guide = getGuide(slug || '');
  if (!guide) return <Navigate to="/404" replace />;

  const relatedService = getService(guide.relatedServiceSlug);

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Guides', path: '/guides' },
    { name: guide.title },
  ];

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.metaDescription,
    author: {
      '@type': 'Organization',
      name: business.name,
      url: `https://${business.domain}`,
    },
    publisher: {
      '@type': 'Organization',
      name: business.name,
      logo: {
        '@type': 'ImageObject',
        url: `https://${business.domain}/logo.png`,
      },
    },
    datePublished: guide.date,
    dateModified: guide.date,
  };

  return (
    <>
      <ScrollToTop />
      <SEO
        title={guide.metaTitle}
        description={guide.metaDescription}
        canonicalPath={`/guides/${guide.slug}`}
      />
      <BreadcrumbJsonLd items={crumbs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Breadcrumbs items={crumbs} />

      <article className="mx-auto max-w-4xl px-4 py-12">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-semibold text-sky-300">
            {guide.category}
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            {guide.readTime}
          </span>
          <span className="flex items-center gap-1 text-slate-400">
            <Calendar className="h-3.5 w-3.5" />
            Updated {guide.date}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl tracking-tight leading-tight">
          {guide.title}
        </h1>

        <p className="mt-5 text-lg text-slate-300 leading-relaxed border-l-2 border-sky-400 pl-4">
          {guide.excerpt}
        </p>

        {/* Content Sections */}
        <div className="mt-10 space-y-10 text-slate-300">
          {guide.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="text-2xl font-bold text-white">
                {section.heading}
              </h2>
              {section.content.map((p, pIdx) => (
                <p key={pIdx} className="leading-relaxed text-slate-300">
                  {p}
                </p>
              ))}
              {section.checklist && (
                <div className="mt-4 rounded-xl border border-white/10 bg-slate-900/60 p-5 space-y-2.5">
                  <h3 className="text-sm font-bold text-white">Actionable Steps:</h3>
                  {section.checklist.map((item, cIdx) => (
                    <div key={cIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Natural Internal Link to Relevant Service Page */}
        {relatedService && (
          <div className="mt-12 rounded-2xl border border-sky-500/30 bg-gradient-to-br from-slate-900 via-[#0a1628] to-slate-900 p-7 sm:p-8 shadow-xl">
            <div className="flex items-center gap-2 text-sky-400">
              <Wrench className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Professional Service Recommended
              </span>
            </div>
            <h3 className="mt-2 text-2xl font-bold text-white">
              Need Professional {relatedService.name} in San Diego?
            </h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              If your inspection points to an electrical component or cooling failure, HighTech Appliance Repair provides licensed on-site diagnostics across San Diego County with a 90-day warranty.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <CallButton
                label={`Call ${business.phoneDisplay}`}
                className="!px-7 !py-3.5"
              />
              <Link
                to={`/${relatedService.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-3.5 font-semibold text-white transition-colors hover:border-sky-400 hover:bg-white/5"
              >
                Explore {relatedService.name} Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </article>
    </>
  );
}

