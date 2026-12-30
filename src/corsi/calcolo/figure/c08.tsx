import { RotateCcw, Target } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { inline } from '../../../components/Md'
import { M } from '../../../components/Tex'
import { Fig, Slide } from '../../../lesson/kit'
import { Curva, Maniglia, Nota, num, numTex, Piano, Punto, Tratto, usePiano } from '../../../viz/Piano'
import { minimi, potenze } from '../num/modelli'
import { Barra } from './c03'

/** Il quadrato vero e proprio costruito sul residuo, con il lato in pixel. */
export function Quadrato({ x, y, z, colore }: { x: number; y: number; z: number; colore: string }) {
  const { X, Y } = usePiano()
  const l = Math.abs(Y(y) - Y(z))
  return <rect x={z > y ? X(x) - l : X(x)} y={Math.min(Y(y), Y(z))} width={l} height={l} fill={colore} fillOpacity="0.28" stroke={colore} strokeWidth="1.6" />
}

/* ------------------------------------------------- quadrati sui residui */
const QX = [1, 2.5, 4, 5.5, 7]
const QY = [2.2, 2.6, 4.6, 4.2, 6.1]
export function QuadratiResidui() {
  const [y, setY] = useState(QY)
  const [a, setA] = useState(1.5)
  const [b, setB] = useState(3.2)
  // la retta si regola tirando i due estremi
  const m = (b - a) / 8
  const f = (x: number) => a + m * x
  const S = (g: (x: number) => number) => QX.reduce((s, x, i) => s + (g(x) - y[i]) ** 2, 0)
  const c = useMemo(() => minimi(potenze(QX, 1), y)!, [y])
  const min = S((x) => c[0] + c[1] * x)
  const ora = S(f)
  const vinto = ora < min * 1.02 + 0.01
  return (
    <Fig title="Rendi piccoli i quadrati" hint="Tira i due estremi della retta. Ogni quadrato ha per lato un residuo. Puoi spostare anche i dati." say={vinto ? `Ci sei, l’area totale è $${numTex(ora, 2)}$ e il minimo possibile è $${numTex(min, 2)}$.` : `Area totale $${numTex(ora, 2)}$. ${ora < min * 1.5 ? 'Manca poco.' : 'Si può scendere ancora parecchio.'}`}>
      <Piano x={[0, 8]} y={[0, 8]} uguali forma={0.72} nome="Cinque punti, una retta e i quadrati costruiti sui residui">
        {QX.map((x, i) => <Quadrato key={x} x={x} y={y[i]} z={f(x)} colore={vinto ? 'var(--serie-5)' : 'var(--serie-2)'} />)}
        <Curva f={f} colore="var(--color-ink)" spesso={3} />
        {QX.map((x, i) => <Maniglia key={x} x={x} y={y[i]} r={6.5} asse="y" colore="var(--serie-1)" nome={`Dato ${i + 1}`} su={(_, v) => setY(y.map((t, j) => (j === i ? v : t)))} limiti={{ y: [0.3, 7.7] }} />)}
        <Maniglia x={0.12} y={a} asse="y" nome="Estremo sinistro della retta" su={(_, v) => setA(v)} limiti={{ y: [-1, 9] }} />
        <Maniglia x={7.88} y={f(7.88)} asse="y" nome="Estremo destro della retta" su={(_, v) => setB(a + ((v - a) * 8) / 7.88)} limiti={{ y: [-1, 9] }} />
      </Piano>
      <div className="mt-3 grid gap-2 text-[15.5px]">
        <Barra nome="la tua retta" v={ora} top={Math.max(12, min * 6)} colore="var(--serie-2)" />
        <Barra nome="la migliore" v={min} top={Math.max(12, min * 6)} colore="var(--serie-5)" />
      </div>
      <div className="mt-3 flex flex-wrap gap-2.5">
        <button type="button" onClick={() => { setA(c[0]); setB(c[0] + 8 * c[1]) }} className="btn btn-sm btn-yellow"><Target size={16} /> Mostra la migliore</button>
        <button type="button" onClick={() => { setY(QY); setA(1.5); setB(3.2) }} className="btn btn-sm"><RotateCcw size={15} /> Da capo</button>
      </div>
    </Fig>
  )
}

