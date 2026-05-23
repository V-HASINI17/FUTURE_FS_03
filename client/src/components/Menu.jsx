import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import API from '../api/axios';

const categories = ['All', 'Coffee', 'Tea', 'Food', 'Desserts', 'Beverages', 'Special'];

const categoryEmoji = {
  All: '✦', Coffee: '☕', Tea: '🍵', Food: '🍽️',
  Desserts: '🍮', Beverages: '🥤', Special: '⭐',
};

const fallbackItems = [
  { _id: '1', name: 'Signature Espresso', description: 'Rich, bold espresso with golden crema and notes of dark chocolate', price: 4.5, category: 'Coffee', isFeatured: true },
  { _id: '2', name: 'Caramel Cloud Latte', description: 'Velvety steamed milk, espresso shots, and house-made caramel drizzle', price: 6.0, category: 'Coffee', isFeatured: true },
  { _id: '3', name: 'Matcha Ceremony', description: 'Premium ceremonial grade matcha whisked with oat milk and honey', price: 5.5, category: 'Tea', isFeatured: true },
  { _id: '4', name: 'Truffle Avocado Toast', description: 'Sourdough toast with whipped ricotta, smashed avocado, and black truffle oil', price: 14.0, category: 'Food', isFeatured: true },
  { _id: '5', name: 'Crème Brûlée', description: 'Classic French custard with perfectly caramelised sugar crust', price: 9.5, category: 'Desserts', isFeatured: false },
  { _id: '6', name: 'Cold Brew Tonic', description: 'Smooth cold brew over sparkling tonic with a citrus twist', price: 5.0, category: 'Beverages', isFeatured: false },
  { _id: '7', name: 'Aura Special Blend', description: "Chef's seasonal creation — rotated weekly with the finest ingredients", price: 12.0, category: 'Special', isFeatured: true },
  { _id: '8', name: 'Tiramisu Jar', description: 'Espresso-soaked ladyfingers and mascarpone cream in a mason jar', price: 8.5, category: 'Desserts', isFeatured: true },
];

function SkeletonCard() {
  return (
    <div className="glass gold-border rounded-2xl overflow-hidden">
      <div className="h-48 shimmer-bg" />
      <div className="p-5 space-y-3">
        <div className="h-4 shimmer-bg rounded w-3/4" />
        <div className="h-3 shimmer-bg rounded w-full" />
        <div className="h-3 shimmer-bg rounded w-2/3" />
        <div className="flex justify-between mt-4">
          <div className="h-5 shimmer-bg rounded w-16" />
          <div className="h-8 shimmer-bg rounded-full w-24" />
        </div>
      </div>
    </div>
  );
}

const menuImages = {
  Coffee: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=75',
  Tea: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=75',
  Food: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=75',
  Desserts: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=75',
  Beverages: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=75',
  Special: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=75',
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        const { data } = await API.get('/menu');
        setItems(data.data?.length ? data.data : fallbackItems);
      } catch {
        setItems(fallbackItems);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const filtered = activeCategory === 'All'
    ? items
    : items.filter((i) => i.category === activeCategory);

  return (
    <section id="menu" className="section-padding bg-gradient-to-b from-dark-950 to-dark-900">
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
            Crafted with Passion
          </p>
          <h2 className="font-playfair text-5xl sm:text-6xl font-bold text-cream mb-4">
            Our <span className="gold-text italic">Menu</span>
          </h2>
          <div className="divider-gold" />
          <p className="text-dark-50/60 mt-6 max-w-xl mx-auto leading-relaxed">
            Every item is thoughtfully crafted using seasonal ingredients, artisan techniques, and a deep love for the craft.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gold-500 text-dark-950 shadow-gold'
                  : 'glass gold-border text-dark-50/70 hover:text-gold-400 hover:border-gold-400/50'
              }`}
            >
              <span>{categoryEmoji[cat]}</span>
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading
            ? [...Array(8)].map((_, i) => <SkeletonCard key={i} />)
            : (
              <AnimatePresence mode="popLayout">
                {filtered.map((item, i) => (
                  <motion.div
                    key={item._id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="group glass gold-border rounded-2xl overflow-hidden card-hover cursor-pointer"
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={item.image || menuImages[item.category] || menuImages.Coffee}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 to-transparent" />
                      {item.isFeatured && (
                        <span className="absolute top-3 right-3 bg-gold-500 text-dark-950 text-xs font-bold px-2.5 py-1 rounded-full">
                          Featured
                        </span>
                      )}
                      <span className="absolute bottom-3 left-3 glass text-gold-400 text-xs px-2.5 py-1 rounded-full gold-border">
                        {item.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="font-playfair text-lg font-semibold text-cream mb-2 group-hover:text-gold-400 transition-colors duration-300">
                        {item.name}
                      </h3>
                      <p className="text-dark-50/55 text-sm leading-relaxed mb-4 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="font-playfair text-xl font-bold gold-text">
                          ${item.price.toFixed(2)}
                        </span>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => document.querySelector('#reservation')?.scrollIntoView({ behavior: 'smooth' })}
                          className="text-xs border border-gold-500/50 text-gold-400 hover:bg-gold-500 hover:text-dark-950 px-4 py-2 rounded-full transition-all duration-300"
                        >
                          Order Now
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
        </div>

        {!loading && filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-dark-50/50 mt-12 font-playfair italic text-xl"
          >
            No items in this category yet.
          </motion.p>
        )}
      </div>
    </section>
  );
}
