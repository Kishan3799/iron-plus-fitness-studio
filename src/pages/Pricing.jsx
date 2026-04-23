import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { plans, ptAddon, faqItems } from '../data/pricing';
import PricingCard from '../components/ui/PricingCard';
import FAQAccordion from '../components/ui/FAQAccordion';
import CTABanner from '../components/ui/CTABanner';

export default function Pricing() {
  const heroRef = useRef(null);
  const ptRef = useRef(null);
  const faqRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current.children,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: 'power3.out', delay: 0.3 }
      );
      gsap.fromTo(
        ptRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: ptRef.current, start: 'top 85%' },
        }
      );
      gsap.fromTo(
        faqRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: faqRef.current, start: 'top 85%' },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative pt-36 pb-20 bg-[#0A0A0A] border-b border-[#2A2A2A] overflow-hidden"
        aria-label="Pricing hero"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 50% 80% at 80% 50%, rgba(255,45,45,0.06) 0%, transparent 60%)',
          }}
          aria-hidden="true"
        />
        <div ref={heroRef} className="container-custom relative z-10 text-center max-w-3xl mx-auto">
          <p className="section-label mb-4" style={{ opacity: 0 }}>Membership Plans</p>
          <h1
            className="font-display text-5xl sm:text-7xl lg:text-8xl text-white tracking-wide leading-none mb-5"
            style={{ opacity: 0 }}
          >
            SIMPLE.{' '}
            <span className="text-neon-green">TRANSPARENT.</span> PRICING.
          </h1>
          <p className="text-muted font-body text-lg leading-relaxed" style={{ opacity: 0 }}>
            No hidden fees. No lock-in contracts. Just results-focused memberships designed to fit
            your goals and your budget.
          </p>
        </div>
      </section>

      {/* ── Pricing Cards ── */}
      <section className="section-padding bg-[#0A0A0A]" aria-labelledby="plans-heading">
        <div className="container-custom">
          <h2 id="plans-heading" className="sr-only">Membership Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start mt-6">
            {plans.map((plan, i) => (
              <PricingCard key={plan.id} plan={plan} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PT Add-on ── */}
      <section className="section-padding bg-surface border-y border-[#2A2A2A]" aria-labelledby="pt-heading">
        <div className="container-custom">
          <div
            ref={ptRef}
            style={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
          >
            <div>
              <p className="section-label mb-3">Add On</p>
              <h2 id="pt-heading" className="font-display text-4xl sm:text-5xl text-white tracking-wide leading-none mb-4">
                PERSONAL <span className="text-neon-green">TRAINING</span>
              </h2>
              <div className="divider" />
              <p className="text-muted font-body leading-relaxed mb-6">
                {ptAddon.description}
              </p>
              <ul className="space-y-3 mb-8">
                {ptAddon.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm font-body text-[#F0F0F0]">
                    <Check size={14} className="text-neon-green shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn-primary inline-flex">
                {ptAddon.cta} <ArrowRight size={16} />
              </Link>
            </div>
            <div className="bg-surface-2 border border-[#2A2A2A] p-8 text-center">
              <p className="section-label mb-3">Starting From</p>
              <div className="flex items-baseline justify-center gap-1 mb-2">
                <span className="font-display text-7xl text-neon-green neon-text">${ptAddon.price}</span>
                <span className="text-muted font-body">{ptAddon.period}</span>
              </div>
              <p className="text-muted font-body text-sm mb-6">{ptAddon.tagline}</p>
              <p className="font-mono text-xs text-[#444] tracking-widest uppercase">
                Available as add-on to any plan
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section-padding bg-[#0A0A0A]" aria-labelledby="faq-heading">
        <div ref={faqRef} style={{ opacity: 0 }} className="container-custom">
          <div className="text-center mb-12">
            <p className="section-label mb-3">Got Questions?</p>
            <h2 id="faq-heading" className="font-display text-4xl sm:text-5xl text-white tracking-wide">
              FREQUENTLY ASKED <span className="text-neon-green">QUESTIONS</span>
            </h2>
            <div className="divider mx-auto mt-4" />
          </div>
          <FAQAccordion items={faqItems} />
        </div>
      </section>

      {/* ── Free Trial CTA ── */}
      <CTABanner
        title={
          <>
            NOT READY?{' '}
            <span className="text-neon-green">TRY US FREE</span> FOR 1 DAY.
          </>
        }
        subtitle="Experience the full facility, meet our coaches, and see why 2,500+ Miami residents chose IronPulse. Zero commitment."
        ctaText="Claim Free Day Pass"
      />
    </>
  );
}
