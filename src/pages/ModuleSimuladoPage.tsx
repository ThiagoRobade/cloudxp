import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { SimuladoModule } from '../components/SimuladoModule/SimuladoModule';
import { getEncontroById } from '../data/cursos';

export function ModuleSimuladoPage() {
  const { id } = useParams<{ id: string }>();
  const encontro = getEncontroById(id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  if (!encontro) {
    return <Navigate to="/" replace />;
  }

  return <SimuladoModule encontro={encontro} questoes={encontro.simulado ?? []} />;
}

export default ModuleSimuladoPage;
