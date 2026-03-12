// 应用程序的根模块(Module)
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
// 学习链路各 Demo 模块
import { DemoControllerModule } from './learn/demo-controller/demo-controller.module';
import { DemoDtoPipeModule } from './learn/demo-dto-pipe/demo-dto-pipe.module';
import { DemoGuardMiddlewareModule } from './learn/demo-guard-middleware/demo-guard-middleware.module';
import { DemoInterceptorFilterModule } from './learn/demo-interceptor-filter/demo-interceptor-filter.module';
import { DemoConfigModule } from './learn/demo-config/demo-config.module';
import demoConfig from './learn/demo-config/config/demo-config.configuration';

@Module({
  imports: [
    // 全局配置：加载 .env，并注册 demo 命名空间配置供 ConfigService 使用
    ConfigModule.forRoot({
      isGlobal: true,
      load: [demoConfig],
    }),
    DemoControllerModule, // Demo1 - Controller 进阶
    DemoDtoPipeModule, // Demo2 - DTO + Pipe
    DemoGuardMiddlewareModule, // Demo3 - Guard + Middleware
    DemoInterceptorFilterModule, // Demo4 - Interceptor + Exception Filter
    DemoConfigModule // Demo5 - Config + 依赖注入
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
