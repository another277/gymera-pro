import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, InputGroup, Input, PrimaryButton, Icons } from '../components/common';

/**
 * API 接口说明：
 * 
 * 1. 登录接口
 * POST /api/auth/login
 * Request:
 * {
 *   "email": "string",     // 用户邮箱
 *   "password": "string",  // 用户密码
 *   "remember": boolean    // 是否记住登录状态
 * }
 * Response:
 * {
 *   "success": boolean,    // 请求是否成功
 *   "data": {
 *     "token": "string",   // JWT token
 *     "user": {
 *       "id": "string",    // 用户ID
 *       "name": "string",  // 用户名
 *       "email": "string"  // 用户邮箱
 *     }
 *   },
 *   "message": "string"    // 错误信息（如果success为false）
 * }
 * 
 * 2. 注册接口
 * POST /api/auth/register
 * Request:
 * {
 *   "username": "string",  // 用户名
 *   "email": "string",     // 邮箱
 *   "password": "string",  // 密码
 *   "confirmPassword": "string" // 确认密码
 * }
 * Response:
 * {
 *   "success": boolean,    // 请求是否成功
 *   "data": {
 *     "message": "string"  // 成功消息
 *   },
 *   "message": "string"    // 错误信息（如果success为false）
 * }
 * 
 * 3. 忘记密码接口
 * POST /api/auth/forgot-password
 * Request:
 * {
 *   "email": "string"      // 用户邮箱
 * }
 * Response:
 * {
 *   "success": boolean,    // 请求是否成功
 *   "data": {
 *     "message": "string"  // 成功消息
 *   },
 *   "message": "string"    // 错误信息（如果success为false）
 * }
 * 
 * 4. 社交媒体登录接口
 * POST /api/auth/social-login
 * Request:
 * {
 *   "provider": "string",  // 提供商类型：'google' | 'facebook'
 *   "token": "string"      // OAuth token
 * }
 * Response:
 * {
 *   "success": boolean,    // 请求是否成功
 *   "data": {
 *     "token": "string",   // JWT token
 *     "user": {
 *       "id": "string",    // 用户ID
 *       "name": "string",  // 用户名
 *       "email": "string"  // 用户邮箱
 *     }
 *   },
 *   "message": "string"    // 错误信息（如果success为false）
 * }
 */

// 注册表单组件
const RegisterForm = ({ onBack, onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('两次输入的密码不一致');
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-teal-400 to-teal-200 text-transparent bg-clip-text">
        注册账号
      </h2>

      <InputGroup label="用户名" icon={<Icons.User />}>
        <Input
          type="text"
          placeholder="输入用户名"
          required
          value={formData.username}
          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
        />
      </InputGroup>

      <InputGroup label="邮箱" icon={<Icons.Email />}>
        <Input
          type="email"
          placeholder="your@email.com"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </InputGroup>

      <InputGroup label="密码" icon={<Icons.Lock />}>
        <Input
          type="password"
          placeholder="设置密码"
          required
          minLength={6}
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />
      </InputGroup>

      <InputGroup label="确认密码" icon={<Icons.Lock />}>
        <Input
          type="password"
          placeholder="确认密码"
          required
          minLength={6}
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
        />
      </InputGroup>

      <PrimaryButton className="w-full" disabled={isLoading}>
        {isLoading ? '注册中...' : '注册'}
      </PrimaryButton>

      <p className="text-center text-sm text-gray-400">
        已有账号？
        <button type="button" onClick={onBack} className="text-teal-400 hover:text-teal-300 ml-1">
          返回登录
        </button>
      </p>
    </form>
  );
};

// 忘记密码表单组件
const ForgotPasswordForm = ({ onBack, onSubmit, isLoading }) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ email });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-teal-400 to-teal-200 text-transparent bg-clip-text">
        重置密码
      </h2>

      <p className="text-gray-400 text-center mb-6">
        请输入您的注册邮箱，我们将向您发送密码重置链接。
      </p>

      <InputGroup label="邮箱" icon={<Icons.Email />}>
        <Input
          type="email"
          placeholder="your@email.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </InputGroup>

      <PrimaryButton className="w-full" disabled={isLoading}>
        {isLoading ? '发送中...' : '发送重置链接'}
      </PrimaryButton>

      <p className="text-center text-sm text-gray-400">
        记起密码了？
        <button type="button" onClick={onBack} className="text-teal-400 hover:text-teal-300 ml-1">
          返回登录
        </button>
      </p>
    </form>
  );
};

