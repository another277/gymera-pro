import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function WorkoutPage() {
  const [currentActionIndex, setCurrentActionIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [workoutCompleted, setWorkoutCompleted] = useState(false);
  const [showCheckInSuccess, setShowCheckInSuccess] = useState(false);
  const [timerText, setTimerText] = useState("00:00");
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const navigate = useNavigate();

  // 计时器逻辑
  useEffect(() => {
    let interval;
    if (isTimerRunning) {
      interval = setInterval(() => {
        const currentTime = Date.now();
        const totalElapsed = elapsedTime + (currentTime - startTime);
        const mins = String(Math.floor(totalElapsed / 60000)).padStart(2, '0');
        const secs = String(Math.floor((totalElapsed % 60000) / 1000)).padStart(2, '0');
        setTimerText(`${mins}:${secs}`);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, startTime, elapsedTime]);

  const toggleTimer = () => {
    if (isTimerRunning) {
      // 暂停计时器
      setIsTimerRunning(false);
      setElapsedTime(prev => prev + (Date.now() - startTime));
    } else {
      // 启动计时器
      setIsTimerRunning(true);
      setStartTime(Date.now());
    }
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerText("00:00");
    setElapsedTime(0);
    setStartTime(null);
  };

  const actions = [
    {
      name: "卧推",
      totalSets: 4,
      reps: 8,
      tips: "保持背部贴紧长凳，控制下放速度",
      motivation: "你正在雕刻力量，坚持下去！"
    },
    {
      name: "引体向上",
      totalSets: 3,
      reps: 6,
      tips: "注意肩胛骨下沉，控制动作速度",
      motivation: "突破自己的极限！"
    }
  ];

  const handlePrevious = () => {
    if (currentSet > 1) {
      setCurrentSet(prev => prev - 1);
    } else if (currentActionIndex > 0) {
      setCurrentActionIndex(prev => prev - 1);
      setCurrentSet(actions[currentActionIndex - 1].totalSets);
    }
  };

  const handleNext = () => {
    const currentAction = actions[currentActionIndex];
    
    if (currentSet < currentAction.totalSets) {
      setCurrentSet(prev => prev + 1);
    } else if (currentActionIndex < actions.length - 1) {
      setCurrentActionIndex(prev => prev + 1);
      setCurrentSet(1);
    } else {
      setWorkoutCompleted(true);
      setIsTimerRunning(false); // 结束训练时停止计时
    }
  };

  const getButtonText = () => {
    const currentAction = actions[currentActionIndex];
    if (currentSet < currentAction.totalSets) {
      return "下一组";
    } else if (currentActionIndex < actions.length - 1) {
      return "下一个动作";
    } else {
      return "结束训练";
    }
  };

  const handleCheckIn = () => {
    setShowCheckInSuccess(true);
  };

  if (!workoutCompleted) {
    return (
      <section className="container mx-auto px-6 py-12 mb-20">
        <div className="max-w-2xl mx-auto bg-gray-800 p-6 rounded-md shadow-md">
          <h2 className="text-2xl font-bold mb-6">今日训练</h2>
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">{actions[currentActionIndex].name}</h3>
              <div className="flex items-center space-x-2">
                <span className="text-gray-400">第</span>
                <span className="text-3xl font-bold text-teal-400">{currentActionIndex + 1}</span>
                <span className="text-gray-400">个动作</span>
              </div>
            </div>
            <div className="text-gray-300 space-y-4">
              <div className="flex items-center justify-between bg-gray-700 p-4 rounded-lg">
                <div className="flex items-center">
                  <span className="text-gray-400 mr-2">第</span>
                  <span className="text-4xl font-bold text-teal-400">{currentSet}</span>
                  <span className="text-gray-400 mx-2">组 / 共</span>
                  <span className="text-2xl font-semibold text-gray-300">{actions[currentActionIndex].totalSets}</span>
                  <span className="text-gray-400 ml-2">组</span>
                </div>
                <div className="flex items-center">
                  <span className="text-4xl font-bold text-teal-400">{actions[currentActionIndex].reps}</span>
                  <span className="text-gray-400 ml-2">次</span>
                </div>
              </div>
              <p className="text-yellow-400">提示：{actions[currentActionIndex].tips}</p>
              <p className="text-teal-400 italic">{actions[currentActionIndex].motivation}</p>
            </div>
          </div>
          <div className="text-center mb-8">
            <div className="text-3xl font-bold mb-4">{timerText}</div>
            <button 
              onClick={toggleTimer}
              className={`px-6 py-2 rounded-md transition duration-200 ${
                isTimerRunning ? 'bg-red-500 hover:bg-red-600' : 'bg-teal-500 hover:bg-teal-600'
              }`}
            >
              {isTimerRunning ? '暂停计时' : '开始计时'}
            </button>
          </div>
          <div className="flex justify-between space-x-4">
            <button 
              onClick={handlePrevious}
              disabled={currentActionIndex === 0 && currentSet === 1}
              className={`px-6 py-2 rounded-md transition duration-200 ${
                currentActionIndex === 0 && currentSet === 1
                  ? 'bg-gray-600 cursor-not-allowed' 
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              上一组
            </button>
            <button 
              onClick={handleNext}
              className="bg-teal-500 hover:bg-teal-600 px-6 py-2 rounded-md transition duration-200"
            >
              {getButtonText()}
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!showCheckInSuccess) {
    return (
      <section className="container mx-auto px-6 py-12 mb-20">
        <div className="max-w-2xl mx-auto bg-gray-800 p-6 rounded-md shadow-md text-center">
          <h2 className="text-2xl font-bold mb-4">训练完成！</h2>
          <p className="text-gray-300 mb-6">
            你已完成今天的所有训练内容
            <br />
            训练用时：{timerText}
          </p>
          <button 
            onClick={handleCheckIn}
            className="bg-teal-500 hover:bg-teal-600 px-6 py-2 rounded-md transition duration-200"
          >
            完成并打卡
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="container mx-auto px-6 py-12 mb-20">
      <div className="max-w-2xl mx-auto bg-gray-800 p-6 rounded-md shadow-md text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold mb-4 text-teal-400">打卡成功！</h2>
        <p className="text-gray-300 mb-6">恭喜你完成今天的训练，继续保持！</p>
        <div className="flex justify-center space-x-4">
          <button 
            onClick={() => navigate('/')}
            className="bg-teal-500 hover:bg-teal-600 px-6 py-2 rounded-md transition duration-200"
          >
            返回首页
          </button>
        </div>
      </div>
    </section>
  );
} 