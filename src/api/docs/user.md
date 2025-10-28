# 用户相关 API 接口文档

## 1. 获取用户信息

### 接口信息
- 请求路径：`GET /api/user/profile`
- 接口描述：获取当前登录用户的详细信息
- 请求头：
  - `Content-Type: application/json`
  - `Authorization: Bearer <token>`

### 响应数据
```json
{
  "success": boolean,
  "data": {
    "user": {
      "id": "string",          // 用户ID
      "username": "string",    // 用户名
      "email": "string",       // 邮箱
      "avatar": "string",      // 头像URL
      "created_at": "string",  // 注册时间
      "stats": {
        "height": number,      // 身高(cm)
        "weight": number,      // 体重(kg)
        "age": number,         // 年龄
        "gender": "string",    // 性别
        "fitness_level": "string" // 健身水平：'beginner' | 'intermediate' | 'advanced'
      }
    }
  },
  "message": "string"
}
```

## 2. 更新用户信息

### 接口信息
- 请求路径：`PUT /api/user/profile`
- 接口描述：更新用户个人信息
- 请求头：
  - `Content-Type: application/json`
  - `Authorization: Bearer <token>`

### 请求参数
```json
{
  "username": "string",    // 可选，用户名
  "avatar": "string",      // 可选，头像URL
  "stats": {
    "height": number,      // 可选，身高
    "weight": number,      // 可选，体重
    "age": number,         // 可选，年龄
    "gender": "string",    // 可选，性别
    "fitness_level": "string" // 可选，健身水平
  }
}
```

### 响应数据
```json
{
  "success": boolean,
  "data": {
    "message": "string",   // 成功消息
    "user": {
      // 更新后的用户信息，格式同获取用户信息接口
    }
  },
  "message": "string"
}
```

## 3. 修改密码

### 接口信息
- 请求路径：`PUT /api/user/password`
- 接口描述：修改用户密码
- 请求头：
  - `Content-Type: application/json`
  - `Authorization: Bearer <token>`

### 请求参数
```json
{
  "current_password": "string",  // 当前密码
  "new_password": "string",      // 新密码
  "confirm_password": "string"   // 确认新密码
}
```

### 响应数据
```json
{
  "success": boolean,
  "data": {
    "message": "string"    // 成功消息
  },
  "message": "string"      // 错误信息
}
```

## 4. 上传头像

### 接口信息
- 请求路径：`POST /api/user/avatar`
- 接口描述：上传用户头像
- 请求头：
  - `Content-Type: multipart/form-data`
  - `Authorization: Bearer <token>`

### 请求参数
- Form Data:
  - `avatar`: File // 图片文件，支持 jpg, png, jpeg

### 响应数据
```json
{
  "success": boolean,
  "data": {
    "avatar_url": "string",  // 头像访问URL
    "message": "string"      // 成功消息
  },
  "message": "string"        // 错误信息
}
```

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 400 | 请求参数错误 |
| 401 | 未授权 |
| 403 | 禁止访问 |
| 404 | 用户不存在 |
| 413 | 文件大小超出限制 |
| 415 | 不支持的文件类型 |
| 500 | 服务器内部错误 |

## 注意事项

1. 所有需要认证的接口都必须在请求头中携带 token：
   ```
   Authorization: Bearer <token>
   ```

2. 头像上传限制：
   - 支持的格式：jpg, png, jpeg
   - 最大文件大小：2MB
   - 建议尺寸：200x200 像素

3. 密码修改要求：
   - 新密码不能与当前密码相同
   - 新密码长度至少 6 位
   - 必须包含数字和字母
   - 区分大小写

4. 用户信息更新：
   - 用户名长度：2-20 个字符
   - 健身水平只能是：'beginner'、'intermediate'、'advanced'
   - 性别只能是：'male'、'female'、'other' 