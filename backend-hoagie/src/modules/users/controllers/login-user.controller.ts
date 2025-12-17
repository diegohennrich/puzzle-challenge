import { Body, Controller, Post } from '@nestjs/common';
import { LoginUserService } from '../services/login-user.service';
import { LoginUserDto } from '../dtos/login-user.dto';

@Controller()
export class LoginUserController {
  constructor(private readonly loginUserService: LoginUserService) {}

  @Post('/users/login')
  async loginUser(@Body() loginUserDto: LoginUserDto) {
    return await this.loginUserService.execute(loginUserDto);
  }
}
