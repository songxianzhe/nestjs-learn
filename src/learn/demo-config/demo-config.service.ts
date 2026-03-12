/**
 * Demo5: 依赖注入与 ConfigService
 *
 * 演示：
 * 1. 在 Service 中注入 ConfigService 读取配置
 * 2. 可选依赖 @Optional() 与默认值
 * 3. 多 Provider 与 useClass / useValue
 */
import { Injectable, Optional, Inject } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

// 用于注入命名常量的 token
export const DEMO_OPTIONS = 'DEMO_OPTIONS';

export interface DemoOptions {
  prefix: string;
  version: string;
}

@Injectable()
export class DemoConfigService {
  constructor(
    private readonly configService: ConfigService,
    @Optional() @Inject(DEMO_OPTIONS) private options: DemoOptions | null,
  ) {}

  getAppInfo(): Record<string, unknown> {
    const appName = this.configService.get<string>('demo.appName');
    const env = this.configService.get<string>('demo.env');
    const port = this.configService.get<number>('demo.port');
    const feature = this.configService.get('demo.feature');

    return {
      appName,
      env,
      port,
      feature,
      customPrefix: this.options?.prefix ?? 'learn',
      customVersion: this.options?.version ?? '1.0',
    };
  }
}
