/**
 * Demo4: Interceptor + Exception Filter 演示
 *
 * - GET /demo-interceptor/plain  无包装
 * - GET /demo-interceptor/transform  使用 TransformInterceptor 包装响应
 * - GET /demo-interceptor/error  主动抛出异常，由 HttpExceptionFilter 处理
 */
import {
  Controller,
  Get,
  UseInterceptors,
  UseFilters,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { LoggingInterceptor } from './interceptors/logging.interceptor';
import { TransformInterceptor } from './interceptors/transform.interceptor';
import { HttpExceptionFilter } from './filters/http-exception.filter';

@Controller('demo-interceptor')
@UseInterceptors(LoggingInterceptor) // 控制器级别：该控制器下所有路由都会经过日志拦截器
export class DemoInterceptorFilterController {
  @Get('plain')
  plain(): string {
    return '原始响应，无包装';
  }

  @Get('transform')
  @UseInterceptors(TransformInterceptor)
  transform(): { message: string } {
    return { message: '该响应会被包装为 { data, timestamp }' };
  }

  @Get('error')
  @UseFilters(HttpExceptionFilter) // 仅该路由使用此异常过滤器
  triggerError(): never {
    throw new HttpException(
      { code: 'DEMO_ERROR', message: '这是一个演示用的错误' },
      HttpStatus.BAD_REQUEST,
    );
  }
}
