import { motion } from 'framer-motion';
import { FiInstagram, FiTwitter, FiFacebook, FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';

const socials = [
  { icon: FiInstagram, href: '#', label: 'Instagram' },
  { icon: FiTwitter, href: '#', label: 'Twitter' },
  { icon: FiFacebook, href: '#', label: 'Facebook' },
];

const footerLinks = {
  'Experience': ['Our Story', 'Menu', 'Gallery', 'Events', 'Private Dining'],
  'Information': ['Reservations', 'Gift Cards', 'Catering', 'Careers', 'Press'],
};

export default function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-gold-500/10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-5">
            <div>
              <span className="font-playfair text-3xl font-bold gold-text">Aura</span>
              <span className="font-playfair text-3xl font-light text-cream ml-1">Café</span>
            </div>
            <p className="text-dark-50/55 text-sm leading-relaxed">
              A sanctuary where every sip tells a story and every dish is a masterpiece. Come for the coffee, stay for the experience.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 glass gold-border rounded-full flex items-center justify-center text-dark-50/60 hover:text-gold-400 hover:border-gold-400/50 transition-all duration-300"
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-gold-400 text-xs font-semibold tracking-[0.2em] uppercase mb-5">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-dark-50/55 text-sm hover:text-gold-400 transition-colors duration-300 hover:pl-1 inline-block">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-gold-400 text-xs font-semibold tracking-[0.2em] uppercase mb-5">Contact</h4>
            <ul className="space-y-4">
              {[
                { icon: FiMapPin, text: '12 Aura Boulevard, New York, NY 10001' },
                { icon: FiPhone, text: '+1 (555) 123-4567' },
                { icon: FiMail, text: 'hello@auracafe.com' },
                { icon: FiClock, text: 'Mon–Fri 8am–10pm · Sat–Sun 9am–11pm' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex gap-3 items-start">
                  <Icon className="text-gold-400 flex-shrink-0 mt-0.5" size={14} />
                  <span className="text-dark-50/55 text-sm leading-relaxed">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold-500/10 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="text-dark-50/40 text-xs">
            © {new Date().getFullYear()} <span className="text-gold-500/70">Aura Café</span>. All rights reserved.
          </p>
          <p className="text-dark-50/30 text-xs">
            Crafted with <span className="text-gold-500/60">✦</span> passion & precision
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service'].map((l) => (
              <a key={l} href="#" className="text-dark-50/40 hover:text-gold-400 text-xs transition-colors duration-300">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
