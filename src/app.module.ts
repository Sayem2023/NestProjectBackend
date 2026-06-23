import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { TweetModule } from './tweet/tweet.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [UsersModule, TweetModule, AdminModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
