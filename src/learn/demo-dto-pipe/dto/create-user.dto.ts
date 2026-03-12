/**
 * ============================================
 * NestJS 学习链路 - Demo2: DTO (Data Transfer Object)
 * ============================================
 *
 * DTO 用于定义请求体的数据结构，并配合 class-validator 做校验。
 * 好处：类型安全 + 自动验证 + 清晰的 API 契约
 */

import {
  IsString,
  IsInt,
  IsEmail,
  IsOptional,
  Min,
  Max,
  MinLength,
  MaxLength,
} from 'class-validator';

/**
 * 创建用户 DTO
 * 每个装饰器都会在 ValidationPipe 中触发校验，不通过则自动返回 400
 */
export class CreateUserDto {
  @IsString({ message: '姓名必须是字符串' })
  @MinLength(2, { message: '姓名至少 2 个字符' })
  @MaxLength(20, { message: '姓名最多 20 个字符' })
  name: string;

  @IsInt({ message: '年龄必须是整数' })
  @Min(1, { message: '年龄至少为 1' })
  @Max(150, { message: '年龄不能超过 150' })
  age: number;

  @IsEmail({}, { message: '请输入有效的邮箱' })
  email: string;

  // @IsOptional() 表示该字段可选，不传或为 undefined 时不校验
  @IsOptional()
  @IsString()
  @MaxLength(200)
  bio?: string;
}
