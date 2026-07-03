# 露营组队小程序文档入口

本目录用于记录 V1.0 基础组队版的产品、接口、数据库、页面、测试和部署约定。后续使用 Codex 开发时，建议先阅读本文件，再按 `开发任务清单.md` 逐条执行。

## 文档阅读顺序

1. `需求说明.md`：确认 V1.0 做什么、不做什么，以及核心业务规则。
2. `数据库设计.md`：确认表结构、状态枚举、索引和报名并发控制。
3. `接口文档.md`：确认 API 分组、参数、返回格式、鉴权和异常。
4. `页面结构.md`：确认 Uni-app 页面路径、TabBar、组件库和状态管理。
5. `开发任务清单.md`：按任务拆分执行开发。
6. `测试用例.md`：按业务链路验证功能。
7. `部署说明.md`：配置本地、测试、生产环境。

## V1.0 目标

先完成“发布活动 -> 报名 -> 审核 -> 成员管理 -> 营地展示”的基础闭环。

V1.0 包含：

- 用户登录与资料。
- 活动列表、详情、发布、取消。
- 后台活动审核。
- 报名申请、取消报名、自动通过或手动审核。
- 队长查看申请、审核申请、管理成员。
- 营地列表与详情展示。

V1.0 不包含：

- 微信支付、退款、优惠券。
- IM 聊天、关注关系、动态社区。
- 装备租赁商城。
- 复杂推荐算法、积分等级、会员体系。

## 技术选型

- 前端：Uni-app + Vue3 + Pinia + Wot Design Uni。
- 后端：FastAdmin / ThinkPHP，承担 API、后台 CRUD、权限、文件上传。
- 数据库：MySQL，默认使用 FastAdmin `fa_` 表前缀。
- 登录：开发期 mock 登录，正式环境使用微信小程序登录并由后端签发 token。

## Implementation Plans

- `superpowers/plans/2026-06-24-camping-team-v1-foundation.md`：项目基础目录、环境示例、验证脚本和 V1.0 数据库 SQL 基线。
- `superpowers/plans/2026-06-25-fastadmin-backend-bootstrap-readiness.md`：FastAdmin 后端初始化前置验证、受保护初始化脚本和安装说明。
- `superpowers/plans/2026-06-29-uniapp-frontend-bootstrap.md`：Uni-app + Vue3 前端骨架、TabBar 页面、请求/store 基础设施和 H5 构建验证。
