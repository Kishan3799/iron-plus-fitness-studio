import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Users2, Calendar } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { transformations } from '../data/transformations';
import TransformationCard from '../components/ui/TransformationCard';
import CTABanner from '../components/ui/CTABanner';

const impactStats = [
  { icon: TrendingUp, value: '94%', label: 'Members hit their primary goal' },
  { icon: Users2, value: '2,500+', label: 'Transformation journeys started' },
  { icon: Calendar, value: '8 Weeks', label: 'Average time to visible results' },
];

export default function Transformations() {
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current.children,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: 'power3.out', delay: 0.3 }
      );
      gsap.fromTo(
        statsRef.current.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: statsRef.current, start: 'top 88%' },
        }
      );
      gsap.fromTo(
        ctaRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: ctaRef.current, start: 'top 88%' },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-24 bg-[#0A0A0A] overflow-hidden"
        aria-label="Transformations hero"
      >
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&q=80"
            alt="Transformation training"
            className="w-full h-full object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/60 to-[#0A0A0A]" />
        </div>

        <div ref={heroRef} className="container-custom relative z-10">
          <p className="section-label mb-4" style={{ opacity: 0 }}>Proof It Works</p>
          <h1
            className="font-display text-5xl sm:text-7xl lg:text-8xl text-white tracking-wide leading-none mb-5"
            style={{ opacity: 0 }}
          >
            REAL MEMBER <span className="text-neon-green">RESULTS</span>
          </h1>
          <p className="text-muted font-body text-lg max-w-2xl leading-relaxed" style={{ opacity: 0 }}>
            These are real IronPulse members who committed to the process and transformed their
            bodies. Their journeys prove that with the right programme and the right support —
            results are inevitable.
          </p>
        </div>

        {/* Impact Stats */}
        <div ref={statsRef} className="container-custom relative z-10 mt-14">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {impactStats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                style={{ opacity: 0 }}
                className="flex items-center gap-4 bg-surface/80 backdrop-blur-sm border border-[#2A2A2A] p-5"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-neon-green/10 border border-neon-green/20 shrink-0">
                  <Icon size={18} className="text-neon-green" />
                </div>
                <div>
                  <p className="font-display text-2xl text-neon-green neon-text">{value}</p>
                  <p className="text-muted font-mono text-xs tracking-wide">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Cards Grid */}
      <section className="section-padding bg-[#0A0A0A]" aria-labelledby="stories-heading">
        <div className="container-custom">
          <h2 id="stories-heading" className="sr-only">Member Transformation Stories</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {transformations.map((t, i) => (
              <TransformationCard key={t.id} transformation={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Submit Story CTA */}
      <section className="section-padding bg-surface border-y border-[#2A2A2A]" aria-labelledby="story-cta-heading">
        <div ref={ctaRef} style={{ opacity: 0 }} className="container-custom text-center max-w-2xl mx-auto">
          <p className="section-label mb-4">Share Your Journey</p>
          <h2 id="story-cta-heading" className="font-display text-4xl sm:text-5xl text-white tracking-wide mb-4">
            ARE YOU A <span className="text-neon-green">MEMBER?</span>
          </h2>
          <p className="text-muted font-body text-base leading-relaxed mb-8">
            We&apos;d love to feature your transformation. Share your before/after story and inspire
            thousands of future members across Miami.
          </p>
          <Link to="/contact" className="btn-primary inline-flex text-base px-8 py-4">
            Share My Transformation <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Bottom CTA */}
      <CTABanner
        title={
          <>
            READY TO START YOUR <span className="text-neon-green">JOURNEY?</span>
          </>
        }
        subtitle="Join 2,500+ members already transforming their bodies at IronPulse Fitness Studio, Miami."
      />
    </>
  );
}
