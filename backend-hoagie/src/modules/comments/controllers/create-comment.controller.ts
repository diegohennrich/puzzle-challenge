import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import mongoose from 'mongoose';
import { JwtAuthGuard, RequestWithUser } from 'src/container/utils/guards/jwt-auth.guard';
import { CreateCommentDto } from '../dtos/create-comment.dto';
import { CreateCommentService } from '../services/create-comment.service';

@Controller()
export class CreateCommentController {
  constructor(private readonly createCommentService: CreateCommentService) {}

  @Post('/comments')
  @UseGuards(JwtAuthGuard)
  async createComment(
    @Body() createCommentDto: CreateCommentDto,
    @Req() req: RequestWithUser,
  ) {
    return await this.createCommentService.execute({
      ...createCommentDto,
      user: req.user.id,
    });
  }
}
