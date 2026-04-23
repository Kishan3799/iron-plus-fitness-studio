import { useEffect, useRef } from 'react';
import { Phone } from 'lucide-react';
import { gsap } from '../lib/gsap';

export default function FloatingCTA() {
  const btnRef = useRef(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    // Entry animation after 2s
    gsap.fromTo(
      btn,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)', delay: 2 }
    );

    // Pulse ring animation
    const pulse = gsap.to(btn, {
      boxShadow: '0 0 0 12px rgba(57,255,20,0)',
      duration: 1.5,
      repeat: -1,
      ease: 'power1.out',
    });

    return () => pulse.kill();
  }, []);

  return (
    <a
      ref={btnRef}
      href="tel:+13055550198"
      aria-label="Call IronPulse Fitness Studio"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 flex items-center justify-center bg-neon-green rounded-full shadow-neon-green"
      style={{
        boxShadow: '0 0 20px rgba(57,255,20,0.5)',
        opacity: 0,
        transform: 'scale(0)',
      }}
    >
      <Phone size={22} className="text-black" strokeWidth={2.5} />
    </a>
  );
}
