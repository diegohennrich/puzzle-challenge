import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { User } from 'src/modules/users/models/user.model';
import { Ingredient } from '../../ingredients/models/ingredient.model';
import { Comment } from 'src/modules/comments/models/comment.model';

export type HoagieDocument = Hoagie & Document;

@Schema({ timestamps: true })
export class Hoagie {
  @Prop({ required: true })
  name: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  creator: User;

  @Prop({ type: String, default: null })
  picture: string;

  @Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: 'Ingredient' }], default: [] })
  ingredients: Ingredient[];

  @Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: 'Comment' }], default: [] })
  comments: Comment[];
}

export const HoagieSchema = SchemaFactory.createForClass(Hoagie);

