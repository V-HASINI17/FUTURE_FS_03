import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Admin from '../models/Admin.js';
import MenuItem from '../models/MenuItem.js';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing
    await Admin.deleteMany();
    await MenuItem.deleteMany();

    // Seed admin
    await Admin.create({
      name: 'Aura Admin',
      email: 'admin@auracafe.com',
      password: 'admin123',
    });
    console.log('✅ Admin created: admin@auracafe.com / admin123');

    // Seed menu items
    const menuItems = [
      { name: 'Signature Espresso', description: 'Rich, bold espresso with golden crema and notes of dark chocolate', price: 4.5, category: 'Coffee', isFeatured: true, tags: ['popular', 'bestseller'] },
      { name: 'Caramel Cloud Latte', description: 'Velvety steamed milk, espresso shots, and house-made caramel drizzle', price: 6.0, category: 'Coffee', isFeatured: true, tags: ['popular'] },
      { name: 'Matcha Ceremony', description: 'Premium ceremonial grade matcha whisked with oat milk and honey', price: 5.5, category: 'Tea', isFeatured: true, tags: ['healthy'] },
      { name: 'Truffle Avocado Toast', description: 'Sourdough toast with whipped ricotta, smashed avocado, and black truffle oil', price: 14.0, category: 'Food', isFeatured: true, tags: ['popular'] },
      { name: 'Crème Brûlée', description: 'Classic French custard with a perfectly caramelised sugar crust', price: 9.5, category: 'Desserts', isFeatured: false, tags: ['sweet'] },
      { name: 'Cold Brew Tonic', description: 'Smooth cold brew over sparkling tonic with a citrus twist', price: 5.0, category: 'Beverages', isFeatured: false, tags: ['cold', 'refreshing'] },
      { name: 'Aura Special Blend', description: 'Our chef\'s seasonal creation — rotates weekly with the finest ingredients', price: 12.0, category: 'Special', isFeatured: true, tags: ['seasonal', 'chef-special'] },
      { name: 'Vanilla Bean Cappuccino', description: 'Double espresso, velvety foam, with real vanilla bean infusion', price: 5.5, category: 'Coffee', isFeatured: false, tags: [] },
      { name: 'Earl Grey Royale', description: 'Premium Earl Grey with bergamot, lavender, and a hint of honey', price: 4.0, category: 'Tea', isFeatured: false, tags: ['herbal'] },
      { name: 'Eggs Benedict Royale', description: 'Poached eggs on brioche with smoked salmon and hollandaise sauce', price: 16.0, category: 'Food', isFeatured: false, tags: ['brunch'] },
      { name: 'Tiramisu Jar', description: 'Layers of espresso-soaked ladyfingers and mascarpone cream in a mason jar', price: 8.5, category: 'Desserts', isFeatured: true, tags: ['bestseller', 'sweet'] },
      { name: 'Rose Lemonade', description: 'Freshly squeezed lemonade with rose syrup and edible petals', price: 4.5, category: 'Beverages', isFeatured: false, tags: ['refreshing'] },
    ];

    await MenuItem.insertMany(menuItems);
    console.log(`✅ ${menuItems.length} menu items seeded`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    process.exit(1);
  }
};

seedData();
