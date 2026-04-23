import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsap';

export default function StatCounter({ value, suffix = '', label, isDecimal = false, index = 0 }) {
  const numRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        onEnter: () => {
          if (hasAnimated.current) return;
          hasAnimated.current = true;

          const obj = { val: 0 };
          gsap.to(obj, {
            val: value,
            duration: 2,
            ease: 'power2.out',
            delay: index * 0.15,
            onUpdate: () => {
              el.textContent = isDecimal
                ? obj.val.toFixed(1) + suffix
                : Math.floor(obj.val).toLocaleString() + suffix;
            },
          });
        },
      });
    });

    return () => ctx.revert();
  }, [value, suffix, isDecimal, index]);

  return (
    <div className="text-center group">
      <div className="mb-2">
        <span
          ref={numRef}
          className="font-display text-5xl lg:text-6xl text-neon-green neon-text tabular-nums"
        >
          0{suffix}
        </span>
      </div>
      <p className="text-muted text-sm font-mono tracking-widest uppercase">{label}</p>
    </div>
  );
}
