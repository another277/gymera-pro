/**
 * 根据训练目标生成训练计划表
 * @param {string} target - 训练目标 ('gain'|'loss'|'endurance')
 * @returns {Array} 训练计划表
 */
export function generateSchedule(target) {
  switch (target) {
    case 'gain':
      return [
        { day: '周一', content: '胸部 + 三头肌（大重量）', exercises: ['卧推 4x8', '上斜卧推 3x10', '三头臂屈伸 3x12'] },
        { day: '周二', content: '背部 + 二头肌（大重量）', exercises: ['硬拉 4x6', '引体向上 3x8', '哑铃弯举 3x12'] },
        { day: '周三', content: '腿部（大重量）', exercises: ['深蹲 5x5', '腿举 4x8', '小腿提升 3x15'] },
        { day: '周四', content: '肩部 + 核心（中等重量）', exercises: ['肩推 4x8', '侧平举 3x12', '平板支撑 3x60s'] },
        { day: '周五', content: '全身复合训练', exercises: ['力量训练 + 适量有氧'] }
      ];
    case 'loss':
      return [
        { day: '周一', content: '胸部 + 有氧（高密度）', exercises: ['卧推 3x12', '俯卧撑 3x15', '20分钟跑步'] },
        { day: '周二', content: '背部 + HIIT', exercises: ['引体向上 3x10', '划船 3x15', '间歇冲刺 15分钟'] },
        { day: '周三', content: '腿部 + 有氧', exercises: ['深蹲 3x15', '弓步走 3x20', '30分钟单车'] },
        { day: '周四', content: '肩部 + 核心循环', exercises: ['推举 3x12', '侧平举 3x15', '核心训练 15分钟'] },
        { day: '周五', content: '全身燃脂训练', exercises: ['循环训练 45分钟'] }
      ];
    case 'endurance':
      return [
        { day: '周一', content: '上肢耐力 + 心肺', exercises: ['轻重量高次数训练', '30分钟有氧'] },
        { day: '周二', content: '核心 + 灵活性', exercises: ['核心训练组合', '瑜伽或拉伸 30分钟'] },
        { day: '周三', content: '下肢耐力 + 心肺', exercises: ['轻重量腿部训练', '45分钟有氧'] },
        { day: '周四', content: '全身协调性训练', exercises: ['功能性训练 40分钟'] },
        { day: '周五', content: '心肺耐力训练', exercises: ['60分钟持续性有氧'] }
      ];
    default:
      return [];
  }
} 