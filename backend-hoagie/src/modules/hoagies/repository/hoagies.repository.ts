import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, QueryFilter } from 'mongoose';
import { Hoagie, HoagieDocument } from '../models/hoagie.model';
import { User, UserDocument } from 'src/modules/users/models/user.model';

@Injectable()
export class HoagiesRepository {
  constructor(
    @InjectModel(Hoagie.name)
    private hoagieModel: Model<HoagieDocument>
  ) {}

  async create(payload: Partial<Hoagie>) {
    const hoagie = new this.hoagieModel(payload);
    return hoagie.save();
  }

  async findById(id: mongoose.Types.ObjectId) {
    return this.hoagieModel.findById(id).populate({ path: 'creator', select: '-password' }).populate('ingredients').populate({
      path: 'comments',
      populate: {
        path: 'user',
        select: '-password'
      }
    }).exec();
  }

  async findAll(page: number, limit: number, userId: mongoose.Types.ObjectId) {
    const filter = { creator: userId } as unknown as QueryFilter<HoagieDocument>;
    
    const [data, total] = await Promise.all([
      this.hoagieModel
        .find(filter)
        .skip((page - 1) * limit)
        .limit(limit)
        .populate({ path: 'creator', select: '-password' })
        .populate('ingredients')
        .populate({
          path: 'comments',
          populate: {
            path: 'user',
            select: '-password'
          }
        })
        .exec(),
      this.hoagieModel.countDocuments(filter).exec(),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      total,
      page: Number(page),
      totalPages,
      data,
      
    };
  }

  async findAllCommunity(page: number, limit: number) {
    const [data, total] = await Promise.all([
      this.hoagieModel
        .find()
        .skip((page - 1) * limit)
        .limit(limit)
        .populate({ path: 'creator', select: '-password' })
        .populate('ingredients')
        .populate({
          path: 'comments',
          populate: {
            path: 'user',
            select: '-password'
          }
        })
        .exec(),
      this.hoagieModel.countDocuments().exec(),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      total,
      page: Number(page),
      totalPages,
      data,
      
    };
  }

  async addComment(hoagieId: string, commentId: string) {
    return this.hoagieModel.findByIdAndUpdate(
      hoagieId,
      { $push: { comments: commentId } },
      { new: true }
    ).exec();
  }
}