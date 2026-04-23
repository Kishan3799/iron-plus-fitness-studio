import { Star } from 'lucide-react';

export default function TestimonialCard({ testimonial, isActive }) {
  return (
    <div
      className={`transition-all duration-500 ${
        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none absolute inset-0'
      }`}
    >
      <div className="bg-surface-2 border border-[#2A2A2A] p-8 lg:p-10 relative overflow-hidden">
        {/* Decorative quote mark */}
        <span
          className="absolute top-4 right-6 font-display text-[120px] leading-none select-none pointer-events-none"
          style={{ color: 'rgba(57,255,20,0.05)' }}
          aria-hidden="true"
        >
          "
        </span>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-5">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} size={16} className="text-neon-green fill-current" />
          ))}
        </div>

        {/* Quote */}
        <blockquote className="text-[#F0F0F0] text-lg lg:text-xl font-body leading-relaxed mb-8 relative z-10">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>

        {/* Member */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-neon-green/30"
              loading="lazy"
            />
            <div
              className="absolute inset-0 rounded-full"
              style={{ boxShadow: '0 0 10px rgba(57,255,20,0.3)' }}
            />
          </div>
          <div>
            <p className="font-display text-sm tracking-widest text-white">
              {testimonial.name.toUpperCase()}
            </p>
            <p className="text-muted text-xs font-mono mt-0.5">{testimonial.role}</p>
          </div>
          <div className="ml-auto">
            <span className="tag border border-neon-green/20 bg-neon-green/5 text-neon-green text-xs">
              {testimonial.program}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
