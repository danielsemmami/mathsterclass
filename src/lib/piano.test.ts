import { beforeAll, describe, expect, it } from 'vitest'
import { asd } from '../corsi/asd'
import { attiva, corso } from '../corsi/attivo'
import { calcolo } from '../corsi/calcolo'
import { buildPlan, daFissare, elencoDiOggi, segniNuovi, taskDone } from './piano'
import { emptyProgress, readKey, type Progress } from './progress'
import { addDays, chiaveQ } from './ripasso'

const OGGI = '2027-01-04' // lunedì
const alle9 = (day: string) => Date.parse(`${day}T09:00:00`)
const inizia = (giorni: number, g: number[] = []): Progress => ({ ...emptyProgress, esame: addDays(OGGI, giorni), esameT: alle9(OGGI), riposo: { g, t: 1 } })

/* Uno studente finto, che lascia nei progressi le stesse tracce dell'app. */
function lavora(p: Progress, id: string, day: string): Progress {
  const [k, x] = id.split(':')
  const n = Number(x)
  if (k === 'lezione') return { ...p, lette: { ...p.lette, ...Object.fromEntries(corso.lessons[n].sections.map((_, i) => [readKey(n, i), alle9(day)])) } }
  if (k === 'esercizi') return { ...p, topics: { ...p.topics, [corso.generators.find((g) => g.chapter === n)!.id]: { tries: 5, correct: 3, streak: 1, last: alle9(day) } } }
  if (k === 'domande') return { ...p, carte: { ...p.carte, ...Object.fromEntries(corso.quesiti.filter((q) => q.ch === n).slice(0, 12).map((q) => [chiaveQ(q.id), { b: 1, due: addDays(day, 1), t: day }])) } }
  if (k === 'prova') return { ...p, libretto: { ...p.libretto, [n]: { v: 25, lode: false, date: alle9(day) } } }
  if (k === 'simulazione') return { ...p, exams: [...p.exams, { date: alle9(day), score: 20, total: 30 }] }
  if (k === 'scritto') return { ...p, best: { ...p.best, [`s:${x}:0`]: 6 } }
  // il ripasso sposta avanti tutte le carte di oggi
  const carte = Object.fromEntries(Object.entries(p.carte).map(([c, v]) => [c, v.due <= day ? { b: 2, due: addDays(day, 3), t: day } : v]))
  return { ...p, carte, today: { ...emptyProgress.today, day, games: { carta: 3 } } }
}
function fai(p: Progress, id: string, day: string): Progress {
  const q = lavora(p, id, day)
  return { ...q, flags: { ...q.flags, ...segniNuovi(q) } }
}
/** Si apre l'app, e l'elenco di oggi si fissa. */
const apri = (p: Progress, day: string): Progress => (daFissare(p, day) ? { ...p, piano: { day, esame: p.esame, ids: elencoDiOggi(p, day) } } : p)
const soli = (ids: string[]) => ids.filter((id) => id !== 'carte')
/** Quello che si legge nella pagina del piano, da oggi in poi. Le carte da ripassare ci sono sempre e qui non contano. */
const pagina = (p: Progress, day: string) => buildPlan(p, p.esame, day, elencoDiOggi(p, day)).map((d) => soli(d.tasks.map((t) => t.id)))

