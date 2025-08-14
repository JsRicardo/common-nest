import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { cloneDeep } from 'lodash-es';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { deepTransformToHump } from '../lib/utils';

export interface Response<T> {
  data: T;
  errcode: number;
  errmsg: string;
}

/**
 * 全局拦截器
 * 用于请求成功后，返回包装数据
 */
@Injectable()
export class ResultInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<Response<T>> {
    return next.handle().pipe(
      map((data) => {
        // 下划线转驼峰
        // REVIEW: 需要深拷贝，否则操作数据结果中包含异常属性，如 Doc, $init
        const raw = data ? deepTransformToHump(cloneDeep(data)) : null;
        return {
          data: raw,
          errcode: 0,
          errmsg: '请求成功',
        };
      }),
    );
  }
}
