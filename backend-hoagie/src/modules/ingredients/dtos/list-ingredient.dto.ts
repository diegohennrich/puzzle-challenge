import { IsNotEmpty } from 'class-validator';

export class ListIngredientsDto {
  @IsNotEmpty({ message: 'Page is required' })
  page: number;

}
