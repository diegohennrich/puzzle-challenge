import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../modules/app.module';
import { getModelToken } from '@nestjs/mongoose';
import { User } from '../../modules/users/models/user.model';
import { Hoagie } from '../../modules/hoagies/models/hoagie.model';
import { Comment } from '../../modules/comments/models/comment.model';
import { Ingredient } from '../../modules/ingredients/models/ingredient.model';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';

async function seedApp() {
  const app = await NestFactory.createApplicationContext(AppModule);


  const userModel = app.get<Model<User>>(getModelToken(User.name));
  const hoagieModel = app.get<Model<Hoagie>>(getModelToken(Hoagie.name));
  const commentModel = app.get<Model<Comment>>(getModelToken(Comment.name));
  const ingredientModel = app.get<Model<Ingredient>>(
    getModelToken(Ingredient.name),
  );


  console.log('🧹 Cleaning existing data...');
  await commentModel.deleteMany({});
  await hoagieModel.deleteMany({});
  await userModel.deleteMany({});


  console.log('📦 Fetching ingredients...');
  const ingredients = await ingredientModel.find({});
  
  if (ingredients.length === 0) {
    console.error('❌ No ingredients found! Run first: yarn seed:ingredients');
    await app.close();
    process.exit(1);
  }

  console.log(`✅ ${ingredients.length} ingredients found`);

 
  console.log('\n👥 Creating users...');
  const usersData = [
    {
      name: 'John Smith',
      email: 'john.smith@example.com',
      password: await bcrypt.hash('password123', 10),
    },
    {
      name: 'Sarah Johnson',
      email: 'sarah.johnson@example.com',
      password: await bcrypt.hash('password123', 10),
    },
    {
      name: 'Michael Brown',
      email: 'michael.brown@example.com',
      password: await bcrypt.hash('password123', 10),
    },
    {
      name: 'Emily Davis',
      email: 'emily.davis@example.com',
      password: await bcrypt.hash('password123', 10),
    },
    {
      name: 'David Wilson',
      email: 'david.wilson@example.com',
      password: await bcrypt.hash('password123', 10),
    },
  ];

  const users = await userModel.insertMany(usersData);
  console.log(`✅ ${users.length} users created`);

 
  const hoagieNames = [
    'Classic Italian',
    'BBQ Chicken',
    'Vegetarian Deluxe',
    'Spicy Tuna',
    'Turkey Club',
    'Bacon Lover',
    'Mediterranean',
    'Buffalo Chicken',
    'Philly Cheesesteak',
    'Tuna Melt',
    'Cuban Special',
    'Chicken Caesar',
    'Meatball Marinara',
    'Egg Salad',
    'Ham & Cheese',
    'California Fresh',
    'Texas BBQ',
    'Greek Goddess',
    'Caprese Dream',
    'Smokey Bacon',
    'Chicken Teriyaki',
    'Veggie Supreme',
    'Pulled Pork',
    'Roast Beef',
    'Turkey Avocado',
  ];

  // Função auxiliar para selecionar ingredientes aleatórios
  function getRandomIngredients(min: number = 3, max: number = 6) {
    const shuffled = [...ingredients].sort(() => 0.5 - Math.random());
    const count = Math.floor(Math.random() * (max - min + 1)) + min;
    return shuffled.slice(0, count).map((ing) => ing._id);
  }

  // Criar 5 hoagies para cada usuário
  console.log('\n🥖 Creating hoagies...');
  const hoagies: any[] = [];
  let hoagieIndex = 0;

  for (const user of users) {
    for (let i = 0; i < 5; i++) {
      const hoagie = await hoagieModel.create({
        name: hoagieNames[hoagieIndex],
        creator: user._id,
        picture: null, // You can add image URLs if desired
        ingredients: getRandomIngredients(),
        comments: [],
      } as any);
      hoagies.push(hoagie);
      hoagieIndex++;
    }
  }

  console.log(`✅ ${hoagies.length} hoagies created`);

  // Criar comentários de outros usuários nos hoagies
  console.log('\n💬 Creating comments...');
  const commentTexts = [
    'This looks delicious! 😋',
    'I\'m gonna try this combination!',
    'Love the ingredients you chose!',
    'So creative! Congrats!',
    'This is my favorite recipe!',
    'Looks amazing! 👏',
    'Never thought of this combo, genius!',
    'Making this one this week!',
    'Simply perfect!',
    'This made me so hungry! 🤤',
    'This combination is incredible!',
    'Looks really tasty!',
    'Going to try making this at home!',
    'Love the idea! 💡',
    'This is awesome!',
    'This must taste amazing!',
    'Perfect choice of ingredients!',
    'My mouth is watering!',
    'This one is top notch! 🔥',
    'Recommending this to my friends!',
    'Best hoagie I\'ve seen today!',
    'Can\'t wait to taste it!',
    'You nailed it!',
    'Absolute perfection!',
    'This combo rocks! 🎸',
  ];

  let totalComments = 0;

  for (const hoagie of hoagies) {
    // Cada hoagie recebe entre 2 a 4 comentários
    const numComments = Math.floor(Math.random() * 3) + 2;
    const hoagieComments: any[] = [];

    // Pegar usuários diferentes do criador do hoagie
    const otherUsers = users.filter(
      (u: any) => u._id.toString() !== hoagie.creator.toString(),
    );

    // Embaralhar os usuários
    const shuffledUsers: any[] = [...otherUsers].sort(() => 0.5 - Math.random());

    for (let i = 0; i < numComments && i < shuffledUsers.length; i++) {
      const randomTextIndex = Math.floor(Math.random() * commentTexts.length);
      const comment: any = await commentModel.create({
        text: commentTexts[randomTextIndex],
        user: shuffledUsers[i]._id,
        hoagie: hoagie._id,
      } as any);
      hoagieComments.push(comment._id);
      totalComments++;
    }

    // Atualizar o hoagie com os IDs dos comentários
    await hoagieModel.findByIdAndUpdate(hoagie._id, {
      comments: hoagieComments,
    });
  }

  console.log(`✅ ${totalComments} comments created`);

  // Resumo final
  console.log('\n📊 Seed Summary:');
  console.log(`   👥 Users: ${users.length}`);
  console.log(`   🥖 Hoagies: ${hoagies.length} (5 per user)`);
  console.log(`   💬 Comments: ${totalComments}`);
  console.log(`   📦 Ingredients: ${ingredients.length}`);
  
  console.log('\n📝 Login Credentials:');
  users.forEach((user) => {
    console.log(`   📧 ${user.email} | 🔑 password123`);
  });

  await app.close();
}

seedApp()
  .then(() => {
    console.log('\n🎉 Seed completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  });