/* ------------------------------------------------- proiezione ortogonale */
export function Proiezione() {
  const a: [number, number] = [2, 1]
  const [b, setB] = useState<[number, number]>([2, 4])
  const [x, setX] = useState(0.6)
  const best = (a[0] * b[0] + a[1] * b[1]) / 5
  const p: [number, number] = [a[0] * x, a[1] * x]
  const r = [b[0] - p[0], b[1] - p[1]]
  const s = a[0] * r[0] + a[1] * r[1]
  const giusto = Math.abs(x - best) < 0.026
  const k = 0.35
  const u = [a[0] / Math.sqrt(5), a[1] / Math.sqrt(5)]
  const v = [r[0] / (Math.hypot(...r) || 1), r[1] / (Math.hypot(...r) || 1)]
  return (
    <Fig title="Il punto più vicino a b" hint="Tutti i vettori $Ax$ stanno sulla retta. Muovi $x$ e cerca quello più vicino a $b$." say={giusto ? `Il residuo è perpendicolare alla retta, $A^T r = 0$. Nessun altro punto è più vicino, quindi $x^* = ${numTex(best, 2)}$.` : `Il residuo è lungo $${numTex(Math.hypot(...r), 2)}$ e $A^T r = ${numTex(s, 2)}$. ${s > 0 ? 'È positivo, conviene andare avanti.' : 'È negativo, hai superato il punto giusto.'}`}>
      <Piano x={[-2, 6]} y={[-1, 5]} uguali forma={0.68} nome="Un vettore b, la retta immagine di A e il residuo">
        <Tratto da={[-10, -5]} a={[14, 7]} colore="var(--serie-1)" spesso={2.4} />
        <Nota x={5} y={2.5} lato="giu" dy={6} colore="var(--color-blue)">{'\\mathrm{Im}(A)'}</Nota>
        <Tratto da={p} a={b} colore="var(--serie-2)" spesso={3.4} freccia />
        <Tratto da={[0, 0]} a={p} colore="var(--serie-1)" spesso={3.6} freccia />
        <Tratto da={[0, 0]} a={b} colore="var(--color-ink)" spesso={3} freccia />
        {giusto && <Curva pts={[[p[0] - u[0] * k, p[1] - u[1] * k], [p[0] - u[0] * k + v[0] * k, p[1] - u[1] * k + v[1] * k], [p[0] + v[0] * k, p[1] + v[1] * k]]} colore="var(--color-ink)" spesso={2} />}
        <Nota x={(p[0] + b[0]) / 2} y={(p[1] + b[1]) / 2} lato="destra" dx={6} colore="var(--color-pink-deep)">{'r = b - Ax'}</Nota>
        <Maniglia x={b[0]} y={b[1]} nome="Vettore b" colore="var(--color-ink)" su={(q, w) => setB([q, w])} limiti={{ x: [-1.8, 5.8], y: [-0.8, 4.8] }} />
        <Maniglia x={p[0]} y={p[1]} nome="Posizione di Ax sulla retta" su={(q, w) => { const t = (a[0] * q + a[1] * w) / 5; setX(Math.abs(t - best) < 0.07 ? best : t) }} />
      </Piano>
      <div className="mt-3 max-w-md"><Slide label="$x$" value={Number(x.toFixed(2))} min={-1} max={3} step={0.02} onChange={(t) => setX(Math.abs(t - best) < 0.03 ? best : t)} /></div>
    </Fig>
  )
}

