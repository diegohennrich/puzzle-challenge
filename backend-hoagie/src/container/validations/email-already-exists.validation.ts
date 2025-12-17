import { Injectable } from '@nestjs/common';
import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { UsersRepository } from 'src/modules/users/repository/users.repository';

@Injectable()
@ValidatorConstraint({ async: true })
export class EmailAlreadyExistsValidator implements ValidatorConstraintInterface {
  constructor(private usersRepository: UsersRepository) {}

  async validate(value: any): Promise<boolean> {
    const userWithEmailExists = await this.usersRepository.findByEmail(value);
    return !userWithEmailExists;
  }
}

export const EmailAlreadyExists = (options: ValidationOptions) => {
  return (object: object, propertyName: string) => {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: options,
      constraints: [],
      validator: EmailAlreadyExistsValidator,
    });
  };
};
