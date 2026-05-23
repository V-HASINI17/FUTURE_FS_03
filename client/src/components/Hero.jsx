import { motion } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToReservation = () => {
    document.querySelector('#reservation')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=80"
          alt="Aura Café Ambience"
          className="w-full h-full object-cover scale-105"
          style={{ filter: 'brightness(0.45) saturate(0.8)' }}
        />
        {/* Cinematic gradient overlay */}
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/60 via-transparent to-dark-950/40" />
        {/* Gold vignette glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-64 bg-gold-500/5 blur-3xl rounded-full" />
      </div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-gold-400/40 rounded-full"
          style={{
            left: `${15 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
        {/* Badge */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 glass gold-border rounded-full px-5 py-2 mb-8"
        >
          <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
          <span className="text-gold-400 text-xs font-medium tracking-[0.2em] uppercase">
            Premium Café Experience
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-playfair text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-none mb-6"
        >
          <span className="text-cream">Where</span>{' '}
          <span className="gold-text text-shadow-glow italic">Aura</span>
          <br />
          <span className="text-cream">Meets</span>{' '}
          <span className="text-cream/80">Artistry</span>
        </motion.h1>

        {/* Divider */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="divider-gold"
        />

        {/* Subtitle */}
        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-dark-50/70 text-lg sm:text-xl max-w-2xl mx-auto mt-6 mb-10 leading-relaxed font-light tracking-wide"
        >
          A sanctuary of flavour, crafted with intention. Every cup is a story,
          every dish a masterpiece — welcome to Aura Café.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button onClick={scrollToReservation} className="btn-gold text-base px-10 py-4 animate-pulse-glow">
            Reserve Your Table
          </button>
          <button onClick={scrollToMenu} className="btn-outline-gold text-base px-10 py-4">
            Explore Our Menu
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-center gap-10 mt-16"
        >
          {[
            { value: '12+', label: 'Years of Craft' },
            { value: '4.9★', label: 'Guest Rating' },
            { value: '200+', label: 'Menu Items' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-playfair text-2xl font-bold gold-text">{stat.value}</p>
              <p className="text-dark-50/50 text-xs tracking-widest uppercase mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToMenu}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-dark-50/40 hover:text-gold-400 transition-colors duration-300"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <FiArrowDown size={16} />
      </motion.button>
    </section>
  );
}
