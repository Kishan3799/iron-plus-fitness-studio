import { Link } from 'react-router-dom';
import { Zap, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '../ui/SocialIcons';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/programs', label: 'Programs' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/transformations', label: 'Transformations' },
  { to: '/contact', label: 'Contact' },
];

const hours = [
  { day: 'Mon – Fri', time: '5:00 AM – 11:00 PM' },
  { day: 'Saturday', time: '6:00 AM – 10:00 PM' },
  { day: 'Sunday', time: '7:00 AM – 8:00 PM' },
];

const socials = [
  { icon: InstagramIcon, href: 'https://instagram.com/IronPulseFitness', label: 'Instagram' },
  { icon: FacebookIcon, href: 'https://facebook.com/IronPulseFitnessStudio', label: 'Facebook' },
  { icon: YoutubeIcon, href: 'https://youtube.com/@IronPulseFitness', label: 'YouTube' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#2A2A2A]">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 group mb-4">
              <Zap
                size={22}
                className="text-neon-green fill-current"
                style={{ filter: 'drop-shadow(0 0 6px rgba(57,255,20,0.6))' }}
              />
              <span className="font-display text-xl tracking-widest text-white">
                IRON<span className="text-neon-green">PULSE</span>
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed mb-6 font-body">
              Miami&apos;s premier fitness studio for elite personal training, strength programming, and group classes.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center border border-[#2A2A2A] text-muted hover:text-neon-green hover:border-neon-green transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-sm tracking-widest text-white mb-5 uppercase">
              Navigation
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-muted text-sm hover:text-neon-green transition-colors duration-200 animated-underline font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-display text-sm tracking-widest text-white mb-5 uppercase flex items-center gap-2">
              <Clock size={14} className="text-neon-green" />
              Opening Hours
            </h3>
            <ul className="space-y-3">
              {hours.map(({ day, time }) => (
                <li key={day} className="flex justify-between gap-4 text-sm font-body">
                  <span className="text-muted">{day}</span>
                  <span className="text-white font-medium">{time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-sm tracking-widest text-white mb-5 uppercase">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-neon-green mt-0.5 shrink-0" />
                <span className="text-muted text-sm font-body leading-relaxed">
                  742 Ocean View Blvd,<br />Miami, FL 33101
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-neon-green shrink-0" />
                <a
                  href="tel:+13055550198"
                  className="text-muted text-sm hover:text-neon-green transition-colors duration-200 font-body"
                >
                  +1 (305) 555-0198
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-neon-green shrink-0" />
                <a
                  href="mailto:hello@ironpulsefitness.com"
                  className="text-muted text-sm hover:text-neon-green transition-colors duration-200 font-body"
                >
                  hello@ironpulsefitness.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#2A2A2A]">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-muted text-xs font-mono tracking-wide">
           IronPulse Fitness Studio. &copy; {year} Designed by <a href="https://craftkoder.com" className="hover:text-neon-green transition-colors duration-200">CraftKoder</a>. All rights reserved.
          </p>
          <p className="text-[#444] text-xs font-mono">
            742 Ocean View Blvd, Miami, FL · ⚠️ Demo Data Only
          </p>
        </div>
      </div>
    </footer>
  );
}
