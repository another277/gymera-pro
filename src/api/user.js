import { BASE_URL } from './config';

/**
 * 获取用户信息
 * @returns {Promise<Object>} 用户信息
 */
export const getUserInfo = async () => {
  /*
  实际接口调用代码：
  const response = await fetch(`${BASE_URL}/user/info`, {
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
  });
  return response.json();
  */
  
  return {
    success: true,
    data: {
      user: {
        id: '1',
        name: '测试用户',
        email: 'test@example.com',
        stats: {
          height: 175,
          weight: 70,
          bodyFat: 15
        }
      }
    }
  };
};

/**
 * 更新用户信息
 * @param {Object} userData - 要更新的用户数据
 * @returns {Promise<Object>} 更新结果
 */
export const updateUserInfo = async (userData) => {
  /*
  实际接口调用代码：
  const response = await fetch(`${BASE_URL}/user/update`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify(userData),
  });
  return response.json();
  */
  
  return {
    success: true,
    data: {
      message: '用户信息更新成功'
    }
  };
}; 