import { PrismaClient } from '../src/generated/prisma';

const prisma = new PrismaClient();

const sampleFoodItems = [
  {
    name: 'Margherita Pizza',
    description: 'Classic tomato sauce with mozzarella cheese and fresh basil',
    price: 12.99,
    imageUrl: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400',
    category: 'Pizza',
    isAvailable: true,
  },
  {
    name: 'Chicken Burger',
    description: 'Grilled chicken breast with lettuce, tomato, and special sauce',
    price: 9.99,
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
    category: 'Burger',
    isAvailable: true,
  },
  {
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce, parmesan cheese, croutons with caesar dressing',
    price: 8.99,
    imageUrl: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
    category: 'Salad',
    isAvailable: true,
  },
  {
    name: 'Pasta Carbonara',
    description: 'Spaghetti with eggs, cheese, pancetta, and black pepper',
    price: 14.99,
    imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400',
    category: 'Pasta',
    isAvailable: true,
  },
  {
    name: 'Chocolate Cake',
    description: 'Rich chocolate cake with chocolate ganache frosting',
    price: 6.99,
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
    category: 'Dessert',
    isAvailable: true,
  },
  {
    name: 'Iced Latte',
    description: 'Espresso with cold milk and ice',
    price: 4.99,
    imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400',
    category: 'Beverage',
    isAvailable: true,
  },
  {
    name: 'BBQ Chicken Wings',
    description: 'Crispy chicken wings glazed with tangy BBQ sauce',
    price: 11.99,
    imageUrl: 'https://images.unsplash.com/photo-1567620832904-9ddfb0eaa6a6?w=400',
    category: 'Appetizer',
    isAvailable: true,
  },
  {
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon with herbs and lemon butter sauce',
    price: 18.99,
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72719488?w=400',
    category: 'Seafood',
    isAvailable: true,
  },
  {
    name: 'Vegetable Stir Fry',
    description: 'Mixed vegetables in savory sauce with steamed rice',
    price: 10.99,
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
    category: 'Vegetarian',
    isAvailable: true,
  },
  {
    name: 'Tiramisu',
    description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone cream',
    price: 7.99,
    imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400',
    category: 'Dessert',
    isAvailable: true,
  },
];

async function main() {
  console.log('🌱 Starting database seeding...');

  // Clear existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.menuItem.deleteMany();

  console.log('🧹 Cleared existing data');

  // Seed menu items
  for (const item of sampleFoodItems) {
    await prisma.menuItem.create({
      data: item,
    });
  }

  console.log(`✅ Seeded ${sampleFoodItems.length} menu items`);

  // Create a sample order
  const menuItems = await prisma.menuItem.findMany();
  if (menuItems.length > 0) {
    const sampleOrder = await prisma.order.create({
      data: {
        totalPrice: 25.97,
        status: 'completed',
        items: {
          create: [
            {
              quantity: 1,
              menuItemId: menuItems[0].id, // Margherita Pizza
            },
            {
              quantity: 1,
              menuItemId: menuItems[1].id, // Chicken Burger
            },
          ],
        },
      },
    });

    console.log(`✅ Created sample order with ID: ${sampleOrder.id}`);
  }

  console.log('🎉 Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
