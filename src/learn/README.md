# NestJS 学习链路 - 完整 Demo 说明

本目录包含一套从基础到进阶的 NestJS 学习示例，每个 Demo 独立可运行，并配有详细中文注释。

---

## 前置准备

- 已安装依赖：`npm install`
- 启动项目：`npm run start:dev`
- 基础 URL：`http://localhost:9080`（或你在 `.env` 中配置的 `PORT`）

---

## 学习顺序与路由一览

| 顺序 | 主题 | 路径前缀 | 说明 |
|------|------|----------|------|
| 1 | **Controller 进阶** | `/demo-controller` | 路由、@Param/@Query/@Body、@Header/@HttpCode |
| 2 | **DTO + Pipe** | `/demo-dto-pipe` | DTO 校验、ValidationPipe、自定义 ParseIntPipe |
| 3 | **Guard + Middleware** | `/demo-guard` | 认证守卫、角色守卫、日志中间件 |
| 4 | **Interceptor + Exception Filter** | `/demo-interceptor` | 日志/响应包装拦截器、统一异常格式 |
| 5 | **Config + 依赖注入** | `/demo-config` | ConfigService、useValue、@Inject/@Optional |

---

## Demo1：Controller 进阶

**目录**：`demo-controller/`

**建议体验**：

- `GET /demo-controller` — 基础 GET
- `GET /demo-controller/user/123` — 路径参数
- `GET /demo-controller/search?keyword=nest&page=1` — 查询参数
- `POST /demo-controller/user` — Body: `{"name":"张三","age":20}`
- `GET /demo-controller/headers` — 读请求头
- `GET /demo-controller/custom-header` — 设置响应头
- `PUT /demo-controller/user/1`、`PATCH /demo-controller/user/1`、`DELETE /demo-controller/user/1`

**重点**：`@Controller`、`@Get`/`@Post`/`@Put`/`@Patch`/`@Delete`、`@Param`、`@Query`、`@Body`、`@Headers`、`@Header`、`@HttpCode`。

---

## Demo2：DTO + Pipe

**目录**：`demo-dto-pipe/`

**建议体验**：

- `POST /demo-dto-pipe/user`  
  Body 示例：`{"name":"李四","age":25,"email":"li@example.com"}`  
  少字段或格式错误会触发 ValidationPipe 返回 400。
- `GET /demo-dto-pipe/user/abc` — 会因 ParseIntPipe 报错（需要数字）
- `GET /demo-dto-pipe/user/42` — 正常，返回的 `id` 为 number

**重点**：`class-validator` 装饰器、`ValidationPipe`（在 `main.ts` 全局启用）、自定义 `ParseIntPipe`、`CreateUserDto` / `UpdateUserDto`。

---

## Demo3：Guard + Middleware

**目录**：`demo-guard-middleware/`

**建议体验**：

- `GET /demo-guard/public` — 无需认证
- `GET /demo-guard/protected` — 需请求头：`Authorization: Bearer 任意非 invalid`
- `GET /demo-guard/admin` — 需 `Authorization: Bearer admin`（角色为 admin）
- 控制台会看到 `[Learn-Middleware]` 的访问日志

**重点**：`CanActivate`、`UseGuards`、`Reflector` + 自定义 `@Roles()`、`NestMiddleware`、`configure(consumer)`。

---

## Demo4：Interceptor + Exception Filter

**目录**：`demo-interceptor-filter/`

**建议体验**：

- `GET /demo-interceptor/plain` — 仅日志拦截器
- `GET /demo-interceptor/transform` — 响应被包装为 `{ data, timestamp }`
- `GET /demo-interceptor/error` — 主动抛错，观察统一错误格式

**重点**：`NestInterceptor`、`tap`/`map`、`UseInterceptors`、`ExceptionFilter`、`@Catch`。

---

## Demo5：Config + 依赖注入

**目录**：`demo-config/`

**建议体验**：

- `GET /demo-config/info` — 返回由 `ConfigService` 与 `DEMO_OPTIONS` 组装的应用信息（含 `demo.*` 配置与自定义 options）

**重点**：`ConfigModule.forRoot` / `load`、`ConfigService.get()`、`registerAs`、`@Inject(DEMO_OPTIONS)`、`@Optional()`、`useValue`。

---

## 请求生命周期（便于串联理解）

```
请求进入
  → Middleware
  → Guard
  → Interceptor (before)
  → Pipe（参数转换/校验）
  → Controller 方法
  → Interceptor (after) / 响应转换
  → 返回给客户端
```

若在任意环节抛出异常，可被 **Exception Filter** 捕获并统一返回格式。

---

## 如何按链路学习

1. 按 **Demo1 → Demo5** 顺序阅读对应目录下的 `.controller.ts`、`.service.ts` 及注释。
2. 用 Postman 或 curl 按上表请求每个接口，观察响应与控制台输出。
3. 修改 DTO、Guard、Interceptor、Filter 中的逻辑，再请求验证理解。

所有示例均在本项目内可运行，无需额外服务；Guard 的「认证」为演示用逻辑，实际项目可替换为 JWT 等实现。
