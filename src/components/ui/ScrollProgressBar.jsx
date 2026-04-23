import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsap';

export default function ScrollProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const ctx = gsap.context(() => {
      gsap.to(bar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[100] h-[3px] origin-left"
      style={{
        background: 'linear-gradient(90deg, #39FF14 0%, #00ff88 100%)',
        transform: 'scaleX(0)',
        boxShadow: '0 0 10px rgba(57,255,20,0.8)',
      }}
      ref={barRef}
      aria-hidden="true"
    />
  );
}
