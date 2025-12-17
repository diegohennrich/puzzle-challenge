import { Injectable, NotFoundException } from '@nestjs/common';
import { CommentsRepository } from '../repository/comments.repository';
import { Comment } from '../models/comment.model';
import { CreateCommentDto } from '../dtos/create-comment.dto';
import { HoagiesRepository } from 'src/modules/hoagies/repository/hoagies.repository';

@Injectable()
export class CreateCommentService {
  constructor(private readonly commentsRepository: CommentsRepository, private readonly hoagiesRepository: HoagiesRepository) {}

  async execute(payload: CreateCommentDto & { user: string }) {

    const existsHoagie = await this.hoagiesRepository.findById(payload.hoagie);
    if (!existsHoagie) {
      throw new NotFoundException('Hoagie not found');
    }
    
    const comment = await this.commentsRepository.create(payload as unknown as Partial<Comment>);

    await this.hoagiesRepository.addComment(existsHoagie._id.toString(), comment._id.toString());
    
    return comment;
  }
}