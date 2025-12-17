import { IsNotEmpty } from 'class-validator';

export class ShowHoagieDto {
  @IsNotEmpty({ message: 'Hoagie ID is required' })
  id: string;
}
