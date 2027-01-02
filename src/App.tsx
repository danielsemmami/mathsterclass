import { Suspense, lazy } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Caricamento } from './components/Attesa'
import { Layout } from './components/Layout'
import type { Corso } from './corsi/tipi'
import { useOggi } from './lib/oggi'

const ChapterPage = lazy(() => import('./pages/ChapterPage'))
const Study = lazy(() => import('./pages/Study'))
const Cards = lazy(() => import('./pages/Cards'))
const Plan = lazy(() => import('./pages/Plan'))
const Phone = lazy(() => import('./pages/Phone'))
const Novita = lazy(() => import('./pages/Novita'))
const AlgorithmPage = lazy(() => import('./pages/AlgorithmPage'))
const Practice = lazy(() => import('./pages/Practice'))
const Daily = lazy(() => import('./pages/Daily'))
const Exam = lazy(() => import('./pages/Exam'))
const Arena = lazy(() => import('./pages/Arena'))
const Libretto = lazy(() => import('./pages/Libretto'))
const Profilo = lazy(() => import('./pages/Profilo'))
const Sfide = lazy(() => import('./pages/Sfide'))
const Scritto = lazy(() => import('./scritto/Pagina'))

/** La pagina iniziale parla di oggi, quindi quando cambia il giorno riparte da capo. */
function Iniziale({ corso }: { corso: Corso }) {
  return <corso.Home key={useOggi()} />
}

/** Le pagine comuni a tutti i corsi, più quelle del corso aperto. Gli indirizzi sono relativi al corso. */
export function App({ corso }: { corso: Corso }) {
  return (
    <HashRouter basename={`/${corso.scheda.id}`}>
      <Suspense fallback={<Caricamento />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Iniziale corso={corso} />} />
            <Route path="capitolo/:n" element={<ChapterPage />} />
            <Route path="studia/:n" element={<Study />} />
            <Route path="carte" element={<Cards />} />
            <Route path="piano" element={<Plan />} />
            <Route path="telefono" element={<Phone />} />
            <Route path="novita" element={<Novita />} />
            <Route path="algoritmo/:id" element={<AlgorithmPage />} />
            <Route path="esercizi" element={<Practice />} />
            <Route path="scritto/:fam" element={<Scritto />} />
            <Route path="sfida" element={<Daily />} />
            <Route path="esame" element={<Exam />} />
            <Route path="arena" element={<Arena />} />
            <Route path="arena/:id" element={<Arena />} />
            <Route path="sfide" element={<Sfide />} />
            <Route path="sfide/:id" element={<Sfide />} />
            <Route path="libretto" element={<Libretto />} />
            <Route path="libretto/:n" element={<Libretto />} />
            <Route path="profilo" element={<Profilo />} />
            <Route path="account" element={<Navigate to="/profilo?vista=account" replace />} />
            <Route path="progressi" element={<Navigate to="/profilo" replace />} />
            {corso.rotte.map((r) => (
              <Route key={r.path} path={r.path} element={<r.el />} />
            ))}
            <Route path="*" element={<Iniziale corso={corso} />} />
          </Route>
        </Routes>
      </Suspense>
    </HashRouter>
  )
}
