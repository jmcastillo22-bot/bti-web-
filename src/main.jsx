import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import Home from './pages/Home'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const Dosier = lazy(() => import('./pages/Dosier'))
const Presentacion = lazy(() => import('./pages/Presentacion'))

const Fallback = () => <div className="flex min-h-dvh items-center justify-center text-brand-600">Cargando…</div>


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<Fallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dosier" element={<Dosier />} />
          <Route path="/presentacion" element={<Presentacion />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
)
