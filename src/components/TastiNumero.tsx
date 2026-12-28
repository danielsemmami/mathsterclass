import type { RefObject } from 'react'

const SEGNI = [
  ['√', 'Radice quadrata'],
  ['/', 'Frazione'],
  ['^', 'Potenza'],
  ['-', 'Meno'],
] as const

/** I segni che sulla tastiera non si trovano subito. Entrano dove sta il cursore, senza aprire e senza chiudere la tastiera. */
export function TastiNumero({ campo, valore, cambia, fermo }: { campo: RefObject<HTMLInputElement>; valore: string; cambia: (v: string) => void; fermo?: boolean }) {
  const metti = (t: string) => {
    const el = campo.current
    const dentro = !!el && document.activeElement === el
    const [a, b] = dentro ? [el.selectionStart ?? valore.length, el.selectionEnd ?? valore.length] : [valore.length, valore.length]
    cambia(valore.slice(0, a) + t + valore.slice(b))
    if (dentro) requestAnimationFrame(() => el.setSelectionRange(a + t.length, a + t.length))
  }
  return (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Segni da inserire">
      {SEGNI.map(([t, nome]) => (
        <button key={t} type="button" aria-label={nome} title={nome} disabled={fermo} onMouseDown={(e) => e.preventDefault()} onClick={() => metti(t)} className="btn h-11 w-12 !p-0 font-mono text-[19px]">
          {t === '-' ? '−' : t}
        </button>
      ))}
      <span className="ml-1 text-[15px] text-ink-soft">
        <code>√5</code> si scrive anche <code>sqrt(5)</code>
      </span>
    </div>
  )
}
