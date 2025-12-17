import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CreateCommentController } from './controllers/create-comment.controller';
import { CreateCommentService } from './services/create-comment.service';
import { CommentsRepository } from './repository/comments.repository';
import { Comment, CommentSchema } from './models/comment.model';
import { User, UserSchema } from '../users/models/user.model';
import { Hoagie, HoagieSchema } from '../hoagies/models/hoagie.model';
import { HoagiesRepository } from '../hoagies/repository/hoagies.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Comment.name, schema: CommentSchema },
      { name: User.name, schema: UserSchema },
      { name: Hoagie.name, schema: HoagieSchema },
    ]),
  ],
  controllers: [CreateCommentController],
  providers: [CreateCommentService, CommentsRepository, HoagiesRepository],
  exports: [CommentsRepository],
})
export class CommentsModule {}

