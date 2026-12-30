import { ConNome } from '../../../components/Tex'
import { Check, X as Croce } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { Colorato } from '../../../components/Codice'
import { M } from '../../../components/Tex'
import { inline } from '../../../components/Md'
import { Fig, Pick, Slide } from '../../../lesson/kit'
import { makeRng } from '../../../lib/rng'
import { Curva, num, numTex, Piano } from '../../../viz/Piano'
import { Immagine } from '../componenti/Immagine'
import { convolvi, gaussiano } from '../num/immagini'
import { mat, normaFro, svd, tr, type Mat } from '../num/matrici'
import { QUADRI, quadro } from '../num/quadri'

/* ------------------------------------------------- i numeri dietro ai pixel */
const OP: { id: string; label: string; f: (v: number) => number; fa: string }[] = [
  { id: 'id', label: 'Nessuna', f: (v) => v, fa: 'Per ora ogni pixel tiene il suo numero. Scegli un’operazione per cambiarli tutti insieme.' },
  { id: 'q', label: '$x^2$', f: (v) => v * v, fa: 'Il quadrato di un numero fra 0 e 1 è più piccolo del numero, quindi l’immagine si scurisce. Nero e bianco restano fermi.' },
  { id: 'r', label: '$\\sqrt{x}$', f: Math.sqrt, fa: 'La radice di un numero fra 0 e 1 è più grande del numero, quindi l’immagine si schiarisce. Nero e bianco restano fermi.' },
  { id: 'n', label: '$1 - x$', f: (v) => 1 - v, fa: 'Il chiaro diventa scuro e lo scuro diventa chiaro, come nel negativo di una foto.' },
  { id: 's', label: 'Sigmoide', f: (v) => 1 / (1 + Math.exp(-40 * (v - 0.5))), fa: 'Sotto 0.5 si va verso il nero, sopra 0.5 verso il bianco. Resta quasi solo bianco e nero.' },
]
const grigio = (v: number) => ({ background: `rgb(${Math.round(v * 255)} ${Math.round(v * 255)} ${Math.round(v * 255)})`, color: v > 0.458 ? '#000' : '#fff' })
export function PixelNumeri() {
  const [id, setId] = useState('fiore')
  const [op, setOp] = useState('id')
  const [c, setC] = useState<[number, number]>([20, 30])
  const [quanti, setQuanti] = useState<'uno' | 'tutti'>('uno')
  const [cambiati, setCambiati] = useState<Record<string, number>>({})
  const n = 48
  const A = useMemo(() => quadro(id, n, n).map((r, i) => r.map((v, j) => cambiati[`${i},${j}`] ?? v)), [id, cambiati])
  const o = OP.find((x) => x.id === op)!
  const B = useMemo(() => A.map((r) => r.map(o.f)), [A, o])
  const [i0, j0] = [Math.max(0, Math.min(n - 5, c[0] - 2)), Math.max(0, Math.min(n - 5, c[1] - 2))]
  const [prima, dopo] = [A[c[0]][c[1]], B[c[0]][c[1]]]
  const colora = (v: number) => {
    const nuovi = { ...cambiati }
    if (quanti === 'uno') nuovi[`${c[0]},${c[1]}`] = v
    else for (let k = 0; k < 25; k++) nuovi[`${i0 + Math.floor(k / 5)},${j0 + (k % 5)}`] = v
    setCambiati(nuovi)
  }
  return (
    <Fig title="Una griglia di numeri" hint="Tocca un punto della foto. Il quadrato rosso si sposta lì e accanto leggi i 25 numeri che ci sono sotto, da 0 per il nero a 1 per il bianco. Poi cambiali con il cursore e guarda la foto." say={o.fa}>
      <div className="flex flex-wrap gap-x-5 gap-y-3">
        <Pick label="Immagine" value={id} onChange={(v) => { setId(v); setCambiati({}) }} options={QUADRI.map((q) => ({ id: q.id, label: q.nome }))} />
      </div>
      <div className="mt-4 grid items-center gap-6 sm:grid-cols-2">
        <div className="relative cursor-crosshair touch-manipulation" onClick={(e) => { const b = e.currentTarget.getBoundingClientRect(); setC([Math.max(0, Math.min(n - 1, Math.floor(((e.clientY - b.top) / b.height) * n))), Math.max(0, Math.min(n - 1, Math.floor(((e.clientX - b.left) / b.width) * n)))]) }}>
          <Immagine A={B} nome="Immagine in scala di grigi" />
          <span aria-hidden className="pointer-events-none absolute border-[2.5px] border-(--color-segno)" style={{ left: `${(j0 / n) * 100}%`, top: `${(i0 / n) * 100}%`, width: `${(5 / n) * 100}%`, height: `${(5 / n) * 100}%` }} />
        </div>
        <div className="grid grid-cols-5 gap-1">
          {Array.from({ length: 25 }, (_, k) => {
            const [i, j] = [i0 + Math.floor(k / 5), j0 + (k % 5)]
            const v = B[i][j]
            return <button key={k} type="button" onClick={() => setC([i, j])} aria-pressed={i === c[0] && j === c[1]} aria-label={`Pixel riga ${i} colonna ${j}, ${v.toFixed(2)}`} className={`grid aspect-square place-items-center rounded-md text-[15px] font-semibold tabular-nums ${i === c[0] && j === c[1] ? 'outline-[3px] outline-offset-1 outline-(--color-segno)' : ''}`} style={grigio(v)}>{v.toFixed(2)}</button>
          })}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-3 border-t border-line pt-4">
        <div className="min-w-[220px] flex-1"><Slide label={`nuovo valore di ~img[${c[0]}, ${c[1]}]~`} value={Math.round(prima * 100) / 100} min={0} max={1} step={0.01} onChange={colora} show={prima.toFixed(2)} /></div>
        <Pick label="Quanti pixel cambiare" value={quanti} onChange={setQuanti} options={[{ id: 'uno', label: 'Un pixel' }, { id: 'tutti', label: 'Tutti e 25' }]} />
        <button type="button" className="btn" disabled={!Object.keys(cambiati).length} onClick={() => setCambiati({})}>Rimetti la foto</button>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-4">
        <Pick label="Operazione su ogni pixel" value={op} onChange={setOp} options={OP} />
        <p className="flex items-center gap-2.5 text-[16px]">
          <span className="grid h-12 w-14 place-items-center rounded-md border border-line font-semibold tabular-nums" style={grigio(prima)}>{prima.toFixed(2)}</span>
          diventa
          <span className="grid h-12 w-14 place-items-center rounded-md border border-line font-semibold tabular-nums" style={grigio(dopo)}>{dopo.toFixed(2)}</span>
        </p>
      </div>
    </Fig>
  )
}

