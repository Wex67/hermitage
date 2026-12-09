import { createRoot } from 'react-dom/client'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Shell } from './components/Shell'
import { LanguageProvider } from './hooks/useLanguage'
import { Home } from './pages/Home'
import { Catalogue } from './pages/Catalogue'
import { Plan, Hall } from './pages/Rooms'
import { Exhibit } from './pages/Exhibit'
import { Offline } from './pages/Offline'
import { NotFound } from './pages/NotFound'
import './styles/main.css'

createRoot(document.getElementById('root')!).render(
  <LanguageProvider>
    <HashRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<Home />} />
          <Route path="catalogue" element={<Catalogue />} />
          <Route path="plan" element={<Plan />} />
          <Route path="halls/:hallId" element={<Hall />} />
          <Route path="halls/:hallId/overview" element={<Navigate to=".." relative="path" replace />} />
          <Route path="exhibits/:exhibitId" element={<Exhibit />} />
          <Route path="offline" element={<Offline />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  </LanguageProvider>,
)