/* ------------------------------------------------- infinite soluzioni, una di norma minima */
export function NormaMinima() {
  // A = [[1, 2], [1, 2], [2, 4]] ha rango 1: le soluzioni stanno su una retta x1 + 2 x2 = c
  const c = 3
  const [t, setT] = useState(1.6)
  const n = [1 / Math.sqrt(5), 2 / Math.sqrt(5)]
  const d = [2 / Math.sqrt(5), -1 / Math.sqrt(5)]
  const m = c / Math.sqrt(5)
  const x: [number, number] = [n[0] * m + d[0] * t, n[1] * m + d[1] * t]
  const no = Math.hypot(...x)
  const qui = Math.abs(t) < 0.04
  return (
    <Fig title="Infinite soluzioni, una più corta di tutte" hint="$A$ ha due colonne proporzionali. Tutti i punti della retta danno lo stesso $Ax$ e lo stesso residuo. Cerca il più vicino all’origine." say={`$x = (${numTex(x[0], 2)},\\ ${numTex(x[1], 2)})^T$, residuo sempre uguale, norma $${numTex(no, 3)}$. ${qui ? 'È la soluzione di norma minima, $x^\\dagger = A^+b$.' : 'Ce n’è una più corta.'}`}>
      <Piano x={[-2.5, 4.5]} y={[-1.5, 3.5]} uguali forma={0.68} etX="x_1" etY="x_2" nome="La retta delle soluzioni e il cerchio di raggio uguale alla norma">
        <Curva pts={Array.from({ length: 121 }, (_, k): [number, number] => [no * Math.cos((k / 60) * Math.PI), no * Math.sin((k / 60) * Math.PI)])} colore="var(--serie-1)" spesso={1.8} riempi="var(--t-teal)" />
        <Tratto da={[n[0] * m + d[0] * 20, n[1] * m + d[1] * 20]} a={[n[0] * m - d[0] * 20, n[1] * m - d[1] * 20]} colore="var(--serie-2)" spesso={3} />
        <Tratto da={[0, 0]} a={[-d[0] * 1.3, -d[1] * 1.3]} colore="var(--color-lead)" spesso={2.4} freccia />
        <Nota x={-d[0] * 1.3} y={-d[1] * 1.3} lato="sinistra" colore="var(--color-lead)">{'\\ker A'}</Nota>
        <Tratto da={[0, 0]} a={x} freccia spesso={3.2} />
        <Maniglia x={x[0]} y={x[1]} nome="Soluzione scelta" su={(p, q) => { const s = (p - n[0] * m) * d[0] + (q - n[1] * m) * d[1]; setT(Math.abs(s) < 0.1 ? 0 : Math.max(-3, Math.min(3, s))) }} />
        {qui && <Punto x={x[0]} y={x[1]} r={4} colore="#fff" />}
      </Piano>
      <div className="mt-3 max-w-md"><Slide label="posizione sulla retta" value={Number(t.toFixed(2))} min={-3} max={3} step={0.05} onChange={(v) => setT(Math.abs(v) < 0.04 ? 0 : v)} /></div>
    </Fig>
  )
}

