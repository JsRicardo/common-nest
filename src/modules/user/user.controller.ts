import { Controller, Get } from '@nestjs/common';
import { UserService } from './user.service';
import { MailerService } from '@nestjs-modules/mailer';

@Controller('user')
export class UserController {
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
}
