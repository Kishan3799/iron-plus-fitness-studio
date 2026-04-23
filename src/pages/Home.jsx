import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Users, Award, Zap, ShieldCheck, Apple, Dumbbell, Sparkles } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { stats, testimonials } from '../data/testimonials';
import { programs } from '../data/programs';
import StatCounter from '../components/ui/StatCounter';
import ProgramCard from '../components/ui/ProgramCard';
import TestimonialCard from '../components/ui/TestimonialCard';
import FeatureBlock from '../components/ui/FeatureBlock';
import CTABanner from '../components/ui/CTABanner';

const features = [
  { icon: Award, title: 'Certified Trainers', description: 'All coaches hold internationally recognised certifications and average 8+ years of industry experience.' },
  { icon: Dumbbell, title: 'Modern Equipment', description: 'State-of-the-art machinery across all training zones — free weights, machines, cardio, and functional rigs.' },
  { icon: Zap, title: 'Results Programmes', description: 'Structured fat loss and muscle-gain plans with weekly progress tracking and accountability check-ins.' },
  { icon: Users, title: 'Group Classes', description: 'Unlimited HIIT, strength, and conditioning classes included in Premium and Elite memberships.' },
  { icon: Apple, title: 'Nutrition Guidance', description: 'Expert-designed meal plan templates and one-on-one nutrition consultations to accelerate your results.' },
  { icon: ShieldCheck, title: 'Premium Facility', description: 'Immaculate changing rooms, recovery zone, sauna access, and a clean, high-energy training environment.' },
];

