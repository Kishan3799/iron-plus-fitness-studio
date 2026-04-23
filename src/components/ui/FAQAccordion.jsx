import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { gsap } from '../../lib/gsap';

function FAQItem({ item, isOpen, onToggle, index }) {
  const bodyRef = useRef(null);
  const iconRef = useRef(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    if (isOpen) {
      gsap.fromTo(
        body,
        { height: 0, opacity: 0 },
        { height: 'auto', opacity: 1, duration: 0.35, ease: 'power2.out' }
      );
      gsap.to(iconRef.current, { rotate: 180, duration: 0.3, ease: 'power2.out' });
    } else {
      gsap.to(body, { height: 0, opacity: 0, duration: 0.3, ease: 'power2.in' });
      gsap.to(iconRef.current, { rotate: 0, duration: 0.3, ease: 'power2.out' });
    }
  }, [isOpen]);

  return (
    <div className={`border-b border-[#2A2A2A] ${index === 0 ? 'border-t' : ''}`}>
      <button
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="font-body font-medium text-[#F0F0F0] group-hover:text-neon-green transition-colors duration-200 text-sm sm:text-base">
          {item.q}
        </span>
        <span ref={iconRef} className="shrink-0">
          <ChevronDown
            size={18}
            className="text-muted group-hover:text-neon-green transition-colors duration-200"
          />
        </span>
      </button>
      <div ref={bodyRef} style={{ height: 0, overflow: 'hidden', opacity: 0 }}>
        <p className="pb-5 text-muted text-sm font-body leading-relaxed">{item.a}</p>
      </div>
    </div>
  );
}

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <div className="max-w-3xl mx-auto">
      {items.map((item, i) => (
        <FAQItem
          key={i}
          item={item}
          index={i}
          isOpen={openIndex === i}
          onToggle={() => toggle(i)}
        />
      ))}
    </div>
  );
}
