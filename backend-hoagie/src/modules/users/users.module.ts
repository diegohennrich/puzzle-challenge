import { Module } from '@nestjs/common';
import { EmailAlreadyExistsValidator } from '../../container/validations/email-already-exists.validation';
import { CreateUserController } from './controllers/create-user.controller';
import { ListUserController } from './controllers/list-user.controller';
import { UsersRepository } from './repository/users.repository';
import { CreateUsersService } from './services/create-user.service';
import { ListUsersService } from './services/list-user.service';
import { User, UserSchema } from './models/user.model';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { LoginUserController } from './controllers/login-user.controller';
import { LoginUserService } from './services/login-user.service';
    
@Module({  
  imports: [MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [CreateUserController, ListUserController, LoginUserController],
  providers: [CreateUsersService, UsersRepository, EmailAlreadyExistsValidator, ListUsersService, LoginUserService],
  exports: [UsersRepository, LoginUserService],
})
export class UsersModule {}