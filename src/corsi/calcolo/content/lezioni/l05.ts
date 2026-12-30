import { algo, def, ex, f, p, py, q, r, thm, trap, w, type Lesson } from '../../../../lesson/tipi'

export const l05: Lesson = {
  n: 5,
  intro: r`Moltiplicare due matrici è facile. Fare il contrario, cioè spezzare una matrice in due pezzi semplici, è molto più utile. Una volta spezzata, risolvere un sistema diventa una faccenda di pochi conti. L’algoritmo lo conosci già, è l’eliminazione di Gauss con un quaderno accanto su cui segnare quello che si fa.`,
  sections: [
    {
      title: 'Perché fattorizzare',
      blocks: [
        p(r`Fattorizzare vuol dire scrivere $A$ come prodotto di matrici più comode. Una buona fattorizzazione dà tre vantaggi. Le operazioni successive costano poco, gli arrotondamenti restano sotto controllo e si vedono proprietà che prima erano nascoste.

Le famiglie sono due. Quelle **triangolari**, LU e Cholesky, servono per i sistemi lineari. Quelle **ortogonali**, come la SVD del prossimo capitolo, servono per i minimi quadrati e per l’analisi dei dati.`),
        f(r`\ink{a}{A} = \ink{b}{L}\,\ink{c}{U}`, [
          ['a', 'A', r`La matrice di partenza, quadrata.`],
          ['b', 'L', r`Triangolare inferiore, cioè con soli zeri sopra la diagonale, e con tutti **1 sulla diagonale**. Contiene i moltiplicatori.`],
          ['c', 'U', r`Triangolare superiore, cioè con soli zeri sotto la diagonale. È quello che resta alla fine dell’eliminazione.`],
        ]),
        p(r`Serve a risolvere $Ax = b$. Con $LU$ al posto di $A$ il sistema si divide in due sistemi triangolari, che si risolvono un’incognita alla volta. Come si fa lo vedi nel capitolo 7.`),
        trap(r`Nei quiz più vecchi si scrive $A = LR$. La $R$ è la stessa matrice che qui si chiama $U$, triangolare superiore. Un’alternativa che dice *$L$ con tutti 0 sulla diagonale* oppure *$R$ triangolare inferiore* è sbagliata.`),
      ],
    },
    {
      title: 'Calcolare L e U a mano',
      blocks: [
        p(r`Al passo $k$ si annullano i numeri sotto l’elemento diagonale, che si chiama **pivot**. A ogni riga sotto si sottrae un multiplo della riga del pivot.

1. Il moltiplicatore è $\ell_{ik} = \dfrac{\text{numero da annullare}}{\text{pivot}}$, dove $i$ è la riga e $k$ la colonna del numero da annullare.
2. La riga $i$ diventa riga $i$ meno $\ell_{ik}$ volte la riga $k$.
3. Il moltiplicatore si scrive in $L$, nella stessa posizione del numero annullato.

Nelle formule righe e colonne si contano da 1, quindi $\ell_{21}$ sta nella **seconda** riga e nella **prima** colonna. Nel codice Python si conta da 0 e lo stesso numero è ~L[1, 0]~.`),
        w('passi-lu'),
        p(r`Perché in $L$ finiscono proprio i moltiplicatori? Guarda $A = \begin{pmatrix} 2 & 1 \\ 6 & 5 \end{pmatrix}$. Il moltiplicatore è $6/2 = 3$ e il passo toglie alla seconda riga tre volte la prima. Lo stesso passo si può scrivere come un prodotto.

$$\begin{pmatrix} 1 & 0 \\ -3 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 6 & 5 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix} = U$$

Per tornare da $U$ ad $A$ si fa il contrario, cioè si **aggiunge** tre volte la prima riga. La matrice che lo fa ha $+3$ al posto di $-3$, ed è $L$.

$$\begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 6 & 5 \end{pmatrix} = A$$

Con una matrice più grande si fa lo stesso a ogni passo, e ogni moltiplicatore va in $L$ nel posto del numero che ha annullato.`),
        ex('Un esempio completo', r`La matrice è $A = \begin{pmatrix} 2 & 1 & 1 \\ 4 & -6 & 0 \\ -2 & 7 & 2 \end{pmatrix}$.`, r`Trova $L$ e $U$ con $A = LU$, dove $L$ è triangolare inferiore con tutti 1 sulla diagonale e $U$ è triangolare superiore.`, [
          [r`Azzera il $4$ della seconda riga. Il moltiplicatore è quel numero diviso il pivot $2$. Poi togli dalla seconda riga la prima, moltiplicata per il moltiplicatore.`, r`\ell_{21} = \tfrac42 = 2, \quad \br R_2 - 2R_1 = (0, -8, -2)`],
          [r`Fai lo stesso con il $-2$ della terza riga.`, r`\ell_{31} = \tfrac{-2}{2} = -1, \quad \br R_3 + R_1 = (0, 8, 3)`, r`Togliere $-1$ volte una riga vuol dire sommarla.`],
          [r`Passa alla seconda colonna e azzera l’$8$ rimasto nella terza riga. Il pivot adesso è il numero sulla diagonale della seconda riga.`, r`\ell_{32} = \tfrac{8}{-8} = -1, \quad \br R_3 + R_2 = (0, 0, 1)`, r`Qui il pivot è $-8$, quello della matrice **aggiornata**, non il $-6$ di partenza.`],
          [r`Metti i tre moltiplicatori in $L$ e le righe che hai ottenuto in $U$.`, r`L = \begin{pmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ -1 & -1 & 1 \end{pmatrix} \qquad U = \begin{pmatrix} 2 & 1 & 1 \\ 0 & -8 & -2 \\ 0 & 0 & 1 \end{pmatrix}`, r`Controllo sulla terza riga, $-1\cdot(2,1,1) - 1\cdot(0,-8,-2) + (0,0,1) = (-2, 7, 2)$.`],
        ]),
        trap(r`Il segno dei moltiplicatori fa sbagliare molti. In $L$ va scritto quante volte hai **sottratto** la riga del pivot. Se hai sommato la riga una volta, in $L$ ci va $-1$.`),
        algo('lu'),
      ],
    },
    {
      title: 'Quanto costa',
      blocks: [
        p(r`**Si contano le moltiplicazioni.** Prendi una matrice $4 \times 4$. Al primo passo le righe sotto il pivot sono 3 e in ognuna si aggiornano 3 numeri, quindi $3 \cdot 3 = 9$ moltiplicazioni. Al secondo passo restano 2 righe con 2 numeri, cioè 4. All’ultimo passo ne resta una. In tutto $9 + 4 + 1 = 14$.

Con una matrice $n \times n$ si sommano allo stesso modo i quadrati da $(n-1)^2$ fino a $1$. Quando $n$ è grande il totale è quasi uguale a

$$\frac{n^3}{3}$$

| $n$ | moltiplicazioni | $n^3/3$ |
|---|---|---|
| $10$ | $285$ | $333$ |
| $100$ | $328\,350$ | $333\,333$ |
| $1000$ | $332\,833\,500$ | $333\,333\,333$ |

Le addizioni sono altrettante. Le divisioni che servono per i moltiplicatori sono molte di meno e non si contano.`),
        p(r`**Quando conta il 3 e quando sparisce.** Se ti chiedono **quante** moltiplicazioni servono, il 3 conta. Con $n = 30$ la LU ne fa circa $\frac{30^3}3 = \frac{27000}3 = 9000$.

Se ti chiedono **quante volte di più** costa una matrice più grande, si dividono i due costi. Il 3 c’è sopra e sotto, e si semplifica.

$$\frac{(2n)^3/3}{n^3/3} = \frac{8n^3}{n^3} = 8$$

Raddoppiando $n$ il lavoro diventa circa **otto volte** tanto. Per questo spesso si scrive $O(n^3)$, che dice come cresce il costo e lascia fuori il numero davanti.`),
        ex('Quante moltiplicazioni', r`Una matrice ha $n = 300$ righe e 300 colonne. Un’altra ne ha 600.`, r`Calcola quante moltiplicazioni fa circa la LU con la prima e con la seconda. Poi confrontale.`, [
          [r`Metti $n = 300$ in $\frac{n^3}3$.`, r`\frac{300^3}{3} = \frac{27\,000\,000}{3} = 9\,000\,000`],
          [r`Metti $n = 600$ nella stessa formula.`, r`\frac{600^3}{3} = \frac{216\,000\,000}{3} = 72\,000\,000`],
          [r`Dividi il secondo costo per il primo.`, r`\frac{72\,000\,000}{9\,000\,000} = 8`, r`Viene $2^3$, perché $n$ è raddoppiato.`],
        ]),
        q(r`Quante moltiplicazioni fa circa la LU di una matrice $60 \times 60$?`, ['$216\\,000$', '$72\\,000$', '$36\\,000$'], 1, r`$60^3 = 216\,000$, e diviso 3 fa $72\,000$.`),
        q(r`La fattorizzazione LU di una matrice $1000 \times 1000$ richiede un secondo. Quanto ci vuole circa per una $2000 \times 2000$?`, ['2 secondi', '4 secondi', '8 secondi'], 2, r`Si fa il rapporto fra i due costi, $\frac{2000^3/3}{1000^3/3} = 2^3 = 8$. Il 3 si semplifica.`),
      ],
    },
    {
      title: 'Quando il pivot è zero',
      blocks: [
        p(r`Se un pivot è zero non si può dividere e l’eliminazione si blocca, anche quando la matrice è perfettamente invertibile. Succede con $\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$, che ha determinante $-1$.`),
        thm('Quando esiste $A = LU$ senza scambi', r`Una matrice quadrata $A$ si scrive come $A = LU$, con tutti 1 sulla diagonale di $L$ e $U$ non singolare, **se e solo se** tutti i suoi minori principali di testa sono diversi da zero. In quel caso $L$ e $U$ sono uniche. I minori di testa sono i determinanti dei quadrati in alto a sinistra, visti nel capitolo 4.`),
        p(r`I pivot hanno anche una formula, $u_{kk} = \dfrac{\det A_k}{\det A_{k-1}}$, dove $A_k$ è il quadrato $k \times k$ in alto a sinistra e $\det A_0 = 1$. Per l’esempio di prima vengono $2$, $-16/2 = -8$ e $-16/(-16) = 1$.`),
        trap(r`Guardare la diagonale di $A$ non basta, perché i pivot cambiano a ogni passo. La matrice $\begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 5 \\ 1 & 3 & 4 \end{pmatrix}$ ha diagonale $1, 4, 4$ e si blocca al secondo passo. Al contrario $\begin{pmatrix} 1 & 2 \\ 3 & 0 \end{pmatrix}$ ha uno zero in diagonale e funziona benissimo. L’unico pivot che si legge direttamente in $A$ è il primo.`),
        q(r`$A = \begin{pmatrix} 1 & 2 & 0 \\ 2 & 4 & 1 \\ 1 & 1 & 3 \end{pmatrix}$. La fattorizzazione $A = LU$ senza scambi…`, ['esiste, perché la diagonale non ha zeri', 'non esiste, perché al secondo passo il pivot è nullo', r`esiste solo se $A$ è simmetrica`], 1, r`$R_2 - 2R_1 = (0, 0, 1)$, quindi il secondo pivot è zero. In accordo col teorema, $\det A_2 = 1\cdot4 - 2\cdot2 = 0$.`),
      ],
    },
    {
      title: 'Il pivoting parziale',
      blocks: [
        p(r`In teoria basta un pivot diverso da zero. Con un numero finito di cifre serve di più, perché un pivot minuscolo produce moltiplicatori enormi, che ingigantiscono gli arrotondamenti e cancellano gli altri numeri.`),
        w('pivot-piccolo'),
        def('Pivoting parziale', r`Al passo $k$ si cerca nella colonna $k$, dalla riga $k$ in giù, l’elemento di **modulo massimo**, cioè il più grande senza guardare il segno. Si scambia la sua riga con la riga $k$ e poi si elimina. Così tutti i moltiplicatori hanno $|\ell_{ik}| \le 1$.`),
        thm('Con gli scambi esiste sempre', r`Per ogni matrice quadrata $A$ esiste una matrice di permutazione $P$ tale che

$$PA = LU$$

con $L$ triangolare inferiore, tutti 1 sulla diagonale, e $U$ triangolare superiore. $PA$ è la matrice $A$ con le righe scambiate. Se $A$ è non singolare si arriva in fondo in $n - 1$ passi e $U$ è non singolare.`),
        p(r`La $P$ si ottiene applicando all’identità gli stessi scambi fatti su $A$. Se si scambiano due righe quando in $L$ c’è già qualcosa, si scambiano anche i moltiplicatori già scritti. Il costo resta $n^3/3$. Nella pratica il metodo è **stabile**, cioè gli arrotondamenti restano piccoli lungo tutto il conto. Senza pivoting in generale non lo è.`),
        ex('Pivoting a mano', r`La matrice è $A = \begin{pmatrix} 0 & 2 & 1 \\ 1 & -2 & -3 \\ 2 & 3 & 1 \end{pmatrix}$.`, r`Trova $L$ e $U$ con $PA = LU$ usando il pivoting, cioè portando ogni volta sulla diagonale il numero più grande in valore assoluto.`, [
          [r`Cerca nella prima colonna il numero più grande in valore assoluto e porta la sua riga in cima.`, r`PA = \begin{pmatrix} 2 & 3 & 1 \\ 1 & -2 & -3 \\ 0 & 2 & 1 \end{pmatrix}`, r`È il 2 in basso. Si scambiano la prima e la terza riga.`],
          [r`Azzera i numeri sotto il pivot della prima colonna.`, r`\ell_{21} = \tfrac12, \quad \br R_2 \to \left(0, -\tfrac72, -\tfrac72\right) \quad \br \ell_{31} = 0`, r`La terza riga comincia già con zero e non cambia.`],
          [r`Passa alla seconda colonna. Confronta i due numeri dalla diagonale in giù e decidi se serve uno scambio.`, r`\left|-\tfrac72\right| > |2|`, r`Nessuno scambio al secondo passo.`],
          [r`Azzera il $2$ rimasto sotto il pivot $-\tfrac72$.`, r`\ell_{32} = \frac{2}{-7/2} = -\tfrac47, \quad \br R_3 \to (0, 0, -1)`],
          [r`Metti i moltiplicatori in $L$ e le righe ottenute in $U$.`, r`L = \begin{pmatrix} 1 & 0 & 0 \\ \tfrac12 & 1 & 0 \\ 0 & -\tfrac47 & 1 \end{pmatrix} \quad \br U = \begin{pmatrix} 2 & 3 & 1 \\ 0 & -\tfrac72 & -\tfrac72 \\ 0 & 0 & -1 \end{pmatrix}`, r`Moltiplicando $LU$ si ritrova $PA$.`],
        ]),
        py(`
import scipy.linalg

A = np.array([[0, 2, 1], [1, -2, -3], [2, 3, 1]])
# lu restituisce tre matrici, con A = P L U
P, L, U = scipy.linalg.lu(A)

# @ è il prodotto fra matrici
# allclose controlla che siano uguali, a meno degli arrotondamenti
print(np.allclose(A, P @ L @ U))

# P.T è la trasposta di P, e dà la forma PA = LU del teorema
print(np.allclose(P.T @ A, L @ U))`, `
True
True`),
      ],
    },
    {
      title: 'La fattorizzazione di Cholesky',
      blocks: [
        thm('Cholesky', r`Se $A$ è **simmetrica e definita positiva**, esiste un’unica matrice $L$ triangolare **inferiore** con diagonale positiva tale che

$$A = LL^T$$

Il costo è circa $n^3/6$, la metà della LU.`),
        p(r`Se $A$ è simmetrica, la metà sopra la diagonale ripete quella sotto. Per questo basta una matrice sola, $L$, e il secondo fattore è la sua trasposta. Il lavoro si dimezza.

Le formule fanno paura solo a vederle scritte in generale. A mano si scrive $LL^T$ con delle incognite e si confronta con $A$, un elemento alla volta.`),
        p(r`**Il costo con i numeri.** Una matrice $300 \times 300$ chiede circa $\frac{300^3}6 = 4\,500\,000$ moltiplicazioni con Cholesky e $\frac{300^3}3 = 9\,000\,000$ con la LU. Se $n$ raddoppia anche Cholesky costa 8 volte tanto, perché il 6 si semplifica come faceva il 3.`),
        w('cholesky-mano'),
        ex('Una 3 per 3', r`La matrice $A = \begin{pmatrix} 4 & 2 & 2 \\ 2 & 5 & 1 \\ 2 & 1 & 5 \end{pmatrix}$ è simmetrica e definita positiva.`, r`Trova $L$ triangolare inferiore con $A = LL^T$, una colonna per volta.`, [
          [r`Prima colonna. In cima va la radice di $a_{11}$. I numeri sotto sono quelli di $A$ divisi per quella radice.`, r`\ell_{11} = \sqrt4 = 2, \quad\br \ell_{21} = \tfrac22 = 1, \quad\br \ell_{31} = \tfrac22 = 1`],
          [r`Seconda colonna. Togli da $a_{22}$ il quadrato di $\ell_{21}$ e fai la radice. Poi togli da $a_{32}$ il prodotto $\ell_{31}\ell_{21}$ e dividi per $\ell_{22}$.`, r`\ell_{22} = \sqrt{5 - 1^2} = 2, \quad\br \ell_{32} = \frac{1 - 1\cdot1}{2} = 0`],
          [r`Terza colonna. Togli da $a_{33}$ i quadrati dei due numeri già trovati sulla terza riga e fai la radice.`, r`\ell_{33} = \sqrt{5 - 1^2 - 0^2} = 2`, r`Sotto radice c’è sempre l’elemento diagonale meno i quadrati già trovati sulla stessa riga.`],
          [r`Metti insieme le tre colonne.`, r`L = \begin{pmatrix} 2 & 0 & 0 \\ 1 & 2 & 0 \\ 1 & 0 & 2 \end{pmatrix}`, r`Moltiplicando $LL^T$ si ritrova $A$.`],
        ]),
        p(r`Se sotto una radice compare un numero negativo o zero, la matrice non era definita positiva. Quindi Cholesky è anche un **test**, il più economico che ci sia per controllare la definitezza.`),
        algo('cholesky'),
        trap(r`Essere simmetrica non basta. $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ è simmetrica ma ha determinante $-3$, quindi Cholesky non esiste. E la $L$ è triangolare **inferiore**, un’alternativa con $L$ superiore è sbagliata.`),
        q(r`Una matrice simmetrica e definita positiva ha 600 righe. Quante moltiplicazioni fa circa Cholesky?`, ['36 milioni', '72 milioni', '216 milioni'], 0, r`$600^3$ fa 216 milioni, e diviso 6 fa 36 milioni. Con la LU si divide per 3 e vengono 72 milioni.`),
        q(r`Quale di queste matrici ammette la fattorizzazione di Cholesky?`, [r`$\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 1 & 2 \end{pmatrix}$`], 1, r`Minori $2 > 0$ e $4 - 1 = 3 > 0$. La prima ha determinante $-3$, la terza ha uno zero sulla diagonale.`),
      ],
    },
  ],
  cards: [
    [r`Com’è fatta $L$ nella fattorizzazione LU?`, r`Triangolare inferiore con 1 sulla diagonale. Sotto ci sono i moltiplicatori $\ell_{ik}$.`],
    [r`Moltiplicatore al passo $k$`, r`$\ell_{ik} = a_{ik}^{(k)}/a_{kk}^{(k)}$, calcolato sulla matrice aggiornata.`],
    [r`Quando esiste $A = LU$ senza scambi, con $U$ non singolare?`, r`Se e solo se tutti i minori principali di testa sono diversi da zero.`],
    [r`$A$ invertibile garantisce la LU senza scambi?`, r`No. Controesempio $\begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$.`],
    [r`Pivoting parziale`, r`Si porta al posto del pivot l’elemento di modulo massimo della colonna. Così $|\ell_{ik}| \le 1$ e il metodo è stabile.`],
    [r`Che cosa dice $PA = LU$?`, r`Con una permutazione $P$ delle righe la fattorizzazione esiste per ogni matrice quadrata.`],
    [r`Costo di LU e di Cholesky`, r`Circa $n^3/3$ e circa $n^3/6$ moltiplicazioni. Con $n = 30$ sono 9000 e 4500.`],
    [r`Ipotesi di Cholesky`, r`$A$ simmetrica **e** definita positiva. Allora $A = LL^T$ con $L$ triangolare inferiore a diagonale positiva.`],
    [r`Che cosa succede se applichi Cholesky a una matrice non definita positiva?`, r`Sotto una radice compare un numero $\le 0$ e l’algoritmo si ferma. È anche un test di definitezza.`],
    [r`~scipy.linalg.lu~ che cosa restituisce?`, r`$P, L, U$ con $A = PLU$. La sua $P$ è la trasposta di quella in $PA = LU$.`],
    [r`Se $n$ raddoppia, quanto costa in più la LU? E Cholesky?`, r`8 volte tanto tutte e due. Nel rapporto fra i due costi il 3 e il 6 si semplificano e resta $2^3$.`],
    [r`In Python dove sta $\ell_{32}$?`, r`In ~L[2, 1]~. Le formule contano da 1, Python conta da 0.`],
  ],
}
