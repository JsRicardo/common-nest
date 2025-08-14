import { HttpException, HttpStatus } from '@nestjs/common';

const BUSINESS_EXCEPTION = 410; // 业务异常

export class BusinessException extends HttpException {
  constructor(message = '数据不存在') {
    super(message, BUSINESS_EXCEPTION);
  }
}

export class ForbiddenException extends HttpException {
  constructor() {
    super('无权访问', HttpStatus.FORBIDDEN);
  }
}

export class UnAuthException extends HttpException {
  constructor(meg = '未登录') {
    super(meg, HttpStatus.UNAUTHORIZED);
  }
}

export class NotFoundException extends HttpException {
  constructor(message = '接口不存在') {
    super(message, HttpStatus.NOT_FOUND);
  }
}
