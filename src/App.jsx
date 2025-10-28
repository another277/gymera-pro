import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import HomePage from './pages/HomePage';
import PlanPage from './pages/PlanPage';
import TrainingPage from './pages/TrainingPage';
import WorkoutPage from './pages/WorkoutPage';
import RecordPage from './pages/RecordPage';
import LoginPage from './pages/LoginPage';

export default function App() {
  const [currentPlan, setCurrentPlan] = useState({
    type: '',
    schedule: [],
    details: []
  });

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/plan" element={<PlanPage currentPlan={currentPlan} setCurrentPlan={setCurrentPlan} />} />
        <Route path="/training" element={<TrainingPage currentPlan={currentPlan} />} />
        <Route path="/workout" element={<WorkoutPage />} />
        <Route path="/record" element={<RecordPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </div>
  );
}