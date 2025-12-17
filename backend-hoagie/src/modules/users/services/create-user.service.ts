import { Injectable } from '@nestjs/common';
import { CreateUsersDto } from '../dtos/create-user.dto';
import { UsersRepository } from '../repository/users.repository';

@Injectable()
export class CreateUsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async execute(payload: CreateUsersDto) {
   
    const user = {
      name: payload.name,
      email: payload.email,
      password: payload.password,
    };
    
    return await this.usersRepository.create(user);
  }
}