/* ------------------------------------------------- un pixel alla volta */
export const NUCLEI: { id: string; nome: string; K: Mat; den?: number; nota: string }[] = [
  { id: 'media', nome: 'Media', K: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], den: 9, nota: 'Ogni pixel diventa la media dei nove vicini. I pesi sommano a 1, quindi le zone uniformi non cambiano.' },
  { id: 'gauss', nome: 'Gaussiano', K: [[1, 2, 1], [2, 4, 2], [1, 2, 1]], den: 16, nota: 'Una media in cui il centro conta di più. I pesi sommano a 1.' },
  { id: 'nitido', nome: 'Nitidezza', K: [[0, -1, 0], [-1, 5, -1], [0, -1, 0]], nota: 'Esagera la differenza fra un pixel e i suoi vicini. I pesi sommano a 1.' },
  { id: 'lap', nome: 'Laplaciano', K: [[0, 1, 0], [1, -4, 1], [0, 1, 0]], nota: 'Vale zero dove l’immagine è uniforme. I pesi sommano a 0.' },
  { id: 'sx', nome: 'Sobel orizzontale', K: [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]], den: 8, nota: 'Misura quanto cambia l’immagine andando verso destra, quindi accende i bordi verticali.' },
  { id: 'sy', nome: 'Sobel verticale', K: [[-1, -2, -1], [0, 0, 0], [1, 2, 1]], den: 8, nota: 'Misura quanto cambia andando verso il basso, quindi accende i bordi orizzontali.' },
]
const AA: Mat = [[4, -1, -3, -2, 0], [-3, 5, -4, 6, 1], [2, -5, 1, -3, 2], [-1, 2, -2, 4, 0]]
const PICCOLI = [
  { id: 'croce', nome: 'Media dei quattro vicini', K: [[0, 1, 0], [1, 0, 1], [0, 1, 0]], den: 4 },
  { id: 'media', nome: 'Media dei nove', K: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], den: 9 },
  { id: 'sobel', nome: 'Sobel', K: [[-1, -2, -1], [0, 0, 0], [1, 2, 1]], den: 1 },
]
export function FiltroPixel() {
  const [k, setK] = useState('sobel')
  const [c, setC] = useState<[number, number]>([1, 2])
  const [gira, setGira] = useState<'no' | 'si'>('no')
  const s = PICCOLI.find((x) => x.id === k)!
  const K = gira === 'si' ? s.K.slice().reverse().map((r) => r.slice().reverse()) : s.K
  const [i, j] = c
  const prod = K.map((r, a) => r.map((v, b) => v * AA[i - 1 + a][j - 1 + b]))
  const som = prod.flat().reduce((a, b) => a + b, 0)
  const dentro = (a: number, b: number) => Math.abs(a - i) <= 1 && Math.abs(b - j) <= 1
  const simm = JSON.stringify(s.K) === JSON.stringify(s.K.slice().reverse().map((r) => r.slice().reverse()))
  const cella = 'grid h-11 w-11 place-items-center rounded-md text-[16px] font-semibold tabular-nums sm:h-12 sm:w-12'
  return (
    <Fig title="Il nucleo su un pixel solo" hint="Scegli un pixel interno. Si moltiplicano le caselle che si corrispondono e si sommano i nove prodotti." say={`$${s.den > 1 ? `\\dfrac{${num(som)}}{${s.den}} = ${numTex(som / s.den, 3)}` : num(som)}$ va nella riga ${i + 1} e colonna ${j + 1} contando da 1, che in Python è ~A[${i}, ${j}]~. **Tutti gli altri elementi restano com’erano**. ${simm ? 'Il nucleo è simmetrico, girarlo non cambia niente.' : gira === 'si' ? 'Con il nucleo girato di 180° è la convoluzione vera e propria.' : 'Con il nucleo com’è si chiama correlazione. Girandolo il segno si inverte.'}`}>
      <div className="flex flex-wrap gap-x-5 gap-y-3">
        <Pick label="Nucleo" value={k} onChange={setK} options={PICCOLI.map((x) => ({ id: x.id, label: x.nome }))} />
        <Pick label="Verso del nucleo" value={gira} onChange={setGira} options={[{ id: 'no', label: 'Correlazione' }, { id: 'si', label: 'Convoluzione' }]} />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-5">
        <div className="grid grid-cols-5 gap-1" role="group" aria-label="Matrice A">
          {AA.map((r, a) => r.map((v, b) => {
            const int = a > 0 && a < 3 && b > 0 && b < 4
            return <button key={`${a}${b}`} type="button" disabled={!int} onClick={() => setC([a, b])} aria-label={`Elemento riga ${a + 1} colonna ${b + 1}, vale ${v}`} className={`${cella} ${a === i && b === j ? 'bg-(--color-segno) text-white' : dentro(a, b) ? 'bg-(--t-rosa)' : 'bg-paper-deep'} ${int ? 'cursor-pointer' : ''}`}>{num(v)}</button>
          }))}
        </div>
        <div className="flex items-center gap-3">
          {s.den > 1 && <M>{`\\tfrac{1}{${s.den}}`}</M>}
          <div className="grid grid-cols-3 gap-1" aria-label="Nucleo">{K.flat().map((v, a) => <span key={a} className={`${cella} bg-(--t-teal)`}>{num(v)}</span>)}</div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[20px]" aria-hidden>=</span>
          <div className="grid grid-cols-3 gap-1" aria-label="Prodotti">{prod.flat().map((v, a) => <span key={a} className={`${cella} bg-yellow-soft`}>{num(v)}</span>)}</div>
        </div>
      </div>
    </Fig>
  )
}

