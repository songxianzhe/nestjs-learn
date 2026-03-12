/**
 * Demo1 模块：将 Controller 与 Service 组装在一起
 * 其他模块如需使用本模块，可在此 exports 中导出 Service
 */
import { Module } from '@nestjs/common';
import { DemoControllerController } from './demo-controller.controller';
import { DemoControllerService } from './demo-controller.service';

@Module({
  controllers: [DemoControllerController],
  providers: [DemoControllerService],
  exports: [DemoControllerService], // 导出后，其他模块可注入 DemoControllerService
})
export class DemoControllerModule {}
