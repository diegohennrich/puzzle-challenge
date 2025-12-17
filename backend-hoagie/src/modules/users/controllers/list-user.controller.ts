import { Controller, Get, Query, ParseIntPipe, DefaultValuePipe } from '@nestjs/common';
import { ListUsersService } from '../services/list-user.service';
import { ListUsersDto } from '../dtos/list-user.dto';

@Controller()
export class ListUserController {
  constructor(private readonly listUsersService: ListUsersService) {}

  @Get('/users')
  async listUsers(
    @Query() listUsersDto: ListUsersDto,
  ) {
    return await this.listUsersService.execute(listUsersDto.page);
  }
}
