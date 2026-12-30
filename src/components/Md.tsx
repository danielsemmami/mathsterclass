import { Fragment, isValidElement, useLayoutEffect, useRef, type ReactNode } from 'react'
import { corso } from '../corsi/attivo'
import { looksMath, splitMath, uniToTex } from '../lib/tex'
import { Codice } from './Codice'
import { M, segui } from './Tex'

/*
  Mini-markdown: ## titoli, paragrafi, liste, tabelle, blocchi ``` ,
  **grassetto**, `codice o formula`, ~codice~, $TeX$ e $$TeX$$ su riga propria.
  Le formule scritte in chiaro, come Θ(n log n), vengono riconosciute da sole.
*/
const inChiaro = () => corso?.testi !== 'dollari'
const CHIARO = /\*\*[^*]+\*\*|`[^`]+`|\$[^$]+\$|~[^~]+~/.source
// un pezzo senza asterischi, dove codice e formule valgono per intero
const PEZZO = /(?:[^*$~]|\$[^$]+\$|~[^~]+~)/.source
// grassetto e corsivo possono stare uno dentro l'altro
const DOLLARI = [
  String.raw`\*\*(?:${PEZZO}|\*(?!\*)${PEZZO}+\*(?!\*))+\*\*`,
  /`[^`]+`|\$[^$]+\$|~[^~]+~/.source,
  String.raw`\*(?![\s*])(?:${PEZZO}|\*\*${PEZZO}+\*\*)+\*`,
].join('|')
/** Quello che resta fuori da grassetti, corsivi, formule e codice. Serve ai test per trovare gli asterischi dimenticati. */
export const avanzi = (s: string, auto = false): string =>
  s.replace(new RegExp(auto ? CHIARO : DOLLARI, 'g'), (t) => (t.startsWith('**') ? avanzi(t.slice(2, -2), auto) : t[0] === '*' ? avanzi(t.slice(1, -1), auto) : ' '))

/** Una tabella troppo larga si rimpicciolisce un poco, così sul telefono sta nella pagina e non si scorre di lato. */
function Tabella({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = box.current
    const t = el?.querySelector('table')
    if (!el || !t) return
    return segui(el, (w) => {
      // si misura una copia a grandezza piena, perché cambiando quella vera le transizioni darebbero ancora la larghezza di prima
      const copia = el.cloneNode(true) as HTMLElement
      copia.style.cssText = `position:absolute;visibility:hidden;width:${w}px`
      const tc = copia.querySelector('table')!
      tc.style.removeProperty('--k')
      el.parentElement!.appendChild(copia)
      const n = tc.offsetWidth
      copia.remove()
      t.style.setProperty('--k', n > w ? String(Math.max(0.72, (w - 1) / n)) : '1')
    }, t)
  }, [children])
  return (
    <div ref={box} className="overflow-x-auto">
      <table>{children}</table>
    </div>
  )
}

export function inline(s: string, keyBase = '', auto = inChiaro()): ReactNode[] {
  const out: ReactNode[] = []
  // il corsivo *così* vale solo nei testi scritti con $…$: altrove l'asterisco è una nota
  const re = new RegExp(auto ? CHIARO : DOLLARI, 'g')
  let last = 0
  let m: RegExpExecArray | null
  let k = 0
  const plain = (t: string) => {
    if (!auto) return void out.push(t)
    for (const x of splitMath(t)) out.push(typeof x === 'string' ? x : <M key={keyBase + 'a' + k++}>{uniToTex(x.m)}</M>)
  }
  while ((m = re.exec(s))) {
    if (m.index > last) plain(s.slice(last, m.index))
    const t = m[0]
    const body = t.slice(1, -1)
    if (t.startsWith('**')) out.push(<strong key={keyBase + k++} className={/[.:]$/.test(t.slice(0, -2)) ? 'capo' : undefined}>{inline(t.slice(2, -2), keyBase + k, auto)}</strong>)
    else if (t[0] === '*') out.push(<em key={keyBase + k++}>{inline(body, keyBase + k, auto)}</em>)
    else if (t[0] === '$') out.push(<M key={keyBase + k++}>{body}</M>)
    else if (t[0] === '`' && looksMath(body)) out.push(<M key={keyBase + k++}>{uniToTex(body)}</M>)
    else out.push(<code key={keyBase + k++} className={body.length <= 14 ? 'whitespace-nowrap' : undefined}>{body}</code>)
    last = m.index + t.length
  }
  if (last < s.length) plain(s.slice(last))
  return unisci(out, keyBase)
}

