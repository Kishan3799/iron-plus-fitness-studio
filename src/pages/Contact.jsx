import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '../components/ui/SocialIcons';
import { gsap } from '../lib/gsap';

const fitnessGoals = [
  'Fat Loss',
  'Muscle Building',
  'Strength Training',
  'General Fitness',
  'Athletic Performance',
  'Post-Injury Recovery',
  'Beginner / Getting Started',
  'Other',
];

const membershipOptions = [
  'Basic — $39/mo',
  'Premium — $69/mo',
  'Elite — $129/mo',
  'Personal Training Add-on',
  'Just exploring options',
];

const hours = [
  { day: 'Mon – Fri', time: '5:00 AM – 11:00 PM' },
  { day: 'Saturday', time: '6:00 AM – 10:00 PM' },
  { day: 'Sunday', time: '7:00 AM – 8:00 PM' },
];

const socials = [
  { icon: InstagramIcon, href: 'https://instagram.com/IronPulseFitness', label: '@IronPulseFitness' },
  { icon: FacebookIcon, href: 'https://facebook.com/IronPulseFitnessStudio', label: '/IronPulseFitnessStudio' },
  { icon: YoutubeIcon, href: 'https://youtube.com/@IronPulseFitness', label: 'IronPulse Fitness' },
];

