import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Ingredient, IngredientDocument } from '../models/ingredient.model';

@Injectable()
export class IngredientsRepository {
  constructor(
    @InjectModel(Ingredient.name)
    private ingredientModel: Model<IngredientDocument>
  ) {}

  async create(payload: Partial<Ingredient>) {
    const ingredient = new this.ingredientModel(payload);
    return ingredient.save();
  }

  async findById(id: string) {
    return this.ingredientModel.findById(id).exec();
  }

  async findAll(page: number, limit: number) {
    const [data, total] = await Promise.all([
      this.ingredientModel
        .find()
        .skip((page - 1) * limit)
        .limit(limit)
        .exec(),
      this.ingredientModel.countDocuments().exec(),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      total,
      page: Number(page),
      totalPages,
      data,
      
    };
  }

}