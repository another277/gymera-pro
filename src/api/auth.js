import { BASE_URL } from './config';

/**
 * 认证相关的 API 接口
 * 包含用户登录、注册等功能
 */

/**
 * 用户登录
 * @param {string} email - 用户邮箱
 * @param {string} password - 用户密码
 * @returns {Promise<Object>} 登录结果
 */
export const login = async (email, password) => {
  /* 
  实际接口调用代码：
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });
  return response.json();
  */
  
  // 目前返回模拟数据
  return {
    success: true,
    data: {
      token: 'mock_token',
      user: {
        id: '1',
        name: '测试用户',
        email: email
      }
    }
  };
};

/**
 * 用户注册
 * @param {Object} userData - 用户注册信息
 * @returns {Promise<Object>} 注册结果
 */
export const register = async (userData) => {
  /*
  实际接口调用代码：
  const response = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });
  return response.json();
  */
  
  return {
    success: true,
    data: {
      message: '注册成功'
    }
  };
}; 