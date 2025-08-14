import { Body, Controller, Get, Logger, Post } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

import { CreateUserDto } from './dto/user.dto';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  private readonly logger = new Logger(UserController.name);

  constructor(
    private readonly userService: UserService,
    private readonly mailerService: MailerService,
  ) {}

  @Get('/send-mail')
  senMail() {
    this.mailerService
      .sendMail({
        to: 'jsricardo@outlook.com',
        subject: 'templates',
        template: 'welcome',
        context: {
          username: 'jsricardo',
          password: 'JsRicardo123',
        },
      })
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });

    return 'send mail';
  }

  @Post('/register')
  register(@Body() createUserDto: CreateUserDto) {
    this.logger.log(createUserDto);
    return true;
  }
}
