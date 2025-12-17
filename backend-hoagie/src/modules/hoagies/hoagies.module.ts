import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Hoagie, HoagieSchema } from './models/hoagie.model';
import { Ingredient, IngredientSchema } from '../ingredients/models/ingredient.model';
import { CreateHoagieController } from './controllers/create-hoagie.controller';
import { CreateHoagieService } from './services/create-hoagie.service';
import { HoagiesRepository } from './repository/hoagies.repository';
import { CommentsModule } from '../comments/comments.module';
import { ListHoagieController } from './controllers/list-hoagie.controller';
import { ListHoagiesService } from './services/list-hoagie.service';
import { ShowHoagieController } from './controllers/show-hoagie.controller';
import { ShowHoagieService } from './services/show-hoagie.service';
import { ListCommunityHoagieController } from './controllers/list-community-hoagie.controller';
import { ListCommunityHoagiesService } from './services/list-community-hoagie.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Hoagie.name, schema: HoagieSchema },
      { name: Ingredient.name, schema: IngredientSchema },
    ]),
    CommentsModule,
  ],
  controllers: [CreateHoagieController, ListHoagieController, ShowHoagieController, ListCommunityHoagieController],
  providers: [CreateHoagieService, HoagiesRepository, ListHoagiesService, ShowHoagieService, ListCommunityHoagiesService],
  exports: [HoagiesRepository],
})
export class HoagiesModule {}

