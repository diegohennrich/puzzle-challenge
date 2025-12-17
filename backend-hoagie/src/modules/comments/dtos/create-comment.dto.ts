import { IsNotEmpty } from 'class-validator';
import mongoose from 'mongoose';

export class CreateCommentDto {
  @IsNotEmpty({ message: 'Comment is required' })
  text: string;

  @IsNotEmpty({ message: 'Hoagie is required' })
  hoagie: mongoose.Types.ObjectId;
}
