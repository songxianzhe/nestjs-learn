/**
 * ============================================
 * NestJS 学习链路 - Demo3: Middleware（中间件）
 * ============================================
 *
 * Middleware 在路由处理之前执行，可访问 request、response、next。
 * 常见用途：日志、CORS、解析 body、认证前置等。
 *
 * 执行顺序：Middleware -> Guard -> Interceptor(before) -> Pipe -> Controller -> Interceptor(after)
 */

import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const start = Date.now();
    const { method, url, ip } = req;

    res.on('finish', () => {
      const duration = Date.now() - start;
      const { statusCode } = res;
      console.log(
        `[Learn-Middleware] ${method} ${url} ${statusCode} ${duration}ms - ${ip}`,
      );
    });

    next();
  }
}
