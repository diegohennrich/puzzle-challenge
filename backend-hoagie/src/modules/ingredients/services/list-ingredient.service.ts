import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { IngredientsRepository } from '../repository/ingredients.repository';

@Injectable() 
export class ListIngredientsService {
  constructor(
    private readonly ingredientsRepository: IngredientsRepository,
    private readonly configService: ConfigService,
  ) {}

  async execute(page: number = 1) {
    const limit = this.configService.get<number>('LIMIT', 10);
    return await this.ingredientsRepository.findAll(page, limit);
  }
}