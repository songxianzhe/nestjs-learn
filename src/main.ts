// 应用程序的入口文件，使用 NestFactory 创建 Nest 应用实例
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 全局启用 ValidationPipe：对使用 class-validator 的 DTO 自动校验，校验失败返回 400
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // 自动剥离 DTO 中未定义的属性
      forbidNonWhitelisted: false, // 为 true 时存在多余属性会直接报错
      transform: true, // 尝试将 query/param 转为 DTO 类型（如 string -> number）
    }),
  );

  const port = process.env.PORT ?? 9080;
  await app.listen(port);
  console.log(`应用已启动: http://localhost:${port}`);
  console.log(`学习链路 Demo: http://localhost:${port}/demo-controller`);
}
bootstrap();
