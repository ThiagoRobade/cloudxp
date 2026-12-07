import { MotionConfig } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { FocusModeProvider } from './context/FocusModeContext';
import { ThemeProvider } from './context/ThemeContext';
import { Certificados } from './pages/Certificados';
import { Home } from './pages/Home';
import { ModulePage } from './pages/ModulePage';
import { Modulos } from './pages/Modulos';
import { SimulatorsList } from './pages/SimulatorsList';
import { Sobre } from './pages/Sobre';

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
                  <Route path="/modulo/:id" element={<ModulePage />} />
                  <Route path="/simulados" element={<SimulatorsList />} />
                  <Route path="/simulados/:id" element={<SimulatorPage />} />
                  <Route path="/certificados" element={<Certificados />} />
                  <Route path="/sobre" element={<Sobre />} />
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
