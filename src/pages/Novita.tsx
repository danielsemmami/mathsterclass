import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { inline } from '../components/Md'
import { Testata } from '../components/Testata'
import { corso } from '../corsi/attivo'
import { useProgress } from '../lib/progress'
import { chiaveNovita, NOVITA } from '../novita/elenco'

const giorno = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Novita() {
  const { p, flag } = useProgress()
  const letta = !!p.flags[chiaveNovita]
  useEffect(() => {
    if (!letta) flag(chiaveNovita)
  }, [letta, flag])
  return (
    <div className="max-w-3xl">
      <Testata titolo="Che cosa è cambiato" />
      {NOVITA.map((n) => {
        const gruppi = n.gruppi.filter((g) => !g.corso || g.corso === corso.scheda.id)
        return gruppi.length === 0 ? null : (
          <section key={n.titolo} className="mt-9">
            <p className="text-[15px] text-ink-soft">{giorno(n.data)}</p>
            <h2 className="font-display text-[clamp(24px,3.4vw,32px)] font-semibold leading-tight">{n.titolo}</h2>
            {gruppi.map((g) => (
              <div key={g.nome} className="mt-5">
                <h3 className="font-display text-[1.25rem] font-semibold">{g.nome}</h3>
                <ul className="mt-2 divide-y divide-line border-y border-line">
                  {g.voci.map((v) => (
                    <li key={v.t} className="flex items-center gap-4 py-3 text-[17px] leading-snug">
                      <span className="min-w-0 flex-1">{inline(v.t, '', false)}</span>
                      {v.to && (
                        <Link to={v.to} aria-label="Vai a vedere" className="btn btn-sm h-11 w-11 shrink-0 !p-0">
                          <ArrowRight size={18} aria-hidden />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )
      })}
    </div>
  )
}
