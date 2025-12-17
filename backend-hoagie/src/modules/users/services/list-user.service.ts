import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UsersRepository } from '../repository/users.repository';

@Injectable()
export class ListUsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly configService: ConfigService,
  ) {}

  async execute(page: number = 1) {
    const limit = this.configService.get<number>('LIMIT', 10);
    return await this.usersRepository.findAll(page, limit);
  }
}