import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ProgressProvider } from './context/ProgressContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PublicLayout } from './components/PublicLayout';
import { AppShell } from './components/AppShell';

import { HomePage } from './pages/public/HomePage';
import { HowItWorksPage } from './pages/public/HowItWorksPage';
import { PracticePage } from './pages/public/PracticePage';
import { PracticalExamsPage } from './pages/public/PracticalExamsPage';
import { ResourcesPage } from './pages/public/ResourcesPage';
import { AboutPage } from './pages/public/AboutPage';
import { FaqPage } from './pages/public/FaqPage';
import { ContactPage } from './pages/public/ContactPage';

import { DashboardPage } from './pages/app/DashboardPage';
import { LearningPathsPage } from './pages/app/LearningPathsPage';
import { PythonLabPage } from './pages/app/PythonLabPage';
import { PredictionPage } from './pages/app/PredictionPage';
import { DebuggingPage } from './pages/app/DebuggingPage';
import { VivaPage } from './pages/app/VivaPage';
import { ExamSimulatorPage } from './pages/app/ExamSimulatorPage';
import { AnalyticsPage } from './pages/app/AnalyticsPage';
import { ProgressPage } from './pages/app/ProgressPage';

export function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ProgressProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/how-it-works" element={<HowItWorksPage />} />
                <Route path="/practice" element={<PracticePage />} />
                <Route path="/practical-examinations" element={<PracticalExamsPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="/contact" element={<ContactPage />} />
              </Route>

              <Route path="/app" element={<AppShell />}>
                <Route index element={<DashboardPage />} />
                <Route path="paths" element={<LearningPathsPage />} />
                <Route path="lab" element={<PythonLabPage />} />
                <Route path="predict" element={<PredictionPage />} />
                <Route path="debug" element={<DebuggingPage />} />
                <Route path="viva" element={<VivaPage />} />
                <Route path="exam" element={<ExamSimulatorPage />} />
                <Route path="analytics" element={<AnalyticsPage />} />
                <Route path="progress" element={<ProgressPage />} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </ProgressProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
