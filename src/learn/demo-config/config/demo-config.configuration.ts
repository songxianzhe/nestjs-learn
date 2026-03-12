/**
 * ============================================
 * NestJS 学习链路 - Demo5: Config 配置
 * ============================================
 *
 * 使用 @nestjs/config 读取 .env 或默认配置。
 * 通过 ConfigService 注入到任意类中获取配置项。
 */

import { registerAs } from '@nestjs/config';

/**
 * registerAs 将一组配置命名为 'demo'，使用时为 configService.get('demo.xxx')
 * 或 configService.get('demo') 获取整块对象
 */
export default registerAs('demo', () => ({
  appName: process.env.DEMO_APP_NAME || 'NestJS 学习链路',
  port: parseInt(process.env.PORT || '9080', 10),
  env: process.env.NODE_ENV || 'development',
  feature: {
    enableGuard: process.env.DEMO_ENABLE_GUARD !== 'false',
    enableLogging: process.env.DEMO_ENABLE_LOGGING !== 'false',
  },
}));