/** Il punto che segue una formula corta non va mai a capo da solo. */
function unisci(pezzi: ReactNode[], keyBase: string): ReactNode[] {
  const out: ReactNode[] = []
  for (const x of pezzi) {
    const prima = out[out.length - 1]
    const segno = typeof x === 'string' ? /^[.,;:!?)’%»”]+/.exec(x)?.[0] : undefined
    if (segno && isValidElement<{ children?: unknown }>(prima) && prima.type === M && String(prima.props.children).length < 34) {
      out[out.length - 1] = (
        <span key={`${keyBase}n${out.length}`} className="whitespace-nowrap">
          {prima}
          {segno}
        </span>
      )
      const resto = (x as string).slice(segno.length)
      if (resto) out.push(resto)
    } else out.push(x)
  }
  return out
}

export function Md({ text, className = '', auto = inChiaro() }: { text: string; className?: string; auto?: boolean }) {
  const inl = (t: string, k = '') => inline(t, k, auto)
  const lines = text.split('\n')
  const blocks: ReactNode[] = []
  let i = 0
  let key = 0
  while (i < lines.length) {
    const l = lines[i]
    if (!l.trim()) {
      i++
      continue
    }
    if (l.startsWith('```')) {
      const body: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) body.push(lines[i++])
      i++
      blocks.push(<Codice key={key++} testo={body.join('\n')} pseudo={!corso?.codice.python} />)
      continue
    }
    if (l.startsWith('$$')) {
      const body = [l.slice(2)]
      while (!body[body.length - 1].trimEnd().endsWith('$$') && i + 1 < lines.length) body.push(lines[++i])
      i++
      blocks.push(
        <M key={key++} block>
          {body.join('\n').trimEnd().replace(/\$\$$/, '')}
        </M>,
      )
      continue
    }
    if (l.startsWith('## ')) {
      blocks.push(<h2 key={key++}>{inl(l.slice(3))}</h2>)
      i++
      continue
    }
    if (l.trim().startsWith('|')) {
      const rows: string[][] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        // le barre dentro $…$ (moduli) non separano le celle
        const cells = lines[i].trim().replace(/^\|/, '').replace(/\|$/, '').split(/\|(?=(?:[^$]*\$[^$]*\$)*[^$]*$)/).map((c) => c.trim())
        if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells)
        i++
      }
      const [head, ...body] = rows
      blocks.push(
        <Tabella key={key++}>
            <thead>
              <tr>{head.map((h, j) => <th key={j}>{inl(h)}</th>)}</tr>
            </thead>
            <tbody>
              {body.map((r, ri) => (
                <tr key={ri}>{r.map((c, j) => <td key={j}>{inl(c)}</td>)}</tr>
              ))}
            </tbody>
        </Tabella>,
      )
      continue
    }
    if (/^\s*[-•] /.test(l) || /^\s*\d+\. /.test(l)) {
      const ordered = /^\s*\d+\. /.test(l)
      const items: string[] = []
      while (i < lines.length && (ordered ? /^\s*\d+\. /.test(lines[i]) : /^\s*[-•] /.test(lines[i]))) {
        items.push(lines[i].replace(ordered ? /^\s*\d+\. / : /^\s*[-•] /, ''))
        i++
      }
      const L = ordered ? 'ol' : 'ul'
      blocks.push(
        <L key={key++}>
          {items.map((it, j) => (
            <li key={j}>{inl(it, `${key}-${j}-`)}</li>
          ))}
        </L>,
      )
      continue
    }
    const para: string[] = []
    while (i < lines.length && lines[i].trim() && !/^(## |```|\$\$|\s*\||\s*[-•] |\s*\d+\. )/.test(lines[i])) para.push(lines[i++])
    blocks.push(
      <p key={key++}>
        {para.map((p, j) => (
          <Fragment key={j}>
            {j > 0 && <br />}
            {inl(p, `${key}-${j}-`)}
          </Fragment>
        ))}
      </p>,
    )
  }
  return <div className={`prose-asd ${className}`}>{blocks}</div>
}
