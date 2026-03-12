/**
 * ============================================
 * NestJS 学习链路 - Demo3: Guard（守卫）
 * ============================================
 *
 * Guard 在 Middleware 之后、Interceptor 之前执行，常用于：
 * - 认证（Authentication）：判断用户是否登录
 * - 授权（Authorization）：判断用户是否有权限访问该路由
 *
 * 返回值：boolean 或 Promise<boolean>
 * - true：放行，继续执行
 * - false：拒绝，抛出 ForbiddenException（或自定义异常）
 */

import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate( context: ExecutionContext ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractToken(request);

    // 简单演示：检查请求头中是否有 Authorization: Bearer xxx
    if (!token) {
      throw new UnauthorizedException('未提供认证信息，请携带 Authorization 头');
    }

    // 实际项目中会校验 JWT 或 Session，这里仅做演示
    if (token === 'invalid') {
      throw new UnauthorizedException('认证无效');
    }

    // 可将用户信息挂到 request 上，供后续 Controller 使用
    (request as Request & { user?: string }).user = token;
    return true;
  }

  private extractToken(request: Request): string | undefined {
    const auth = request.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) return undefined;
    return auth.slice(7);
  }
}
