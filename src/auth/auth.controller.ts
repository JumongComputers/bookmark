import { Controller, Post } from '@nestjs/common';
import { Authservice } from './auth.service';

@Controller('auth')
export class Authcontroller {
  constructor(private authService: Authservice) {}

  @Post('signup')
  signup() {
    return 'I am signed up';
  }

  @Post('signin')
  signin() {
    return 'I am signed in';
  }
}
