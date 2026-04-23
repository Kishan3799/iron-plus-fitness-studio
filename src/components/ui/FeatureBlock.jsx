import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';

export default function FeatureBlock({ icon: Icon, title, description, index = 0 }) {
  const blockRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        blockRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          delay: index * 0.1,
          scrollTrigger: {
            trigger: blockRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, blockRef);
    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={blockRef}
      className="group p-5 bg-surface border border-[#2A2A2A] neon-border-hover transition-all duration-300"
      style={{ opacity: 0 }}
    >
      <div className="w-11 h-11 flex items-center justify-center bg-neon-green/10 border border-neon-green/20 mb-4 transition-all duration-300 group-hover:bg-neon-green/20">
        <Icon size={20} className="text-neon-green" />
      </div>
      <h3 className="font-display text-base tracking-widest text-white mb-2 uppercase">{title}</h3>
      <p className="text-muted text-sm font-body leading-relaxed">{description}</p>
    </div>
  );
}