export default function Home() {
  const heroRef = useRef(null);
  const taglineRef = useRef(null);
  const headLine1Ref = useRef(null);
  const headLine2Ref = useRef(null);
  const subRef = useRef(null);
  const ctasRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Hero GSAP stagger animation
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo(taglineRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
      .fromTo(headLine1Ref.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, '-=0.3')
      .fromTo(headLine2Ref.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, '-=0.5')
      .fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4')
      .fromTo(ctasRef.current.children, { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.5 }, '-=0.3')
      .fromTo(scrollIndicatorRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.1');
  }, []);

  // Testimonials auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const previewPrograms = programs.slice(0, 3);

  return (
    <>
      {/* ── HERO ── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        aria-label="Hero"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=90"
            alt="IronPulse Fitness Studio gym interior"
            className="w-full h-full object-cover object-center"
            priority="true"
          />
          <div className="hero-overlay absolute inset-0" />
          {/* Neon gradient mesh */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 50% 60% at 15% 50%, rgba(57,255,20,0.12) 0%, transparent 60%), radial-gradient(ellipse 35% 40% at 85% 30%, rgba(255,45,45,0.06) 0%, transparent 60%)',
            }}
            aria-hidden="true"
          />
        </div>

        {/* Hero Content */}
        <div className="container-custom relative z-10 pt-24 pb-16 text-center">
          {/* Tagline Badge */}
          <div ref={taglineRef} style={{ opacity: 0 }} className="inline-flex items-center gap-2 mb-6">
            <Sparkles size={14} className="text-neon-green" />
            <span className="tag border border-neon-green/40 bg-neon-green/10 text-neon-green">
              Miami&apos;s Premier Fitness Studio
            </span>
            <Sparkles size={14} className="text-neon-green" />
          </div>

          <h1 className="font-display leading-none mb-6">
            <span
              ref={headLine1Ref}
              style={{ opacity: 0 }}
              className="block text-5xl sm:text-7xl lg:text-8xl xl:text-9xl text-white tracking-wide"
            >
              TRANSFORM YOUR
            </span>
            <span
              ref={headLine2Ref}
              style={{ opacity: 0 }}
              className="block text-5xl sm:text-7xl lg:text-8xl xl:text-9xl text-neon-green neon-text tracking-wide"
            >
              BODY. UPGRADE YOUR LIFE.
            </span>
          </h1>

          <p
            ref={subRef}
            style={{ opacity: 0 }}
            className="text-[#F0F0F0]/80 font-body text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Elite training, modern equipment, expert coaches, and a motivating community —
            all under one roof in the heart of Miami.
          </p>

          {/* CTAs */}
          <div
            ref={ctasRef}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/contact" className="btn-primary text-base px-8 py-4 w-full sm:w-auto justify-center">
              Join Now <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn-outline text-base px-8 py-4 w-full sm:w-auto justify-center">
              Book Free Trial
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 pt-10 border-t border-white/10 max-w-3xl mx-auto">
            {[
              { value: '2,500+', label: 'Members' },
              { value: '12', label: 'Expert Coaches' },
              { value: '4.9★', label: 'Rating' },
              { value: '7 Days', label: 'Always Open' },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl text-neon-green neon-text">{s.value}</p>
                <p className="text-muted text-xs font-mono tracking-widest mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          ref={scrollIndicatorRef}
          style={{ opacity: 0 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <span className="text-muted font-mono text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={18} className="text-neon-green animate-bounce" />
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="section-padding bg-[#0A0A0A]" aria-labelledby="why-heading">
        <div className="container-custom">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Why IronPulse</p>
            <h2 id="why-heading" className="font-display text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide">
              EVERYTHING YOU NEED TO{' '}
              <span className="text-neon-green">WIN</span>
            </h2>
            <div className="divider mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <FeatureBlock key={f.title} {...f} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="py-20 bg-surface border-y border-[#2A2A2A] relative overflow-hidden" aria-label="Statistics">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 100% at 50% 50%, rgba(57,255,20,0.04) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
            {stats.map((s, i) => (
              <StatCounter
                key={s.label}
                value={s.value}
                suffix={s.suffix}
                label={s.label}
                isDecimal={s.isDecimal}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── PROGRAMS PREVIEW ── */}
      <section className="section-padding bg-[#0A0A0A]" aria-labelledby="programs-heading">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="section-label mb-3">What We Offer</p>
              <h2 id="programs-heading" className="font-display text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide leading-none">
                OUR TOP <span className="text-neon-green">PROGRAMS</span>
              </h2>
              <div className="divider mt-4" />
            </div>
            <Link
              to="/programs"
              className="btn-outline text-sm shrink-0 flex items-center gap-2"
            >
              View All Programs <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {previewPrograms.map((p, i) => (
              <ProgramCard key={p.id} program={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS SLIDER ── */}
      <section className="section-padding bg-surface border-y border-[#2A2A2A]" aria-labelledby="testimonials-heading">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="section-label mb-3">Member Stories</p>
            <h2 id="testimonials-heading" className="font-display text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide">
              REAL PEOPLE. <span className="text-neon-green">REAL RESULTS.</span>
            </h2>
            <div className="divider mx-auto mt-4" />
          </div>

          {/* Slider */}
          <div className="max-w-3xl mx-auto">
            <div className="relative min-h-[280px]">
              {testimonials.map((t, i) => (
                <TestimonialCard
                  key={t.id}
                  testimonial={t}
                  isActive={i === activeTestimonial}
                />
              ))}
            </div>

            {/* Navigation Dots */}
            <div className="flex items-center justify-center gap-3 mt-8">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTestimonial(i)}
                  aria-label={`Show testimonial from ${t.name}`}
                  className={`transition-all duration-300 rounded-full ${
                    i === activeTestimonial
                      ? 'w-8 h-2 bg-neon-green'
                      : 'w-2 h-2 bg-[#2A2A2A] hover:bg-muted'
                  }`}
                />
              ))}
            </div>

            {/* Member name nav */}
            <div className="flex items-center justify-center gap-6 mt-6 flex-wrap">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTestimonial(i)}
                  className={`font-mono text-xs tracking-widest uppercase transition-colors duration-200 ${
                    i === activeTestimonial ? 'text-neon-green' : 'text-muted hover:text-white'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <CTABanner />
    </>
  );
}
