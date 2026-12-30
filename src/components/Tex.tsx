import katex from 'katex'
import 'katex/dist/katex.min.css'
import { Fragment, memo, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { corso } from '../corsi/attivo'
import { htmlDiKatex } from '../lib/fidato'
import { gruppiInteri, nomeFormula, segni, splitMath, uniToTex } from '../lib/tex'

/*
  Matematica composta con KaTeX. \ink{a}{…} stampa un pezzo di formula con uno
  degli inchiostri della lezione, così la spiegazione può richiamarlo.
*/
const cache = new Map<string, string>()

const MACROS = {
  '\\ink': '\\htmlClass{ink ink-#1}{#2}',
  '\\N': '\\mathbb{N}',
  '\\R': '\\mathbb{R}',
  '\\nil': '\\mathrm{NIL}',
  '\\alg': '\\mathrm{#1}',
  '\\br': '\\;', // punto in cui andare a capo se manca lo spazio
}

export function texHtml(tex: string, display = false): string {
  const key = (display ? 'D' : 'I') + tex
  let h = cache.get(key)
  if (h === undefined) {
    h = htmlDiKatex(katex.renderToString(tex, {
      displayMode: display,
      throwOnError: false,
      strict: false,
      trust: (c) => c.command === '\\htmlClass',
      macros: { ...MACROS },
      output: 'htmlAndMathml',
    }))
    cache.set(key, h)
  }
  return h
}

/*
  Una formula in evidenza deve stare nella pagina anche sul telefono: se è una
  fila di formule separate da spazi va a capo, altrimenti si rimpicciolisce un
  po'. Sotto il 72% resta leggibile e scorre di lato.
*/
const BREAK = /\\br\b/.source
export const stacked = (tex: string, inizio?: boolean) => {
  const [apri, sep, chiudi] = inizio ? ['\\begin{aligned}&', '\\\\[5pt]&', '\\end{aligned}'] : ['\\begin{gathered}', '\\\\[5pt]', '\\end{gathered}']
  return apri + tex.replace(tex.includes('\\br') ? new RegExp(BREAK, 'g') : /\\qquad(\s*\\qquad)*/g, () => sep) + chiudi
}
/** Si può spezzare solo fuori da matrici e sistemi, dove le doppie barre separano già le righe. */
export const spezzabile = (tex: string) => {
  let fuori = tex
  for (let prima = ''; prima !== fuori; ) {
    prima = fuori
    fuori = fuori.replace(/\\begin\{(\w+\*?)\}(?:(?!\\begin\{)[\s\S])*?\\end\{\1\}/g, '')
  }
  const punti = (t: string) => t.match(tex.includes('\\br') ? new RegExp(BREAK, 'g') : /\\qquad/g)?.length ?? 0
  return !fuori.includes('\\\\') && punti(fuori) > 0 && punti(fuori) === punti(tex)
}

/** I caratteri delle formule arrivano dopo la pagina e hanno larghezze diverse. Quando ci sono, chi ha già misurato rifà il conto. */
const rimisura = new Set<() => void>()
if (typeof document !== 'undefined') document.fonts?.addEventListener?.('loadingdone', () => rimisura.forEach((f) => f()))
/** Chiama `misura` a ogni cambio di larghezza di `el`, quando arrivano i caratteri e quando `dentro` cresce fino a uscire. */
export function segui(el: HTMLElement, misura: (w: number) => void, dentro?: HTMLElement) {
  let last = -1
  const forse = () => {
    const w = el.clientWidth
    if (!w || w === last) return
    last = w
    misura(w)
  }
  const daCapo = () => {
    last = -1
    forse()
  }
  forse()
  document.fonts?.ready.then(daCapo)
  rimisura.add(daCapo)
  const ro = new ResizeObserver(() => (dentro && dentro.offsetWidth > el.clientWidth + 1 ? daCapo() : forse()))
  ro.observe(el)
  if (dentro) ro.observe(dentro)
  return () => {
    ro.disconnect()
    rimisura.delete(daCapo)
  }
}

function Block({ tex, className, inizio }: { tex: string; className: string; inizio?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const [fit, setFit] = useState({ stack: false, k: 1 })
  const html = texHtml(fit.stack ? stacked(tex, inizio) : tex, true)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    return segui(el, (w) => {
      const need = (stack: boolean) => {
        const probe = document.createElement('div')
        probe.className = el.className
        probe.style.cssText = 'position:absolute;visibility:hidden;width:max-content;max-width:none;overflow:visible;flex:none'
        probe.innerHTML = texHtml(stack ? stacked(tex, inizio) : tex, true)
        el.parentElement!.appendChild(probe)
        const n = probe.scrollWidth
        probe.remove()
        return n
      }
      let stack = false
      let n = need(false)
      if (n > w && spezzabile(tex)) {
        stack = true
        n = need(true)
      }
      const k = n > w ? Math.max(0.68, (w * 0.985) / n) : 1
      setFit((f) => (f.stack === stack && Math.abs(f.k - k) < 0.005 ? f : { stack, k }))
    })
  }, [tex, inizio])
  return <div ref={box} className={`math-block ${className}`} tabIndex={-1} style={fit.k < 1 ? { ['--k' as string]: fit.k } : undefined} dangerouslySetInnerHTML={{ __html: html }} />
}

/** Fino a una dozzina di segni una formula resta intera a fine riga. Le più lunghe si spezzano, altrimenti uscirebbero dalle colonne strette. */
const corta = (tex: string) => !tex.includes('\\begin') && segni(tex) <= 12

/** Con «inizio» le righe andate a capo partono tutte dallo stesso punto, altrimenti stanno centrate. */
export const M = memo(function M({ children, block, inizio, className = '' }: { children: string; block?: boolean; inizio?: boolean; className?: string }) {
  if (block) return <Block tex={children} className={className} inizio={inizio} />
  return <span className={`math ${corta(children) ? 'whitespace-nowrap ' : ''}${className}`} dangerouslySetInnerHTML={{ __html: texHtml(corta(children) ? children : gruppiInteri(children)) }} />
})

/** Per i pulsanti che contengono solo una formula. Chi ascolta la pagina sente le parole, chi la guarda vede la formula. */
export function ConNome({ s, children }: { s: string; children: ReactNode }) {
  const nome = nomeFormula(s)
  if (!nome) return <>{children}</>
  return (
    <>
      <span className="sr-only">{nome}</span>
      <span aria-hidden className="contents">
        {children}
      </span>
    </>
  )
}

/** Testo semplice con le formule riconosciute e composte. */
export const T = memo(function T({ s }: { s: string }) {
  if (corso?.testi === 'dollari')
    return (
      <>
        {s.split(/(\$[^$]+\$|`[^`]+`|~[^~]+~|\*\*[^*]+\*\*)/).map((x, i) => (x[0] === '$' ? <M key={i}>{x.slice(1, -1)}</M> : x[0] === '`' || x[0] === '~' ? <code key={i}>{x.slice(1, -1)}</code> : x.startsWith('**') ? <strong key={i}>{x.slice(2, -2)}</strong> : <Fragment key={i}>{x}</Fragment>))}
      </>
    )
  return (
    <>
      {splitMath(s).map((x, i) => (typeof x === 'string' ? <Fragment key={i}>{x}</Fragment> : <M key={i}>{uniToTex(x.m)}</M>))}
    </>
  )
})
