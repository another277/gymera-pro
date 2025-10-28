import { useNavigate } from 'react-router-dom';
import ChatBox from '../components/common/ChatBox';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <section className="container mx-auto px-6 py-12 mb-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-teal-400 to-teal-200 text-transparent bg-clip-text">
          欢迎来到 GYMERA Pro
        </h1>
        <p className="text-gray-400 text-lg md:text-xl">智能健身私教，为你定制专属训练计划</p>
      </div>

      {/* 快捷操作按钮 */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <button 
            onClick={() => navigate('/plan')} 
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-teal-500 to-teal-600 p-1 transition-all duration-300 hover:scale-[1.02]"
          >
            <div className="bg-gray-900 rounded-xl p-6 h-full transform transition-transform duration-300">
              <div className="text-5xl mb-4">📋</div>
              <h3 className="text-2xl font-bold mb-3 text-teal-400">建立新计划</h3>
              <p className="text-gray-400">制定专属训练计划，实现你的健身目标</p>
            </div>
          </button>
          <button 
            onClick={() => navigate('/training')} 
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-teal-500 to-teal-600 p-1 transition-all duration-300 hover:scale-[1.02]"
          >
            <div className="bg-gray-900 rounded-xl p-6 h-full transform transition-transform duration-300">
              <div className="text-5xl mb-4">💪</div>
              <h3 className="text-2xl font-bold mb-3 text-teal-400">开始新训练</h3>
              <p className="text-gray-400">立即开始今天的训练，保持好习惯</p>
            </div>
          </button>
        </div>
      </div>

      <div className="mb-12">
        <p className="text-center text-gray-300 mb-4">请登录以开始您的健身旅程</p>
        <div className="flex justify-center">
          <button 
            onClick={() => navigate('/login')} 
            className="bg-gradient-to-r from-teal-500 to-teal-600 text-white px-8 py-3 rounded-lg transition duration-300 hover:shadow-lg hover:shadow-teal-500/20 hover:scale-105"
          >
            登录 / 注册
          </button>
        </div>
      </div>

      {/* AI 对话框 */}
      <ChatBox />
    </section>
  );
} 