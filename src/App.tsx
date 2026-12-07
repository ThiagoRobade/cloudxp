import { MotionConfig } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { FocusModeProvider } from './context/FocusModeContext';
import { ThemeProvider } from './context/ThemeContext';
import { EncontroPage } from './pages/EncontroPage';
import { Home } from './pages/Home';
import { LessonPage } from './pages/LessonPage';
import { Modulos } from './pages/Modulos';
import { Perfil } from './pages/Perfil';
import { SimulatorsList } from './pages/SimulatorsList';

// Carregada sob demanda: mantém o Recharts fora do bundle inicial
const SimulatorPage = lazy(() => import('./pages/SimulatorPage'));

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <FocusModeProvider>
          <HashRouter>
            <Layout>
              <Suspense fallback={<p className="card">Carregando…</p>}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/modulos" element={<Modulos />} />
                  <Route path="/encontro/:id" element={<EncontroPage />} />
                  <Route path="/encontro/:encontroId/licao/:licaoId" element={<LessonPage />} />
                  <Route path="/modulo/:id" element={<Navigate to="/" replace />} />
                  <Route path="/simulados" element={<SimulatorsList />} />
                  <Route path="/simulados/:id" element={<SimulatorPage />} />
                  <Route path="/perfil" element={<Perfil />} />
                  <Route path="/certificados" element={<Navigate to="/perfil" replace />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </Layout>
          </HashRouter>
        </FocusModeProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
