import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ListIngredientController } from './controllers/list-ingredient.controller';
import { Ingredient, IngredientSchema } from './models/ingredient.model';
import { IngredientsRepository } from './repository/ingredients.repository';
import { ListIngredientsService } from './services/list-ingredient.service';

@Module({ 
  imports: [
    MongooseModule.forFeature([
      { name: Ingredient.name, schema: IngredientSchema },
    ]),
  ],
  controllers: [ListIngredientController],
  providers: [ListIngredientsService, IngredientsRepository],
  exports: [IngredientsRepository],
})
export class IngredientsModule {}

