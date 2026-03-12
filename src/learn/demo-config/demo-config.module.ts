import { Module } from '@nestjs/common';
import { DemoConfigController } from './demo-config.controller';
import { DemoConfigService, DEMO_OPTIONS } from './demo-config.service';

@Module({
  imports: [],
  controllers: [DemoConfigController],
  providers: [
    DemoConfigService,
    // 演示：使用 useValue 注入固定配置，供 DemoConfigService 的 @Inject(DEMO_OPTIONS) 使用
    {
      provide: DEMO_OPTIONS,
      useValue: { prefix: 'learn', version: '1.0' },
    },
  ],
})
export class DemoConfigModule {}