/* ------------------------------------------------- filtri sull'immagine intera */
export function Filtri() {
  const [id, setId] = useState('fiore')
  const [k, setK] = useState('media')
  const [volte, setVolte] = useState(1)
  const s = NUCLEI.find((x) => x.id === k)!
  const A = useMemo(() => quadro(id, 96, 96), [id])
  const sfoca = k === 'media' || k === 'gauss'
  const B = useMemo(() => {
    const K = s.K.map((r) => r.map((v) => v / (s.den ?? 1)))
    let X = A
    for (let i = 0; i < (sfoca ? volte : 1); i++) X = convolvi(X, K, 'replica', false)
    return X
  }, [A, s, volte, sfoca])
  const segno = k === 'lap' || k === 'sx' || k === 'sy'
  const max = segno ? Math.max(0.05, ...B.map((r) => Math.max(...r.map(Math.abs)))) * 0.75 : 1
  return (
    <Fig title="Lo stesso nucleo su tutti i pixel" hint="Scegli un nucleo e confronta. Nei filtri con somma zero il grigio medio vuol dire zero." say={s.nota}>
      <Pick label="Nucleo" value={k} onChange={setK} options={NUCLEI.map((x) => ({ id: x.id, label: x.nome }))} />
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-5">
        <Immagine A={A} nome="Immagine originale" />
        <div className="order-last col-span-2 justify-self-center text-[17px] sm:order-none sm:col-span-1"><M>{`${(s.den ?? 1) > 1 ? `\\tfrac{1}{${s.den}}` : ''}\\begin{pmatrix} ${s.K.map((r) => r.join(' & ')).join(' \\\\ ')} \\end{pmatrix}`}</M></div>
        <Immagine A={B} segno={segno} max={max} nome="Immagine filtrata" />
      </div>
      <div className="mt-4 flex flex-wrap items-end gap-x-6 gap-y-3">
        <Pick label="Immagine" value={id} onChange={setId} options={QUADRI.map((q) => ({ id: q.id, label: q.nome }))} />
        {sfoca && <div className="max-w-xs flex-1"><Slide label="quante volte di fila" value={volte} min={1} max={12} onChange={setVolte} /></div>}
      </div>
    </Fig>
  )
}

