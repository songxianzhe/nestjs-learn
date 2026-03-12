/**
 * Demo3: Guard + Middleware 演示
 *
 * 路由说明：
 * - GET /demo-guard/public  无需认证
 * - GET /demo-guard/protected  需要 Header: Authorization: Bearer <任意非 invalid>
 * - GET /demo-guard/admin  需要认证且角色为 admin（Bearer admin）
 */
import {
  Controller,
  Get,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from './guards/auth.guard';
import { RolesGuard } from './guards/roles.guard';
import { Roles } from './guards/roles.decorator';

@Controller('demo-guard')
export class DemoGuardMiddlewareController {
  @Get('public')
  publicRoute(): string {
    return '这是公开接口，无需认证';
  }

  // 使用 AuthGuard：必须携带有效 Authorization
  @Get('protected')
  @UseGuards(AuthGuard)
  protectedRoute(): string {
    return '已通过认证，可以访问受保护资源';
  }

  // 同时使用 AuthGuard 和 RolesGuard，且要求角色为 admin
  @Get('admin')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles('admin')
  adminRoute(): string {
    return '仅 admin 角色可访问';
  }
}
