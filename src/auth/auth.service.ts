import { Injectable } from '@nestjs/common';

@Injectable({})
export class Authservice {
  login() {
    console.log('Signin request received:');
    return { msg: 'i have signup' };
  }

  signup() {
    console.log('Signup request received:');
    return { msg: 'i have signup' };
  }
}
