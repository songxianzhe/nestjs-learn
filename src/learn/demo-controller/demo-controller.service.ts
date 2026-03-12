/**
 * Demo1 - Controller 对应的服务层
 * 负责具体业务逻辑，供 Controller 调用
 */
import { Injectable } from '@nestjs/common';

@Injectable()
export class DemoControllerService {
  getHello(): string {
    return 'Hello from Demo Controller!';
  }

  getUserById(id: string): { id: string; name: string } {
    // 实际项目中会从数据库查询
    return { id, name: `用户-${id}` };
  }

  createUser(body: { name: string; age: number }) {
    return {
      id: String(Date.now()),
      ...body,
      createdAt: new Date().toISOString(),
    };
  }

  deleteUser(id: string): void {
    // 实际项目中会从数据库删除
    console.log(`[DemoControllerService] 删除用户: ${id}`);
  }
}
