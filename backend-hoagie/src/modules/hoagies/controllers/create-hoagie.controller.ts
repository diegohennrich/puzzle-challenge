import { Body, Controller, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateHoagieDto } from '../dtos/create-hoagie.dto';
import { CreateHoagieService } from '../services/create-hoagie.service';
import { MulterConfigService } from 'src/container/config/multer-config.service';
import { JwtAuthGuard, RequestWithUser } from 'src/container/utils/guards/jwt-auth.guard';
import mongoose from 'mongoose';

@Controller()
export class CreateHoagieController {
  constructor(private readonly createHoagieService: CreateHoagieService) {}

  @Post('/hoagies')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('image', new MulterConfigService().createMulterOptions()),
  )
  async createHoagie(
    @Body() createHoagieDto: CreateHoagieDto,
    @Req() req: RequestWithUser,
    @UploadedFile() image?: Express.Multer.File,
  ) {
    return await this.createHoagieService.execute({
      ...createHoagieDto,
      ...(image && { image: image as unknown as Express.Multer.File }),
      creator: new mongoose.Types.ObjectId(req.user.id),
    });
  }
}
