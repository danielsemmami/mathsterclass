import { capitolo, corso, perCorso } from '../corsi/attivo'
import { readingMinutes } from '../lesson/tipi'
import { chapterMastery } from './mastery'
import { dayKey, readKey, type Progress } from './progress'
import { addDays, chiaveQ, daysBetween, dueCards } from './ripasso'
import { svolte } from '../scritto/esiti'
import { famiglia, piuUscite } from '../scritto/genera'
import type { Famiglia } from '../scritto/tipi'

/*
  Piano d'esame: quello che manca, diviso tra i giorni che restano. L'elenco di oggi si
  fissa alla prima apertura e resta quello fino a domani. I giorni dopo riprendono da dove
  finisce, così quello che la sera si legge per domani è quello che domani si trova.
  Un giorno saltato si ridistribuisce da solo.
*/
export type TaskKind = 'lezione' | 'esercizi' | 'domande' | 'prova' | 'scritto' | 'carte' | 'simulazione'
export interface Task {
  id: string
  kind: TaskKind
  ch?: number
  text: string
  to: string
  min: number
}
export interface PlanDay {
  day: string
  tasks: Task[]
  min: number
}

/** Per studiare una lezione ci vuole più tempo che per leggerla di fila. */
const minuti = perCorso((c) => Object.fromEntries(Object.values(c.lessons).map((l) => [l.n, readingMinutes(l) * 1.4])) as Record<number, number>)
/** I minuti che mancano a una lezione, tutti se è già stata letta. */
function minutiLezione(p: Progress, ch: number): number {
  const { sections } = corso.lessons[ch]
  const manca = sections.filter((_, i) => !p.lette[readKey(ch, i)]).length || sections.length
  return Math.max(4, Math.round((minuti()[ch] * manca) / sections.length))
}
const lesson = (p: Progress, ch: number): Task => ({ id: `lezione:${ch}`, kind: 'lezione', ch, text: capitolo(ch).title, to: `/studia/${ch}`, min: minutiLezione(p, ch) })
const drills = (ch: number): Task => ({ id: `esercizi:${ch}`, kind: 'esercizi', ch, text: `Tre esercizi giusti di ${capitolo(ch).short}`, to: `/esercizi?cap=${ch}`, min: 12 })
/** Solo nei corsi che hanno una raccolta di domande d'esame. */
export const DOMANDE_PIANO = 12
const quante = (ch: number) => corso.quesiti.filter((q) => q.ch === ch).length
const domande = (ch: number): Task => ({ id: `domande:${ch}`, kind: 'domande', ch, text: `${Math.min(DOMANDE_PIANO, quante(ch))} domande d’esame di ${capitolo(ch).short}`, to: `/domande?cap=${ch}&via=1`, min: 14 })
const saputeDi = (p: Progress, ch: number) => corso.quesiti.filter((q) => q.ch === ch && (p.carte[chiaveQ(q.id)]?.b ?? 0) > 0).length
const prova = (ch: number): Task => ({ id: `prova:${ch}`, kind: 'prova', ch, text: `Prova di ${capitolo(ch).short}`, to: `/libretto/${ch}`, min: 15 })
/** Solo nei corsi con un compito scritto. */
const scritto = (f: Famiglia): Task => ({ id: `scritto:${f.id}`, kind: 'scritto', ch: f.cap[0], text: `Esercizio d’esame, ${f.nome[0].toLowerCase()}${f.nome.slice(1)}`, to: `/scritto/${f.id}`, min: 20 })
const cards = (n: number, later = false): Task => ({ id: 'carte', kind: 'carte', text: later ? 'Carte da ripassare' : n ? `Ripassa ${n} ${n === 1 ? 'carta' : 'carte'}` : 'Qualche carta nuova', to: '/carte?oggi=1', min: Math.max(5, Math.round(n / 2)) })
const mock = (k: number): Task => ({ id: `simulazione:${k}`, kind: 'simulazione', text: 'Prova d’esame', to: '/esame', min: (corso.scritto ?? corso.esame).minuti + 5 })

/** Ricostruisce un'attività dal suo id, per l'elenco fissato stamattina. */
export function taskById(p: Progress, id: string, day = dayKey()): Task {
  const [k, x] = id.split(':')
  const n = Number(x)
  if (k === 'lezione') return lesson(p, n)
  if (k === 'esercizi') return drills(n)
  if (k === 'domande') return domande(n)
  if (k === 'prova') return prova(n)
  if (k === 'simulazione') return mock(n)
  const f = k === 'scritto' && corso.scritto ? famiglia(corso.scritto, x) : undefined
  if (f) return scritto(f)
  return cards(dueCards(p, day).length)
}

