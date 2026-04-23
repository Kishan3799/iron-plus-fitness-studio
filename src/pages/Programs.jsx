import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Users, BarChart3 } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { programs } from '../data/programs';
import CTABanner from '../components/ui/CTABanner';

function ProgramSection({ program, index }) {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);
  const contentRef = useRef(null);
  const isEven = index % 2 === 0;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { x: isEven ? -60 : 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      );
      gsap.fromTo(
        contentRef.current.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
          delay: 0.15,
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [isEven]);

  const tagColorMap = {
    'neon-green': 'text-neon-green border-neon-green/40 bg-neon-green/10',
    'neon-red': 'text-neon-red border-neon-red/40 bg-neon-red/10',
  };

  return (
    <article
      ref={sectionRef}
      id={program.slug}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-0 border-b border-[#2A2A2A] ${
        isEven ? '' : 'lg:flex-row-reverse'
      }`}
    >
      {/* Image Side */}
      <div
        ref={imgRef}
        style={{ opacity: 0 }}
        className={`relative h-64 sm:h-80 lg:h-auto min-h-[360px] overflow-hidden ${
          isEven ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <img
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/40 to-transparent" />
        {program.tag && (
          <span className={`tag absolute top-4 left-4 border ${tagColorMap[program.tagColor]}`}>
            {program.tag}
          </span>
        )}
      </div>

      {/* Content Side */}
      <div
        className={`flex flex-col justify-center p-8 lg:p-12 xl:p-16 bg-[#0A0A0A] ${
          isEven ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div ref={contentRef}>
          <p className="section-label mb-3">{program.subtitle}</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white tracking-wide mb-4 leading-none">
            {program.title.toUpperCase()}
          </h2>
          <div className="divider" />
          <p className="text-muted font-body text-base leading-relaxed mb-6">
            {program.description}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-6 mb-6">
            <span className="flex items-center gap-2 text-sm text-muted font-mono">
              <Clock size={14} className="text-neon-green" /> {program.duration}
            </span>
            <span className="flex items-center gap-2 text-sm text-muted font-mono">
              <Users size={14} className="text-neon-green" /> {program.level}
            </span>
            <span className="flex items-center gap-2 text-sm text-muted font-mono">
              <BarChart3 size={14} className="text-neon-green" /> {program.sessions}
            </span>
          </div>

          {/* Highlights */}
          <ul className="space-y-2 mb-8">
            {program.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-sm font-body text-[#F0F0F0]">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-green shrink-0" />
                {h}
              </li>
            ))}
          </ul>

          <Link to="/contact" className="btn-primary inline-flex">
            Start This Programme <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Programs() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current.children,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: 'power3.out', delay: 0.3 }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 bg-[#0A0A0A] border-b border-[#2A2A2A] overflow-hidden" aria-label="Programs hero">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 50% 80% at 20% 50%, rgba(57,255,20,0.06) 0%, transparent 60%)',
          }}
          aria-hidden="true"
        />
        <div ref={heroRef} className="container-custom relative z-10">
          <p className="section-label mb-4" style={{ opacity: 0 }}>What We Offer</p>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl text-white tracking-wide leading-none mb-5" style={{ opacity: 0 }}>
            OUR FITNESS <span className="text-neon-green">PROGRAMS</span>
          </h1>
          <p className="text-muted font-body text-lg max-w-2xl leading-relaxed" style={{ opacity: 0 }}>
            Six expert-designed programmes for every goal, level, and lifestyle. Whether you&apos;re
            starting from zero or chasing peak performance — we have your programme.
          </p>
        </div>
      </section>

      {/* Programme Sections */}
      <div>
        {programs.map((program, index) => (
          <ProgramSection key={program.id} program={program} index={index} />
        ))}
      </div>

      {/* CTA */}
      <CTABanner
        title={<>NOT SURE WHERE TO <span className="text-neon-green">START?</span></>}
        subtitle="Book a free consultation with one of our expert coaches. We'll match you to the perfect programme."
        ctaText="Book Free Consultation"
      />
    </>
  );
}
