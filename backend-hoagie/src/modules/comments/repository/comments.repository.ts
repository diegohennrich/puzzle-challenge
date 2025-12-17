import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, QueryFilter } from 'mongoose';
import { HoagieDocument } from 'src/modules/hoagies/models/hoagie.model';
import { Comment, CommentDocument } from '../models/comment.model';

@Injectable()
export class CommentsRepository {
  constructor(
    @InjectModel(Comment.name)
    private commentModel: Model<CommentDocument>
  ) {}

  async create(payload: Partial<Comment>) {
    const comment = new this.commentModel(payload);
    return comment.save();
  }

  async findByHoagieId(hoagieId: mongoose.Types.ObjectId) {
    return this.commentModel.find({ hoagie: hoagieId as unknown as QueryFilter<HoagieDocument> }).exec();
  }

  async findAll(page: number, limit: number) {
    const [data, total] = await Promise.all([
      this.commentModel
        .find()
        .skip((page - 1) * limit)
        .limit(limit)
        .exec(),
      this.commentModel.countDocuments().exec(),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      total,
      page: Number(page),
      totalPages,
      data,
      
    };
  }
}