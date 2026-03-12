/**
 * 角色守卫 - 演示基于角色的访问控制（RBAC）
 * 与 @Roles() 装饰器配合使用，仅允许指定角色访问
 */
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

// 用于在路由上标记所需角色的 key
export const ROLES_KEY = 'roles';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.get<string[]>(
      ROLES_KEY,
      context.getHandler(),
    );
    if (!requiredRoles?.length) return true;

    const { user } = context.switchToHttp().getRequest<{ user?: string }>();
    const hasRole = requiredRoles.some((role) => user === role);

    if (!hasRole) {
      throw new ForbiddenException('当前用户角色无权访问');
    }
    return true;
  }
}