/** Gli esercizi giusti di un capitolo, sommando tutti i giorni. Le domande dentro le lezioni e i giochi stanno per conto loro. */
const giusti = (p: Progress, ch: number) => corso.generators.reduce((s, g) => s + (g.chapter === ch ? (p.topics[g.id]?.correct ?? 0) : 0), 0)
/** Il segno che resta quando un'attività è finita. */
const segno = (id: string) => `piano:${id}`

export function taskDone(p: Progress, id: string, day = dayKey()): boolean {
  if (p.flags[segno(id)]) return true
  const [k, x] = id.split(':')
  const n = Number(x)
  if (k === 'lezione') return corso.lessons[n].sections.every((_, i) => p.lette[readKey(n, i)])
  if (k === 'esercizi') return giusti(p, n) >= 3 || chapterMastery(p, n).m >= 60
  if (k === 'domande') return saputeDi(p, n) >= Math.min(DOMANDE_PIANO, quante(n))
  if (k === 'prova') return (p.libretto[n]?.v ?? 0) >= 18
  if (k === 'simulazione') return p.exams.some((e) => dayKey(new Date(e.date)) === day)
  if (k === 'scritto') {
    const f = corso.scritto && famiglia(corso.scritto, x)
    return !f || svolte(p, f) > 0
  }
  return p.today.day === day && (p.today.games.carta ?? 0) >= 3 && dueCards(p, day).length === 0
}

/**
 * I segni ancora da salvare. Una domanda saputa si può sbagliare un mese dopo e la padronanza può scendere,
 * ma ciò che nel piano è già stato fatto non deve tornare da fare.
 */
export function segniNuovi(p: Progress): Record<string, number> | null {
  const ids = corso.chapters.flatMap((c) => [`esercizi:${c.n}`, ...(quante(c.n) ? [`domande:${c.n}`] : [])]).filter((id) => !p.flags[segno(id)] && taskDone(p, id))
  return ids.length ? Object.fromEntries(ids.map((id) => [segno(id), 1])) : null
}

/** Ciò che resta da fare per capitolo, in ordine di programma. Degli esercizi d'esame si tengono gli argomenti usciti più spesso, al massimo `quanti`. */
function backlog(p: Progress, quanti: number): Task[] {
  const esami = corso.scritto ? piuUscite(corso.scritto, quanti).filter((f) => !taskDone(p, `scritto:${f.id}`)) : []
  return corso.chapters.flatMap((c) => [
    ...[lesson(p, c.n), drills(c.n), ...(quante(c.n) ? [domande(c.n)] : []), prova(c.n)].filter((t) => !taskDone(p, t.id)),
    // un esercizio d'esame arriva quando si è visto tutto quello che serve
    ...esami.filter((f) => Math.max(...f.cap) === c.n).map(scritto),
  ])
}

const somma = (ts: Task[]) => ts.reduce((s, t) => s + t.min, 0)
/** Minuti in un giorno di studio, senza contare quelli liberi. */
export function minutiAlGiorno(piano: PlanDay[]): number {
  const pieni = piano.filter((d) => d.min > 0)
  return pieni.length ? Math.round(pieni.reduce((s, d) => s + d.min, 0) / pieni.length) : 0
}
/** Oltre questi minuti al giorno non si arriva in fondo, e qualcosa va tolto. */
const TROPPI = 200

const siStudia = (p: Progress, day: string) => !p.riposo.g.includes(new Date(`${day}T12:00:00`).getDay())
const giorniTra = (da: string, a: string) => Array.from({ length: Math.max(0, daysBetween(da, a)) }, (_, i) => addDays(da, i))

/** Quando è cominciato il piano, cioè il giorno in cui si è scelta la data. Una data solo provata comincia oggi. */
function inizio(p: Progress, exam: string, oggi: string): string {
  if (exam !== p.esame) return oggi
  const scelta = dayKey(new Date(p.esameT))
  const lontano = addDays(exam, -200) // più indietro non cambia niente
  const da = scelta > lontano ? scelta : lontano
  return da < oggi ? da : oggi
}

/**
 * Divide quello che manca tra i giorni da `da` alla vigilia dell'esame. `gia` sono le attività che stanno
 * nell'elenco di oggi, `fatte` quelle finite prima di rifarlo.
 */
