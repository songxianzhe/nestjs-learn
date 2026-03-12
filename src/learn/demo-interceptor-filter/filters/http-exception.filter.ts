/**
 * ============================================
 * NestJS 学习链路 - Demo4: Exception Filter（异常过滤器）
 * ============================================
 *
 * Exception Filter 用于捕获并处理应用中抛出的异常，可：
 * - 统一错误响应格式
 * - 记录错误日志
 * - 根据异常类型返回不同状态码与消息
 *
 * 可绑定到单个路由、整个控制器或全局
 */

import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    const body =
      typeof exceptionResponse === 'object'
        ? (exceptionResponse as object)
        : { message: exceptionResponse };

    this.logger.warn(
      `${request.method} ${request.url} ${status} - ${JSON.stringify(body)}`,
    );

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      ...body,
    });
  }
}