/* ------------------------------------------------- cinque pixel, dalla scena alla foto */
const RUMORE5 = [0.02, -0.01, 0.03, 0, 0.01]
export function CinquePixel() {
  const [x, setX] = useState([0, 0, 1, 0, 0])
  const [c, setC] = useState(2)
  const [forza, setForza] = useState(1)
  const vicini = [x[c - 1] ?? 0, x[c], x[c + 1] ?? 0]
  const S = x.map((v, i) => ((x[i - 1] ?? 0) + v + (x[i + 1] ?? 0)) / 3)
  const D = RUMORE5.map((v) => v * forza)
  const Y = S.map((v, i) => v + D[i])
  const lim = (v: number) => Math.max(0, Math.min(1, v))
  const cella = 'grid h-12 min-w-0 place-items-center rounded-md border-[1.5px] text-[16px] font-semibold tabular-nums'
  const scelto = (i: number) => (i === c ? 'outline-[3px] outline-offset-1 outline-(--color-segno)' : '')
  const riga = (tex: string, testo: string, celle: ReactNode) => (
    <div className="grid items-center gap-x-5 gap-y-1.5 sm:grid-cols-[190px_minmax(0,340px)]">
      <p className="text-[15.5px] leading-snug"><span className="mr-2 text-[17px]"><M>{tex}</M></span>{testo}</p>
      <div className="grid max-w-[340px] grid-cols-5 gap-1.5">{celle}</div>
    </div>
  )
  return (
    <Fig
      title="Dalla scena alla foto, su cinque pixel"
      hint="Nella prima riga accendi e spegni i pixel veri. Nelle altre tocca un pixel per vedere da dove viene il suo numero."
      say={`Pixel numero ${c + 1}. La media di ${vicini.join(', ')} fa $${numTex(S[c], 2)}$. ${D[c] === 0 ? 'Qui il rumore è zero, quindi' : `Con il rumore $${numTex(D[c], 2)}$`} nella foto vale $${numTex(Y[c], 2)}$.`}
    >
      <div className="grid gap-4">
        {riga('x_{true}', 'l’immagine vera', x.map((v, i) => (
          <button key={i} type="button" onClick={() => { setX(x.map((w, j) => (j === i ? 1 - w : w))); setC(i) }} aria-pressed={v === 1} aria-label={`Pixel vero ${i + 1}, ${v ? 'bianco' : 'nero'}`} className={`${cella} ${Math.abs(i - c) <= 1 ? 'border-(--color-segno)' : 'border-line'}`} style={grigio(v)}>{v}</button>
        )))}
        {riga('Kx_{true}', 'sfocata, media di tre', S.map((v, i) => (
          <button key={i} type="button" onClick={() => setC(i)} aria-pressed={i === c} aria-label={`Pixel sfocato ${i + 1}, ${v.toFixed(2)}`} className={`${cella} border-line ${scelto(i)}`} style={grigio(v)}>{num(v, 2)}</button>
        )))}
        {riga('\\delta', 'il rumore', D.map((v, i) => (
          <button key={i} type="button" onClick={() => setC(i)} aria-pressed={i === c} aria-label={`Rumore sul pixel ${i + 1}, ${v.toFixed(2)}`} className={`${cella} border-line bg-paper-deep ${scelto(i)}`}>{num(v, 2)}</button>
        )))}
        {riga('y^\\delta', 'la foto che hai', Y.map((v, i) => (
          <button key={i} type="button" onClick={() => setC(i)} aria-pressed={i === c} aria-label={`Pixel della foto ${i + 1}, ${v.toFixed(2)}`} className={`${cella} border-line ${scelto(i)}`} style={grigio(lim(v))}>{num(v, 2)}</button>
        )))}
      </div>
      <div className="mt-4 max-w-sm"><Slide label="quanto rumore" value={forza} min={0} max={10} onChange={setForza} show={forza === 0 ? 'niente' : `× ${forza}`} /></div>
    </Fig>
  )
}

