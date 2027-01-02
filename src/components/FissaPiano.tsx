import { useEffect } from 'react'
import { useOggi } from '../lib/oggi'
import { daFissare, elencoDiOggi, segniNuovi } from '../lib/piano'
import { dayKey, useProgress } from '../lib/progress'
import { useSync } from './Sync'

const ATTESA = 6000 // con la rete lenta non si aspetta di più

/**
 * Fissa l'elenco di oggi alla prima apertura, su qualunque pagina, così le cose fatte restano spuntate.
 * Prima aspetta di aver letto l'account, perché su un altro dispositivo si può essere più avanti.
 */
export function FissaPiano() {
  const { p, patch } = useProgress()
  const day = useOggi()
  const letto = dayKey(new Date(useSync().provato)) === day
  const manca = daFissare(p, day)
  useEffect(() => {
    if (!manca) return
    const id = window.setTimeout(() => patch((q) => (daFissare(q, day) ? { piano: { day, esame: q.esame, ids: elencoDiOggi(q, day) } } : {})), letto ? 0 : ATTESA)
    return () => window.clearTimeout(id)
  }, [manca, letto, day, patch])
  useEffect(() => {
    const segni = segniNuovi(p)
    if (segni) patch((q) => ({ flags: { ...q.flags, ...segni } }))
  }, [p, patch])
  return null
}
