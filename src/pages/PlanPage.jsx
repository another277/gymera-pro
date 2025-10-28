import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateSchedule } from '../utils/planUtils';

export default function PlanPage({ currentPlan, setCurrentPlan }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showConfirmSuccess, setShowConfirmSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const height = formData.get('height');
    const weight = formData.get('weight');
    const bodyFat = formData.get('body-fat');
    const target = formData.get('goal');
    const requirement = formData.get('requirement');
    setIsGenerating({ isLoading: true, data: { height, weight, bodyFat, target, requirement } });
  };

  useEffect(() => {
    if (isGenerating && isGenerating.isLoading) {
      setTimeout(() => {
        const { weight, target } = isGenerating.data;
        let plan = [];
        let schedule = [];
        
        if (target === 'gain') {
          plan = [
            `每日训练时间：60分钟`,
            `训练重点：大重量复合动作为主（深蹲、硬拉、卧推）`,
            `蛋白质摄入量：${weight * 2.2}g/天`,
            `碳水摄入比例：较高`
          ];
          schedule = generateSchedule('gain');
        } else if (target === 'loss') {
          plan = [
            `每日训练时间：50分钟`,
            `训练重点：高组数+轻重量+有氧结合`,
            `蛋白质摄入量：${weight * 2}g/天`,
            `碳水摄入比例：较低`
          ];
          schedule = generateSchedule('loss');
        } else if (target === 'endurance') {
          plan = [
            `每日训练时间：45分钟`,
            `训练重点：多关节小重量训练+心肺耐力训练`,
            `蛋白质摄入量：${weight * 1.6}g/天`,
            `碳水摄入比例：中等`
          ];
          schedule = generateSchedule('endurance');
        }

        setCurrentPlan({
          type: target,
          schedule: schedule,
          details: plan
        });
        
        setIsGenerating({ isLoading: false, data: isGenerating.data });
      }, 2000);
    }
  }, [isGenerating, setCurrentPlan]);

  const handleConfirmPlan = () => {
    setShowConfirmSuccess(true);
    setTimeout(() => {
      navigate('/training');
    }, 3000);
  };

  return (
    <section className="container mx-auto px-6 py-12 mb-20">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">制定训练计划</h2>
        
        {!isGenerating && !currentPlan.type && (
          <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-md shadow-md space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 mb-2">身高 (cm)</label>
                <input
                  type="number"
                  name="height"
                  required
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">体重 (kg)</label>
                <input
                  type="number"
                  name="weight"
                  required
                  className="w-full bg-gray-700 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-300 mb-2">体脂率 (%)</label>
              <input
                type="number"
                name="body-fat"
                className="w-full bg-gray-700 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">训练目标</label>
              <select
                name="goal"
                required
                className="w-full bg-gray-700 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
              >
                <option value="">请选择...</option>
                <option value="gain">增肌</option>
                <option value="loss">减脂</option>
                <option value="endurance">增强耐力</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-300 mb-2">特殊要求</label>
              <textarea
                name="requirement"
                rows="3"
                className="w-full bg-gray-700 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"
                placeholder="例如：关节问题、训练时间限制等..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-md transition duration-200"
            >
              生成计划
            </button>
          </form>
        )}

        {isGenerating && isGenerating.isLoading && (
          <div className="bg-gray-800 p-6 rounded-md shadow-md text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-400 mx-auto mb-4"></div>
            <p className="text-gray-300">正在生成您的专属训练计划...</p>
          </div>
        )}

        {currentPlan.type && !isGenerating.isLoading && !showConfirmSuccess && (
          <div className="bg-gray-800 p-6 rounded-md shadow-md">
            <h3 className="text-xl font-semibold mb-6">为您生成的训练计划</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-medium mb-3 text-teal-400">训练要求</h4>
                <ul className="list-disc list-inside text-gray-300 space-y-2">
                  {currentPlan.details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-medium mb-3 text-teal-400">每周训练安排</h4>
                <ul className="list-disc list-inside text-gray-300 space-y-2">
                  {currentPlan.schedule.map((day, index) => (
                    <li key={index}>
                      {day.day}：{day.content}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-between pt-4">
                <button
                  onClick={() => {
                    setCurrentPlan({ type: '', schedule: [], details: [] });
                    setIsGenerating(false);
                  }}
                  className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-md transition duration-200"
                >
                  重新生成
                </button>
                <button
                  onClick={handleConfirmPlan}
                  className="px-6 py-2 bg-teal-500 hover:bg-teal-600 rounded-md transition duration-200"
                >
                  确认计划
                </button>
              </div>
            </div>
          </div>
        )}

        {showConfirmSuccess && (
          <div className="bg-gray-800 p-6 rounded-md shadow-md text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-xl font-semibold mb-4 text-teal-400">计划已确认！</h3>
            <p className="text-gray-300">正在为您跳转到训练页面...</p>
          </div>
        )}
      </div>
    </section>
  );
} 