/* ------------------------------------------------- che cosa mostra imshow */
type Rgb = [number, number, number]
const VIRIDIS: Rgb[] = [[68, 1, 84], [71, 45, 123], [59, 82, 139], [44, 114, 142], [33, 145, 140], [40, 174, 128], [94, 201, 98], [173, 220, 48], [253, 231, 37]]
const viridis = (v: number): Rgb => {
  const t = v * (VIRIDIS.length - 1)
  const i = Math.min(VIRIDIS.length - 2, Math.floor(t))
  return VIRIDIS[i].map((a, k) => Math.round(a + (t - i) * (VIRIDIS[i + 1][k] - a))) as Rgb
}
const grigi = (v: number): Rgb => { const g = Math.round(v * 255); return [g, g, g] }
const grigiAlContrario = (v: number): Rgb => grigi(1 - v)
const VISTE: { id: string; label: string; codice: string; mappa: (v: number) => Rgb; fissi?: boolean; soglia?: boolean }[] = [
  { id: 'niente', label: 'senza cmap', codice: 'plt.imshow(img)', mappa: viridis },
  { id: 'gray', label: "cmap='gray'", codice: "plt.imshow(img, cmap='gray')", mappa: grigi },
  { id: 'fissi', label: 'con vmin e vmax', codice: "plt.imshow(img, cmap='gray', vmin=0, vmax=1)", mappa: grigi, fissi: true },
  { id: 'contrario', label: "cmap='gray_r'", codice: "plt.imshow(img, cmap='gray_r')", mappa: grigiAlContrario },
  { id: 'bn', label: 'bianco e nero', codice: "plt.imshow(img > 0.5, cmap='gray')", mappa: grigi, soglia: true },
]
export function MostraImmagine() {
  const [q, setQ] = useState('niente')
  const [foto, setFoto] = useState<'piena' | 'piatta'>('piena')
  const s = VISTE.find((x) => x.id === q)!
  const A = useMemo(() => {
    const f = quadro('fiore', 96, 96)
    const piatti = f.flat()
    const [a, b] = [Math.min(...piatti), Math.max(...piatti)]
    return f.map((r) => r.map((v) => { const t = (v - a) / (b - a); return foto === 'piena' ? t : 0.4 + 0.2 * t }))
  }, [foto])
  const [min, max] = foto === 'piena' ? [0, 1] : [0.4, 0.6]
  const [da, fino] = s.soglia || s.fissi ? [0, 1] : [min, max]
  const B = useMemo(() => A.map((r) => r.map((v) => (s.soglia ? (v > 0.5 ? 1 : 0) : (v - da) / (fino - da)))), [A, s, da, fino])
  const scala = Array.from({ length: 9 }, (_, k) => `rgb(${s.mappa(k / 8).join(' ')})`).join(', ')
  const dice = {
    niente: 'I numeri sono quelli giusti, i colori no. Senza ~cmap~ Matplotlib usa ~viridis~, dal viola per il valore più piccolo al giallo per il più grande.',
    gray: foto === 'piena' ? 'Il valore più piccolo è nero e il più grande è bianco. Prova con l’altra immagine.' : 'Questa immagine è quasi tutta dello stesso grigio, ma sembra piena di neri e di bianchi. Matplotlib ha usato $0.4$ come nero e $0.6$ come bianco.',
    fissi: foto === 'piena' ? 'Lo 0 è nero e l’1 è bianco, qualunque sia l’immagine.' : 'Ora si vede com’è davvero, un grigio quasi uniforme.',
    contrario: 'La ~_r~ in fondo al nome rovescia la tabella. Il valore più piccolo diventa bianco e il più grande nero.',
    bn: '~img > 0.5~ vale ~True~ nei pixel chiari e ~False~ in quelli scuri. Restano solo due colori.',
  }[q]
  return (
    <Fig title="Che cosa mostra imshow" hint="Scegli la riga di codice e guarda come cambia la stessa immagine." say={dice}>
      <div className="grid gap-3">
        <Pick label="Valori dell’immagine" value={foto} onChange={setFoto} options={[{ id: 'piena', label: 'valori da 0 a 1' }, { id: 'piatta', label: 'valori da 0.4 a 0.6' }]} />
        <Pick label="Come si mostra" value={q} onChange={setQ} options={VISTE} />
      </div>
      <code className="mt-4 block whitespace-pre-wrap rounded-md border border-line bg-paper px-3 py-2 font-code text-[15.5px]"><Colorato testo={s.codice} /></code>
      <div className="mx-auto mt-4 flex max-w-[380px] items-stretch gap-3">
        <div className="min-w-0 flex-1"><Immagine A={B} colori={s.mappa} nome="L’immagine come la disegna Matplotlib" /></div>
        <div className="flex w-14 shrink-0 gap-1.5" role="img" aria-label={`Scala dei colori da ${da} a ${fino}`}>
          <span className="w-5 rounded-sm border border-line" style={{ background: `linear-gradient(to top, ${scala})` }} />
          <span className="flex flex-col justify-between text-[15px] font-medium tabular-nums"><span>{num(fino, 1)}</span><span>{num(da, 1)}</span></span>
        </div>
      </div>
    </Fig>
  )
}