function dividi(p: Progress, exam: string, oggi: string, da: string, gia: string[] = [], fatte: Task[] = []): PlanDay[] {
  if (!exam || daysBetween(da, exam) <= 0) return []
  const days: PlanDay[] = giorniTra(da, exam).map((day) => ({ day, tasks: [], min: 0 }))

  // la forma del piano dipende da quanto è lungo in tutto. Se dipendesse dai giorni che restano,
  // le prove già annunciate sparirebbero strada facendo
  const intero = giorniTra(inizio(p, exam, oggi), exam)
  const diStudio = intero.filter((d) => siStudia(p, d)).length
  const durata = diStudio || intero.length
  // i giorni liberi restano vuoti, a meno che non lo siano tutti
  const utili = diStudio ? days.filter((d) => siStudia(p, d.day)) : days

  // le simulazioni stanno in fondo, a giorni alterni
  const sims = durata >= 21 ? 4 : durata >= 10 ? 3 : durata >= 5 ? 2 : durata >= 2 ? 1 : 0
  for (let k = 0; k < sims; k++) {
    const d = utili[utili.length - 2 - k * (durata >= 10 ? 2 : 1)]
    if (d && !(d === days[0] && fatte.some((t) => t.kind === 'simulazione'))) d.tasks.push(mock(sims - k))
  }
  const prove = utili.reduce((s, d) => s + somma(d.tasks), 0)

  const manca = (quanti: number) => backlog(p, quanti).filter((t) => !gia.includes(t.id))
  const ciSta = (l: Task[], giorni: number) => somma(l) + prove <= TROPPI * giorni
  // con pochi giorni, o rimanendo indietro, gli esercizi d'esame diventano meno
  const tagli = [Infinity, 12, 4].slice(intero.length >= 14 ? 0 : intero.length >= 5 ? 1 : 2)
  const list = manca(tagli.find((q) => ciSta(manca(q), utili.length)) ?? 4)
  // se restano solo giorni liberi e c'è ancora da fare, si usano quelli
  const attivi = utili.length || !list.length ? utili : days
  const n = attivi.length
  // l'ultimo giorno resta leggero, a meno che negli altri non ci sia già troppo
  const leggero = durata > 3 && n > 1 && ciSta(list, n - 1)
  const study = attivi.slice(0, leggero ? n - 1 : n)

  days[0].tasks.unshift(...fatte)
  let left = somma(list) + study.reduce((s, d) => s + somma(d.tasks), 0)
  let i = 0
  study.forEach((d, k) => {
    // quota del giorno: quello che resta diviso i giorni che restano
    const quota = left / (study.length - k)
    const nuove: Task[] = []
    let m = somma(d.tasks)
    while (i < list.length && (m + list[i].min / 2 <= quota || k === study.length - 1)) {
      nuove.push(list[i])
      m += list[i].min
      i++
    }
    d.tasks.splice(d === days[0] ? fatte.length : 0, 0, ...nuove)
    left -= m
  })
  for (const d of attivi) {
    const primo = d.day === oggi
    const scadute = primo ? dueCards(p, oggi).length : 0
    if (!primo || scadute > 0 || Object.keys(p.carte).length > 0 || Object.keys(p.lette).length > 0) d.tasks.unshift(cards(scadute, !primo))
  }
  for (const d of days) d.min = somma(d.tasks)
  return days
}

/** Il piano da oggi alla vigilia. Con `ids`, l'elenco fissato per oggi, il primo giorno è quello e gli altri riprendono da lì. */
export function buildPlan(p: Progress, exam: string, today = dayKey(), ids?: string[]): PlanDay[] {
  if (!ids) return dividi(p, exam, today, today)
  if (!exam || daysBetween(today, exam) <= 0) return []
  const tasks = ids.map((id) => taskById(p, id, today))
  return [{ day: today, tasks, min: somma(tasks) }, ...dividi(p, exam, today, addDays(today, 1), ids)]
}

/** Vero se l'elenco di oggi manca, oppure se sono cambiati la data o i giorni liberi. */
export const daFissare = (p: Progress, day = dayKey()) => daysBetween(day, p.esame) > 0 && (p.piano.day !== day || p.piano.esame !== p.esame)

/** L'elenco di oggi. Se si rifà a giornata cominciata, ciò che è già fatto resta spuntato e conta nella quota. */
export function elencoDiOggi(p: Progress, day = dayKey()): string[] {
  const suoi = p.piano.day === day ? p.piano.ids : []
  if (!daFissare(p, day)) return suoi
  const fatte = suoi.filter((id) => id !== 'carte' && taskDone(p, id, day)).map((id) => taskById(p, id, day))
  return dividi(p, p.esame, day, day, [], fatte)[0].tasks.map((t) => t.id)
}
