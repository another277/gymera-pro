import { useState, useRef } from 'react';

export default function ChatBox() {
  const [message, setMessage] = useState('');
  const chatContainerRef = useRef(null);

  return (
    <div className="max-w-3xl mx-auto bg-gradient-to-br from-gray-800 to-gray-900 p-1 rounded-2xl shadow-xl">
      <div className="bg-gray-900 rounded-2xl p-6">
        {/* 对话框主体 */}
        <div className="flex flex-col h-96">
          {/* 对话历史区域 */}
          <div 
            ref={chatContainerRef}
            className="flex-1 bg-gray-800/50 rounded-xl p-4 overflow-y-auto mb-4 backdrop-blur-sm"
          >
            <div className="flex items-start mb-4">
              <div className="bg-gray-700/80 rounded-lg p-4 max-w-[80%] shadow-md">
                <p className="text-white">你好！我是你的AI健身助手。请告诉我你想要达成的健身目标，我会为你提供专业的建议。</p>
              </div>
            </div>
          </div>
          
          {/* 输入区域 */}
          <div className="flex gap-3 bg-gray-800/50 rounded-xl p-4 backdrop-blur-sm">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="输入你的问题..."
              className="flex-1 bg-gray-700/80 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 transition duration-200"
            />
            <button 
              className="bg-gradient-to-r from-teal-500 to-teal-600 text-white px-6 py-2 rounded-lg transition duration-300 hover:shadow-lg hover:shadow-teal-500/20 hover:scale-105"
            >
              发送
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 