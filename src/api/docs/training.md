# 训练相关 API 接口文档

## 1. 生成训练计划

### 接口信息
- 请求路径：`POST /api/training/plan/generate`
- 接口描述：根据用户信息生成个性化训练计划
- 请求头：
  - `Content-Type: application/json`
  - `Authorization: Bearer <token>`

### 请求参数
```json
{
  "goal": "string",         // 训练目标：'muscle_gain' | 'fat_loss' | 'strength' | 'endurance'
  "duration": number,       // 计划持续周数
  "days_per_week": number, // 每周训练天数
  "equipment": [           // 可用器材列表
    "string"
  ],
  "preferences": {
    "preferred_exercises": ["string"],  // 偏好的运动
    "excluded_exercises": ["string"],   // 排除的运动
    "time_per_session": number         // 每次训练时长（分钟）
  }
}
```

### 响应数据
```json
{
  "success": boolean,
  "data": {
    "plan": {
      "id": "string",           // 计划ID
      "name": "string",         // 计划名称
      "goal": "string",         // 训练目标
      "duration": number,       // 持续周数
      "created_at": "string",   // 创建时间
      "weeks": [
        {
          "week_number": number,
          "days": [
            {
              "day_number": number,
              "exercises": [
                {
                  "name": "string",     // 运动名称
                  "sets": number,       // 组数
                  "reps": number,       // 每组次数
                  "weight": number,     // 建议重量
                  "rest": number,       // 休息时间（秒）
                  "notes": "string"     // 注意事项
                }
              ]
            }
          ]
        }
      ]
    }
  },
  "message": "string"
}
```

## 2. 获取训练计划列表

### 接口信息
- 请求路径：`GET /api/training/plans`
- 接口描述：获取用户的所有训练计划
- 请求头：
  - `Content-Type: application/json`
  - `Authorization: Bearer <token>`

### 查询参数
- `page`: number      // 页码，默认 1
- `limit`: number     // 每页数量，默认 10
- `status`: string    // 计划状态：'active' | 'completed' | 'all'

### 响应数据
```json
{
  "success": boolean,
  "data": {
    "plans": [
      {
        "id": "string",
        "name": "string",
        "goal": "string",
        "duration": number,
        "created_at": "string",
        "status": "string",
        "progress": number      // 完成进度（百分比）
      }
    ],
    "total": number,           // 总计划数
    "page": number,            // 当前页码
    "total_pages": number      // 总页数
  },
  "message": "string"
}
```

## 3. 记录训练数据

### 接口信息
- 请求路径：`POST /api/training/record`
- 接口描述：记录单次训练数据
- 请求头：
  - `Content-Type: application/json`
  - `Authorization: Bearer <token>`

### 请求参数
```json
{
  "plan_id": "string",          // 训练计划ID
  "date": "string",            // 训练日期
  "duration": number,          // 训练时长（分钟）
  "exercises": [
    {
      "name": "string",        // 运动名称
      "sets": [
        {
          "weight": number,    // 重量
          "reps": number,      // 完成次数
          "rpe": number       // 感知强度（1-10）
        }
      ],
      "notes": "string"       // 备注
    }
  ],
  "mood": number,             // 训练心情（1-5）
  "energy_level": number,     // 能量水平（1-5）
  "notes": "string"           // 整体备注
}
```

### 响应数据
```json
{
  "success": boolean,
  "data": {
    "record_id": "string",    // 记录ID
    "message": "string"       // 成功消息
  },
  "message": "string"
}
```

## 4. 获取训练历史

### 接口信息
- 请求路径：`GET /api/training/history`
- 接口描述：获取训练历史记录
- 请求头：
  - `Content-Type: application/json`
  - `Authorization: Bearer <token>`

### 查询参数
- `start_date`: string   // 开始日期
- `end_date`: string     // 结束日期
- `page`: number         // 页码，默认 1
- `limit`: number        // 每页数量，默认 10

### 响应数据
```json
{
  "success": boolean,
  "data": {
    "records": [
      {
        "id": "string",
        "date": "string",
        "duration": number,
        "exercises": [
          {
            "name": "string",
            "sets": [
              {
                "weight": number,
                "reps": number,
                "rpe": number
              }
            ]
          }
        ],
        "mood": number,
        "energy_level": number,
        "notes": "string"
      }
    ],
    "total": number,
    "page": number,
    "total_pages": number,
    "statistics": {
      "total_workouts": number,    // 总训练次数
      "total_duration": number,    // 总训练时长
      "average_duration": number,  // 平均训练时长
      "favorite_exercises": [      // 最常做的运动
        {
          "name": "string",
          "count": number
        }
      ]
    }
  },
  "message": "string"
}
```

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 400 | 请求参数错误 |
| 401 | 未授权 |
| 403 | 禁止访问 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

## 注意事项

1. 日期格式：
   - 所有日期字段使用 ISO 8601 格式：`YYYY-MM-DD`
   - 时间戳使用 ISO 8601 格式：`YYYY-MM-DDTHH:mm:ssZ`

2. 训练计划生成：
   - `days_per_week` 范围：1-7
   - `duration` 范围：1-12（周）
   - `time_per_session` 范围：15-180（分钟）

3. 训练记录：
   - RPE（感知强度）范围：1-10
   - 心情和能量水平范围：1-5
   - 重量单位：千克（kg）

4. 分页：
   - `page` 从 1 开始
   - `limit` 最大值：50 