// 登录表单组件
const LoginForm = ({ onForgotPassword, onRegister, onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleSocialLogin = async (provider) => {
    try {
      // 实际实现中，这里应该调用相应的社交媒体 OAuth 服务
      // const token = await socialMediaAuth(provider);
      // const response = await fetch('/api/auth/social-login', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ provider, token })
      // });
      // const data = await response.json();
      // if (data.success) {
      //   // 处理登录成功
      // }
      console.log(`${provider} login clicked`);
    } catch (error) {
      console.error(`Social login error: ${error.message}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-teal-400 to-teal-200 text-transparent bg-clip-text">
        登录 GYMERA Pro
      </h2>

      <InputGroup label="邮箱" icon={<Icons.Email />}>
        <Input
          type="email"
          placeholder="your@email.com"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </InputGroup>

      <InputGroup label="密码" icon={<Icons.Lock />}>
        <Input
          type="password"
          placeholder="输入密码"
          required
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />
      </InputGroup>

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center">
          <input
            type="checkbox"
            className="form-checkbox h-4 w-4 text-teal-500"
            checked={formData.remember}
            onChange={(e) => setFormData({ ...formData, remember: e.target.checked })}
          />
          <span className="ml-2 text-gray-300">记住我</span>
        </label>
        <button 
          type="button" 
          onClick={onForgotPassword} 
          className="text-teal-400 hover:text-teal-300"
        >
          忘记密码？
        </button>
      </div>

      <PrimaryButton className="w-full" disabled={isLoading}>
        {isLoading ? '登录中...' : '登录'}
      </PrimaryButton>

      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-700"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-gray-900 text-gray-400">或使用以下方式登录</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleSocialLogin('google')}
            className="flex justify-center items-center px-4 py-2 border border-gray-700 rounded-lg text-gray-300 hover:bg-gray-800 transition duration-150"
          >
            <Icons.Google />
            <span className="ml-2">Google</span>
          </button>
          <button
            type="button"
            onClick={() => handleSocialLogin('facebook')}
            className="flex justify-center items-center px-4 py-2 border border-gray-700 rounded-lg text-gray-300 hover:bg-gray-800 transition duration-150"
          >
            <Icons.Facebook />
            <span className="ml-2">Facebook</span>
          </button>
        </div>
      </div>

      <p className="mt-4 text-center text-sm text-gray-400">
        还没有账号？
        <button 
          type="button" 
          onClick={onRegister} 
          className="text-teal-400 hover:text-teal-300 ml-1"
        >
          立即注册
        </button>
      </p>
    </form>
  );
};

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [view, setView] = useState('login');
  const navigate = useNavigate();

  const handleLogin = async (formData) => {
    setIsLoading(true);
    try {
      // 实际的API调用
      // const response = await fetch('/api/auth/login', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });
      // const data = await response.json();
      // if (data.success) {
      //   localStorage.setItem('token', data.data.token);
      //   navigate('/');
      // } else {
      //   alert(data.message);
      // }

      // 模拟登录请求
      await new Promise(resolve => setTimeout(resolve, 1500));
      navigate('/');
    } catch (error) {
      console.error('Login error:', error);
      alert('登录失败，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (formData) => {
    setIsLoading(true);
    try {
      // 实际的API调用
      // const response = await fetch('/api/auth/register', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });
      // const data = await response.json();
      // if (data.success) {
      //   alert('注册成功！请登录');
      //   setView('login');
      // } else {
      //   alert(data.message);
      // }

      // 模拟注册请求
      await new Promise(resolve => setTimeout(resolve, 1500));
      alert('注册成功！请登录');
      setView('login');
    } catch (error) {
      console.error('Register error:', error);
      alert('注册失败，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (formData) => {
    setIsLoading(true);
    try {
      // 实际的API调用
      // const response = await fetch('/api/auth/forgot-password', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });
      // const data = await response.json();
      // if (data.success) {
      //   alert('重置密码链接已发送到您的邮箱，请查收！');
      //   setView('login');
      // } else {
      //   alert(data.message);
      // }

      // 模拟发送重置密码邮件
      await new Promise(resolve => setTimeout(resolve, 1500));
      alert('重置密码链接已发送到您的邮箱，请查收！');
      setView('login');
    } catch (error) {
      console.error('Forgot password error:', error);
      alert('发送失败，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-900">
      <Card className="w-full max-w-md">
        {view === 'login' && (
          <LoginForm
            onForgotPassword={() => setView('forgot-password')}
            onRegister={() => setView('register')}
            onSubmit={handleLogin}
            isLoading={isLoading}
          />
        )}
        {view === 'register' && (
          <RegisterForm
            onBack={() => setView('login')}
            onSubmit={handleRegister}
            isLoading={isLoading}
          />
        )}
        {view === 'forgot-password' && (
          <ForgotPasswordForm
            onBack={() => setView('login')}
            onSubmit={handleForgotPassword}
            isLoading={isLoading}
          />
        )}
      </Card>
    </div>
  );
} 