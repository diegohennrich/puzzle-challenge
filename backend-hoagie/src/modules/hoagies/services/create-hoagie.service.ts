import { Injectable } from '@nestjs/common';
import { CreateHoagieDto } from '../dtos/create-hoagie.dto';
import { HoagiesRepository } from '../repository/hoagies.repository';
import { Hoagie } from '../models/hoagie.model';
import mongoose from 'mongoose';

@Injectable()
export class CreateHoagieService {
  constructor(private readonly hoagiesRepository: HoagiesRepository) {}

  async execute(payload: CreateHoagieDto & { image?: Express.Multer.File, creator: mongoose.Types.ObjectId }) {
    let imagePath: string | undefined;
    
    if (payload.image) {
      imagePath = `uploads/hoagies/${payload.image.filename}`;
    }

    const hoagie = {
      name: payload.name,
      creator: payload.creator,
      ingredients: payload.ingredients,
      ...(imagePath && { picture: imagePath }),
    };
    
    return await this.hoagiesRepository.create(hoagie as unknown as Partial<Hoagie>);
  }
}