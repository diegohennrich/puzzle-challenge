import { IsNotEmpty } from 'class-validator';

export class ListUsersDto {
  @IsNotEmpty({ message: 'Page is required' })
  page: number;

}
