import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, Star } from 'lucide-react';
import { gsap } from '../../lib/gsap';

export default function PricingCard({ plan, index = 0 }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          delay: index * 0.15,
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, cardRef);
    return () => ctx.revert();
  }, [index]);

  const isPopular = plan.popular;
  const isElite = plan.id === 'elite';

  return (
    <article
      ref={cardRef}
      className={`relative flex flex-col border transition-all duration-300 hover:-translate-y-2 ${
        isPopular
          ? 'border-neon-green bg-surface-2 shadow-neon-green'
          : isElite
          ? 'border-neon-red bg-surface'
          : 'border-[#2A2A2A] bg-surface'
      }`}
      style={{ opacity: 0 }}
    >
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="badge-pulse flex items-center gap-1.5 bg-neon-green text-black font-mono text-xs font-bold px-4 py-1.5 tracking-wider uppercase">
            <Star size={10} className="fill-current" />
            Most Popular
          </span>
        </div>
      )}

      <div className={`p-8 ${isPopular ? 'pt-10' : ''}`}>
        {/* Plan Header */}
        <div className="mb-6">
          <span
            className={`tag border mb-3 inline-block ${
              isPopular
                ? 'text-neon-green border-neon-green/40 bg-neon-green/10'
                : isElite
                ? 'text-neon-red border-neon-red/40 bg-neon-red/10'
                : 'text-muted border-[#2A2A2A]'
            }`}
          >
            {plan.name}
          </span>
          <div className="flex items-baseline gap-1 mb-2">
            <span
              className={`font-display text-5xl ${
                isPopular ? 'text-neon-green neon-text' : isElite ? 'text-neon-red' : 'text-white'
              }`}
            >
              ${plan.price}
            </span>
            <span className="text-muted font-body text-sm">{plan.period}</span>
          </div>
          <p className="text-muted text-sm font-body">{plan.tagline}</p>
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-8">
          {plan.features.map((feature) => (
            <li key={feature.text} className="flex items-center gap-3">
              {feature.included ? (
                <Check size={15} className="text-neon-green shrink-0" />
              ) : (
                <X size={15} className="text-[#333] shrink-0" />
              )}
              <span
                className={`text-sm font-body ${feature.included ? 'text-[#F0F0F0]' : 'text-[#555]'}`}
              >
                {feature.text}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          to="/contact"
          className={`block w-full text-center py-3.5 font-body font-bold text-sm uppercase tracking-widest transition-all duration-200 ${
            isPopular
              ? 'btn-primary w-full justify-center'
              : isElite
              ? 'btn-red w-full justify-center'
              : 'btn-outline w-full justify-center'
          }`}
        >
          {plan.cta}
        </Link>
      </div>
    </article>
  );
}
