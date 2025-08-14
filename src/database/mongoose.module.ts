import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule as Mongoose } from '@nestjs/mongoose';
@Module({
  imports: [
    Mongoose.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get('MONGODB_URL') as string,
        autoIndex: true,
      }),
    }),
  ],
})
export class MongooseModule {}
