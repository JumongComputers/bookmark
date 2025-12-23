import { Controller, Post, Body } from '@nestjs/common';
import { Authservice } from './auth.service.js';
// import { Authservice } from './auth.service';
// import { AuthService } from './auth.service';

@Controller('auth') // This defines the base route for this controller, e.g., /auth
export class AuthController {
  constructor(private authService: Authservice) {}

  @Post('signup') // This defines the route for signup, e.g., /auth/signup
  signup() {
    this.authService.signup();
  }

  @Post('login') // This defines the route for login, e.g., /auth/login
  login() {
    this.authService.login();
  }
}
