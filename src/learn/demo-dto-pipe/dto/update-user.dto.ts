/**
 * 更新用户 DTO - 所有字段可选，用于 PATCH 请求
 * 若已安装 @nestjs/mapped-types，也可用 PartialType(CreateUserDto) 简化
 */
// import {
//   IsString,
//   IsInt,
//   IsEmail,
//   IsOptional,
//   Min,
//   Max,
//   MinLength,
//   MaxLength,
// } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {}

// export class UpdateUserDto {
//   @IsOptional()
//   @IsString()
//   @MinLength(2)
//   @MaxLength(20)
//   name?: string;

//   @IsOptional()
//   @IsInt()
//   @Min(1)
//   @Max(150)
//   age?: number;

//   @IsOptional()
//   @IsEmail()
//   email?: string;

//   @IsOptional()
//   @IsString()
//   @MaxLength(200)
//   bio?: string;
// }
