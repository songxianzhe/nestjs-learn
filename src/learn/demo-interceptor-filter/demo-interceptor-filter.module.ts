import { Module } from '@nestjs/common';
import { DemoInterceptorFilterController } from './demo-interceptor-filter.controller';

@Module({
  controllers: [DemoInterceptorFilterController],
})
export class DemoInterceptorFilterModule {}
