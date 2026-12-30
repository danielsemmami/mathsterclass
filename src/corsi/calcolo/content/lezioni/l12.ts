import { algo, ex, f, p, py, q, r, thm, trap, w, type Lesson } from '../../../../lesson/tipi'

export const l12: Lesson = {
  n: 12,
  intro: r`Versi un caffè e misuri quanto è caldo. Sai anche quanto in fretta si raffredda in ogni istante, perché più è caldo e più scende in fretta. Con queste due cose si può calcolare quanto sarà caldo fra tre minuti. Il capitolo fa proprio questo. Si parte da **un valore che conosci**, si usa **la velocità con cui cambia** e si ricostruiscono i valori dopo, un tratto dritto alla volta.`,
  sections: [
    {
      title: 'Il problema di Cauchy',
      blocks: [
        p(r`**Il caffè.** Chiama $t$ i minuti passati da quando l’hai versato, e $y(t)$ i gradi che ha **in più della stanza** dopo $t$ minuti. La scritta $y(t)$ si legge *y al tempo t*. Vuol dire che $y$ è un numero che cambia mentre passa il tempo.

Di questo caffè sai due cose.

1. **Da dove parte.** Appena versato ha 60 gradi più della stanza. Si scrive $y(0) = 60$.
2. **Quanto in fretta cambia.** In ogni istante perde, al minuto, un decimo dei gradi che ha in più della stanza. La velocità con cui cambia $y$ è la sua derivata $y'$, quindi si scrive $y' = -0.1\,y$. Il meno vuol dire che scende.

Quando $y = 60$ la velocità è $-0.1 \cdot 60 = -6$ gradi al minuto. Quando $y = 30$ è $-3$, cioè la metà. Quello che **non** sai, e che vuoi trovare, è quanto vale $y$ dopo 1, 2 o 3 minuti.`),
        p(r`**I nomi che si usano sempre.** In un altro problema cambiano i numeri, questi nomi restano.

| simbolo | che cos’è | nel caffè |
|---|---|---|
| $t$ | il tempo | i minuti passati |
| $t_0$ | l’istante da cui si parte | $t_0 = 0$, lo versi |
| $y(t)$ | il valore all’istante $t$, da trovare | i gradi in più |
| $y_0$ | il valore alla partenza | $y_0 = 60$ |
| $y'(t)$ | la velocità con cui cambia $y$ | i gradi persi al minuto |
| $f(t, y)$ | la regola che dà la velocità | $f(t, y) = -0.1\,y$ |
| $T$ | l’ultimo istante che interessa | $T = 3$ |

Lo zero in basso vuol dire **alla partenza**. $t_0$ e $y_0$ sono due numeri che conosci già, li dà il testo dell’esercizio. Scrivere $y(0) = 60$ vuol dire $t_0 = 0$ e $y_0 = 60$.`),
        f(r`\begin{cases} y'(t) = \ink{a}{f(t, y(t))} & t \in [\ink{c}{t_0}, T] \\ y(\ink{c}{t_0}) = \ink{b}{y_0} \end{cases}`, [
          ['a', 'f(t, y)', r`La regola della velocità. Le dai l’istante e il valore, e ti dice quanto in fretta sta cambiando $y$ in quel momento.`],
          ['b', 'y_0', r`Il **dato iniziale**, cioè il valore da cui si parte.`],
          ['c', 't_0', r`L’istante in cui vale il dato iniziale.`],
        ]),
        p(r`Un’equazione che contiene la derivata della funzione da trovare si chiama **differenziale**. È **ordinaria** se si deriva rispetto a una variabile sola, qui il tempo. Il suo **ordine** è quello della derivata più alta, qui 1. L’equazione insieme al dato iniziale si chiama **problema di Cauchy**.

**Perché serve anche il punto di partenza?** La regola $y' = -0.1\,y$ vale per tutti i caffè, quello che parte da 60 gradi e quello che parte da 30. La rispettano tutte le funzioni $y(t) = C\,e^{-0.1t}$, perché derivandole esce $-0.1 \cdot C\,e^{-0.1t}$, cioè $-0.1$ volte la funzione stessa. Il numero $C$ lo decide la partenza. Con $y(0) = 60$ viene $C = 60$, perché $e^0 = 1$.`),
        thm('Esistenza e unicità', r`Se $f$ è continua esiste almeno una soluzione vicino a $t_0$. Se inoltre $f$ è **lipschitziana** in $y$, cioè c’è un numero $L$ con

$$|f(t, u) - f(t, v)| \le L\,|u - v|$$

per ogni istante $t$ e per ogni coppia di valori $u$ e $v$, la soluzione è **una sola**.`),
        p(r`In parole, due valori vicini devono avere velocità vicine, e $L$ dice quanto possono essere diverse. Due caffè che differiscono di 10 gradi hanno velocità che differiscono di $0.1 \cdot 10 = 1$ grado al minuto, quindi per il caffè $L = 0.1$.

Per controllare in fretta si deriva $f$ rispetto a $y$. Se quella derivata è continua e in valore assoluto non supera mai un certo numero, la condizione vale. Se la condizione manca la soluzione può essere unica lo stesso, ma non è garantito.`),
      ],
    },
    {
      title: 'Il metodo di Eulero esplicito',
      blocks: [
        p(r`**L’idea.** Sai quanto vale $y$ adesso e quanto in fretta sta cambiando. Fai finta che per un po’ la velocità resti la stessa e vai avanti dritto. Poi ti fermi, calcoli la velocità nuova e riparti.

Con il caffè, controllando una volta al minuto, i conti sono questi.

| minuto | gradi $y$ | velocità $-0.1y$ | un minuto dopo |
|---|---|---|---|
| 0 | 60 | $-6$ | $60 - 6 = 54$ |
| 1 | 54 | $-5.4$ | $54 - 5.4 = 48.6$ |
| 2 | 48.6 | $-4.86$ | $48.6 - 4.86 = 43.74$ |

Dopo tre minuti la stima è $43.74$. Il valore vero è $60\,e^{-0.3} \approx 44.45$. La stima viene un po’ più bassa perché durante ogni minuto il caffè rallenta, e il conto continua a togliere gradi con la velocità dell’inizio.`),
        p(r`**I nomi dei passi.** Fra un controllo e l’altro passa sempre lo stesso tempo. Si chiama **passo** e si scrive $h$. Nella tabella qui sopra $h = 1$ minuto.

| simbolo | che cos’è | come si trova |
|---|---|---|
| $N$ | quanti passi fai | lo scegli tu |
| $h$ | quanto dura un passo | $h = \dfrac{T - t_0}{N}$ |
| $t_n$ | che ora è dopo $n$ passi | $t_n = t_0 + n\,h$ |
| $y_n$ | il valore **stimato** dopo $n$ passi | con la formula di Eulero |
| $y(t_n)$ | il valore **vero** in quell’istante | di solito non si sa |

Il numerino in basso conta i passi già fatti, per questo alla partenza è 0. A ogni passo l’orologio va avanti di $h$. Se $t_0 = 0$ e $h = 0.5$, dopo un passo è $t_1 = 0 + 0.5 = 0.5$, dopo due è $t_2 = 0.5 + 0.5 = 1$, dopo tre è $t_3 = 1.5$.`),
        ex('Da dove viene la formula', r`Sei all’istante $t_n$ e conosci il valore $y(t_n)$. La regola $y' = f(t, y)$ dice quanto in fretta sta cambiando. L’istante dopo è $t_{n+1} = t_n + h$.`, r`Trova una formula per il valore all’istante dopo.`, [
          [r`La derivata è una velocità, cioè quanto cambia $y$ diviso il tempo che passa. Scrivila fra $t_n$ e $t_{n+1}$.`, r`y'(t_n) \approx \frac{y(t_{n+1}) - y(t_n)}{h}`, r`Sopra c’è di quanto è cambiata $y$, sotto il tempo passato. Il segno $\approx$ vuol dire circa, e l’errore è piccolo se $h$ è piccolo.`],
          [r`Moltiplica per $h$ e porta $y(t_n)$ dall’altra parte.`, r`y(t_{n+1}) \approx y(t_n) + h\,y'(t_n)`, r`Valore dopo uguale valore di adesso più tempo per velocità.`],
          [r`La velocità $y'(t_n)$ la dà la regola, quindi al suo posto metti $f$. Poi scrivi $y_n$ e $y_{n+1}$, per ricordare che sono stime e non valori veri.`, r`y_{n+1} = y_n + h\,f(t_n, y_n)`, r`È la formula di Eulero esplicito.`],
        ]),
        f(r`\ink{d}{y_{n+1}} = \ink{a}{y_n} + \ink{b}{h}\,\ink{c}{f(t_n, y_n)}`, [
          ['d', 'y_{n+1}', r`Il valore nuovo, quello che stai calcolando.`],
          ['a', 'y_n', r`Il valore di adesso, che conosci già.`],
          ['b', 'h', r`Quanto dura il passo.`],
          ['c', 'f(t_n, y_n)', r`La **pendenza**, cioè la velocità di adesso. Si calcola mettendo nella regola l’istante $t_n$ e il valore $y_n$. Sono numeri che hai già, per questo il metodo si chiama **esplicito**.`],
        ]),
        w('eulero-passi'),
        algo('eulero'),
        ex('Tre passi a mano', r`L’equazione è $y' = t - y$ con $y(0) = 1$. Quindi la regola della velocità è $f(t, y) = t - y$, si parte da $t_0 = 0$ e il primo valore è $y_0 = 1$. Il passo è $h = 0.5$.`, r`Calcola $y_1$, $y_2$ e $y_3$ con Eulero esplicito. A ogni passo ti servono l’istante e il valore di adesso.`, [
          [r`Primo passo. Sei in $t_0 = 0$ con $y_0 = 1$. Calcola la pendenza $t_0 - y_0$, poi il valore nuovo.`, r`f(0, 1) = 0 - 1 = -1 \qquad\br y_1 = 1 + 0.5\cdot(-1) = 0.5`, r`Pendenza $-1$ vuol dire che $y$ scende di 1 in un’unità di tempo. Il passo dura mezza unità, quindi scende di $0.5$.`],
          [r`Sposta l’orologio. Quanto vale $t_1$?`, r`t_1 = t_0 + h = 0 + 0.5 = 0.5`, r`È passato un passo, che dura $0.5$.`],
          [r`Secondo passo. Sei in $t_1 = 0.5$ con $y_1 = 0.5$. Calcola la pendenza $t_1 - y_1$, poi il valore nuovo.`, r`f(0.5, 0.5) = 0.5 - 0.5 = 0 \qquad\br y_2 = 0.5 + 0.5\cdot0 = 0.5`, r`La pendenza è zero, quindi $y$ resta dov’è. L’orologio va avanti lo stesso, $t_2 = 0.5 + 0.5 = 1$.`],
          [r`Terzo passo. Sei in $t_2 = 1$ con $y_2 = 0.5$.`, r`f(1, 0.5) = 1 - 0.5 = 0.5 \qquad\br y_3 = 0.5 + 0.5\cdot0.5 = 0.75`, r`L’orologio arriva a $t_3 = 1.5$.`],
        ], r`Conviene sempre mettere i conti in una tabella, così l’istante e il valore vanno avanti insieme.

| $n$ | $t_n$ | $y_n$ | pendenza | $y_{n+1}$ |
|---|---|---|---|---|
| 0 | 0 | 1 | $-1$ | 0.5 |
| 1 | 0.5 | 0.5 | $0$ | 0.5 |
| 2 | 1 | 0.5 | $0.5$ | 0.75 |`),
        trap(r`Dentro $f$ va il tempo **di adesso** $t_n$, non quello nuovo $t_{n+1}$. Al primo passo quindi $t$ vale $t_0$, che spesso è zero e fa sparire un termine. L’altro errore comune è lasciare $t = 0$ anche ai passi dopo.`),
        q(r`$y' = y - t$, $y(0) = 1$, $h = 0.1$. Quanto vale $y_2$?`, ['$1.21$', '$1.2$', '$1.22$'], 1, r`Si parte da $t_0 = 0$ e $y_0 = 1$, quindi $y_1 = 1 + 0.1\,(1 - 0) = 1.1$. Adesso $t_1 = 0 + 0.1 = 0.1$ e $y_2 = 1.1 + 0.1\,(1.1 - 0.1) = 1.2$. Chi lascia $t = 0$ anche al secondo passo ottiene $1.21$.`),
        q(r`$y' = ty$, $y(0) = 1$, $h = 0.5$. Quanto vale $y_2$?`, ['$1.25$', '$1.5$', 'Nessuna delle altre'], 0, r`La regola è $t$ per $y$. Al primo passo $t_0 = 0$, quindi $y_1 = 1 + 0.5\cdot(0\cdot1) = 1$. Adesso $t_1 = 0.5$ e $y_2 = 1 + 0.5\cdot(0.5\cdot1) = 1.25$.`),
      ],
    },
    {
      title: 'Errore e ordine',
      blocks: [
        p(r`La stima e il valore vero non coincidono, per due motivi. Durante un passo la velocità cambia e il conto la tiene ferma. E dal secondo passo in poi si parte da un punto che è già un po’ sbagliato.

Torna al caffè dopo tre minuti, che in realtà è a $44.45$ gradi più della stanza. Se controlli più spesso l’errore cala.

| passo $h$ | passi | stima | errore |
|---|---|---|---|
| $1$ | 3 | 43.74 | 0.71 |
| $0.5$ | 6 | 44.11 | 0.34 |
| $0.25$ | 12 | 44.28 | 0.17 |

Ogni volta che il passo si dimezza, si dimezza circa anche l’errore. Per giudicare tutta la strada si guarda l’errore più grande fra tutti gli istanti, che si scrive $E_h = \max_n|y(t_n) - y_n|$.`),
        thm('Ordine uno', r`Se la soluzione ha derivata seconda continua e $f$ è lipschitziana in $y$, allora

$$E_h \le C\,h$$

dove $C$ è un numero che non dipende da $h$. Si scrive $E_h = O(h)$ e si dice che il metodo ha **ordine 1**.`),
        w('ordine-uno'),
        p(r`Dimezzando il passo l’errore si dimezza e il lavoro raddoppia, perché i passi da fare sono il doppio. Per avere una cifra decimale giusta in più l’errore deve diventare un decimo, quindi servono dieci volte i passi.`),
      ],
    },
    {
      title: 'La stabilità',
      blocks: [
        p(r`Finora un passo lungo dava un risultato meno preciso. Con certe equazioni fa molto peggio, e i valori calcolati **esplodono** mentre la soluzione vera è tranquilla.

Prendi $y' = -10\,y$ con $y(0) = 1$. È come il caffè, ma si raffredda cento volte più in fretta. Il valore vero è $e^{-10t}$ e va subito verso zero. Un passo di Eulero fa

$$y_{n+1} = y_n + h\cdot(-10\,y_n) \;\br = (1 - 10h)\,y_n$$

cioè moltiplica ogni volta per lo stesso numero, $1 - 10h$.

| passo | si moltiplica per | che cosa esce |
|---|---|---|
| $h = 0.05$ | $0.5$ | $1,\ 0.5,\ 0.25,\ 0.125$ |
| $h = 0.15$ | $-0.5$ | $1,\ -0.5,\ 0.25,\ -0.125$ |
| $h = 0.25$ | $-1.5$ | $1,\ -1.5,\ 2.25,\ -3.375$ |

Con i primi due passi i valori vanno verso zero. Con il terzo crescono e cambiano segno ogni volta. Decide tutto quel numero, che in valore assoluto deve essere più piccolo di 1.

Per dirlo in generale, al posto di $-10$ si scrive $\lambda$, che si legge *lambda* ed è un numero negativo qualunque. L’equazione diventa $y' = \lambda y$ e il numero per cui si moltiplica diventa $1 + h\lambda$.`),
        w('stabilita'),
        f(r`|\ink{a}{1 + h\lambda}| < 1 \quad\Longleftrightarrow\quad 0 < h < \frac{\ink{b}{2}}{\ink{c}{|\lambda|}}`, [
          ['a', r`1 + h\lambda`, r`Il **fattore di amplificazione**, cioè il numero per cui si moltiplica a ogni passo.`],
          ['b', '2', r`$h\lambda$ è negativo. Il fattore deve restare sopra $-1$, quindi $h|\lambda|$ deve restare sotto 2.`],
          ['c', r`|\lambda|`, r`Più la soluzione vera si spegne in fretta, più il passo deve essere corto.`],
        ]),
        p(r`A volte la stessa equazione si scrive $y' = -\lambda y$ con $\lambda$ **positivo**, cioè con il meno fuori dalla lettera. Non cambia niente. Il fattore diventa $1 - h\lambda$ e la condizione diventa $h < \frac2\lambda$.`),
        q(r`Per $y' = -50y$ Eulero esplicito dà valori che vanno a zero se e solo se…`, [r`$h < 0.04$`, r`$h < 0.02$`, r`$h < 2$`], 0, r`Qui $\lambda = -50$, quindi serve $h < 2/50 = 0.04$. Con $h < 0.02$ il fattore è anche positivo e i valori non cambiano segno, ma per andare a zero basta $0.04$.`),
        p(r`Quando $|\lambda|$ è molto grande il problema si chiama **rigido**, in inglese *stiff*. Eulero esplicito è costretto a passi cortissimi anche quando la soluzione è ormai quasi ferma.

C’è un rimedio. Invece della pendenza nel punto di **partenza** del passo si usa quella nel punto di **arrivo**.

$$y_{n+1} = y_n + h\,f(t_{n+1}, y_{n+1})$$

È **Eulero implicito**. Il valore nuovo $y_{n+1}$ compare da tutte e due le parti, quindi a ogni passo c’è un’equazione da risolvere. Con $y' = -10\,y$, $y_0 = 1$ e $h = 0.25$ si scrive $y_1 = 1 - 2.5\,y_1$, da cui $3.5\,y_1 = 1$ e $y_1 \approx 0.29$. I valori vanno a zero anche con il passo che prima li faceva esplodere. Per $y' = \lambda y$ con $\lambda$ negativo succede con qualunque passo.`),
        algo('eulero-implicito'),
      ],
    },
    {
      title: 'Sistemi di equazioni',
      blocks: [
        p(r`A volte cambiano due cose insieme, e ognuna dipende dall’altra. In una molla $x$ dice di quanto è tirata e $v$ è la sua velocità. La posizione cambia secondo la velocità, e la velocità cambia perché la molla tira indietro. Nel caso più semplice si scrive

$$\begin{cases} x' = v \\ v' = -x \end{cases}$$

Eulero si applica a tutte e due le righe, con lo stesso passo.`),
        ex('Due passi con la molla', r`Le equazioni sono $x' = v$ e $v' = -x$. Si parte da $x_0 = 1$ e $v_0 = 0$, cioè con la molla tirata e ferma. Il passo è $h = 0.1$.`, r`Calcola la posizione e la velocità dopo due passi.`, [
          [r`Primo passo. Calcola $x_1$ e $v_1$ usando solo $x_0$ e $v_0$.`, r`x_1 = x_0 + h\,v_0 = 1 + 0.1\cdot0 = 1 \qquad\br v_1 = v_0 + h\,(-x_0) = 0 - 0.1\cdot1 = -0.1`, r`La molla comincia a tornare indietro, per questo la velocità è negativa.`],
          [r`Secondo passo. Adesso parti da $x_1 = 1$ e $v_1 = -0.1$.`, r`x_2 = 1 + 0.1\cdot(-0.1) = 0.99 \qquad\br v_2 = -0.1 - 0.1\cdot1 = -0.2`, r`In $v_2$ va il valore **vecchio** $x_1 = 1$, non quello appena trovato $0.99$.`],
        ]),
        p(r`**Le equazioni con la derivata seconda** si riportano a questo caso, dando un nome alla derivata prima. In una molla con attrito $\omega$, che si legge *omega*, dice quanto è rigida la molla, e $\gamma$, che si legge *gamma*, dice quanto attrito c’è. Si chiama $v$ la velocità $x'$, e allora $x''$ è $v'$.

$$x'' + \gamma x' + \omega^2x = 0 \quad\Longrightarrow \quad \br \begin{cases} x' = v \\ v' = -\omega^2x - \gamma v \end{cases}$$

Con tante incognite si mettono tutte in un vettore $\mathbf y$, scritto in grassetto. La formula resta la stessa, $\mathbf y_{n+1} = \mathbf y_n + h\,\mathbf f(t_n, \mathbf y_n)$.`),
        w('molla'),
        py(`
import numpy as np

# f       la regola della velocità, il lato destro di y' = f(t, y)
# t0, T   il primo e l'ultimo istante
# y0      il valore alla partenza
# N       quanti passi fare
def eulero(f, t0, T, y0, N):
    h = (T - t0) / N               # quanto dura un passo
    t = np.linspace(t0, T, N + 1)  # gli istanti, con N passi sono N + 1
    y = np.zeros(N + 1)            # qui si mettono i valori
    y[0] = y0                      # il primo si conosce già
    for n in range(N):
        # valore nuovo = valore di adesso + passo * pendenza
        y[n + 1] = y[n] + h * f(t[n], y[n])
    return t, y

def caffe(t, y):                   # la regola y' = -0.1 y
    return -0.1 * y

# da 0 a 3 minuti, si parte da 60 gradi, in 3 passi
t, y = eulero(caffe, 0, 3, 60, 3)
print(t)
print(y)`, `
[0. 1. 2. 3.]
[60.   54.   48.6  43.74]`),
        p(r`Sono gli stessi numeri della tabella del caffè. In questo capitolo gli indici della matematica e quelli di Python coincidono, perché anche i passi si contano da zero. $y_0$ è ~y[0]~ e $t_2$ è ~t[2]~.

Per un sistema ~y~ diventa una matrice, con una riga per ogni istante e una colonna per ogni incognita, per esempio ~np.zeros((N + 1, 2))~. La riga dentro il ciclo non cambia.`),
        p(r`Eulero fa capire l’idea, ma ha ordine 1 e non conserva proprietà come l’energia della molla. I metodi usati nella pratica, come quello di Heun e quelli di Runge e Kutta, calcolano più pendenze per ogni passo e ne fanno una media.`),
      ],
    },
  ],
  cards: [
    [r`Che cos’è un problema di Cauchy?`, r`Un’equazione $y' = f(t, y)$, che dà la velocità, insieme al valore di partenza $y(t_0) = y_0$.`],
    [r`Quando la soluzione è unica?`, r`Quando $f$ è continua e lipschitziana in $y$.`],
    [r`Il passo $h$`, r`Quanto dura un passo, $h = (T - t_0)/N$. Gli istanti sono $t_n = t_0 + nh$.`],
    [r`Eulero esplicito`, r`$y_{n+1} = y_n + h\,f(t_n, y_n)$, cioè valore di adesso più passo per pendenza.`],
    [r`Che tempo va dentro $f$?`, r`Quello di adesso, $t_n$. Mai $t_{n+1}$ nel metodo esplicito.`],
    [r`Ordine di Eulero`, r`Uno, $E_h = O(h)$. Dimezzando il passo l’errore si dimezza.`],
    [r`Fattore di amplificazione su $y' = \lambda y$`, r`$1 + h\lambda$, il numero per cui si moltiplica a ogni passo.`],
    [r`Condizione di stabilità di Eulero esplicito`, r`$0 < h < 2/|\lambda|$, per $y' = \lambda y$ con $\lambda < 0$.`],
    [r`Che cos’è un problema rigido?`, r`Uno con $|\lambda|$ molto grande, che costringe Eulero esplicito a passi cortissimi.`],
    [r`Eulero implicito`, r`$y_{n+1} = y_n + h\,f(t_{n+1}, y_{n+1})$. Va risolta un’equazione a ogni passo.`],
    [r`Come si tratta un’equazione del secondo ordine?`, r`Si chiama $v = x'$ e diventa un sistema del primo ordine.`],
    [r`Che cosa sono $t_0$ e $y_0$?`, r`L’istante da cui si parte e il valore in quell’istante. Li dà il testo dell’esercizio.`],
    [r`Se $t_0 = 0$ e $h = 0.5$, quanto valgono $t_1$ e $t_2$?`, r`$t_1 = 0.5$ e $t_2 = 1$. A ogni passo l’orologio va avanti di $h$.`],
    [r`Che differenza c’è fra $y_n$ e $y(t_n)$?`, r`$y_n$ è il valore calcolato dopo $n$ passi, $y(t_n)$ è quello vero nello stesso istante.`],
  ],
}
