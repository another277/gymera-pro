// 训练计划类型
export const PLAN_TYPES = {
  GAIN: 'gain',
  LOSS: 'loss',
  ENDURANCE: 'endurance'
};

// 训练计划详情
export const PLAN_DETAILS = {
  [PLAN_TYPES.GAIN]: {
    title: '增肌',
    schedule: [
      { day: '周一', content: '胸部 + 三头肌（大重量）', exercises: ['卧推 4x8', '上斜卧推 3x10', '三头臂屈伸 3x12'] },
      { day: '周二', content: '背部 + 二头肌（大重量）', exercises: ['硬拉 4x6', '引体向上 3x8', '哑铃弯举 3x12'] },
      { day: '周三', content: '腿部（大重量）', exercises: ['深蹲 5x5', '腿举 4x8', '小腿提升 3x15'] },
      { day: '周四', content: '肩部 + 核心（中等重量）', exercises: ['肩推 4x8', '侧平举 3x12', '平板支撑 3x60s'] },
      { day: '周五', content: '全身复合训练', exercises: ['力量训练 + 适量有氧'] }
    ],
    tips: [
      '每日训练时间：60分钟',
      '训练重点：大重量复合动作为主（深蹲、硬拉、卧推）',
      '蛋白质摄入量：体重 * 2.2g/天',
      '碳水摄入比例：较高'
    ]
  },
  [PLAN_TYPES.LOSS]: {
    title: '减脂',
    schedule: [
      { day: '周一', content: '胸部 + 有氧（高密度）', exercises: ['卧推 3x12', '俯卧撑 3x15', '20分钟跑步'] },
      { day: '周二', content: '背部 + HIIT', exercises: ['引体向上 3x10', '划船 3x15', '间歇冲刺 15分钟'] },
      { day: '周三', content: '腿部 + 有氧', exercises: ['深蹲 3x15', '弓步走 3x20', '30分钟单车'] },
      { day: '周四', content: '肩部 + 核心循环', exercises: ['推举 3x12', '侧平举 3x15', '核心训练 15分钟'] },
      { day: '周五', content: '全身燃脂训练', exercises: ['循环训练 45分钟'] }
    ],
    tips: [
      '每日训练时间：50分钟',
      '训练重点：高组数+轻重量+有氧结合',
      '蛋白质摄入量：体重 * 2g/天',
      '碳水摄入比例：较低'
    ]
  },
  [PLAN_TYPES.ENDURANCE]: {
    title: '耐力',
    schedule: [
      { day: '周一', content: '上肢耐力 + 心肺', exercises: ['轻重量高次数训练', '30分钟有氧'] },
      { day: '周二', content: '核心 + 灵活性', exercises: ['核心训练组合', '瑜伽或拉伸 30分钟'] },
      { day: '周三', content: '下肢耐力 + 心肺', exercises: ['轻重量腿部训练', '45分钟有氧'] },
      { day: '周四', content: '全身协调性训练', exercises: ['功能性训练 40分钟'] },
      { day: '周五', content: '心肺耐力训练', exercises: ['60分钟持续性有氧'] }
    ],
    tips: [
      '每日训练时间：45分钟',
      '训练重点：多关节小重量训练+心肺耐力训练',
      '蛋白质摄入量：体重 * 1.6g/天',
      '碳水摄入比例：中等'
    ]
  }
};

// 示例训练记录
export const SAMPLE_RECORDS = [
  { date: '2025-04-01', workout: '卧推 4x8 @ 60kg', icon: '💪' },
  { date: '2025-04-02', workout: '引体向上 4x10', icon: '🏋️‍♂️' },
  { date: '2025-04-03', workout: '深蹲 5x6 @ 80kg', icon: '🦵' },
  { date: '2025-04-04', workout: '推举 3x10', icon: '🏋️' },
  { date: '2025-04-05', workout: '有氧跑步 30分钟', icon: '🏃‍♂️' }
]; 