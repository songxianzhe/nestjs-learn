/**
 * ============================================
 * NestJS 学习链路 - Demo4: Interceptor（拦截器）
 * ============================================
 *
 * Interceptor 可：
 * 1. 在方法执行前后追加逻辑（类似 AOP）
 * 2. 转换函数返回结果
 * 3. 扩展行为（如缓存、超时）
 * 4. 根据条件覆盖函数行为
 *
 * 使用 RxJS tap() 在 next.handle() 前后执行，map() 可修改返回值
 */

import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap, map } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<unknown> {
    const request = context.switchToHttp().getRequest();
    const { method, url } = request;
    const now = Date.now();

    return next.handle().pipe(
      tap(() => {
        console.log(
          `[Learn-Interceptor] ${method} ${url} 耗时 ${Date.now() - now}ms`,
        );
      }),
    );
  }
}
