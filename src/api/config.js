// API 基础URL配置
export const BASE_URL = 'https://api.gymera.ai/v1';  // 这只是示例URL，实际URL需要根据后端提供的来修改

// 通用请求头配置
export const getHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
});

// 响应处理工具
export const handleResponse = async (response) => {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

/**
 * 通用 API 请求函数
 * @param {string} endpoint - API 端点
 * @param {Object} options - 请求配置
 * @returns {Promise<Object>} 响应数据
 */
export const apiRequest = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        ...getHeaders(),
        ...(options.headers || {})
      }
    });
    const data = await handleResponse(response);
    return {
      success: true,
      data
    };
  } catch (error) {
    console.error(`API Error: ${error.message}`);
    return {
      success: false,
      error: error.message
    };
  }
};

// 通用 HTTP 方法封装
export const http = {
  get: (endpoint) => apiRequest(endpoint, { method: 'GET' }),
  post: (endpoint, data) => apiRequest(endpoint, {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  put: (endpoint, data) => apiRequest(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),
  delete: (endpoint) => apiRequest(endpoint, { method: 'DELETE' })
}; 