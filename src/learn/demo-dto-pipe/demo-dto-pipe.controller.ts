/**
 * ============================================
 * NestJS 学习链路 - Demo2: DTO + ValidationPipe + 自定义 Pipe
 * ============================================
 *
 * 演示：
 * 1. 使用 DTO + 全局 ValidationPipe 做请求体验证
 * 2. 在参数上使用 ParseIntPipe 做类型转换与校验
 * 3. 校验失败时自动返回 400 与错误信息
 */

import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ParseIntPipe } from './pipes/parse-int.pipe';

@Controller('demo-dto-pipe')
export class DemoDtoPipeController {
  // ---------- 1. 使用 DTO 接收 Body，由全局 ValidationPipe 校验 ----------
  // POST /demo-dto-pipe/user  Body 需符合 CreateUserDto
  @Post('user')
  createUser(@Body() createUserDto: CreateUserDto) {
    return {
      message: '用户创建成功（已通过 DTO 校验）',
      data: {
        ...createUserDto,
        id: Date.now(),
        createdAt: new Date().toISOString(),
      },
    };
  }

  // PATCH 使用 UpdateUserDto，所有字段可选
  @Post('user/update')
  updateUser(@Body() updateUserDto: UpdateUserDto) {
    return {
      message: '更新字段（仅校验传入的字段）',
      data: updateUserDto,
    };
  }

  // ---------- 2. 在参数上使用自定义 Pipe：路径参数转数字 ----------
  // GET /demo-dto-pipe/user/123  => id 为 number 类型 123
  @Get('user/:id')
  getUserById(@Param('id', ParseIntPipe) id: number) {
    return {
      id,
      type: typeof id,
      name: `用户-${id}`,
    };
  }

  // ---------- 3. 方法级别使用 ValidationPipe（若未全局启用可在此启用）----------
  @Post('user/validate')
  @UsePipes(new ValidationPipe({ whitelist: true })) // whitelist: 自动剥离 DTO 中未定义的属性
  createUserStrict(@Body() createUserDto: CreateUserDto) {
    return {
      message: '已启用 whitelist，多余字段已被剥离',
      data: createUserDto,
    };
  }
}