/* ------------------------------------------------- dove nasce il rumore */
export function ModelloImmagine() {
  const [s, setS] = useState(2)
  const [r, setR] = useState(0.08)
  const [q, setQ] = useState<'no' | 'a' | 'b' | 'c'>('no')
  const A = useMemo(() => quadro('lettera', 64, 64), [])
  const K = useMemo(() => gaussiano(2 * Math.ceil(2.5 * s) + 1, s), [s])
  const S = useMemo(() => convolvi(A, K, 'replica'), [A, K])
  const N = useMemo(() => { const g = makeRng(9); return A.map((x) => x.map(() => Math.sqrt(-2 * Math.log(1 - g.next())) * Math.cos(2 * Math.PI * g.next()))) }, [A])
  const Y = S.map((x, i) => x.map((v, j) => v + r * N[i][j]))
  return (
    <Fig title="Come nasce una foto rovinata" hint="Prima lo strumento sfoca, poi il sensore aggiunge il rumore. Quale formula descrive questo ordine?" say={q === 'no' ? 'Guarda i granelli dell’ultima immagine. Sono nitidi o sfocati?' : q === 'a' ? 'Giusto, $y^\\delta = Kx_{true} + \\delta$. Il rumore è nitido perché arriva dopo la sfocatura.' : 'Così anche il rumore passerebbe dalla sfocatura, e i granelli sarebbero sfumati.'}>
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {([['x_{true}', A, 'Immagine vera', 'la scena vera'], ['Kx_{true}', S, 'Immagine sfocata', 'sfocata'], ['y^\\delta', Y, 'Immagine sfocata con rumore', 'la foto che hai']] as const).map(([t, m, n, che]) => <div key={t}><Immagine A={m} nome={n} /><p className="mt-1.5 text-center text-[17px] leading-snug"><M>{t}</M><span className="block text-[14.5px] text-ink-soft">{che}</span></p></div>)}
      </div>
      <div className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        <Slide label="sfocatura $\sigma$" value={s} min={0.5} max={4} step={0.5} onChange={setS} show={s.toFixed(1)} />
        <Slide label="rumore" value={r} min={0} max={0.25} step={0.01} onChange={setR} show={r.toFixed(2)} />
      </div>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {([['a', 'y^\\delta = Kx_{true} + \\delta'], ['b', 'y^\\delta = K(x_{true} + \\delta)'], ['c', 'y^\\delta = Kx_{true} + K\\delta']] as const).map(([k, t]) => (
          <button key={k} type="button" onClick={() => setQ(k)} aria-pressed={q === k} className={`btn ${q === k ? (k === 'a' ? '!bg-(--t-verde)' : '!bg-(--t-rosa)') : ''}`}><ConNome s={`$${t}$`}><M>{t}</M></ConNome>{q === k && (k === 'a' ? <Check size={17} /> : <Croce size={17} />)}</button>
        ))}
      </div>
    </Fig>
  )
}

