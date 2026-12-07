# CloudXP — Plataforma Gamificada AWS para Alunos com TDAH

Plataforma educacional desenvolvida em **React + TypeScript + Vite** que une a preparação para certificação AWS com gamificação (ganho de XP) e acessibilidade cognitiva para alunos com TDAH.

## Recursos principais

- **Design System AWS acessível:** tema claro e tema escuro salvos no `localStorage`, fonte base de `18px` (`Poppins` e `Inter`), botões com altura mínima de `48px` e suporte a `prefers-reduced-motion`.
- **Modo Foco:** oculta barra lateral, cabeçalho auxiliar e rodapé para reduzir distrações durante a leitura ou simulados.
- **14 Módulos interativos:** teoria em parágrafos curtos, flashcards 3D (`FlashcardFlip`), associação de pares (`MatchPairs`), resumo e checkpoint valendo **+ 150 XP**.
- **3 Simulados completos (120 questões):** 20, 40 e 60 questões com cronômetro, mapa lateral de navegação, marcação para revisão, gráfico de desempenho por domínio (Recharts), gabarito comentado e recompensa de **XP** ao finalizar.
- **Progresso persistido:** módulos concluídos e melhores notas dos simulados são salvos localmente no navegador (`localStorage`).

---

## Como rodar localmente

Pré-requisitos: **Node.js 20+** e **npm**.

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npm run dev

# 3. Gere o build de produção (opcional)
npm run build
```

Acesse o endereço exibido no terminal (geralmente `http://localhost:5173/cloudxp/`).

---

## Como publicar no GitHub Pages

O repositório já inclui o workflow automático em `.github/workflows/deploy.yml`.

1. **Ajuste o `base` no `vite.config.ts`** caso o nome do seu repositório no GitHub não seja `cloudxp`:
   ```ts
   export default defineConfig({
     plugins: [react()],
     base: '/NOME-DO-SEU-REPOSITORIO/',
   });
   ```
2. **Crie o repositório no GitHub** e envie o código para a branch `main`:
   ```bash
   git init
   git add .
   git commit -m "chore: prepara plataforma CloudXP para GitHub Pages"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/NOME-DO-SEU-REPOSITORIO.git
   git push -u origin main
   ```
3. **Ative o GitHub Pages via GitHub Actions:**
   - No GitHub, abra o repositório e vá em **Settings → Pages**.
   - Em **Build and deployment → Source**, selecione **GitHub Actions**.
4. A cada novo `push` na branch `main`, o workflow compila o projeto e publica automaticamente a pasta `dist/`.
