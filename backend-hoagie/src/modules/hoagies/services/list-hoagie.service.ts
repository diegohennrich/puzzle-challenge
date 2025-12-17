import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HoagiesRepository } from '../repository/hoagies.repository';
import mongoose from 'mongoose';

@Injectable() 
export class ListHoagiesService {
  constructor(
    private readonly hoagiesRepository: HoagiesRepository,
    private readonly configService: ConfigService,
  ) {}

  async execute(page: number = 1, userId: string) {
    const limit = this.configService.get<number>('LIMIT', 10);
    const result = await this.hoagiesRepository.findAll(page, limit, new mongoose.Types.ObjectId(userId));
    
    // Adiciona a URL completa para as imagens dos hoagies
    const baseUrl = this.configService.get<string>('BASE_URL', 'http://localhost:3000');
    
    const dataWithImageUrls = result.data.map(hoagie => {
      const hoagieObj = hoagie.toObject();
      return {
        ...hoagieObj,
        picture: hoagieObj.picture ? `${baseUrl}/${hoagieObj.picture}` : null,
      };
    });

    return {
      ...result,
      data: dataWithImageUrls,
    };
  }
}