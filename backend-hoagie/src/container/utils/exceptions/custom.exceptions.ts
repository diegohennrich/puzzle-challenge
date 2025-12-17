import { HttpException, HttpStatus } from '@nestjs/common';

export class UserNotFoundException extends HttpException {
  constructor(message: string = 'User not found') {
    super(
      {
        statusCode: HttpStatus.NOT_FOUND,
        error: 'User Not Found',
        message,
      },
      HttpStatus.NOT_FOUND,
    );
  }
}

export class UserAlreadyExistsException extends HttpException {
  constructor(message: string = 'User already exists') {
    super(
      {
        statusCode: HttpStatus.CONFLICT,
        error: 'User Already Exists',
        message,
      },
      HttpStatus.CONFLICT,
    );
  }
}

export class InvalidCredentialsException extends HttpException {
  constructor(message: string = 'Invalid credentials') {
    super(
      {
        statusCode: HttpStatus.UNAUTHORIZED,
        error: 'Invalid Credentials',
        message,
      },
      HttpStatus.UNAUTHORIZED,
    );
  }
}

export class ValidationException extends HttpException {
  constructor(message: string = 'Invalid data') {
    super(
      {
        statusCode: HttpStatus.BAD_REQUEST,
        error: 'Validation Error',
        message,
      },
      HttpStatus.BAD_REQUEST,
    );
  }
}

export class DatabaseException extends HttpException {
  constructor(message: string = 'Database error') {
    super(
      {
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        error: 'Database Error',
        message,
      },
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }
} 

export class GenericException extends HttpException {
  constructor(message: string = 'Generic error') {
    super(
      {
        statusCode: HttpStatus.BAD_REQUEST,
        error: 'Generic Error',
        message,
      },
      HttpStatus.BAD_REQUEST,
    );
  }
} 