describe.each([
  ['calcolo', calcolo],
  ['algoritmi', asd],
])('piano di %s, un giorno dopo l’altro', (_, c) => {
  beforeAll(() => attiva(c))

  const CASI = [3, 6, 9, 14, 20, 30, 45].flatMap((giorni) => [[], [0, 6], [3]].map((liberi) => [giorni, liberi] as const))
  it.each(CASI)('in %i giorni con liberi %j la mattina si trova quello che si leggeva la sera', (giorni, liberi) => {
    let p = inizia(giorni, [...liberi])
    const promesso = pagina(p, OGGI)
    promesso.forEach((_, k) => {
      const day = addDays(OGGI, k)
      p = apri(p, day)
      expect(pagina(p, day), `mattina ${k}`).toEqual(promesso.slice(k))
      for (const id of p.piano.ids) {
        p = fai(p, id, day)
        expect(taskDone(p, id, day), id).toBe(true)
      }
      expect(pagina(p, day), `sera ${k}`).toEqual(promesso.slice(k))
    })
    const tutte = promesso.flat()
    expect(new Set(tutte).size).toBe(tutte.length)
    expect(tutte.filter((id) => id.startsWith('lezione:'))).toEqual(corso.chapters.map((x) => `lezione:${x.n}`))
  })

  it('a ogni spunta i giorni dopo restano fermi', () => {
    let p = apri(inizia(8), OGGI)
    const [, ...dopo] = pagina(p, OGGI)
    for (const id of p.piano.ids) {
      p = fai(p, id, OGGI)
      expect(pagina(p, OGGI).slice(1), id).toEqual(dopo)
    }
  })

  it('finito un capitolo tocca a quello dopo, anche cominciando da metà', () => {
    let p = inizia(20)
    for (const n of [1, 2, 3, 4]) for (const k of ['lezione', 'esercizi', 'domande', 'prova']) p = fai(p, `${k}:${n}`, addDays(OGGI, -1))
    const lezioni: string[] = []
    for (let k = 0; k < 20; k++) {
      const day = addDays(OGGI, k)
      p = apri(p, day)
      lezioni.push(...p.piano.ids.filter((id) => id.startsWith('lezione:')))
      for (const id of p.piano.ids) p = fai(p, id, day)
    }
    expect(lezioni).toEqual(corso.chapters.slice(4).map((x) => `lezione:${x.n}`))
  })

  it('un giorno saltato si recupera per primo e non si perde niente', () => {
    let p = apri(inizia(20), OGGI)
    const prima = pagina(p, OGGI)
    const domani = addDays(OGGI, 1)
    p = apri(p, domani)
    expect(soli(p.piano.ids).slice(0, prima[0].length)).toEqual(prima[0])
    expect(pagina(p, domani).flat().sort()).toEqual(prima.flat().sort())
  })

  it('quello che è fatto non torna da fare', () => {
    let p = apri(inizia(20), OGGI)
    for (const k of ['esercizi', 'domande']) p = fai(p, `${k}:5`, OGGI)
    // un mese dopo le stesse domande si sbagliano
    p = { ...p, carte: Object.fromEntries(Object.keys(p.carte).map((x) => [x, { b: 0, due: OGGI, t: OGGI }])) }
    const poi = addDays(OGGI, 3)
    expect(taskDone(p, 'esercizi:5', poi)).toBe(true)
    expect(pagina(apri(p, poi), poi).flat()).not.toContain('esercizi:5')
    expect(pagina(apri(p, poi), poi).flat()).not.toContain('domande:5')
  })

  it('le domande dentro la lezione non bastano per gli esercizi', () => {
    const p = { ...inizia(20), topics: { 'lezione:5': { tries: 6, correct: 6, streak: 6, last: 1 } }, today: { ...emptyProgress.today, day: OGGI, ch: { 5: 6 } } }
    expect(taskDone(p, 'esercizi:5', OGGI)).toBe(false)
    expect(segniNuovi(p)).toBeNull()
  })

  it('cambiando la data o i giorni liberi, quello che oggi è già fatto resta spuntato', () => {
    let p = apri(inizia(20), OGGI)
    const fatte = soli(p.piano.ids)
    for (const id of p.piano.ids) p = fai(p, id, OGGI)
    const cambi: Partial<Progress>[] = [
      { riposo: { g: [6], t: 2 }, piano: { ...p.piano, esame: '' } },
      { riposo: { g: [1], t: 2 }, piano: { ...p.piano, esame: '' } },
      { esame: addDays(OGGI, 12), esameT: alle9(OGGI) + 1 },
    ]
    for (const cambio of cambi) {
      const q = apri({ ...p, ...cambio }, OGGI)
      expect(soli(q.piano.ids).slice(0, fatte.length)).toEqual(fatte)
      const tutte = pagina(q, OGGI).flat()
      expect(new Set(tutte).size).toBe(tutte.length)
      for (const x of corso.chapters) expect(tutte).toContain(`lezione:${x.n}`)
    }
  })

  it('gli ultimi giorni liberi si usano solo se manca ancora qualcosa', () => {
    const p = inizia(7, [0, 6])
    const promesso = pagina(p, OGGI)
    expect(promesso.slice(5)).toEqual([[], []])
    const sabato = addDays(OGGI, 5)
    expect(elencoDiOggi(promesso.flat().reduce((q, id) => fai(q, id, OGGI), p), sabato)).toEqual([])
    expect(soli(elencoDiOggi(p, sabato)).length).toBeGreaterThan(0)
  })

  it('funziona anche con una data scelta prima che se ne salvasse il giorno', () => {
    let p: Progress = { ...inizia(16), esameT: 0 }
    const promesso = pagina(p, OGGI)
    for (let k = 0; k < 16; k++) {
      const day = addDays(OGGI, k)
      p = apri(p, day)
      expect(pagina(p, day)).toEqual(promesso.slice(k))
      for (const id of p.piano.ids) p = fai(p, id, day)
    }
  })
})

describe('elenco di oggi', () => {
  it('si fissa una volta al giorno, e di nuovo se cambia la data', () => {
    const p = apri(inizia(10), OGGI)
    expect(daFissare(inizia(10), OGGI)).toBe(true)
    expect(daFissare(p, OGGI)).toBe(false)
    expect(daFissare(p, addDays(OGGI, 1))).toBe(true)
    expect(daFissare({ ...p, esame: addDays(OGGI, 11) }, OGGI)).toBe(true)
  })
  it('senza esame, o con l’esame passato, non c’è niente da fissare', () => {
    expect(daFissare(emptyProgress, OGGI)).toBe(false)
    expect(daFissare(inizia(0), OGGI)).toBe(false)
    expect(daFissare(inizia(-3), OGGI)).toBe(false)
    expect(elencoDiOggi(emptyProgress, OGGI)).toEqual([])
  })
})
