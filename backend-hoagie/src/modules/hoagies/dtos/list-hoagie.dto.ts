import { IsNotEmpty } from 'class-validator';

export class ListHoagiesDto {
  @IsNotEmpty({ message: 'Page is required' })
  page: number;

}