/* ------------------------------------------------- equazioni normali dai dati */
const TEMPI = [0, 1, 2, 3]
const Passo = ({ n, t, spiega, children }: { n: number; t: string; spiega: string; children: ReactNode }) => (
  <li className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-t border-line pt-4 first:border-0 first:pt-0">
    <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-(--t-teal) font-semibold">{n}</span>
    <div className="min-w-0">
      <h4 className="pt-0.5 text-[17.5px] font-semibold">{t}</h4>
      <p className="mt-1 max-w-[60ch] text-[16px] leading-snug">{inline(spiega, '', false)}</p>
      <div className="mt-3">{children}</div>
    </div>
  </li>
)
export function EquazioniNormali() {
  const [b, setB] = useState([1, 2, 2, 4])
  const somma = (f: (t: number, v: number) => number) => TEMPI.reduce((a, t, i) => a + f(t, b[i]), 0)
  const [s0, s1, s2, t0, t1] = [4, somma((t) => t), somma((t) => t * t), somma((_, v) => v), somma((t, v) => t * v)]
  const D = s0 * s2 - s1 * s1
  const q = [(s2 * t0 - s1 * t1) / D, (s0 * t1 - s1 * t0) / D]
  const retta = (t: number) => q[0] + q[1] * t
  const segno = (v: number) => (v < 0 ? `- ${numTex(-v, 2)}` : `+ ${numTex(v, 2)}`)
  return (
    <Fig title="Dai dati alle equazioni normali" hint="Quattro misure, una retta da trovare. Trascina i punti blu su e giù, tutti i numeri sotto si aggiornano." say={`La retta migliore è $${numTex(q[0], 2)} ${segno(q[1])}\\,t$. I residui sono $${TEMPI.map((t, i) => numTex(b[i] - retta(t), 2)).join(',\\ ')}$ e la loro somma è $0$.`}>
      <ol className="flex flex-col gap-5">
        <Passo n={1} t="I dati" spiega="Al tempo $t$ hai misurato il valore $b$. Ogni punto blu è una misura. I trattini rossi sono i residui, cioè la distanza in verticale fra la misura e la retta.">
          <Piano x={[-0.5, 3.5]} y={[0, 6]} forma={0.7} max={380} etX="t" etY="b" nome="Dati e retta dei minimi quadrati">
            <Curva f={retta} colore="var(--color-ink)" />
            {TEMPI.map((t, i) => <Tratto key={t} da={[t, b[i]]} a={[t, retta(t)]} colore="var(--serie-2)" spesso={3} />)}
            {TEMPI.map((t, i) => <Maniglia key={t} x={t} y={b[i]} asse="y" passo={1} nome={`Misura al tempo ${t}`} colore="var(--serie-1)" su={(_, w) => setB(b.map((o, j) => (j === i ? Math.max(0, Math.min(6, Math.round(w))) : o)))} />)}
          </Piano>
        </Passo>
        <Passo n={2} t="Una riga per ogni misura" spiega={`La retta è $x_1 + x_2t$ e le incognite sono $x_1$ e $x_2$. La misura al tempo $2$ vorrebbe $1 \\cdot x_1 + 2 \\cdot x_2 = ${b[2]}$, quindi in $A$ mette la riga $(1,\\ 2)$ e in $b$ il numero $${b[2]}$.`}>
          <div className="overflow-x-auto text-[17px]"><M block className="!my-0">{`A = \\begin{pmatrix} ${TEMPI.map((t) => `1 & ${t}`).join(' \\\\ ')} \\end{pmatrix} \\qquad b = \\begin{pmatrix} ${b.join(' \\\\ ')} \\end{pmatrix}`}</M></div>
        </Passo>
        <Passo n={3} t="Le equazioni normali" spiega={`Si moltiplica a sinistra per $A^T$ e il sistema diventa piccolo. In $A^TA$ ci sono $4$, cioè quante misure hai, $${s1}$, la somma dei tempi, e $${s2}$, la somma dei loro quadrati. In $A^Tb$ ci sono $${t0}$, la somma delle misure, e $${t1}$, la somma dei prodotti $t \\cdot b$.`}>
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 overflow-x-auto text-[17px]">
            <M block className="!my-0">{`\\underbrace{\\begin{pmatrix} ${s0} & ${s1} \\\\ ${s1} & ${s2} \\end{pmatrix}}_{A^TA} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = \\underbrace{\\begin{pmatrix} ${t0} \\\\ ${t1} \\end{pmatrix}}_{A^Tb}`}</M>
            <M block className="!my-0">{`x_1 = ${numTex(q[0], 2)} \\quad x_2 = ${numTex(q[1], 2)}`}</M>
          </div>
        </Passo>
        <Passo n={4} t="I residui" spiega="Il residuo è la misura meno il valore della retta nello stesso istante. È positivo se il punto sta sopra la retta, negativo se sta sotto.">
          <div className="overflow-x-auto">
            <table className="w-full max-w-[440px] text-right text-[16.5px] tabular-nums">
              <thead><tr className="border-b-[1.5px] border-line text-[15px]"><th className="py-1.5 pr-1 font-semibold sm:pr-3">tempo</th><th className="px-1 font-semibold sm:px-3">misura</th><th className="px-1 font-semibold sm:px-3">retta</th><th className="pl-1 font-semibold sm:pl-3">residuo</th></tr></thead>
              <tbody>{TEMPI.map((t, i) => <tr key={t} className="border-b border-line"><td className="py-1.5 pr-1 sm:pr-3">{t}</td><td className="px-1 sm:px-3">{b[i]}</td><td className="px-1 sm:px-3">{num(retta(t), 2)}</td><td className="pl-1 font-semibold sm:pl-3">{num(b[i] - retta(t), 2)}</td></tr>)}</tbody>
            </table>
          </div>
        </Passo>
      </ol>
    </Fig>
  )
}