/* ------------------------------------------------- tornare indietro */
/** Sfocatura separabile: Y = B X Bᵀ, con B = U S Vᵀ una volta sola. */
export function sfoca1D(n: number, sigma: number): Mat {
  const B = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => Math.exp(-((i - j) ** 2) / (2 * sigma * sigma))))
  return B.map((r) => { const s = r.reduce((a, b) => a + b, 0); return r.map((v) => v / s) })
}
export function Ricostruzione() {
  const n = 64
  const [id, setId] = useState('lettera')
  const [e, setE] = useState(-5)
  const [rum, setRum] = useState(0.01)
  const sig = 2
  const X = useMemo(() => quadro(id, n, n), [id])
  const B = useMemo(() => sfoca1D(n, sig), [])
  const f = useMemo(() => svd(B), [B])
  const N = useMemo(() => { const g = makeRng(4); return X.map((x) => x.map(() => Math.sqrt(-2 * Math.log(1 - g.next())) * Math.cos(2 * Math.PI * g.next()))) }, [X])
  const Y = useMemo(() => { const P = mat(mat(B, X), tr(B)); return P.map((x, i) => x.map((v, j) => v + rum * N[i][j])) }, [B, X, N, rum])
  const G = useMemo(() => mat(mat(tr(f.U), Y), f.U), [f, Y])
  const R = useMemo(() => {
    const l = 10 ** e
    const Z = G.map((x, i) => x.map((v, j) => { const s = f.s[i] * f.s[j]; return e <= -14 ? (s > 1e-13 ? v / s : 0) : (v * s) / (s * s + l) }))
    return mat(mat(f.V, Z), tr(f.V))
  }, [G, f, e])
  const err = (M1: Mat) => normaFro(M1.map((x, i) => x.map((v, j) => v - X[i][j]))) / normaFro(X)
  const [ey, er] = [err(Y), err(R)]
  return (
    <Fig title="Rimettere a fuoco" hint="A sinistra la foto rovinata, a destra quella ricostruita. Muovi $\lambda$ finché l’immagine si riconosce." say={`Errore relativo della foto $${numTex(ey, 3)}$, della ricostruzione $${numTex(er, 3)}$. ${er > 1 ? 'Il rumore è stato diviso per valori singolari minuscoli ed è esploso.' : er < ey * 0.8 ? 'Meglio della foto di partenza.' : e > -1 ? 'Troppa regolarizzazione, l’immagine si scurisce e si appiattisce.' : 'Cerca ancora.'}`}>
      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        <div><Immagine A={Y} nome="Immagine sfocata con rumore" /><p className="mt-1.5 text-center text-[17px] leading-snug"><M>{'y^\\delta'}</M><span className="block text-[14.5px] text-ink-soft">la foto che hai</span></p></div>
        <div><Immagine A={R} nome="Immagine ricostruita" /><p className="mt-1.5 text-center text-[17px] leading-snug"><M>{'x'}</M><span className="block text-[14.5px] text-ink-soft">la soluzione di Tikhonov</span></p></div>
      </div>
      <div className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        <Slide label="$\lambda = 10^k$" value={e} min={-14} max={1} step={0.5} onChange={setE} show={e <= -14 ? 'λ = 0' : `k = ${num(e)}`} />
        <Slide label="rumore" value={rum} min={0} max={0.1} step={0.005} onChange={setRum} show={rum.toFixed(3)} />
      </div>
      <div className="mt-3"><Pick label="Immagine" value={id} onChange={setId} options={QUADRI.map((q) => ({ id: q.id, label: q.nome }))} /></div>
      <div className="mt-4">
        <p className="mb-1 text-[15.5px]">{inline('I valori singolari della sfocatura $K$, dal più grande. Quelli piccoli sono i dettagli fini.', '', false)}</p>
        <Piano x={[1, n]} y={[1e-10, 3]} logY forma={0.24} min={140} max={170} assi="bordo" etX="i" etY="\sigma_i" nome="Valori singolari della matrice di sfocatura in scala logaritmica">
          <Curva pts={f.s.map((v, i): [number, number] => [i + 1, Math.max(1e-11, v)])} colore="var(--serie-1)" />
          {e > -14 && <Curva pts={[[1, Math.sqrt(10 ** e)], [n, Math.sqrt(10 ** e)]]} colore="var(--serie-2)" tratti="6 5" />}
        </Piano>
      </div>
    </Fig>
  )
}
