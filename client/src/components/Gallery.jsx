import { motion } from 'framer-motion';

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80', alt: 'Coffee Art', span: 'row-span-2' },
  { src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80', alt: 'Café Interior', span: '' },
  { src: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=600&q=80', alt: 'Pastries', span: '' },
  { src: 'https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=600&q=80', alt: 'Latte', span: 'row-span-2' },
  { src: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=600&q=80', alt: 'Brunch Plate', span: '' },
  { src: 'https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?w=600&q=80', alt: 'Dessert', span: '' },
  { src: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=600&q=80', alt: 'Café Ambience', span: '' },
  { src: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&q=80', alt: 'Cappuccino', span: '' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-dark-950">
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
            Visual Stories
          </p>
          <h2 className="font-playfair text-5xl sm:text-6xl font-bold text-cream mb-4">
            The <span className="gold-text italic">Gallery</span>
          </h2>
          <div className="divider-gold" />
          <p className="text-dark-50/60 mt-6 max-w-xl mx-auto leading-relaxed">
            A glimpse into the world of Aura — where every moment is curated for beauty and warmth.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`group relative overflow-hidden rounded-2xl gold-border cursor-pointer ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-75"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-4">
                <motion.p
                  initial={{ y: 10, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  className="text-cream font-playfair italic text-lg"
                >
                  {img.alt}
                </motion.p>
              </div>
              {/* Gold shimmer on hover */}
              <div className="absolute inset-0 border-2 border-gold-500/0 group-hover:border-gold-500/30 rounded-2xl transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
