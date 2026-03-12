/**
 * ============================================
 * NestJS 学习链路 - Demo2: 自定义 Pipe（管道）
 * ============================================
 *
 * Pipe 用于：
 * 1. 转换：将输入转为期望的类型（如 string -> number）
 * 2. 验证：校验输入，不通过可抛出异常
 *
 * 执行顺序：在到达路由处理方法之前执行（可在 Controller 方法参数上或路由上使用）
 */

import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';

/**
 * 自定义管道：将字符串转为整数
 * 用于路径参数或查询参数，例如 @Param('id', ParseIntPipe) id: number
 */
@Injectable()
export class ParseIntPipe implements PipeTransform<string, number> {
  transform(value: string, metadata: ArgumentMetadata): number {
    // 转整数(十进制)
    const val = parseInt(value, 10);
    // 如果转整数失败，则抛出 BadRequestException 异常
    if (isNaN(val)) {
      throw new BadRequestException(
        `参数 "${metadata.data}" 必须是数字`,
      );
    }
    return val;
  }
}
