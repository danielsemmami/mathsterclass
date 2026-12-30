import { algo, def, ex, f, p, py, q, r, thm, trap, w, type Lesson } from '../../../../lesson/tipi'

export const l10: Lesson = {
  n: 10,
  intro: r`Prova a ricavare $x$ da $\cos x = x$. Non si può, non esiste una formula. Eppure la soluzione c’è, è circa $0.739$, e la trovi premendo il tasto coseno di una calcolatrice tante volte di fila. Questo capitolo spiega perché funziona e presenta tre metodi, uno lento e sicuro, uno che dipende da come lo prepari, uno velocissimo che ogni tanto scappa.`,
  sections: [
    {
      title: 'Zeri di una funzione',
      blocks: [
        p(r`Si cerca $x^*$ con $f(x^*) = 0$. Una soluzione si chiama **radice** o **zero** di $f$. Possono essercene nessuna, una, molte o infinite, quindi prima di tutto conviene guardare il grafico.`),
        thm('Esistenza degli zeri', r`Se $f$ è continua in $[a, b]$ e $f(a)\,f(b) < 0$, allora esiste **almeno uno** zero in $(a, b)$.`),
        trap(r`Almeno uno, non uno solo. La funzione $\sin x$ su $[-1, 10]$ cambia segno e di zeri ne ha quattro. E se il segno agli estremi è lo stesso non si può concludere niente, né che ci siano né che non ci siano.`),
        def('Molteplicità', r`$\alpha$ è una radice di molteplicità $m$ se $f(x) = (x - \alpha)^m q(x)$ con $q(\alpha) \ne 0$. È **semplice** se $m = 1$, e allora $f'(\alpha) \ne 0$. È **multipla** se $m > 1$, e allora $f'(\alpha) = 0$. Per esempio $(x - 1)^2$ ha in $1$ una radice di molteplicità 2.`),
        p(r`Con molteplicità pari la curva tocca l’asse senza attraversarlo, come $x^2$. I metodi che guardano il cambio di segno non se ne accorgono.`),
      ],
    },
    {
      title: 'Quanto è veloce un metodo',
      blocks: [
        p(r`Un metodo **iterativo** parte da un punto $x_0$ e ne calcola altri, $x_1, x_2, \dots$, sempre più vicini alla soluzione $x^*$. La distanza $|x_k - x^*|$ è l’**errore** al passo $k$. Per confrontare due metodi si guarda come cambia l’errore da un passo al successivo.

| Passo | Convergenza lineare | Convergenza quadratica |
|---|---|---|
| 1 | $10^{-1}$ | $10^{-1}$ |
| 2 | $10^{-2}$ | $10^{-2}$ |
| 3 | $10^{-3}$ | $10^{-4}$ |
| 4 | $10^{-4}$ | $10^{-8}$ |`),
        def('Convergenza lineare e quadratica', r`- È **lineare** se a ogni passo l’errore si moltiplica per uno stesso numero $C$ più piccolo di 1. Nella tabella $C = \frac1{10}$ e si guadagna una cifra giusta per volta. Con $C = \frac12$ l’errore si dimezza.
- È **quadratica** se l’errore nuovo è circa il **quadrato** di quello vecchio. Le cifre giuste raddoppiano a ogni passo.`),
        p(r`Le due cose si scrivono con una formula sola.`),
        f(r`|x_{k+1} - x^*| \;\le\; \ink{b}{C}\,|x_k - x^*|^{\ink{a}{p}}`, [
          ['a', 'p', r`L’**ordine** di convergenza. Con $p = 1$ è lineare, con $p = 2$ è quadratica.`],
          ['b', 'C', r`La costante. Con $p = 1$ serve $C < 1$, altrimenti l’errore non diminuisce.`],
        ]),
        w('convergenza'),
        p(r`Un metodo converge **globalmente** se va bene qualunque punto di partenza nell’intervallo, **localmente** se bisogna partire vicino alla soluzione.`),
        trap(r`L’esponente sta sull’errore del passo **precedente**. Le alternative con il quadrato sull’errore successivo o sulla costante sono sbagliate.`),
        q(r`Gli errori di un metodo sono $10^{-2}, 10^{-4}, 10^{-8}, 10^{-16}$. L’ordine di convergenza è…`, ['1', '2', '4'], 1, r`Ogni errore è il quadrato del precedente, $(10^{-4})^2 = 10^{-8}$.`),
      ],
    },
    {
      title: 'La bisezione',
      blocks: [
        p(r`Si parte da un intervallo in cui $f$ cambia segno. Si guarda il punto medio, si tiene la metà in cui il segno cambia ancora e si ripete.`),
        w('bisezione'),
        algo('bisezione'),
        ex('Da dove viene il numero di passi', r`Si parte dall’intervallo $[a, b]$. Dopo $k$ passi il punto trovato è $c_k$ e lo zero vero è $x^*$. Vuoi un errore più piccolo di una precisione $\delta$, per esempio $10^{-3}$.`, r`Trova quanti passi $k$ bastano.`, [
          [r`Scrivi quanto è lungo l’intervallo all’inizio e dopo ogni passo.`, r`b - a, \quad \frac{b-a}{2}, \quad \frac{b-a}{4}, \quad \dots, \quad \frac{b-a}{2^k}`, r`Ogni passo lo dimezza.`],
          [r`Confronta l’errore $|c_k - x^*|$ con la lunghezza dell’intervallo.`, r`|c_k - x^*| \le \frac{b-a}{2^k}`, r`$c_k$ e $x^*$ stanno tutti e due nell’intervallo, quindi la loro distanza non supera la lunghezza.`],
          [r`Chiedi che la lunghezza sia più piccola di $\delta$.`, r`\frac{b-a}{2^k} < \delta`, r`Così lo è anche l’errore.`],
          [r`Isola $2^k$. Moltiplica per $2^k$ e dividi per $\delta$.`, r`2^k > \frac{b-a}{\delta}`, r`Sono numeri positivi e il verso non cambia.`],
          [r`Ricava $k$ con il logaritmo in base 2.`, r`k > \log_2\frac{b-a}{\delta}`, r`Il logaritmo dice a che esponente si deve elevare 2 per ottenere quel numero. Si prende il primo intero che va bene.`],
        ]),
        f(r`|c_k - x^*| \;\le\; \frac{\ink{a}{b - a}}{\ink{b}{2^k}} \;<\; \ink{c}{\delta} \qquad\text{se}\qquad k > \log_2\frac{b - a}{\delta}`, [
          ['a', 'b - a', r`L’ampiezza dell’intervallo di partenza.`],
          ['b', '2^k', r`Ogni passo dimezza, quindi dopo $k$ passi si divide per $2^k$.`],
          ['c', r`\delta`, r`La precisione che vuoi garantire.`],
        ]),
        ex('Quanti passi servono', r`Si cerca lo zero di $f(x) = x^2 - 4$ con la bisezione, partendo da $[0, 3.5]$.`, r`Trova quanti passi servono per un errore minore di $10^{-4}$.`, [
          [r`Metti i numeri in $2^k > \dfrac{b - a}{\delta}$.`, r`2^k > \frac{3.5}{10^{-4}} = 35\,000`],
          [r`Cerca la prima potenza di 2 che supera quel numero.`, r`2^{15} = 32\,768 < 35\,000 < 65\,536 = 2^{16} \br\Rightarrow\; k = 16`, r`Senza calcolatrice bastano le potenze di 2. Ricorda $2^{10} = 1024 \approx 10^3$ e $2^{20} \approx 10^6$.`],
        ]),
        trap(r`Alcuni testi contano a partire da zero e scrivono $(b-a)/2^{k+1}$. Le chiavi dei quiz non sono coerenti fra loro. Calcola tutti e due i valori. Se fra le alternative c’è $(b-a)/2^k$ scegli quello, se c’è solo l’altro scegli l’altro, se non c’è nessuno dei due la risposta è *nessuna delle altre*.`),
        q(r`Quante iterazioni servono su $[0, 2]$ per avere errore minore di $10^{-3}$, con la stima $(b-a)/2^k$?`, ['10', '1000', '11'], 2, r`Serve $2^k > 2000$. $2^{10} = 1024$ non basta, $2^{11} = 2048$ sì.`),
        p(r`La bisezione è semplice e robusta, usa solo il **segno** di $f$ e se le ipotesi valgono converge sempre. In cambio è lenta, ignora la forma della funzione e non vede le radici di molteplicità pari.

Al computer il punto medio si calcola come $a + (b-a)/2$, perché $(a+b)/2$ con pochi decimali può cadere fuori dall’intervallo.`),
      ],
    },
    {
      title: 'Il punto fisso',
      blocks: [
        p(r`Si riscrive $f(x) = 0$ nella forma $x = g(x)$. Un punto che $g$ lascia dov’è si chiama **punto fisso**, ed è una radice di $f$. Poi si ripete

$$x_{k+1} = g(x_k)$$

cioè si dà a $g$ il suo stesso risultato. L’equazione $\cos x = x$ è già in questa forma, con $g(x) = \cos x$. Partendo da $1$ vengono $0.540$, $0.858$, $0.654$, $0.793$ e così via, sempre più vicini a $0.739$. È il tasto coseno della calcolatrice.`),
        w('punto-fisso'),
        algo('punto-fisso'),
        ex('Due passi con la calcolatrice', r`Si cerca uno zero di $f(x) = x - e^{-x^2}$ in $[0, 1]$ con il metodo del punto fisso, usando $g(x) = e^{-x^2}$. Si parte da $x_0 = 0.5$.`, r`Calcola $x_1$ e $x_2$.`, [
          [r`Controlla che cercare lo zero di $f$ sia come cercare il punto fisso di $g$.`, r`x - e^{-x^2} = 0 \quad\Longleftrightarrow\quad \br x = e^{-x^2}`, r`Se il testo dà direttamente $g$ questo passaggio è già fatto, e puoi partire dal prossimo.`],
          [r`Metti $x_0$ dentro $g$. Prima fai il quadrato, poi cambia segno, poi fai l’esponenziale.`, r`x_1 = g(0.5) = e^{-0.5^2} = e^{-0.25} \br \approx 0.7788`, r`Sulla calcolatrice è il tasto $e^x$, in Python ~math.exp(-0.25)~. Dimenticando il meno verrebbe $1.284$, che è fuori da $[0, 1]$.`],
          [r`Metti $x_1$ dentro $g$, nello stesso modo.`, r`x_2 = g(0.7788) = e^{-0.6065} \br \approx 0.5452`, r`Andando avanti i valori saltano da una parte all’altra di $0.6529$, che è la soluzione, e si avvicinano piano.`],
        ]),
        thm('Banach e Caccioppoli', r`Se $g$ è continua su $[a, b]$ e valgono **tutte e due** le ipotesi

1. $g(x) \in [a, b]$ per ogni $x \in [a, b]$,
2. $g$ è una **contrazione**, cioè avvicina i punti. In formule $|g(x) - g(y)| \le L|x - y|$ con $L < 1$ per ogni $x, y \in [a, b]$,

allora esiste un **unico** punto fisso e il metodo ci arriva da **qualunque** $x_0 \in [a, b]$.`, [
          r`L’errore si riduce a ogni passo. Siccome $x^* = g(x^*)$, si ha $|x_{k+1} - x^*| = |g(x_k) - g(x^*)| \le L|x_k - x^*|$, e ripetendo $|x_k - x^*| \le L^k|x_0 - x^*| \to 0$.`,
          r`Il punto fisso è uno solo. Se fossero due, $x^*$ e $y^*$, varrebbe $|x^* - y^*| = |g(x^*) - g(y^*)| \le L|x^* - y^*|$ con $L < 1$, possibile solo se $x^* = y^*$.`,
        ]),
        p(r`**Perché qui servono le derivate.** Per controllare la seconda ipotesi bisognerebbe provare tutte le coppie di punti. La derivata evita questa fatica. Vicino a $x^*$ il grafico di $g$ è quasi una retta con pendenza $g'(x^*)$, quindi

$$x_{k+1} - x^* = g(x_k) - g(x^*) \br\approx g'(x^*)\,(x_k - x^*)$$

La derivata è il numero per cui si moltiplica l’errore a ogni passo. Se $|g'(x^*)| < 1$ l’errore si riduce e la convergenza è lineare, con $C = |g'(x^*)|$. Più è piccolo e più si va veloci. Per tutto l’intervallo basta che valga $|g'(x)| \le L < 1$ in ogni punto, e allora $g$ è una contrazione.

Se $g'(x^*)$ è fra 0 e 1 ci si avvicina a **scala**, sempre dallo stesso lato. Se è fra $-1$ e 0 si gira a **spirale**, una volta di qua e una di là. Se $|g'(x^*)| > 1$ ci si allontana.`),
        trap(r`Con **una sola** delle due ipotesi il teorema non vale. $g(x) = x/2 + 3$ su $[0, 1]$ è una contrazione, ma il suo punto fisso è 6, fuori dall’intervallo. In un appello comparivano le due versioni incomplete e la risposta era *nessuna delle altre*.`),
        ex('Il criterio applicato', r`La funzione è $g(x) = \cos x$ sull’intervallo $[0, 1]$.`, r`Controlla che il metodo del punto fisso converga da qualunque $x_0$ dell’intervallo.`, [
          [r`Prima ipotesi. Controlla che i valori di $g$ restino dentro $[0, 1]$.`, r`g([0, 1]) = [\cos 1, 1] \approx [0.54, 1] \subset [0, 1]`, r`Fra $0$ e $1$ il coseno scende da $1$ a $\cos 1$. L’ipotesi vale.`],
          [r`Seconda ipotesi. Controlla che $|g'(x)|$ resti sempre sotto un numero minore di 1.`, r`|g'(x)| = |\sin x| \le \sin 1 \approx 0.84 < 1`, r`Vale anche questa. Il metodo converge da qualunque $x_0 \in [0, 1]$.`],
        ]),
        q(r`Sia $x^*$ un punto fisso di $g$ con $g'(x^*) = -0.5$. Partendo vicino a $x^*$ gli iterati…`, [r`convergono, alternandosi a sinistra e a destra di $x^*$`, 'convergono, sempre dallo stesso lato', 'divergono'], 0, r`$|g'| < 1$ dà la convergenza, il segno negativo dà l’alternanza.`),
        p(r`La stessa equazione si può mettere nella forma $x = g(x)$ in tanti modi. Le formule sono diverse ma la **soluzione è la stessa**, perché da ognuna, rifacendo i passaggi al contrario, si torna all’equazione di partenza. Quello che cambia è $g'(x^*)$, cioè la velocità.`),
        ex('Quattro modi di scrivere $x^3 + 4x^2 - 10 = 0$', r`Fra $1$ e $2$ c’è una sola soluzione, $x^* \approx 1.36523$. Si parte sempre da $x_0 = 1.5$.`, r`Scrivi l’equazione nella forma $x = g(x)$ in quattro modi. Per ognuno guarda $|g'(x^*)|$ e trova quale converge più in fretta.`, [
          [r`Primo modo. Togli da $x$ tutto il polinomio. Nella soluzione vale zero, quindi non cambia niente.`, r`x = x - x^3 - 4x^2 + 10 \qquad g'(x^*) \approx -15.5`, r`L’errore si moltiplica per 15 a ogni passo e il metodo **diverge**.`],
          [r`Secondo modo. Lascia $4x^2$ da solo e ricava $x$ con la radice.`, r`4x^2 = 10 - x^3 \;\Rightarrow\; x = \tfrac12\sqrt{10 - x^3} \qquad g'(x^*) \approx -0.51`, r`L’errore si dimezza ogni volta e ci vogliono circa 40 passi.`],
          [r`Terzo modo. Raccogli $x^2$, dividi per $x + 4$ e ricava $x$ con la radice.`, r`x^2(x + 4) = 10 \;\Rightarrow\; x = \sqrt{\frac{10}{x + 4}} \qquad g'(x^*) \approx -0.13`, r`L’errore diventa circa un ottavo e bastano 14 passi.`],
          [r`Quarto modo. Togli da $x$ il polinomio diviso per la sua derivata.`, r`x = x - \frac{x^3 + 4x^2 - 10}{3x^2 + 8x} \qquad g'(x^*) = 0`, r`Sotto c’è la derivata di quello che sta sopra. È il metodo di Newton della prossima sezione e di passi ne fa 5.`],
        ]),
      ],
    },
    {
      title: 'Il metodo di Newton',
      blocks: [
        p(r`Vicino a $x_k$ la funzione somiglia alla sua retta tangente. Lo zero della funzione è difficile da trovare, quello di una retta no. Allora si cerca dove la **tangente** taglia l’asse e si usa quel punto come nuovo tentativo.`),
        ex('Da dove viene la formula', r`Sei in $x_k$ e conosci l’altezza $f(x_k)$ e la pendenza $f'(x_k)$.`, r`Trova il punto in cui la tangente taglia l’asse $x$. Sarà il punto dopo, $x_{k+1}$.`, [
          [r`Scrivi la retta che passa per $(x_k, f(x_k))$ con pendenza $f'(x_k)$.`, r`y = f(x_k) + f'(x_k)\,(x - x_k)`, r`È la tangente.`],
          [r`Sull’asse $x$ l’altezza è zero. Metti $0$ al posto di $y$.`, r`0 = f(x_k) + f'(x_k)\,(x - x_k)`],
          [r`Ricava $x$.`, r`x = x_k - \frac{f(x_k)}{f'(x_k)}`, r`Si divide per $f'(x_k)$, che deve essere diverso da zero.`],
        ]),
        f(r`x_{k+1} = x_k - \frac{\ink{a}{f(x_k)}}{\ink{b}{f'(x_k)}}`, [
          ['a', 'f(x_k)', r`A che altezza sei.`],
          ['b', `f'(x_k)`, r`La pendenza della tangente. Se è zero la tangente è orizzontale e il passo non esiste.`],
        ]),
        w('newton'),
        algo('newton'),
        ex('Due passi a mano', r`La funzione è $f(x) = x^2 - 2$, con derivata $f'(x) = 2x$. Si parte da $x_0 = 2$ e lo zero vero è $\sqrt2 \approx 1.41421$.`, r`Calcola $x_1$ e $x_2$ con il metodo di Newton.`, [
          [r`Metti $x_0 = 2$ nella formula $x_1 = x_0 - \dfrac{f(x_0)}{f'(x_0)}$.`, r`x_1 = 2 - \frac{4 - 2}{4} = 1.5`],
          [r`Rifai lo stesso conto partendo da $x_1 = 1.5$.`, r`x_2 = 1.5 - \frac{2.25 - 2}{3} = 1.41\overline6`, r`L’errore è $0.086$ dopo un passo, $0.0025$ dopo due e $0.000002$ dopo tre. Ogni volta è circa il quadrato del precedente.`],
        ]),
        thm('Convergenza locale', r`Se $x^*$ è uno zero **semplice**, cioè $f'(x^*) \ne 0$, e $f$ ha derivata seconda continua vicino a $x^*$, partendo **abbastanza vicino** Newton converge con ordine almeno **2**.`, [
          r`Newton è un punto fisso con $g(x) = x - \dfrac{f(x)}{f'(x)}$. Derivando, $g'(x) = \dfrac{f(x)\,f''(x)}{f'(x)^2}$.`,
          r`In $x^*$ si ha $f(x^*) = 0$ e $f'(x^*) \ne 0$, quindi $g'(x^*) = 0$. È il caso migliore possibile del metodo del punto fisso.`,
        ]),
        def('Che cosa succede in un punto di minimo', r`In un minimo la derivata è zero e la tangente è orizzontale. Ci sono due casi.

1. **Parti da un minimo che non è uno zero.** La tangente non taglia mai l’asse e la formula dividerebbe per zero, quindi il metodo si ferma subito. Con $f(x) = x^2 - 2$ succede in $x_0 = 0$. Anche partire lì vicino è un guaio, perché da $x_0 = 0.01$ il primo passo salta a circa $100$.
2. **Lo zero è anche un minimo.** Con $f(x) = (x - 1)^2$ la curva tocca l’asse in $1$ senza attraversarlo. Lo zero è doppio, $f'(x^*) = 0$ e il teorema non vale. Newton arriva lo stesso, ma $x_{k+1} - 1 = \frac12(x_k - 1)$. L’errore si dimezza e basta, quindi la convergenza è solo **lineare**.`),
        trap(r`La convergenza è solo **locale**. Con $f(x) = x^3 - 2$ e $x_0 = 0$ il primo passo è già impossibile, perché $f'(0) = 0$. Quindi *Newton converge per ogni $x_0 \in [-2, 2]$* è falsa. E se la radice è multipla la convergenza c’è ma è soltanto lineare.`),
        q(r`$f(x) = x^3 - x - 1$ con $x_0 = 1$. Un passo di Newton dà…`, [r`$x_1 = 1.5$`, r`$x_1 = 0.5$`, r`$x_1 = 2$`], 0, r`$f(1) = -1$ e $f'(1) = 3 - 1 = 2$, quindi $x_1 = 1 + \frac12 = 1.5$. Chi sbaglia il segno ottiene $0.5$.`),
      ],
    },
    {
      title: 'Confronto e arresto',
      blocks: [
        p(r`| | Bisezione | Punto fisso | Newton |
|---|---|---|---|
| Che cosa serve | $f$ continua, cambio di segno | $g$ contrazione che resta nell’intervallo | $f'(x^*) \ne 0$ e $x_0$ vicino |
| Convergenza | globale | globale con le ipotesi | locale |
| Ordine | lineare, $C = \frac12$ | lineare, $C = |g'(x^*)|$ | quadratico |
| Costo a passo | una $f$ | una $g$ | una $f$ e una $f'$ |`),
        def('Quando fermarsi', r`Si chiede che siano piccoli **insieme** il residuo $|f(x_k)|$ e il passo $|x_k - x_{k-1}|$, sempre con un numero massimo di iterazioni. Uno solo non basta. Una funzione molto piatta ha residuo piccolo lontano dalla radice, un metodo lento fa passi piccoli lontano dalla radice.`),
        py(`
# f      la funzione
# df     la sua derivata
# x      il punto di partenza
# tol    ci si ferma quando il passo è più corto di così (10^-12)
# maxit  numero massimo di passi, per non girare all'infinito
def newton(f, df, x, tol=1e-12, maxit=50):
    for k in range(1, maxit + 1):
        nuovo = x - f(x) / df(x)   # dove la tangente taglia l'asse
        if abs(nuovo - x) <= tol:  # abs è il valore assoluto
            return nuovo, k        # il punto e quanti passi ha fatto
        x = nuovo                  # si riparte dal punto nuovo
    return x, maxit

def f(x):
    return x**2 - 2   # lo zero positivo è la radice di 2

def df(x):
    return 2*x        # la derivata di f

print(newton(f, df, 1.0))`, `
(1.414213562373095, 6)`),
        p(r`Se la derivata non è disponibile si può sostituire con il rapporto incrementale fra gli ultimi due punti. È il metodo delle **secanti**, che ha ordine circa $1.618$ e chiede una sola valutazione di $f$ a passo.`),
      ],
    },
  ],
  cards: [
    [r`Ipotesi del teorema degli zeri`, r`$f$ continua su $[a, b]$ e $f(a)f(b) < 0$. Garantisce **almeno** uno zero.`],
    [r`Che cosa vuol dire ordine $p$?`, r`$|x_{k+1} - x^*| \le C|x_k - x^*|^p$, con $C < 1$ se $p = 1$.`],
    [r`Errore della bisezione dopo $k$ passi`, r`Al più $(b - a)/2^k$.`],
    [r`Quanti passi di bisezione per un errore minore di $\delta$?`, r`Il primo intero $k > \log_2\frac{b-a}{\delta}$.`],
    [r`Radici che la bisezione non vede`, r`Quelle di molteplicità pari, perché $f$ non cambia segno.`],
    [r`Le due ipotesi di Banach e Caccioppoli`, r`$g$ manda $[a, b]$ in sé stesso **e** è una contrazione, $L < 1$.`],
    [r`Velocità del punto fisso`, r`Lineare con costante $|g'(x^*)|$.`],
    [r`Scala o spirale?`, r`Scala se $0 < g' < 1$, spirale se $-1 < g' < 0$.`],
    [r`Formula di Newton`, r`$x_{k+1} = x_k - f(x_k)/f'(x_k)$`],
    [r`Quando Newton è quadratico?`, r`Se la radice è semplice e si parte abbastanza vicino. Con radici multiple è solo lineare.`],
    [r`Perché Newton è veloce?`, r`È un punto fisso con $g'(x^*) = 0$.`],
    [r`Criterio di arresto`, r`Residuo piccolo e passo piccolo insieme, più un numero massimo di iterazioni.`],
    [r`Convergenza lineare e quadratica`, r`Lineare, l’errore si moltiplica ogni volta per $C < 1$. Quadratica, l’errore nuovo è circa il quadrato del vecchio.`],
    [r`Newton che parte da un minimo`, r`Lì $f'(x_0) = 0$, la tangente è orizzontale e il passo non esiste.`],
    [r`Newton quando lo zero è anche un minimo`, r`Lo zero è multiplo e la convergenza è solo lineare. Con $(x-1)^2$ l’errore si dimezza.`],
  ],
}
