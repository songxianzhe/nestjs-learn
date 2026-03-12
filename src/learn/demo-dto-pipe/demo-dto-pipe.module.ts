import { Module } from '@nestjs/common';
import { DemoDtoPipeController } from './demo-dto-pipe.controller';

@Module({
  controllers: [DemoDtoPipeController],
})
export class DemoDtoPipeModule {}
