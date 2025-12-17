import { Controller, Get, Query } from '@nestjs/common';
import { ListIngredientsService } from '../services/list-ingredient.service';
import { ListIngredientsDto } from '../dtos/list-ingredient.dto';

@Controller()
export class ListIngredientController {
  constructor(private readonly listIngredientsService: ListIngredientsService) {}

  @Get('/ingredients')
  async listIngredients(
    @Query() listIngredientsDto: ListIngredientsDto,
  ) {
    return await this.listIngredientsService.execute(listIngredientsDto.page);
  }
}
