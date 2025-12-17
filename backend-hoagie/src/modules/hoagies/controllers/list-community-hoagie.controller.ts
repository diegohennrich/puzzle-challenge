import { Controller, Get, Query, Req, UseGuards } from '@nestjs/common';
import { ListHoagiesService } from '../services/list-hoagie.service';
import { ListHoagiesDto } from '../dtos/list-hoagie.dto';
import { JwtAuthGuard, RequestWithUser } from 'src/container/utils/guards/jwt-auth.guard';
import { ListCommunityHoagiesService } from '../services/list-community-hoagie.service';

@Controller()
export class ListCommunityHoagieController {
  constructor(private readonly listCommunityHoagiesService: ListCommunityHoagiesService) {}

  @Get('/community/hoagies')
  async listCommunityHoagies(
    @Query() listHoagiesDto: ListHoagiesDto,
  ) {
    return await this.listCommunityHoagiesService.execute(listHoagiesDto.page);
  }
}
