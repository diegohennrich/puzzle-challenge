import { Injectable } from '@nestjs/common';
import { LoginUserDto } from '../dtos/login-user.dto';
import { UsersRepository } from '../repository/users.repository';
import { InvalidCredentialsException, UserNotFoundException } from 'src/container/utils/exceptions/custom.exceptions';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class LoginUserService {
  constructor(private readonly usersRepository: UsersRepository, private readonly jwtService: JwtService) {}

  async execute(payload: LoginUserDto) {
   
    const user = await this.usersRepository.findByEmail(payload.email);
    
    if (!user) {
      throw new UserNotFoundException('User not found');
    }
    
    const isPasswordValid = await bcrypt.compare(payload.password, user.password);
    
    if (!isPasswordValid) {
      throw new InvalidCredentialsException('Invalid credentials');
    }
    
    return {
      token: this.jwtService.sign({ id: user._id }),
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
      },
    };
  }
}