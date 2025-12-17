import { IsNotEmpty, IsOptional } from 'class-validator';
import { Ingredient } from '../../ingredients/models/ingredient.model';

export class CreateHoagieDto {
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @IsNotEmpty({ message: 'Ingredients are required' })
  ingredients: Ingredient[];

  @IsOptional()
  image?: Express.Multer.File;
}
