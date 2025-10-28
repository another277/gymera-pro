# 认证相关 API 接口文档

## 1. 登录接口

### 接口信息
- 请求路径：`POST /api/auth/login`
- 接口描述：用户登录认证
- 请求头：`Content-Type: application/json`

### 请求参数
```json
{
  "email": "string",     // 用户邮箱
  "password": "string",  // 用户密码
  "remember": boolean    // 是否记住登录状态
}
```

### 响应数据
```json
{
  "success": boolean,    // 请求是否成功
  "data": {
    "token": "string",   // JWT token
    "user": {
      "id": "string",    // 用户ID
      "name": "string",  // 用户名
      "email": "string"  // 用户邮箱
    }
  },
  "message": "string"    // 错误信息（如果success为false）
}
```

## 2. 注册接口

### 接口信息
- 请求路径：`POST /api/auth/register`
- 接口描述：新用户注册
- 请求头：`Content-Type: application/json`

### 请求参数
```json
{
  "username": "string",  // 用户名
  "email": "string",     // 邮箱
  "password": "string",  // 密码
  "confirmPassword": "string" // 确认密码
}
```

### 响应数据
```json
{
  "success": boolean,    // 请求是否成功
  "data": {
    "message": "string"  // 成功消息
  },
  "message": "string"    // 错误信息（如果success为false）
}
```

## 3. 忘记密码接口

### 接口信息
- 请求路径：`POST /api/auth/forgot-password`
- 接口描述：发送密码重置邮件
- 请求头：`Content-Type: application/json`

### 请求参数
```json
{
  "email": "string"      // 用户邮箱
}
```

### 响应数据
```json
{
  "success": boolean,    // 请求是否成功
  "data": {
    "message": "string"  // 成功消息
  },
  "message": "string"    // 错误信息（如果success为false）
}
```

## 4. 社交媒体登录接口

### 接口信息
- 请求路径：`POST /api/auth/social-login`
- 接口描述：第三方社交媒体登录
- 请求头：`Content-Type: application/json`

### 请求参数
```json
{
  "provider": "string",  // 提供商类型：'google' | 'facebook'
  "token": "string"      // OAuth token
}
```

### 响应数据
```json
{
  "success": boolean,    // 请求是否成功
  "data": {
    "token": "string",   // JWT token
    "user": {
      "id": "string",    // 用户ID
      "name": "string",  // 用户名
      "email": "string"  // 用户邮箱
    }
  },
  "message": "string"    // 错误信息（如果success为false）
}
```

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 400 | 请求参数错误 |
| 401 | 未授权或登录失败 |
| 403 | 禁止访问 |
| 404 | 用户不存在 |
| 500 | 服务器内部错误 |

## 注意事项

1. 所有请求都需要在请求头中设置 `Content-Type: application/json`
2. 登录成功后返回的 token 需要在后续请求中通过 Authorization 头部发送：
   ```
   Authorization: Bearer <token>
   ```
3. 密码要求：
   - 最小长度：6位
   - 必须包含数字和字母
   - 区分大小写
4. 社交媒体登录流程：
   - 前端先完成 OAuth 认证获取 token
   - 将 token 发送到后端验证
   - 后端验证成功后返回系统 token 