export default function Contact() {
  const heroRef = useRef(null);
  const formRef = useRef(null);
  const infoRef = useRef(null);
  const [submitState, setSubmitState] = useState('idle'); // 'idle' | 'success' | 'error'

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current.children,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: 'power3.out', delay: 0.3 }
      );
      gsap.fromTo(
        formRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: formRef.current, start: 'top 85%' },
        }
      );
      gsap.fromTo(
        infoRef.current,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: infoRef.current, start: 'top 85%' },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  const onSubmit = async (data) => {
    try {
      // Simulate API call — replace with EmailJS or backend endpoint
      await new Promise((res) => setTimeout(res, 1200));
      console.log('Form submitted:', data);
      setSubmitState('success');
      reset();
    } catch {
      setSubmitState('error');
    }
  };

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-20 bg-[#0A0A0A] border-b border-[#2A2A2A] overflow-hidden"
        aria-label="Contact hero"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 40% 70% at 30% 50%, rgba(57,255,20,0.07) 0%, transparent 60%)',
          }}
          aria-hidden="true"
        />
        <div ref={heroRef} className="container-custom relative z-10">
          <p className="section-label mb-4" style={{ opacity: 0 }}>Get In Touch</p>
          <h1
            className="font-display text-5xl sm:text-7xl lg:text-8xl text-white tracking-wide leading-none mb-5"
            style={{ opacity: 0 }}
          >
            START YOUR <span className="text-neon-green">FITNESS</span> JOURNEY TODAY
          </h1>
          <p className="text-muted font-body text-lg max-w-2xl leading-relaxed" style={{ opacity: 0 }}>
            Fill out the form below and one of our expert coaches will get back to you within 24 hours
            to set up your free trial or consultation.
          </p>

          {/* Quick Contact Strip */}
          <div className="flex flex-wrap gap-6 mt-8" style={{ opacity: 0 }}>
            <a href="tel:+13055550198" className="flex items-center gap-2 text-muted hover:text-neon-green transition-colors duration-200 font-body text-sm">
              <Phone size={14} className="text-neon-green" /> +1 (305) 555-0198
            </a>
            <a href="mailto:hello@ironpulsefitness.com" className="flex items-center gap-2 text-muted hover:text-neon-green transition-colors duration-200 font-body text-sm">
              <Mail size={14} className="text-neon-green" /> hello@ironpulsefitness.com
            </a>
            <span className="flex items-center gap-2 text-muted font-body text-sm">
              <MapPin size={14} className="text-neon-green" /> 742 Ocean View Blvd, Miami, FL
            </span>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="section-padding bg-[#0A0A0A]" aria-label="Contact form and information">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Lead Form — 2/3 width */}
            <div ref={formRef} style={{ opacity: 0 }} className="lg:col-span-2">
              <h2 className="font-display text-3xl text-white tracking-wide mb-6">
                CLAIM YOUR <span className="text-neon-green">FREE TRIAL</span>
              </h2>

              {submitState === 'success' ? (
                <div className="bg-neon-green/10 border border-neon-green/30 p-8 text-center">
                  <CheckCircle size={48} className="text-neon-green mx-auto mb-4" />
                  <h3 className="font-display text-2xl text-white tracking-wide mb-2">
                    MESSAGE RECEIVED!
                  </h3>
                  <p className="text-muted font-body text-sm leading-relaxed mb-6">
                    Our team will reach out within 24 hours to set up your free trial. Get ready to
                    transform.
                  </p>
                  <button
                    onClick={() => setSubmitState('idle')}
                    className="btn-outline text-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                  {submitState === 'error' && (
                    <div className="flex items-center gap-3 bg-neon-red/10 border border-neon-red/30 p-4">
                      <AlertCircle size={18} className="text-neon-red shrink-0" />
                      <p className="text-[#F0F0F0] text-sm font-body">
                        Something went wrong. Please try again or call us directly.
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block font-mono text-xs tracking-widest uppercase text-muted mb-2">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="John Smith"
                        className={`form-input ${errors.fullName ? 'error' : ''}`}
                        {...register('fullName', { required: 'Full name is required' })}
                      />
                      {errors.fullName && (
                        <p className="text-neon-red text-xs font-body mt-1">{errors.fullName.message}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block font-mono text-xs tracking-widest uppercase text-muted mb-2">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+1 (305) 000-0000"
                        className={`form-input ${errors.phone ? 'error' : ''}`}
                        {...register('phone', {
                          required: 'Phone number is required',
                          pattern: { value: /^[+]?[\d\s\-().]{7,}$/, message: 'Please enter a valid phone number' },
                        })}
                      />
                      {errors.phone && (
                        <p className="text-neon-red text-xs font-body mt-1">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-mono text-xs tracking-widest uppercase text-muted mb-2">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      className={`form-input ${errors.email ? 'error' : ''}`}
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email' },
                      })}
                    />
                    {errors.email && (
                      <p className="text-neon-red text-xs font-body mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fitnessGoal" className="block font-mono text-xs tracking-widest uppercase text-muted mb-2">
                        Primary Fitness Goal *
                      </label>
                      <select
                        id="fitnessGoal"
                        className={`form-input ${errors.fitnessGoal ? 'error' : ''}`}
                        {...register('fitnessGoal', { required: 'Please select a fitness goal' })}
                        defaultValue=""
                      >
                        <option value="" disabled>Select your goal</option>
                        {fitnessGoals.map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                      {errors.fitnessGoal && (
                        <p className="text-neon-red text-xs font-body mt-1">{errors.fitnessGoal.message}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="membership" className="block font-mono text-xs tracking-widest uppercase text-muted mb-2">
                        Preferred Membership
                      </label>
                      <select
                        id="membership"
                        className="form-input"
                        {...register('membership')}
                        defaultValue=""
                      >
                        <option value="" disabled>Select a plan</option>
                        {membershipOptions.map((m) => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-mono text-xs tracking-widest uppercase text-muted mb-2">
                      Message (Optional)
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Tell us a bit about your current fitness level and goals..."
                      className="form-input resize-none"
                      {...register('message')}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full justify-center text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        Claim Free Trial <Send size={16} />
                      </>
                    )}
                  </button>
                  <p className="text-muted font-mono text-xs text-center tracking-wide">
                    We&apos;ll respond within 24 hours · No spam, ever.
                  </p>
                </form>
              )}
            </div>

            {/* Info Panel — 1/3 */}
            <div ref={infoRef} style={{ opacity: 0 }} className="space-y-6">
              {/* Address */}
              <div className="bg-surface border border-[#2A2A2A] p-6">
                <h3 className="font-display text-sm tracking-widest text-white mb-4 uppercase flex items-center gap-2">
                  <MapPin size={14} className="text-neon-green" /> Location
                </h3>
                <p className="text-muted font-body text-sm leading-relaxed">
                  742 Ocean View Blvd<br />Miami, Florida 33101<br />USA
                </p>
              </div>

              {/* Contact */}
              <div className="bg-surface border border-[#2A2A2A] p-6">
                <h3 className="font-display text-sm tracking-widest text-white mb-4 uppercase">
                  Contact
                </h3>
                <div className="space-y-3">
                  <a href="tel:+13055550198" className="flex items-center gap-3 text-muted hover:text-neon-green transition-colors font-body text-sm">
                    <Phone size={14} className="text-neon-green" /> +1 (305) 555-0198
                  </a>
                  <a href="mailto:hello@ironpulsefitness.com" className="flex items-center gap-3 text-muted hover:text-neon-green transition-colors font-body text-sm break-all">
                    <Mail size={14} className="text-neon-green" /> hello@ironpulsefitness.com
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-surface border border-[#2A2A2A] p-6">
                <h3 className="font-display text-sm tracking-widest text-white mb-4 uppercase flex items-center gap-2">
                  <Clock size={14} className="text-neon-green" /> Opening Hours
                </h3>
                <ul className="space-y-3">
                  {hours.map(({ day, time }) => (
                    <li key={day} className="flex justify-between gap-2 text-sm font-body">
                      <span className="text-muted">{day}</span>
                      <span className="text-white font-medium">{time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social */}
              <div className="bg-surface border border-[#2A2A2A] p-6">
                <h3 className="font-display text-sm tracking-widest text-white mb-4 uppercase">
                  Follow Us
                </h3>
                <ul className="space-y-3">
                  {socials.map(({ icon: Icon, href, label }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-muted hover:text-neon-green transition-colors font-body text-sm"
                      >
                        <Icon size={14} className="text-neon-green" /> {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Embed */}
      <section className="h-80 lg:h-[420px] border-t border-[#2A2A2A]" aria-label="Location map">
        <iframe
          title="IronPulse Fitness Studio Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114325.28569564413!2d-80.29943355!3d25.7616798!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9b0a20ec8c111%3A0xff96f271ddad4f65!2sMiami%2C%20FL%2C%20USA!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
