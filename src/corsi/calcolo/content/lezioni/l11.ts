import { algo, def, ex, f, lemma, p, py, q, r, thm, trap, w, type Lesson } from '../../../../lesson/tipi'

export const l11: Lesson = {
  n: 11,
  intro: r`Addestrare una rete neurale vuol dire scendere da una montagna al buio. Non vedi la valle, senti solo la pendenza sotto i piedi. Fai un passo in discesa, ti fermi, senti di nuovo. Questo capitolo spiega come si capisce se sei arrivato in fondo, e soprattutto quanto lungo deve essere il passo.`,
  sections: [
    {
      title: 'Minimi locali e globali',
      blocks: [
        def('Punti di minimo', r`$x^*$ è un minimo **locale** se $f(x^*) \le f(x)$ per tutti gli $x$ abbastanza vicini. È **globale** se vale per ogni $x \in \R^n$. È in senso **stretto** se con $x \ne x^*$ vale $<$.`),
        p(r`Una funzione può avere un minimo globale solo, averne infiniti, avere tanti minimi locali o non averne nessuno. E $\arg\min f$ è il **punto** in cui si raggiunge il minimo, non il valore. Se serve un massimo si minimizza $-f$.`),
        trap(r`Nella definizione di minimo locale la disuguaglianza è **larga**, $\le$, e vale in un **intorno**. Con $<$ si ottiene il minimo locale stretto, con *per ogni $x$* quello globale.`),
      ],
    },
    {
      title: 'Gradiente e Hessiana',
      blocks: [
        p(r`Con più variabili si deriva rispetto a una alla volta, tenendo ferme le altre. Il vettore di queste derivate è il **gradiente** $\nabla f$, e punta dove la funzione cresce più in fretta. La matrice delle derivate seconde è l’**Hessiana** $\nabla^2 f$. È simmetrica se le derivate seconde sono continue, e descrive come curva la superficie.

Per esempio $f = x_1^2 + 3x_2^2$ ha $\nabla f = (2x_1,\ 6x_2)$ e $\nabla^2 f = \begin{pmatrix} 2 & 0 \\ 0 & 6 \end{pmatrix}$. Quando nella funzione c’è una norma, come in $\frac12\|Ax - b\|^2$, si fa come nell’ultima parte del capitolo.`),
        thm('Condizione del primo ordine', r`Se $x^*$ è un minimo locale e $f$ è derivabile con continuità, allora $\nabla f(x^*) = 0$.`),
        p(r`Il motivo è semplice. Se il gradiente non fosse zero ci sarebbe una direzione in discesa, e con un passetto da quella parte il valore calerebbe ancora.

Un punto con gradiente nullo si chiama **stazionario**. Un minimo è sempre stazionario, ma un punto stazionario può essere un minimo, un massimo o una sella.`),
        thm('Condizione del secondo ordine', r`$f$ ha derivate seconde continue. Se $\nabla f(x^*) = 0$ e l’Hessiana in $x^*$ è

- **definita positiva**, $x^*$ è un minimo locale stretto,
- **definita negativa**, è un massimo locale stretto,
- **indefinita**, è una sella.`),
        w('stazionari'),
        p(r`Se l’Hessiana è solo **semidefinita** non si può concludere. $x^3$ e $-x^4$ hanno tutte e due derivata seconda zero nell’origine, ma la prima ha un flesso e la seconda un massimo.`),
        ex('Dalla formula al verdetto', r`La funzione è $f(x, y) = x^2 + xy + y^2 - 3x$.`, r`Trova il punto stazionario di $f$ e stabilisci se è un minimo.`, [
          [r`Calcola il gradiente. Si deriva rispetto a una variabile tenendo ferma l’altra.`, r`\nabla f = (2x + y - 3,\ \ x + 2y)`],
          [r`Metti a zero le due componenti e risolvi il sistema. Dalla seconda si ricava $x$, poi si mette nella prima.`, r`x = -2y \;\Rightarrow\; -3y - 3 = 0 \;\Rightarrow\; (2, -1)`, r`L’unico punto stazionario.`],
          [r`Scrivi la matrice Hessiana, cioè le derivate seconde. Poi guarda il segno di determinante e traccia.`, r`\nabla^2 f = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix} \qquad \det = 3 > 0,\ \operatorname{tr} = 4 > 0`, r`Tutti e due positivi, quindi è definita positiva e il punto è un minimo.`],
        ]),
        trap(r`$\nabla f(x^*) = 0$ è **necessaria** per avere un minimo e in generale **non sufficiente**. In un appello l’affermazione falsa da trovare era proprio *gradiente nullo è condizione sufficiente per il minimo globale*. Diventa sufficiente solo se la funzione è convessa.`),
        q(r`Quanti punti stazionari ha $f = x_1^2 - 3x_2 + x_1x_3$?`, ['Uno, una sella', 'Nessuno', 'Infiniti'], 1, r`La derivata rispetto a $x_2$ vale $-3$ ovunque, quindi il gradiente non si annulla mai.`),
      ],
    },
    {
      title: 'Funzioni convesse',
      blocks: [
        def('Convessità', r`$f$ è convessa se per ogni $x, y$ e ogni $\alpha \in [0, 1]$

$$f(\alpha x + (1-\alpha)y) \;\br \le \alpha f(x) + (1-\alpha)f(y)$$

cioè il grafico sta **sotto ogni corda**. È strettamente convessa se vale $<$ per $x \ne y$ e $\alpha \in (0, 1)$.`),
        w('corda'),
        thm('Perché è comoda', r`Se $f$ è convessa ogni minimo locale è **globale**. Se è strettamente convessa il minimo globale è **al più uno**. Se è convessa e derivabile, $\nabla f(x^*) = 0$ è condizione **necessaria e sufficiente** per il minimo globale.`),
        p(r`Una funzione quadratica $q(x) = \frac12x^TQx + c^Tx + b$ con $Q$ simmetrica ha $\nabla q = Qx + c$ e $\nabla^2 q = Q$. È strettamente convessa se e solo se $Q$ è definita positiva, e il minimo risolve $Qx = -c$. Anche $\frac12\|Ax - b\|^2$ dei minimi quadrati è di questo tipo, con $Q = A^TA$.`),
        q(r`$f$ è strettamente convessa e $\nabla f(x^*) = 0$. Allora $x^*$ è…`, ['un punto di minimo globale', 'un minimo oppure un massimo', 'un punto di massimo globale'], 0, r`Con la convessità il gradiente nullo basta, e la convessità stretta dice anche che di minimi ce n’è uno solo.`),
      ],
    },
    {
      title: 'Scendere',
      blocks: [
        f(r`x_{k+1} = x_k + \ink{a}{\alpha_k}\,\ink{b}{p_k}`, [
          ['a', r`\alpha_k`, r`Il **passo**, un numero positivo. Nelle reti neurali si chiama *learning rate*.`],
          ['b', 'p_k', r`La **direzione** in cui ci si muove.`],
        ]),
        p(r`In un metodo di discesa il valore cala a ogni passo, $f(x_{k+1}) < f(x_k)$.`),
        lemma('Criterio per le direzioni di discesa', r`Se $p^T\nabla f(x) < 0$, allora $p$ è una direzione di discesa in $x$.`),
        p(r`Per un passo $\alpha$ piccolo vale $f(x + \alpha p) \approx f(x) + \alpha\,p^T\nabla f(x)$. Il numero $p^T\nabla f(x)$ è la pendenza che senti andando verso $p$, e se è negativa si scende.`),
        w('direzioni'),
        p(r`Il prodotto scalare è negativo quando l’angolo con il gradiente è ottuso. Se è **positivo** si sale. Se è **zero** il segno non dice niente e il punto si dichiara non classificabile.`),
        ex('Una domanda tipica', r`La funzione è $f = x_1^2x_3 + \log x_2$, il punto è $(-1, 2, -1)$ e la direzione è $p = (-5, 2, 1)$.`, r`Stabilisci se $p$ è una direzione di discesa, cioè se $p^T\nabla f$ è negativo.`, [
          [r`Calcola il gradiente e metti dentro le coordinate del punto.`, r`\nabla f = \left(2x_1x_3,\ \frac{1}{x_2},\ x_1^2\right) = \left(2, \tfrac12, 1\right)`],
          [r`Fai il prodotto scalare fra $p$ e il gradiente e guarda il segno.`, r`p^T\nabla f = -10 + 1 + 1 = -8 < 0`, r`È di discesa.`],
        ]),
        q(r`$f = x_1^2 + x_2^3$ nel punto $(1, 1)$. La direzione $p = (1, -1)$…`, ['non è di discesa', 'non è classificabile', 'è di discesa'], 2, r`$\nabla f = (2, 3)$ e $p^T\nabla f = 2 - 3 = -1 < 0$.`),
      ],
    },
    {
      title: 'Il metodo del gradiente',
      blocks: [
        p(r`L’opposto del gradiente è sempre una direzione di discesa, perché $-\nabla f^T\nabla f = -\|\nabla f\|^2 < 0$. Scegliendo quella si ottiene

$$x_{k+1} = x_k - \alpha_k\nabla f(x_k)$$`),
        w('discesa-mappa'),
        algo('gradiente'),
        ex('Un passo a mano', r`La funzione è $f(u, v) = u^2 + 3v^2$. Si parte dal punto $x_0 = (1, 1)$ con passo $\alpha = 0.1$.`, r`Calcola il punto $x_1$ con un passo del metodo del gradiente e controlla che $f$ sia scesa.`, [
          [r`Calcola il gradiente nel punto di partenza, dove $u = 1$ e $v = 1$.`, r`\nabla f = (2u,\ 6v) = (2, 6)`],
          [r`Togli dal punto di partenza $\alpha$ volte il gradiente.`, r`x_1 = (1, 1) - 0.1\,(2, 6) = (0.8,\ 0.4)`],
          [r`Calcola $f$ nel punto di partenza e in quello di arrivo.`, r`f(x_0) = 4 \qquad f(x_1) = 0.64 + 0.48 = 1.12`, r`Il valore è sceso.`],
        ]),
        thm('Dove porta', r`Se $f$ è derivabile con continuità e il passo è scelto bene, per esempio con la regola di Armijo che trovi più avanti, il metodo del gradiente porta a un **punto stazionario** da qualunque $x_0$, purché i punti non scappino all’infinito.`),
        trap(r`Converge a un punto con $\nabla f(x^*) = 0$. *Converge al minimo globale* e *converge sempre a un minimo* sono sbagliate. Vale il minimo globale solo se $f$ è convessa. Altrimenti il punto di arrivo dipende da dove sei partito, come si vede sulla mappa con le due conche.`),
        q(r`$f = x_1^2 + 2x_1x_2$, $x_0 = (1, 1)$, $\alpha = \frac14$. Il primo passo del gradiente dà…`, [r`$(2, \tfrac32)$`, r`$(0, \tfrac12)$`, r`$(-3, -1)$`], 1, r`$\nabla f = (2x_1 + 2x_2,\ 2x_1) = (4, 2)$, quindi $(1, 1) - \frac14(4, 2) = (0, \frac12)$.`),
      ],
    },
    {
      title: 'La scelta del passo',
      blocks: [
        ex('Perché il passo ha un limite', r`La parabola $f(x) = \frac\lambda2x^2$, con $\lambda > 0$, ha il minimo in $0$ e derivata $\lambda x$.`, r`Trova per quali passi $\alpha$ il metodo del gradiente si avvicina al minimo.`, [
          [r`Scrivi un passo del metodo e raccogli $x_k$.`, r`x_{k+1} = x_k - \alpha\,\lambda x_k = (1 - \alpha\lambda)\,x_k`, r`Un passo moltiplica la distanza dal minimo per $1 - \alpha\lambda$.`],
          [r`La distanza dal minimo si riduce solo se il numero davanti a $x_k$ sta fra $-1$ e $1$. Ricava $\alpha$.`, r`|1 - \alpha\lambda| < 1 \;\Longleftrightarrow\; 0 < \alpha < \frac2\lambda`],
          [r`Prova con un passo troppo lungo, $\lambda = 10$ e $\alpha = 0.3$.`, r`\lambda = 10,\ \alpha = 0.3 \;\Rightarrow\; 1 - \alpha\lambda = -2`, r`Passo troppo lungo. Si salta dall’altra parte e si finisce due volte più lontano.`],
        ]),
        p(r`Con più variabili ogni direzione ha la sua curvatura, e sono gli autovalori dell’Hessiana. Il passo deve andare bene per la direzione più ripida, quindi comanda l’autovalore più grande.`),
        w('passo'),
        def('Passo costante', r`Per una quadratica con Hessiana $H$ definita positiva il metodo arriva al minimo da qualunque punto se e solo se

$$0 < \alpha < \frac{2}{\lambda_{\max}(H)}$$

Troppo piccolo e servono moltissimi passi. Troppo grande e si rimbalza fra le pareti.`),
        q(r`$f = \frac12x^THx$ con $H = \operatorname{diag}(1, 10)$. Il gradiente a passo costante converge per ogni $x_0$ se e solo se…`, [r`$0 < \alpha < 0.2$`, r`$0 < \alpha < 2$`, r`$\alpha > 0$`], 0, r`Conta l’autovalore più grande, $2/10 = 0.2$.`),
        p(r`Invece di fissare il passo si può cercarlo ogni volta. Il **backtracking** parte da un passo grande e lo dimezza finché la discesa è abbastanza decisa.`),
        w('armijo'),
        f(r`f(x_k + \alpha p_k) \;\br \le\; f(x_k) + \ink{a}{c_1}\,\alpha\,\ink{b}{\nabla f(x_k)^Tp_k}`, [
          ['a', 'c_1', r`Un numero fra 0 e 1, di solito piccolo, che dice quanto pretendere.`],
          ['b', r`\nabla f(x_k)^Tp_k`, r`La pendenza lungo la direzione. È negativa, quindi la retta scende.`],
        ]),
        ex('Armijo con i numeri', r`La funzione è $f(x) = x^2$ e il punto è $x_k = 1$. La direzione è $p = -f'(1) = -2$ e $c_1 = \frac12$. La pendenza lungo $p$ è $2 \cdot (-2) = -4$.`, r`Parti da $\alpha = 1$ e dimezza finché vale $f(x_k + \alpha p) \le f(x_k) + c_1\,\alpha \cdot (-4)$.`, [
          [r`Prova $\alpha = 1$. Si arriva in $1 - 2 = -1$. Calcola $f$ lì e confronta.`, r`\alpha = 1 \;\Rightarrow\; \br f(-1) = 1 \;>\; 1 + \tfrac12 \cdot 1 \cdot (-4) = -1`, r`Non va bene. Il valore non è nemmeno sceso, quindi si dimezza.`],
          [r`Prova $\alpha = \tfrac12$. Si arriva in $1 - 1 = 0$. Calcola $f$ lì e confronta.`, r`\alpha = \tfrac12 \;\Rightarrow\; \br f(0) = 0 \;\le\; 1 + \tfrac12 \cdot \tfrac12 \cdot (-4) = 0`, r`Va bene, si accetta.`],
        ]),
        p(r`È la condizione di **Armijo**, o di decrescita sufficiente. In parole, il valore deve scendere almeno di una frazione $c_1$ di quanto prometteva la pendenza. Con una seconda condizione, sulla **curvatura**, che impedisce passi troppo corti, si ottengono le condizioni di **Wolfe**.`),
        algo('armijo'),
        def('Quando fermarsi', r`Quando $\|\nabla f(x_k)\| \le \varepsilon$, oppure quando la funzione o il punto cambiano pochissimo da un passo all’altro. Sempre con un numero massimo di iterazioni.`),
        py(`
def f(x):          # la funzione, x[0] e x[1] sono le due variabili
    return (x[0] - 1)**2 + 10*(x[1] - 2)**2

def grad(x):       # il gradiente, una derivata per variabile
    return np.array([2*(x[0] - 1), 20*(x[1] - 2)])

x = np.zeros(2)    # si parte da (0, 0)

# norm è la lunghezza del vettore
# ci si ferma quando il gradiente è quasi zero
while np.linalg.norm(grad(x)) > 1e-8:
    g = grad(x)
    a = 1.0        # si prova un passo lungo
    # finché Armijo non vale il passo si dimezza
    # c1 è 1e-4, e g @ g è il quadrato della lunghezza di g
    while f(x - a*g) > f(x) - 1e-4 * a * (g @ g):
        a = a / 2
    x = x - a*g    # il passo vero e proprio

print(x)           # il minimo è nel punto (1, 2)`, `
[1. 2.]`),
      ],
    },
    {
      title: 'Il gradiente stocastico',
      blocks: [
        p(r`Con milioni di dati la perdita è una media di milioni di termini, e calcolare il gradiente completo a ogni passo costa troppo. Il **gradiente stocastico** usa a ogni passo solo un gruppetto di dati, il *mini-batch* $B_k$. Qui $f_i$ è la perdita sul solo dato $i$ e $|B_k|$ è quanti dati ci sono nel gruppetto.

$$g_k = \frac{1}{|B_k|}\sum_{i\in B_k}\nabla f_i(x_k) \qquad x_{k+1} = x_k - \alpha_kg_k$$`),
        w('stocastico'),
        p(r`Un giro completo sui dati è un’**epoca**, e a ogni epoca gli indici si rimescolano. Con passo costante ci si avvicina in fretta e poi si oscilla attorno al minimo, e la funzione può anche salire fra un passo e l’altro. Per smorzare le oscillazioni il passo deve calare, ma non troppo in fretta.

$$\sum_k\alpha_k = \infty \qquad \sum_k\alpha_k^2 < \infty$$

Per esempio $\alpha_k = \alpha_0/(k+1)$ va bene.`),
      ],
    },
    {
      title: 'Il gradiente di una norma',
      blocks: [
        p(r`Le funzioni da rendere minime contengono quasi sempre una norma. Succede nei minimi quadrati del capitolo 8, nella regolarizzazione del capitolo 9 e quando si toglie la sfocatura da un’immagine, nel capitolo 13. Il gradiente si trova con poche regole, e tutte escono da un conto che puoi rifare una componente alla volta.

La norma qui è sempre la norma 2, cioè la lunghezza del vettore. Con tre componenti $\|v\|^2 = v_1^2 + v_2^2 + v_3^2$.`),
        ex('Una norma al quadrato', r`La funzione è $f(v) = \frac12\|v\|^2$ e il vettore è $v = (v_1, v_2, v_3)$.`, r`Calcola il gradiente, cioè le tre derivate messe in fila.`, [
          [r`Scrivi la norma con le componenti.`, r`f(v) = \tfrac12\,(v_1^2 + v_2^2 + v_3^2)`],
          [r`Deriva rispetto a $v_1$ tenendo ferme le altre due.`, r`\frac{\partial f}{\partial v_1} = \tfrac12 \cdot 2v_1 = v_1`, r`In $v_2^2$ e $v_3^2$ non c’è $v_1$, quindi la loro derivata è zero. Il $2$ che scende dall’esponente si semplifica con $\frac12$, ed è per questo che si mette $\frac12$ davanti.`],
          [r`Le altre due derivate vengono allo stesso modo. Mettile in fila.`, r`\nabla f(v) = (v_1,\ v_2,\ v_3) = v`, r`Senza $\frac12$ davanti verrebbe $2v$.`],
        ]),
        ex('Con una matrice dentro la norma', r`La funzione è $f(x) = \frac12\|Ax - b\|^2$ con $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \\ 1 & 0 \end{pmatrix}$ e $b = \begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix}$. L’incognita è $x = (x_1, x_2)$.`, r`Calcola il gradiente di $f$, poi il suo valore nel punto $x = (1, 1)$.`, [
          [r`Calcola il vettore dentro la norma, una riga per volta.`, r`Ax - b = \begin{pmatrix} x_1 + 2x_2 - 1 \\ x_2 \\ x_1 + 1 \end{pmatrix}`],
          [r`Scrivi $f$ con le componenti. Sono tre quadrati, uno per riga.`, r`f = \tfrac12\big[(x_1 + 2x_2 - 1)^2 \br + x_2^2 + (x_1 + 1)^2\big]`],
          [r`Deriva rispetto a $x_1$. Ogni quadrato dà la sua parentesi, moltiplicata per il numero che sta davanti a $x_1$ lì dentro.`, r`\frac{\partial f}{\partial x_1} = 1\,(x_1 + 2x_2 - 1) \br + 0\,(x_2) + 1\,(x_1 + 1)`, r`I numeri $1, 0, 1$ sono la prima **colonna** di $A$.`],
          [r`Deriva rispetto a $x_2$ allo stesso modo.`, r`\frac{\partial f}{\partial x_2} = 2\,(x_1 + 2x_2 - 1) \br + 1\,(x_2) + 0\,(x_1 + 1)`, r`I numeri $2, 1, 0$ sono la seconda **colonna** di $A$.`],
          [r`Ogni derivata è una colonna di $A$ per il vettore $Ax - b$. Le colonne di $A$ sono le righe di $A^T$, quindi le due derivate insieme sono un prodotto solo.`, r`\nabla f(x) = A^T(Ax - b)`],
          [r`Metti $x = (1, 1)$. Prima calcola $Ax - b$, poi moltiplica per $A^T$.`, r`Ax - b = (2,\ 1,\ 2) \qquad\br \nabla f(1, 1) = (2 + 0 + 2,\ 4 + 1 + 0) = (4, 5)`],
        ]),
        f(r`\nabla\,\ink{a}{\tfrac12}\|\ink{b}{Ax - b}\|^2 = \ink{c}{A^T}(\ink{b}{Ax - b})`, [
          ['a', r`\tfrac12`, r`Fa sparire il $2$ che scende dal quadrato. Se non c’è, il gradiente è $2A^T(Ax - b)$.`],
          ['b', 'Ax - b', r`Il vettore dentro la norma, con una componente per ogni riga di $A$.`],
          ['c', 'A^T', r`Esce dalla derivata di $Ax$. Va sempre a sinistra.`],
        ]),
        p(r`**Un controllo veloce.** Il gradiente ha tante componenti quante ne ha $x$. Se $A$ ha $m$ righe e $n$ colonne, $Ax - b$ ha $m$ componenti e $A^T$ è $n \times m$, quindi $A^T(Ax - b)$ ne ha $n$, proprio come $x$. Con $A(Ax - b)$ le dimensioni non tornano, a meno che $A$ sia quadrata.`),
        ex('E se il quadrato non c’è?', r`La funzione è $f(x) = \frac12\|Ax - b\|$, senza il quadrato. $A$, $b$ e il punto $(1, 1)$ sono quelli dell’esempio di prima.`, r`Calcola il gradiente, poi il suo valore in $(1, 1)$.`, [
          [r`La norma è una radice. Chiama $s$ quello che c’è sotto.`, r`\|Ax - b\| = \sqrt{s} \qquad s = \|Ax - b\|^2`],
          [r`La derivata di $\sqrt s$ è $\frac{1}{2\sqrt s}$ per la derivata di $s$. Il gradiente di $s$ lo conosci già.`, r`\nabla\|Ax - b\| = \frac{2A^T(Ax - b)}{2\,\|Ax - b\|} \br = \frac{A^T(Ax - b)}{\|Ax - b\|}`, r`Vale solo se $Ax \ne b$, perché per zero non si divide.`],
          [r`Moltiplica per il $\frac12$ che sta davanti.`, r`\nabla f(x) = \frac{A^T(Ax - b)}{2\,\|Ax - b\|}`],
          [r`Metti i numeri. Sopra c’è $(4, 5)$, sotto la lunghezza di $(2, 1, 2)$.`, r`\|(2, 1, 2)\| = \sqrt{4 + 1 + 4} = 3 \qquad\br \nabla f(1, 1) = \tfrac16\,(4, 5) = \left(\tfrac23,\ \tfrac56\right)`],
        ]),
        trap(r`**La prima cosa da guardare è il quadrato.** Con $\frac12\|Ax - b\|^2$ il gradiente è $A^T(Ax - b)$. Con $\frac12\|Ax - b\|$ la norma finisce anche sotto. Il $\frac12$ davanti serve solo quando c’è il quadrato, quindi se lo trovi senza quadrato leggi bene le risposte. Se nessuna ha una norma al denominatore, nel testo il quadrato è stato dimenticato e quella giusta è $A^T(Ax - b)$.`),
        p(r`**Le regole in fila.** $x$ è sempre il vettore rispetto a cui si deriva.

| funzione | gradiente |
|---|---|
| $c^Tx$ | $c$ |
| $\frac12\|x\|^2$ | $x$ |
| $\|x\|$ con $x \ne 0$ | $x\,/\,\|x\|$ |
| $\frac12\|Ax - b\|^2$ | $A^T(Ax - b)$ |
| $\|Ax - b\|^2$ | $2A^T(Ax - b)$ |
| $\frac12\|Ax - b\|$ con $Ax \ne b$ | $\dfrac{A^T(Ax - b)}{2\,\|Ax - b\|}$ |
| $\frac12x^TQx$ con $Q$ simmetrica | $Qx$ |

Il gradiente di una somma è la somma dei gradienti. Così la funzione con la multa, $\frac12\|Ax - b\|^2 + \frac\lambda2\|x\|^2$, ha gradiente $A^T(Ax - b) + \lambda x$.

**A che cosa serve.** Nel punto di minimo il gradiente è zero. Da $A^T(Ax - b) = 0$ escono le equazioni normali $A^TAx = A^Tb$ del capitolo 8. Da $A^T(Ax - b) + \lambda x = 0$ esce la regolarizzazione $(A^TA + \lambda I)x = A^Tb$ dei capitoli 9 e 13.`),
        py(`
import numpy as np

A = np.array([[1, 2], [0, 1], [1, 0]])  # tre righe e due colonne
b = np.array([1, 0, -1])
x = np.array([1, 1])        # il punto in cui serve il gradiente

v = A @ x - b               # il vettore dentro la norma
g = A.T @ v                 # A.T è la trasposta di A
print(v)
print(g)                    # gradiente con il quadrato

# senza il quadrato si divide per due volte la norma
print(g / (2 * np.linalg.norm(v)))`, `
[2 1 2]
[4 5]
[0.66666667 0.83333333]`),
        q(r`Sia $f(x) = \frac12\|Ax - b\|_2^2$. Quanto vale $\nabla f(x)$?`, [r`$A(Ax - b)$`, r`$A^T(Ax - b)$`, r`$Ax - b$`], 1, r`Ogni derivata è una colonna di $A$ per il vettore $Ax - b$, e tutte insieme fanno $A^T(Ax - b)$.`),
        q(r`Sia $f(x) = \frac12\|Ax - b\|_2^2 + \frac\lambda2\|x\|_2^2$ con $\lambda > 0$. Quanto vale il gradiente in $x = 0$?`, [r`$-A^Tb$`, r`$\lambda$`, r`$0$`], 0, r`Il gradiente è $A^T(Ax - b) + \lambda x$. Con $x = 0$ spariscono $Ax$ e $\lambda x$, e resta $-A^Tb$.`),
      ],
    },
  ],
  cards: [
    [r`Definizione di minimo locale`, r`$f(x^*) \le f(x)$ per ogni $x$ in un intorno di $x^*$. La disuguaglianza è larga.`],
    [r`$\nabla f(x^*) = 0$ basta per dire che è un minimo?`, r`No, è solo necessaria. Basta se $f$ è convessa.`],
    [r`Hessiana definita positiva, negativa, indefinita`, r`Minimo locale stretto, massimo locale stretto, sella.`],
    [r`Hessiana semidefinita`, r`Non si può concludere, serve un altro ragionamento.`],
    [r`In due variabili, $\det > 0$ e $\operatorname{tr} > 0$`, r`Minimo. Con $\operatorname{tr} < 0$ massimo. Con $\det < 0$ sella.`],
    [r`Definizione di funzione convessa`, r`$f(\alpha x + (1-\alpha)y) \le \alpha f(x) + (1-\alpha)f(y)$, il grafico sta sotto ogni corda.`],
    [r`Quando $p$ è una direzione di discesa?`, r`Quando $p^T\nabla f(x) < 0$. Se è zero non si può dire.`],
    [r`Il metodo del gradiente`, r`$x_{k+1} = x_k - \alpha_k\nabla f(x_k)$`],
    [r`A che cosa converge?`, r`A un punto stazionario. Al minimo globale solo se $f$ è convessa.`],
    [r`Passo costante per una quadratica`, r`Converge se e solo se $0 < \alpha < 2/\lambda_{\max}$.`],
    [r`Condizione di Armijo`, r`$f(x_k + \alpha p_k) \le f(x_k) + c_1\alpha\nabla f(x_k)^Tp_k$`],
    [r`Come funziona il backtracking?`, r`Si parte da un passo grande e lo si riduce finché vale Armijo.`],
    [r`Condizioni sul passo del gradiente stocastico`, r`$\sum\alpha_k = \infty$ e $\sum\alpha_k^2 < \infty$`],
    [r`Il gradiente di $\frac12\|x\|_2^2$`, r`$x$. Senza $\frac12$ davanti è $2x$.`],
    [r`Il gradiente di $\frac12\|Ax - b\|_2^2$`, r`$A^T(Ax - b)$. Mettendolo a zero escono le equazioni normali.`],
    [r`Il gradiente di $\frac12\|Ax - b\|_2$, senza il quadrato`, r`$\dfrac{A^T(Ax - b)}{2\,\|Ax - b\|_2}$, dove $Ax \ne b$.`],
    [r`Il gradiente di $\frac12\|Ax - b\|_2^2 + \frac\lambda2\|x\|_2^2$`, r`$A^T(Ax - b) + \lambda x$`],
    [r`Perché si mette $\frac12$ davanti alla norma al quadrato?`, r`Derivando scende un $2$ dall’esponente, e $\frac12$ lo semplifica. Il punto di minimo resta lo stesso.`],
  ],
}
