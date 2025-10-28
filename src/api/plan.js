import { BASE_URL } from './config';

/**
 * 训练计划相关的 API 接口
 * 包含计划生成、获取等功能
 */
export const planAPI = {
  /**
   * 生成训练计划
   * @param {Object} userInfo - 用户信息和训练目标
   * @returns {Promise<Object>} 生成的训练计划
   */
  generatePlan: async (userInfo) => {
    /*
    实际接口调用代码：
    const response = await fetch(`${BASE_URL}/plan/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(userInfo),
    });
    return response.json();
    */
    
    return {
      success: true,
      data: {
        plan: {
          goal: userInfo.goal,
          duration: '4周',
          exercises: [
            {
              name: '卧推',
              sets: 4,
              reps: 12,
              rest: '90秒'
            }
          ]
        }
      }
    };
  },

  /**
   * 获取用户的训练计划列表
   * @returns {Promise<Object>} 用户的训练计划列表
   */
  getUserPlans: async () => {
    /*
    实际接口调用代码：
    const response = await fetch(`${BASE_URL}/plan/list`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    return response.json();
    */
    
    return {
      success: true,
      data: {
        plans: [
          {
            id: '1',
            name: '增肌计划 A',
            created_at: '2024-01-20'
          }
        ]
      }
    };
  }
}; 