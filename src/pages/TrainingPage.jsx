import { useNavigate } from 'react-router-dom';

export default function TrainingPage({ currentPlan }) {
  const navigate = useNavigate();
  const todayIndex = new Date().getDay() - 1; // 0 = 周一，4 = 周五
  const todaySchedule = currentPlan.schedule[todayIndex >= 0 && todayIndex < 5 ? todayIndex : 0];

  return (
    <section className="container mx-auto px-6 py-12 mb-20">
      <h2 className="text-2xl font-bold mb-6">训练安排</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="bg-gray-800 p-6 rounded-md shadow-md">
          <h3 className="text-lg font-semibold mb-4">本周训练课程</h3>
          {currentPlan.schedule?.length > 0 ? (
            <ul className="text-gray-300 list-disc pl-6 space-y-2">
              {currentPlan.schedule.map((day, index) => (
                <li key={index} className={index === todayIndex ? 'text-teal-400' : ''}>
                  {day.day}：{day.content}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-400">请先在计划页面生成您的训练计划</p>
          )}
        </div>
        <div className="bg-gray-800 p-6 rounded-md shadow-md">
          <h3 className="text-lg font-semibold mb-4">今日训练</h3>
          {todaySchedule ? (
            <div className="text-gray-300 mb-4">
              <p className="mb-2"><strong>训练内容：</strong> {todaySchedule.content}</p>
              <div className="mb-4">
                <strong>具体动作：</strong>
                <ul className="list-disc pl-6 mt-2">
                  {todaySchedule.exercises.map((exercise, index) => (
                    <li key={index}>{exercise}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <p className="text-gray-400 mb-4">今日无训练安排</p>
          )}
          <button 
            onClick={() => navigate('/workout')}
            className="bg-teal-500 hover:bg-teal-600 px-4 py-2 rounded-md transition duration-200"
          >
            开始训练
          </button>
        </div>
      </div>
    </section>
  );
} 