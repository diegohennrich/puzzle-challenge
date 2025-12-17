import { IsEmail, IsNotEmpty, ValidateIf } from 'class-validator';
import { EmailAlreadyExists } from 'src/container/validations/email-already-exists.validation';

export class CreateUsersDto {
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @ValidateIf((o) => o.email !== undefined && o.email !== null && o.email !== '')
  @IsEmail(undefined, { message: 'Invalid email' })
  @EmailAlreadyExists({ message: 'Email already exists' })
  email: string;

  password?: string

}
