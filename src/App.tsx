import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Profile } from './pages/Profile';
import { Dashboard } from './pages/Dashboard';
import { PreparationTracker } from './pages/PreparationTracker';
import { Recommendations } from './pages/Recommendations';
import { Comparison } from './pages/Comparison';
import { HighLeverageTopics } from './pages/HighLeverageTopics';
import { WhatIfSimulator } from './pages/WhatIfSimulator';
import { CalendarDeadlines } from './pages/CalendarDeadlines';
import { ExamsList } from './pages/ExamsList';
import { ExamDetail } from './pages/ExamDetail';
import { Settings } from './pages/Settings';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Landing />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="profile" element={<Profile />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="preparation" element={<PreparationTracker />} />
            <Route path="recommendations" element={<Recommendations />} />
            <Route path="comparison/:id" element={<Comparison />} />
            <Route path="roi" element={<HighLeverageTopics />} />
            <Route path="what-if" element={<WhatIfSimulator />} />
            <Route path="calendar" element={<CalendarDeadlines />} />
            <Route path="exams" element={<ExamsList />} />
            <Route path="exams/:id" element={<ExamDetail />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
