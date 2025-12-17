import { Body, Controller, Post } from '@nestjs/common';
import { CreateUsersService } from '../services/create-user.service';
import { CreateUsersDto } from '../dtos/create-user.dto';
import { Hasher } from 'src/container/utils/pipes/hasher.pipe';

@Controller()
export class CreateUserController {
  constructor(private readonly createUsersService: CreateUsersService) {}

  @Post('/users')
  async createUser(
    @Body() createUserDto: CreateUsersDto,
    @Body('password', Hasher) password: string,
  ) {
    return await this.createUsersService.execute({
      ...createUserDto,
      password,
    });
  }
}
