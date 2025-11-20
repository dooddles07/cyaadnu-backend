const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Product = require('./models/Product');

// Load .env file directly
const envPath = path.join(__dirname, '..', '.env');
const envFile = fs.readFileSync(envPath, 'utf8');
const envLines = envFile.split('\n');

envLines.forEach(line => {
  if (line.trim() && !line.startsWith('#')) {
    const [key, ...valueParts] = line.split('=');
    process.env[key.trim()] = valueParts.join('=').trim();
  }
});

console.log('✅ Environment loaded - MONGO_URI:', process.env.MONGO_URI);

// Sample CYA ADNU Products
const products = [
  {
    name: 'CYA Classic T-Shirt',
    description: 'Comfortable cotton t-shirt with CYA ADNU logo. Perfect for casual wear and showing your support.',
    price: 350,
    category: 'Apparel',
    image: 'cya-classic-tshirt.png',
    stock: 50,
    featured: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Blue', 'Black', 'Gray'],
    rating: 4.5,
    numReviews: 24
  },
  {
    name: 'CYA Hoodie',
    description: 'Warm and cozy hoodie with embroidered CYA ADNU logo. Great for cold weather and events.',
    price: 650,
    category: 'Apparel',
    image: 'cya-hoodie.png',
    stock: 35,
    featured: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'Black', 'Gray'],
    rating: 4.8,
    numReviews: 18
  },
  {
    name: 'CYA Baseball Cap',
    description: 'Stylish adjustable baseball cap with embroidered CYA logo. Perfect for outdoor activities.',
    price: 250,
    category: 'Accessories',
    image: 'cya-baseball-cap.png',
    stock: 60,
    featured: true,
    colors: ['White', 'Blue', 'Black'],
    rating: 4.3,
    numReviews: 15
  },
  {
    name: 'CYA Backpack',
    description: 'Durable and spacious backpack with CYA ADNU branding. Ideal for school and travel.',
    price: 890,
    category: 'Accessories',
    image: 'cya-backpack.png',
    stock: 25,
    featured: true,
    colors: ['Blue', 'Black', 'Navy'],
    rating: 4.6,
    numReviews: 12
  },
  {
    name: 'CYA Water Bottle',
    description: 'Eco-friendly reusable water bottle with CYA ADNU design. Keep your drinks at the perfect temperature.',
    price: 400,
    category: 'Merchandise',
    image: 'cya-water-bottle.png',
    stock: 80,
    featured: false,
    colors: ['Blue', 'White', 'Black'],
    rating: 4.4,
    numReviews: 22
  },
  {
    name: 'CYA Mug',
    description: 'Premium ceramic mug with CYA ADNU logo. Perfect for hot beverages and a great gift.',
    price: 280,
    category: 'Merchandise',
    image: 'cya-mug.png',
    stock: 100,
    featured: false,
    colors: ['White'],
    rating: 4.2,
    numReviews: 30
  },
  {
    name: 'CYA Sticker Pack',
    description: 'Set of 5 durable CYA ADNU stickers. Great for laptops, phones, and water bottles.',
    price: 150,
    category: 'Merchandise',
    image: 'cya-sticker-pack.png',
    stock: 200,
    featured: false,
    rating: 4.7,
    numReviews: 8
  },
  {
    name: 'CYA Mission & Vision Book',
    description: 'Official CYA ADNU book containing our mission, vision, and journey. Perfect for learning about our organization.',
    price: 299,
    category: 'Books',
    image: 'cya-mission-vision-book.png',
    stock: 40,
    featured: false,
    rating: 4.5,
    numReviews: 10
  },
  {
    name: 'CYA Sports Jersey',
    description: 'Performance sports jersey with CYA ADNU colors and logo. Breathable and comfortable for athletic activities.',
    price: 550,
    category: 'Apparel',
    image: 'cya-sports-jersey.jpg',
    stock: 30,
    featured: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'White'],
    rating: 4.6,
    numReviews: 14
  },
  {
    name: 'CYA Arm Band',
    description: 'Reflective arm band with CYA ADNU branding for visibility and style during outdoor activities.',
    price: 199,
    category: 'Accessories',
    image: 'cya-armband.png',
    stock: 75,
    featured: false,
    colors: ['Blue', 'White', 'Black'],
    rating: 4.1,
    numReviews: 7
  },
  {
    name: 'CYA Eco Tote Bag',
    description: 'Sustainable canvas tote bag with CYA ADNU logo. Perfect for shopping and everyday use.',
    price: 480,
    category: 'Merchandise',
    image: 'cya-eco-tote-bag.png',
    stock: 50,
    featured: false,
    colors: ['Natural', 'Blue', 'Black'],
    rating: 4.4,
    numReviews: 11
  },
  {
    name: 'CYA Lanyard',
    description: 'Durable lanyard with CYA ADNU design. Perfect for holding ID cards and keys.',
    price: 120,
    category: 'Accessories',
    image: 'cya-lanyard.png',
    stock: 150,
    featured: false,
    rating: 4.2,
    numReviews: 5
  }
];

const seedProducts = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('📦 MongoDB Connected...');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products...');

    // Insert new products
    const insertedProducts = await Product.insertMany(products);
    console.log(`✅ Successfully inserted ${insertedProducts.length} products!`);

    // Display summary
    console.log('\n📊 Product Summary:');
    console.log(`Total Products: ${insertedProducts.length}`);

    const categories = {};
    insertedProducts.forEach(p => {
      categories[p.category] = (categories[p.category] || 0) + 1;
    });

    console.log('\nProducts by Category:');
    Object.entries(categories).forEach(([cat, count]) => {
      console.log(`  ${cat}: ${count}`);
    });

    const totalStock = insertedProducts.reduce((sum, p) => sum + p.stock, 0);
    console.log(`\nTotal Stock: ${totalStock} units`);

    const featuredCount = insertedProducts.filter(p => p.featured).length;
    console.log(`Featured Products: ${featuredCount}`);

    console.log('\n✨ Seeding completed successfully!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding products:', error.message);
    process.exit(1);
  }
};

seedProducts();
