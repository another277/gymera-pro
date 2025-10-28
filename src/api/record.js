import { BASE_URL } from './config';

/**
 * 训练记录相关的 API 接口
 * 包含记录保存、历史查询等功能
 */

/**
 * 保存训练记录
 * @param {Object} record - 训练记录数据
 * @returns {Promise<Object>} 保存结果
 */
export const saveRecord = async (record) => {
  /*
  实际接口调用代码：
  const response = await fetch(`${BASE_URL}/record`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify(record),
  });
  return response.json();
  */
  
  return {
    success: true,
    data: {
      message: '记录保存成功'
    }
  };
};

/**
 * 获取训练历史记录
 * @returns {Promise<Object>} 训练历史记录列表
 */
export const getHistory = async () => {
  /*
  实际接口调用代码：
  const response = await fetch(`${BASE_URL}/record/history`, {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
  });
  return response.json();
  */
  
  return {
    success: true,
    data: {
      records: [
        {
          date: '2024-01-20',
          duration: '45分钟',
          exercises: ['卧推', '深蹲']
        }
      ]
    }
  };
}; 