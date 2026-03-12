/**
 * Demo5: 配置与依赖注入
 *
 * GET /demo-config/info  返回由 ConfigService 与 DEMO_OPTIONS 组装的应用信息
 */
import { Controller, Get } from '@nestjs/common';
import { DemoConfigService } from './demo-config.service';

@Controller('demo-config')
export class DemoConfigController {
  constructor(private readonly demoConfigService: DemoConfigService) {}

  @Get('info')
  getInfo() {
    return this.demoConfigService.getAppInfo();
  }
}
