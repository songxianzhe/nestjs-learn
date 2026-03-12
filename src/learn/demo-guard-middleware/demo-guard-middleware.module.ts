import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { DemoGuardMiddlewareController } from './demo-guard-middleware.controller';
import { LoggingMiddleware } from './middleware/logging.middleware';

@Module({
  controllers: [DemoGuardMiddlewareController],
})
export class DemoGuardMiddlewareModule implements NestModule {
  // 为 demo-guard 路由应用日志中间件
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggingMiddleware)
      .forRoutes('demo-guard');
  }
}
