import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import mongoose from 'mongoose';
import { JwtAuthGuard } from 'src/container/utils/guards/jwt-auth.guard';
import { ShowHoagieDto } from '../dtos/show-hoagie.dto';
import { ShowHoagieService } from '../services/show-hoagie.service';

@Controller()
export class ShowHoagieController {
  constructor(private readonly showHoagieService: ShowHoagieService) {}

  @Get('/hoagies/:id')
  async showHoagie(
    @Param() showHoagieDto: ShowHoagieDto,
  ) {
    return await this.showHoagieService.execute(new mongoose.Types.ObjectId(showHoagieDto.id));
  }
}
