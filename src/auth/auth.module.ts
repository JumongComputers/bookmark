import { Module } from '@nestjs/common';
import { Authcontroller } from './auth.controller';
import { Authservice } from './auth.service';

@Module({})
export class AuthModule {
  controllers: [Authcontroller];
  providers: [Authservice];
}
