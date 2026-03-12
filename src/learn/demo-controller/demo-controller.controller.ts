/**
 * ============================================
 * NestJS 学习链路 - Demo1: Controller 进阶
 * ============================================
 *
 * 本文件演示：
 * 1. 路由前缀与子路由
 * 2. 路径参数 @Param()
 * 3. 查询参数 @Query()
 * 4. 请求体 @Body()
 * 5. 请求头 @Headers()、@Header() 设置响应头
 * 6. 状态码 @HttpCode()、@Res()
 * 7. 请求方法装饰器 @Get、@Post、@Put、@Patch、@Delete
 */

import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Param,
  Query,
  Body,
  Headers,
  Header,
  HttpCode,
  HttpStatus,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { DemoControllerService } from './demo-controller.service';

// @Controller('demo-controller') 表示该控制器的根路径为 /demo-controller
// 所有方法的路由都会以此为基础，例如 GET /demo-controller/hello
@Controller('demo-controller')
export class DemoControllerController {
  constructor(private readonly demoControllerService: DemoControllerService) {}

  // ---------- 1. 基础 GET 请求 ----------
  // GET /demo-controller
  @Get()
  getHello(): string {
    return this.demoControllerService.getHello();
  }

  // ---------- 2. 路径参数 (Route Parameters) ----------
  // GET /demo-controller/user/123  => id = "123"
  // @Param() 用于获取 URL 路径中的动态片段
  @Get('user/:id')
  getUserById(@Param('id') id: string): { id: string; name: string } {
    return this.demoControllerService.getUserById(id);
  }

  // 获取多个路径参数：GET /demo-controller/post/1/comment/5
  @Get('post/:postId/comment/:commentId')
  getComment(
    @Param('postId') postId: string,
    @Param('commentId') commentId: string,
  ): { postId: string; commentId: string; content: string } {
    return { postId, commentId, content: '某条评论内容' };
  }

  // ---------- 3. 查询参数 (Query Parameters) ----------
  // GET /demo-controller/search?keyword=nest&page=1&size=10
  // @Query() 可获取单个或整个 query 对象
  @Get('search')
  search(
    @Query('keyword') keyword: string,
    @Query('page') page: string = '1',
    @Query('size') size: string = '10',
  ): object {
    return {
      keyword,
      page: Number(page),
      size: Number(size),
      message: '查询参数示例',
    };
  }

  // 使用对象接收所有查询参数
  @Get('list')
  getList(@Query() query: { page?: string; size?: string; sort?: string }) {
    return {
      ...query,
      items: [],
      total: 0,
    };
  }

  // ---------- 4. 请求体 (Request Body) ----------
  // POST /demo-controller/user   Body: { "name": "张三", "age": 20 }
  @Post('user')
  createUser(@Body() body: { name: string; age: number }) {
    return this.demoControllerService.createUser(body);
  }

  // 只取 body 中的部分字段
  @Post('user/partial')
  createUserPartial(
    @Body('name') name: string,
    // @Body('age') age: number,
  ): object {
    return { name, createdAt: new Date().toISOString() };
  }

  // ---------- 5. 请求头 (Headers) ----------
  // 读取请求头，例如 Authorization、User-Agent 等
  @Get('headers')
  getHeaders(@Headers() headers: Record<string, string>): object {
    return {
      'user-agent': headers['user-agent'],
      'accept': headers['accept'],
      'content-type': headers['content-type'],
      'test-content': headers['test-content'],
    };
  }

  // 设置响应头：使用 @Header(key, value)
  @Get('custom-header')
  @Header('X-Custom-Header', 'Learn-NestJS')
  getWithCustomHeader(): string {
    return '该响应的响应头中会包含 X-Custom-Header: Learn-NestJS';
  }

  // ---------- 6. 状态码 (Status Code) ----------
  // 默认 POST 返回 201，GET 返回 200
  // 使用 @HttpCode() 可覆盖默认行为
  @Post('no-content')
  @HttpCode(HttpStatus.NO_CONTENT) // 204
  noContent(): void {
    // 不返回内容，仅返回 204
  }

  @Get('created')
  @HttpCode(HttpStatus.CREATED) // 201
  created(): object {
    return { id: '1', message: '使用 GET 但返回 201 示例' };
  }

  // ---------- 7. 使用 @Res() 直接操作 Express Response（慎用，会失去 Nest 封装优势）----------
  @Get('res')
  getWithRes(@Res() res: Response) {
    return res.status(200).json({
      message: '通过 Express Response 直接返回',
    });
  }

  // ---------- 8. PUT / PATCH / DELETE 示例 ----------
  @Put('user/:id')
  updateUser(
    @Param('id') id: string,
    @Body() body: { name?: string; age?: number },
  ): object {
    return { id, ...body, updatedAt: new Date().toISOString() };
  }

  @Patch('user/:id')
  patchUser(@Param('id') id: string, @Body() body: Partial<{ name: string; age: number }>) {
    return { id, ...body, patchedAt: new Date().toISOString() };
  }

  @Delete('user/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteUser(@Param('id') id: string): void {
    this.demoControllerService.deleteUser(id);
  }
}
