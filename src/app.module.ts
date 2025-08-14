import { Module } from '@nestjs/common';

import { AppController } from './app.controller';
import { ConfigModule } from './common/config/config.module';
import { LoggerModule } from './common/logger/logger.module';
import { MailModule } from './common/mail/mail.module';
import { MongooseModule } from './database/mongoose.module';
import { UserModule } from './modules/user/user.module';

@Module({
  imports: [ConfigModule, LoggerModule, MailModule, UserModule, MongooseModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
