import katex from 'katex'
import { describe, expect, test } from 'vitest'
import { algoById, chapters } from './content/chapters'
import { LESSONS } from './content/lessons'
import { readingMinutes, type Block } from '../../lesson/tipi'
import { spezzabile, stacked } from '../../components/Tex'

const macros = { '\\ink': '\\htmlClass{ink ink-#1}{#2}', '\\N': '\\mathbb{N}', '\\R': '\\mathbb{R}', '\\nil': '\\mathrm{NIL}', '\\alg': '\\mathrm{#1}', '\\br': '\\;' }
/** Ogni formula com'è scritta, e com'è quando va a capo sul telefono. */
const tex = (s: string) => (spezzabile(s) ? [s, stacked(s), stacked(s, true)] : [s]).map((x) => katex.renderToString(x, { displayMode: x !== s, throwOnError: true, strict: false, trust: true, macros: { ...macros } }))

/** Tutte le formule $…$ e $$…$$ di un testo, più i testi che devono restare senza dollari spaiati. */
function check(t: string) {
  const blocks = [...t.matchAll(/\$\$([\s\S]+?)\$\$/g)].map((m) => m[1])
  const rest = t.replace(/\$\$[\s\S]+?\$\$/g, '')
  expect((rest.match(/\$/g) ?? []).length % 2, `dollari spaiati in: ${t}`).toBe(0)
  expect((rest.replace(/\$[^$]+\$/g, '').match(/\*\*/g) ?? []).length % 2, `grassetto spaiato in: ${t}`).toBe(0)
  for (const m of [...blocks, ...[...rest.matchAll(/\$([^$]+)\$/g)].map((x) => x[1])]) expect(() => tex(m), m).not.toThrow()
}
function texts(b: Block): string[] {
  switch (b.k) {
    case 'p': case 'def': case 'trap': return [b.t]
    case 'thm': return [b.t, ...(b.proof ?? [])]
    case 'f': return (b.ink ?? []).map((x) => x[2])
    case 'ex': return [b.dati, b.chiede, ...b.steps.flatMap((s) => [s[0], s[2] ?? '']), b.end ?? '']
    case 'q': return [b.q, ...b.opts, b.why]
    default: return []
  }
}

describe('lezioni', () => {
  test('ce n’è una per capitolo, con carte', () => {
    for (const c of chapters) {
      const l = LESSONS[c.n]
      expect(l, `capitolo ${c.n}`).toBeTruthy()
      expect(l.sections.length).toBeGreaterThan(2)
      expect(l.cards.length).toBeGreaterThan(5)
      expect(readingMinutes(l)).toBeGreaterThan(4)
    }
  })
  for (const l of Object.values(LESSONS))
    test(`capitolo ${l.n}: formule, domande e rimandi`, () => {
      check(l.intro)
      l.cards.flat().forEach(check)
      for (const s of l.sections) {
        check(s.title)
        for (const b of s.blocks) {
          texts(b).forEach(check)
          if (b.k === 'f') {
            tex(b.tex)
            // ogni inchiostro della formula ha la sua voce e viceversa
            const used = new Set([...b.tex.matchAll(/\\ink\{(\w)\}/g)].map((m) => m[1]))
            expect([...used].sort()).toEqual([...new Set((b.ink ?? []).map((x) => x[0]))].sort())
            b.ink?.forEach((x) => tex(x[1]))
          }
          if (b.k === 'ex') {
            // chi legge deve sapere che cosa si chiede e che cosa fare a ogni passo
            expect(b.chiede.split(' ').length, b.title).toBeGreaterThan(3)
            b.steps.forEach((x) => { expect(x[0].length, b.title).toBeGreaterThan(9); expect(() => tex(x[1]), x[1]).not.toThrow() })
          }
          if (b.k === 'q') expect(b.opts[b.ok]).toBeTruthy()
          if (b.k === 'algo') b.ids.forEach((id) => expect(algoById[id], id).toBeTruthy())
        }
      }
    })
})
