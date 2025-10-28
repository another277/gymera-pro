// 格式化时间
export const formatTime = (milliseconds) => {
  const mins = String(Math.floor(milliseconds / 60000)).padStart(2, '0');
  const secs = String(Math.floor((milliseconds % 60000) / 1000)).padStart(2, '0');
  return `${mins}:${secs}`;
};

// 计算蛋白质需求
export const calculateProteinNeeds = (weight, planType) => {
  const multipliers = {
    gain: 2.2,
    loss: 2.0,
    endurance: 1.6
  };
  return Math.round(weight * (multipliers[planType] || 2.0));
};

// 生成训练计划
export const generateTrainingPlan = (userData, planType) => {
  const { weight } = userData;
  return {
    type: planType,
    proteinNeeds: calculateProteinNeeds(weight, planType),
    // ... 其他计划生成逻辑
  };
};

// 验证表单数据
export const validateFormData = (data, type = 'login') => {
  const errors = {};
  
  if (type === 'register') {
    if (!data.username || data.username.length < 3) {
      errors.username = '用户名至少需要3个字符';
    }
  }
  
  if (!data.email || !/\S+@\S+\.\S+/.test(data.email)) {
    errors.email = '请输入有效的邮箱地址';
  }
  
  if (!data.password || data.password.length < 6) {
    errors.password = '密码至少需要6个字符';
  }
  
  if (type === 'register' && data.password !== data.confirmPassword) {
    errors.confirmPassword = '两次输入的密码不一致';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// 本地存储工具
export const storage = {
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('Error saving to localStorage:', e);
    }
  },
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) {
      console.error('Error reading from localStorage:', e);
      return null;
    }
  },
  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error('Error removing from localStorage:', e);
    }
  }
}; 