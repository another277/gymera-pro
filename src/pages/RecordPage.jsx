import { useState } from 'react';

export default function RecordPage() {
  const [showSummary, setShowSummary] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSummaryClick = () => {
    setIsLoading(true);
    // 模拟加载过程
    setTimeout(() => {
      setIsLoading(false);
      setShowSummary(true);
    }, 1500);
  };

  return (
    <section className="container mx-auto px-6 py-12 mb-20">
      <h2 className="text-2xl font-bold mb-6">训练记录</h2>
      <div className="bg-gray-800 p-6 rounded-md shadow-md max-w-2xl mx-auto">
        <h3 className="text-lg font-semibold mb-4">最近5次训练</h3>
        <ul className="text-gray-300 list-disc pl-6 space-y-2 mb-6">
          <li>2025-04-01 - 卧推 4x8 @ 60kg</li>
          <li>2025-04-02 - 引体向上 4x10</li>
          <li>2025-04-03 - 深蹲 5x6 @ 80kg</li>
          <li>2025-04-04 - 推举 3x10</li>
          <li>2025-04-05 - 有氧跑步 30分钟</li>
        </ul>
        <div className="flex justify-between items-center">
          <button 
            onClick={handleSummaryClick}
            disabled={isLoading || showSummary}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition duration-200 ${
              isLoading || showSummary 
                ? 'bg-gray-600 cursor-not-allowed' 
                : 'bg-teal-500 hover:bg-teal-600'
            }`}
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>分析中...</span>
              </>
            ) : (
              '总结历史记录'
            )}
          </button>
        </div>

        {/* 总结内容 */}
        {showSummary && (
          <div className="mt-8 bg-gray-700 p-4 rounded-lg">
            <h4 className="text-lg font-semibold mb-4 text-teal-400">训练总结分析</h4>
            <div className="space-y-4">
              <div>
                <h5 className="text-white mb-2">训练频率</h5>
                <p className="text-gray-300">过去一周完成 5 次训练，保持良好的训练频率。</p>
              </div>
              <div>
                <h5 className="text-white mb-2">训练强度</h5>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-gray-600 h-2 rounded-full">
                    <div className="bg-teal-500 h-2 rounded-full w-4/5"></div>
                  </div>
                  <span className="text-gray-300">80%</span>
                </div>
              </div>
              <div>
                <h5 className="text-white mb-2">重点项目进展</h5>
                <ul className="text-gray-300 list-disc pl-6">
                  <li>卧推重量稳步提升</li>
                  <li>引体向上组数增加</li>
                  <li>深蹲姿势改善明显</li>
                </ul>
              </div>
              <div>
                <h5 className="text-white mb-2">建议</h5>
                <p className="text-gray-300">可以适当增加腿部训练的频率，保持目前的训练强度。</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
} 