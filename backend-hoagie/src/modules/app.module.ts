import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { MongoDBConfigService } from '../container/config/database-config.service';
import { UsersModule } from './users/users.module';
import { HoagiesModule } from './hoagies/hoagies.module';
import { CommentsModule } from './comments/comments.module';
import { IngredientsModule } from './ingredients/ingredients.module';

@Module({
  imports: [
    UsersModule,
    HoagiesModule,
    CommentsModule,
    IngredientsModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      useClass: MongoDBConfigService,
    }),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
    }),
  ],
})
export class AppModule {}
