import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';

const testimonials = [
  { name: 'Sophia Laurent', role: 'Food Critic', avatar: 'https://i.pravatar.cc/80?img=47', rating: 5, text: 'Aura Café is an experience unlike any other. The ambience is cinematic, the coffee divine, and every dish tells a story. Truly a gem in the city.' },
  { name: 'Rohan Mehta', role: 'Architect & Blogger', avatar: 'https://i.pravatar.cc/80?img=12', rating: 5, text: 'I visit every weekend without fail. The Caramel Cloud Latte is my religion. The space feels like a curated art gallery — warm, beautiful, alive.' },
  { name: 'Elena Vasquez', role: 'Interior Designer', avatar: 'https://i.pravatar.cc/80?img=32', rating: 5, text: 'The attention to detail here is extraordinary. From the hand-crafted crockery to the perfectly pulled espresso — it feels like luxury made accessible.' },
  { name: 'James Okafor', role: 'Tech Entrepreneur', avatar: 'https://i.pravatar.cc/80?img=59', rating: 5, text: 'I close my best deals at Aura. The atmosphere inspires creativity, the team is impeccable, and the Truffle Toast is basically a work of art.' },
  { name: 'Priya Nair', role: 'Pastry Chef', avatar: 'https://i.pravatar.cc/80?img=25', rating: 5, text: 'As a chef myself, I am incredibly impressed by the precision and love that goes into each dish. The Tiramisu Jar is the best I have ever had.' },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const total = testimonials.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const visible = [
    testimonials[(current - 1 + total) % total],
    testimonials[current],
    testimonials[(current + 1) % total],
  ];

  return (
    <section id="testimonials" className="section-padding bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold-400 text-xs font-medium tracking-[0.3em] uppercase mb-4">
            Voices of Aura
          </p>
          <h2 className="font-playfair text-5xl sm:text-6xl font-bold text-cream mb-4">
            What Guests <span className="gold-text italic">Say</span>
          </h2>
          <div className="divider-gold" />
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {visible.map((t, i) => {
              const isCenter = i === 1;
              return (
                <motion.div
                  key={t.name + current}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`glass gold-border rounded-2xl p-6 transition-all duration-500 ${
                    isCenter
                      ? 'scale-105 shadow-gold border-gold-400/40 z-10'
                      : 'opacity-60 scale-95'
                  }`}
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, j) => (
                      <FiStar key={j} className="text-gold-400 fill-gold-400" size={14} />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-dark-50/80 leading-relaxed text-sm mb-6 font-light italic">
                    "{t.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-11 h-11 rounded-full border-2 border-gold-500/50 object-cover"
                    />
                    <div>
                      <p className="text-cream font-semibold text-sm">{t.name}</p>
                      <p className="text-gold-400/70 text-xs">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4 mt-10">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="glass gold-border w-11 h-11 rounded-full flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-dark-950 transition-all duration-300"
            >
              <FiChevronLeft size={18} />
            </motion.button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? 'w-6 h-2 bg-gold-500' : 'w-2 h-2 bg-dark-50/30 hover:bg-gold-400/50'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="glass gold-border w-11 h-11 rounded-full flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-dark-950 transition-all duration-300"
            >
              <FiChevronRight size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
