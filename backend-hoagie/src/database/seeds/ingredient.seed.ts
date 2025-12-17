import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../modules/app.module';
import { getModelToken } from '@nestjs/mongoose';
import { Ingredient } from '../../modules/ingredients/models/ingredient.model';
import { Model } from 'mongoose';

async function seedIngredients() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const ingredientModel = app.get<Model<Ingredient>>(
    getModelToken(Ingredient.name),
  );

  await ingredientModel.deleteMany({});

  const ingredients = [
    { name: 'Lettuce' },
    { name: 'Tomato' },
    { name: 'Cheese' },
    { name: 'Ham' },
    { name: 'Mayo' },
    { name: 'Onion' },
    { name: 'Pickles' },
    { name: 'Bacon' },
    { name: 'Egg' },
  ];

  const result = await ingredientModel.insertMany(ingredients);

  console.log(`✅ Successfully seeded ${result.length} ingredients:`);
  result.forEach((ingredient) => {
    console.log(`   - ${ingredient.name} (ID: ${ingredient._id})`);
  });

  await app.close();
}

seedIngredients()
  .then(() => {
    console.log('🌱 Seed completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  });

