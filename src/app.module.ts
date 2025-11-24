import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { BookmarkModule } from './bookmark/bookmark.module';
// import { Authcontroller } from './auth/auth.controller';
// import { Authservice } from './auth/auth.service';

@Module({
  imports: [AuthModule, UserModule, BookmarkModule],
  // controllers: [Authcontroller],
  // providers: [Authservice],
})
export class AppModule {}
