import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import WelcomeScreen from './pages/WelcomeScreen';
import MainLayout from './pages/MainLayout';
import TimelinePage from './pages/TimelinePage';
import StepsPage from './pages/StepsPage';
import ChatPage from './pages/ChatPage';
import QuizPage from './pages/QuizPage';
import ComparePage from './pages/ComparePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/app" element={<MainLayout />}>
          <Route path="timeline" element={<TimelinePage />} />
          <Route path="steps" element={<StepsPage />} />
          <Route path="chat" element={<ChatPage />} />
          <Route path="quiz" element={<QuizPage />} />
          <Route path="compare" element={<ComparePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
