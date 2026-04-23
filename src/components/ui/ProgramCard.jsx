import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Dumbbell } from 'lucide-react';
import { gsap, ScrollTrigger } from '../../lib/gsap';

export default function ProgramCard({ program, index = 0 }) {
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
          delay: index * 0.1,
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

  const tagColorMap = {
    'neon-green': 'bg-neon-green/10 text-neon-green border-neon-green/30',
    'neon-red': 'bg-neon-red/10 text-neon-red border-neon-red/30',
  };

  return (
    <article
      ref={cardRef}
      className="group relative bg-surface border border-[#2A2A2A] overflow-hidden flex flex-col neon-border-hover transition-all duration-300 hover:-translate-y-1"
      style={{ opacity: 0 }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
        {/* Tag */}
        {program.tag && (
          <span
            className={`tag absolute top-3 left-3 border ${tagColorMap[program.tagColor] || tagColorMap['neon-green']}`}
          >
            {program.tag}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <p className="section-label text-xs mb-2">{program.subtitle}</p>
        <h3 className="font-display text-xl tracking-wide text-white mb-3 leading-tight">
          {program.title.toUpperCase()}
        </h3>
        <p className="text-muted text-sm leading-relaxed flex-1 font-body mb-4">
          {program.description}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-5">
          <span className="flex items-center gap-1.5 text-xs text-muted font-mono">
            <Clock size={12} className="text-neon-green" />
            {program.duration}
          </span>
          <span className="flex items-center gap-1.5 text-xs text-muted font-mono">
            <Dumbbell size={12} className="text-neon-green" />
            {program.sessions}
          </span>
        </div>

        <Link
          to={`/programs#${program.slug}`}
          className="btn-outline text-xs py-2.5 justify-between group/btn"
        >
          Learn More
          <ArrowRight
            size={14}
            className="transition-transform duration-200 group-hover/btn:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}
