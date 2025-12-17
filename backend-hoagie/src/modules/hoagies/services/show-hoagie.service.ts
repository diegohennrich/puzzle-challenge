import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HoagiesRepository } from '../repository/hoagies.repository';
import mongoose from 'mongoose';

@Injectable() 
export class ShowHoagieService {
  constructor(
    private readonly hoagiesRepository: HoagiesRepository,
    private readonly configService: ConfigService,
  ) {}

  async execute(id: mongoose.Types.ObjectId) {
    const result = await this.hoagiesRepository.findById(id);
    if (!result) {
      throw new NotFoundException('Hoagie not found');
    }
    const baseUrl = this.configService.get<string>('BASE_URL', 'http://localhost:3000');
    
    return {
      ...result.toObject(),
      picture: result.picture ? `${baseUrl}/${result.picture}` : null,
    };
  }
}