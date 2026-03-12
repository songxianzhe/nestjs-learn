/**
 * 自定义装饰器 @Roles('admin', 'user')
 * 将角色信息存入 metadata，供 RolesGuard 读取
 */
import { SetMetadata } from '@nestjs/common';
import { ROLES_KEY } from './roles.guard';

export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
