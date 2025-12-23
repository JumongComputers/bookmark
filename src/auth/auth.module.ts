import { Module } from '@nestjs/common';
// import { Authservice } from './auth.service.js';
import { Authservice } from './auth.service';
import { AuthController } from './auth.controller';

@Module({
  providers: [Authservice],
  controllers: [AuthController],
})
export class AuthModule {}
