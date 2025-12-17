import { Controller, Get, Query, Req, UseGuards } from '@nestjs/common';
import { ListHoagiesService } from '../services/list-hoagie.service';
import { ListHoagiesDto } from '../dtos/list-hoagie.dto';
import { JwtAuthGuard, RequestWithUser } from 'src/container/utils/guards/jwt-auth.guard';

@Controller()
export class ListHoagieController {
  constructor(private readonly listHoagiesService: ListHoagiesService) {}

  @Get('/hoagies')
  @UseGuards(JwtAuthGuard)
  async listHoagies(
    @Query() listHoagiesDto: ListHoagiesDto,
    @Req() req: RequestWithUser,
  ) {
    return await this.listHoagiesService.execute(listHoagiesDto.page, req.user.id);
  }
}
