import { Injectable, PipeTransform } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';

@Injectable()
export class Hasher implements PipeTransform {
  constructor(private configService: ConfigService) {}
  async transform(password: string) {
    if (!password) {
      return undefined;
    }

    const salt = this.configService.get('SALT');
    const hash = await bcrypt.hash(password, salt);
    return hash;
  }
}
