import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useEffect } from 'react';
import { gsap } from '../../lib/gsap';

export default function CTABanner({ title, subtitle, ctaText = 'Claim Free Trial', ctaTo = '/contact', dark = true }) {
  const bannerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bannerRef.current.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bannerRef.current,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, bannerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      className={`relative overflow-hidden ${dark ? 'bg-surface-2' : 'bg-[#0A0A0A]'} border-y border-[#2A2A2A]`}
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(57,255,20,0.05) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div ref={bannerRef} className="container-custom section-padding text-center relative z-10">
        <p className="section-label mb-4">Limited Spots Available</p>

        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide mb-4 leading-none">
          {title || (
            <>
              START YOUR{' '}
              <span className="text-neon-green neon-text">FREE TRIAL</span> TODAY
            </>
          )}
        </h2>

        {subtitle && (
          <p className="text-muted font-body text-lg max-w-xl mx-auto mb-8">{subtitle}</p>
        )}

        {!subtitle && (
          <p className="text-muted font-body text-lg max-w-xl mx-auto mb-8">
            Join over 2,500 members training at Miami&apos;s most results-driven fitness studio.
            No commitment. No excuses.
          </p>
        )}

        <Link to={ctaTo} className="btn-primary inline-flex text-base px-8 py-4">
          {ctaText}
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
