import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';

export default function TransformationCard({ transformation, index = 0 }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          delay: (index % 2) * 0.15,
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

  return (
    <article
      ref={cardRef}
      className="group bg-surface border border-[#2A2A2A] overflow-hidden neon-border-hover transition-all duration-300 hover:-translate-y-1"
      style={{ opacity: 0 }}
    >
      {/* Before / After Images */}
      <div className="grid grid-cols-2 h-64 relative">
        <div className="relative overflow-hidden">
          <img
            src={transformation.beforeImage}
            alt={`${transformation.name} before`}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#0A0A0A]/40" />
          <span className="absolute bottom-2 left-2 tag bg-[#0A0A0A]/80 border border-[#2A2A2A] text-muted">
            Before
          </span>
        </div>
        <div className="relative overflow-hidden">
          <img
            src={transformation.afterImage}
            alt={`${transformation.name} after`}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-neon-green/5" />
          <span className="absolute bottom-2 right-2 tag bg-neon-green/20 border border-neon-green/40 text-neon-green">
            After
          </span>
        </div>
        {/* Centre Divider */}
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-[#2A2A2A]" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-display text-lg tracking-wide text-white">
              {transformation.name.toUpperCase()}
            </h3>
            <p className="text-neon-green font-mono text-xs mt-0.5">{transformation.metric}</p>
          </div>
          <span className="tag border border-[#2A2A2A] text-muted bg-surface-2">
            {transformation.duration}
          </span>
        </div>

        <p className="text-muted text-sm font-body leading-relaxed mb-4">
          {transformation.story}
        </p>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#2A2A2A]">
          {transformation.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-neon-green font-display text-base tracking-wide">{stat.value}</p>
              <p className="text-muted font-mono text-[10px] mt-0.5 leading-tight">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Program Tag */}
        <div className="mt-4">
          <span className="tag border border-neon-green/20 bg-neon-green/5 text-neon-green">
            {transformation.program}
          </span>
        </div>
      </div>
    </article>
  );
}
