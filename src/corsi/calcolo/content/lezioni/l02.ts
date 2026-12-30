import { def, p, py, q, r, trap, w, type Lesson } from '../../../../lesson/tipi'

export const l02: Lesson = {
  n: 2,
  intro: r`All’esame da tre a cinque domande su venti ti mettono davanti due righe di Python e ti chiedono che cosa stampano. Non serve saper programmare, serve leggere con precisione poche regole. Qui le provi tutte con le mani, e alla fine del capitolo leggere il codice sarà la parte più facile.`,
  sections: [
    {
      title: 'Leggere il codice riga per riga',
      blocks: [
        p(r`Le istruzioni si eseguono dall’alto in basso, una per riga. La scritta ~x = 3~ non è un’uguaglianza, è un ordine, *metti 3 dentro x*. Per questo ~x = x + 1~ ha senso, vuol dire che il nuovo valore è il vecchio più uno. Le righe spostate a destra sotto un ~for~, un ~if~ o un ~def~ appartengono a quel blocco. Tutto quello che segue un ~#~ è un commento e il computer lo ignora.`),
        py(`
x = 3               # x vale 3
x = x + 1           # il nuovo x è il vecchio più 1, cioè 4
for k in range(3):  # si ripete tre volte, con k = 0, 1, 2
    x = x * 2       # ogni volta x raddoppia
print(x)            # scrive il valore finale`, `
32`),
        p(r`Il ciclo si ripete tre volte, perché ~range(3)~ produce 0, 1 e 2. Il 3 è escluso. Partendo da 4 si passa per 8, 16 e 32.`),
        def('Iterabile', r`Un oggetto è **iterabile** se si può scorrere con un ~for~, un elemento alla volta. Lo sono liste, tuple, stringhe, dizionari, ~range~ e array. Un intero non lo è, quindi ~for c in 5~ dà ~TypeError~.`),
        p(r`Il tipo di un oggetto si ottiene con la funzione ~type(x)~. Il metodo ~x.type()~ non esiste, ed è un’alternativa sbagliata che compare spesso.`),
      ],
    },
    {
      title: 'Liste, tuple e copie',
      blocks: [
        p(r`Una **lista**, con le parentesi quadre, si può cambiare. Una **tupla**, con le parentesi tonde, una volta creata resta com’è. Ogni tentativo di modificarla dà errore.

| Istruzione con ~a = (0.1, 0.2, 0.3)~ | Che cosa succede |
|---|---|
| ~a[2] = 5~ | ~TypeError~, le tuple non si modificano |
| ~a.append(5)~ | ~AttributeError~, le tuple non hanno ~append~ |
| ~b = list(a)~ | crea una lista **nuova**, che si può modificare |
| ~c = a~ | dà un secondo nome allo **stesso** oggetto |
| ~list(a).append(5)~ | nessun errore, ma la lista modificata è temporanea e va persa |`),
        py(`
a = [1, 2, 3]
c = a            # non è una copia, è un secondo nome
c[0] = 99        # quindi cambia anche a
b = list(a)      # questa è una copia vera
b[1] = 0         # e a resta com'è
print(a)
print(b)`, `
[99, 2, 3]
[99, 0, 3]`),
        trap(r`Scrivere ~c = a~ non copia niente. Le due etichette puntano allo stesso oggetto, quindi cambiando ~c~ cambia anche ~a~. Se ~a~ è una tupla, anche ~c[0] = 99~ fallisce.`),
        q(r`Con ~t = (1, 2, 3)~, quale istruzione **non** dà errore?`, [r`~t[0] = 5~`, r`~s = list(t); s.append(4)~`, r`~t.append(4)~`], 1, r`~list(t)~ crea una lista nuova, e le liste hanno ~append~. Le altre due provano a modificare la tupla.`),
      ],
    },
    {
      title: 'Funzioni',
      blocks: [
        p(r`Una funzione è un pezzo di codice con un nome. Le dai dei valori, gli **argomenti**, e lei ti restituisce un risultato. Si scrive ~def~, il nome, gli argomenti fra parentesi e i due punti. Le righe spostate a destra sono quello che fa, e ~return~ dice che cosa restituire. Un argomento può avere un valore già pronto, che si usa quando non lo passi.`),
        py(`
def quadrato_piu(x, c=1.0):   # se non dai c, vale 1.0
    return x**2 + c           # ** è la potenza

print(quadrato_piu(2))        # 2 alla seconda più 1.0
print(quadrato_piu(2, c=10))  # 2 alla seconda più 10`, `
5.0
14`),
        p(r`Dentro una funzione c’è spesso una scelta. Python controlla le condizioni dall’alto e si ferma alla prima vera. Appena incontra un ~return~ la funzione finisce, e le righe dopo non vengono eseguite.`),
        py(`
def segno(x):
    if x > 0:       # si controlla per prima
        return 1
    elif x < 0:     # solo se quella sopra è falsa
        return -1
    else:           # in tutti gli altri casi
        return 0

print(segno(7), segno(-3), segno(0))`, `
1 -1 0`),
        q('Che cosa stampa questo codice?\n```\ndef f(x, y):\n    if x > y:\n        return x * y\n    return x + y\n\nprint(f(2, 5))\n```', ['10', '7', 'Nessuna delle altre'], 1, r`$2 > 5$ è falso, quindi il primo ~return~ si salta. Si arriva all’ultima riga e viene $2 + 5 = 7$.`),
        p(r`Molte funzioni sono già scritte e stanno nelle **librerie**. Una libreria si carica in cima al file con ~import~. La riga ~import numpy as np~ carica NumPy, quella per vettori e matrici, e le dà il nome corto ~np~. Per usare una sua funzione si scrive ~np.~ e poi il nome. Nei codici dei prossimi capitoli questa riga c’è sempre, anche quando non la vedi.`),
        def('math e np', r`~math.sqrt~, ~math.exp~ e le altre funzioni di ~math~ lavorano su **un numero alla volta**. ~np.sqrt~, ~np.exp~ e le altre di NumPy lavorano anche su vettori e matrici, applicandosi a ogni elemento.`),
        py(`
import math
import numpy as np

v = np.array([1.0, 4.0, 9.0])  # un vettore di tre numeri
print(np.sqrt(v))              # la radice di ognuno
print(math.sqrt(v))            # math vuole un numero solo`, `
[1. 2. 3.]
TypeError: only length-1 arrays can be converted to Python scalars`),
      ],
    },
    {
      title: 'Costruire vettori e matrici',
      blocks: [
        p(r`La griglia di numeri di NumPy si chiama **array** e si costruisce con ~np.array~. Contare le parentesi quadre dice già tutto. Una coppia sola fa un vettore, due coppie fanno una matrice. L’attributo ~shape~ dice quante righe e quante colonne ci sono.

| Codice | ~shape~ | Che cos’è |
|---|---|---|
| ~np.array([4, 5, 6])~ | ~(3,)~ | vettore, né riga né colonna |
| ~np.array([[6, 7, 8, 9]])~ | ~(1, 4)~ | matrice con una riga |
| ~np.array([[4], [5], [6]])~ | ~(3, 1)~ | matrice con una colonna |
| ~np.zeros((2, 3))~ | ~(2, 3)~ | tutti zeri, la forma va fra parentesi |
| ~np.ones(3)~ | ~(3,)~ | tutti uni |
| ~np.eye(2)~ | ~(2, 2)~ | matrice identità |`),
        w('punti'),
        trap(r`~np.linspace(a, b, n)~ mette $n$ punti con **tutti e due** gli estremi. ~np.arange(a, b, passo)~ si ferma **prima** di ~b~. Così ~np.linspace(1, 6, 6)~ e ~np.arange(1, 7, 1)~ contengono gli stessi valori, mentre ~np.arange(1, 6, 6)~ contiene solo ~[1]~.`),
        def('np.diag fa due cose opposte', r`Se le dai un **vettore**, costruisce la matrice diagonale con quei numeri. Se le dai una **matrice**, ne estrae la diagonale come vettore.`),
        py(`
print(np.diag([5, 6]))            # da vettore a matrice
print(np.diag([[5, 0], [0, 6]]))  # da matrice a vettore`, `
[[5 0]
 [0 6]]
[5 6]`),
        q(r`Quale espressione produce ~[0. 0.25 0.5 0.75 1.]~?`, [r`~np.arange(0, 1, 0.25)~`, r`~np.linspace(0, 1, 4)~`, r`~np.linspace(0, 1, 5)~`], 2, r`Servono cinque punti compresi gli estremi. ~arange~ lascia fuori l’1, e con 4 punti il passo sarebbe un terzo.`),
      ],
    },
    {
      title: 'Indici e fette',
      blocks: [
        p(r`Per dire quale casella di una matrice vuoi servono due numeri, **prima la riga e poi la colonna**. Vale nelle formule e vale in Python. Quello che cambia è il numero da cui si comincia a contare.

| | da dove si conta | seconda riga, prima colonna | prima riga, prima colonna |
|---|---|---|---|
| Nelle formule | da **1** | $a_{21}$ | $a_{11}$ |
| In Python | da **0** | ~A[1, 0]~ | ~A[0, 0]~ |

Quindi $a_{21}$ è sempre la seconda riga e la prima colonna. ~A[1, 1]~ invece è la seconda riga e la **seconda** colonna, cioè $a_{22}$. Per passare dalle formule a Python si toglie 1 a tutti e due gli indici.

**Perché Python parte da zero?** Perché l’indice dice quante righe o colonne saltare. Per arrivare alla prima riga ne salti 0, per arrivare alla seconda ne salti 1.`),
        w('indici'),
        p(r`**Da dove si è partiti a contare, in questo corso.** Una lettera con i numerini in basso, come $a_{21}$ o $\ell_{32}$, conta da 1. Le parentesi quadre, come ~A[1, 0]~, contano da 0. C’è un caso che confonde. Nei metodi che procedono a passi, come Newton o Eulero, $x_0$ e $y_0$ hanno lo zero perché sono il valore di partenza, prima del primo passo.

Gli indici negativi contano dalla fine, e ~-1~ è l’ultimo.

Una fetta ~inizio:fine:passo~ comprende l’inizio ed esclude la fine. Ogni parte si può omettere, e ~:~ da solo vuol dire tutto.`),
        w('fette'),
        def('Come si legge una fetta', r`1. Traduci gli indici negativi. Su un asse lungo $n$, ~-1~ vale $n - 1$.
2. Elenca gli indici presi, prima le righe e poi le colonne. ~a:b~ prende $a, a+1, \dots, b-1$.
3. Un indice **singolo** toglie quell’asse, una **fetta** lo conserva. Con tre righe, ~A[:, 1]~ ha shape ~(3,)~ e ~A[:, 1:2]~ ha shape ~(3, 1)~.`),
        py(`
x = [8, 9, 10]
print(x[::-1])   # passo -1, lista al contrario
print(x[:-1])    # tutto tranne l'ultimo
print(x[-1])     # l'ultimo`, `
[10, 9, 8]
[8, 9]
10`),
        q(r`~B~ ha 3 righe e 2 colonne. Che cosa contiene ~B[1:-1, 1:-1]~?`, ['L’elemento centrale', r`Una matrice vuota, con shape ~(1, 0)~`, 'Un errore'], 1, r`Le righe vanno da 1 a 2 escluso, quindi c’è solo la riga 1. Le colonne vanno da 1 a 1 escluso, quindi nessuna. Le fette vuote sono permesse e non danno errore.`),
      ],
    },
    {
      title: 'Forma, trasposta, reshape',
      blocks: [
        p(r`~X.shape[0]~ è il numero di righe e ~X.shape[1]~ il numero di colonne. In una tabella di dati le righe sono le osservazioni e le colonne le variabili. ~A.T~ scambia righe e colonne. ~reshape~ tiene gli stessi numeri e li ridistribuisce, leggendoli sempre riga per riga.`),
        w('forme'),
        q(r`~A = np.array([[1, 2], [3, 4]])~. Che cosa stampa ~A.T.reshape((1, 4))~?`, [r`~[[1 2 3 4]]~`, r`~[[1 3 2 4]]~`, r`~[1 3 2 4]~`], 1, r`Le righe della trasposta sono $(1, 3)$ e $(2, 4)$, e ~reshape~ le legge in quest’ordine. Le parentesi doppie restano, perché la forma ~(1, 4)~ è una matrice.`),
      ],
    },
    {
      title: 'Operazioni fra array',
      blocks: [
        p(r`Fra due array con la stessa forma ~+~, ~-~, ~*~ e ~/~ lavorano **casella per casella**. Il prodotto fra matrici dell’algebra, riga per colonna, si scrive ~@~.

| Codice | Che cosa fa | Che forma ha |
|---|---|---|
| ~A * B~ | moltiplica le caselle che si corrispondono | la stessa di ~A~ e ~B~ |
| ~A @ B~ | nella casella $(i, j)$ va la riga $i$ di ~A~ per la colonna $j$ di ~B~ | $(m \times n)(n \times p) = m \times p$ |
| ~np.outer(u, v)~ | nella casella $(i, j)$ va $u_i \cdot v_j$ | tante righe quanti i numeri di ~u~, tante colonne quanti quelli di ~v~ |

Per ~A @ B~ le colonne di ~A~ devono essere tante quante le righe di ~B~, altrimenti esce un errore.`),
        w('prodotti'),
        trap(r`~A * A~ e ~A @ A~ sono cose diverse. Con $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ l’elemento in basso a destra vale $16$ nel primo caso e $22$ nel secondo. ~np.outer(u, v)~ dà una matrice, mentre ~u @ v~ dà un numero.`),
        p(r`~A.sum()~ somma tutti i numeri della matrice. Con ~axis~ si somma in una direzione sola.

- ~axis=0~ scende lungo le righe, quindi dà **un risultato per ogni colonna**.
- ~axis=1~ va di lato lungo le colonne, quindi dà **un risultato per ogni riga**.

Lo stesso vale per ~mean~, ~max~ e ~min~.`),
        w('assi'),
        q(r`~A = np.array([[1, 2], [3, 4]])~. Che cosa stampa ~A.sum(axis=0)~?`, [r`~[3 7]~`, r`~[4 6]~`, r`~10~`], 1, r`Con ~axis=0~ spariscono le righe, quindi si somma ogni colonna. $1 + 3 = 4$ e $2 + 4 = 6$.`),
      ],
    },
    {
      title: 'Le funzioni che incontrerai dopo',
      blocks: [
        p(r`Una tabella con i nomi di righe e colonne si tiene in un ~DataFrame~ di pandas. Quei nomi sono etichette e non entrano nei conti. Per lavorare sui numeri si usa ~.to_numpy()~.

Le funzioni di algebra lineare sono sempre le stesse. Vale la pena riconoscerle.

| Funzione | Che cosa restituisce | Capitolo |
|---|---|---|
| ~np.linalg.norm(x, 1)~ | una norma | 4 |
| ~np.linalg.eigh(A)~ | autovalori e autovettori di una simmetrica | 4 |
| ~np.linalg.cholesky(A)~ | il fattore $L$ con $A = LL^T$ | 5 |
| ~scipy.linalg.lu(A)~ | $P, L, U$ con $A = PLU$ | 5 |
| ~np.linalg.svd(A)~ | $U$, i valori singolari, $V^T$ | 6 |
| ~np.linalg.cond(A)~ | il numero di condizione | 7 |
| ~np.linalg.solve(A, b)~ | la soluzione di $Ax = b$ | 7 |
| ~np.linalg.lstsq(A, b)~ | la soluzione ai minimi quadrati | 8 |`),
        def('np.allclose', r`~np.allclose(X, Y)~ risponde ~True~ se tutti gli elementi coincidono a meno di un errore piccolissimo. Si usa al posto di ~X == Y~ perché gli arrotondamenti possono far differire la sedicesima cifra di due matrici che in teoria sono uguali.`),
        trap(r`~scipy.linalg.lu~ restituisce tre matrici con $A = PLU$. Nelle lezioni si scrive $PA = LU$. Le due $P$ sono una la trasposta dell’altra.`),
      ],
    },
  ],
  cards: [
    [r`Differenza fra lista e tupla`, r`La lista si modifica, la tupla no. ~t[0] = 5~ dà ~TypeError~, ~t.append(5)~ dà ~AttributeError~.`],
    [r`~c = a~ copia la lista?`, r`No, dà un secondo nome allo stesso oggetto. Per copiare si usa ~list(a)~.`],
    [r`Che cos’è un iterabile?`, r`Qualcosa che si scorre con ~for~. Liste, tuple, stringhe, dizionari, ~range~, array. Un intero no.`],
    [r`Come comincia una funzione?`, r`Con ~def nome(argomenti):~. Le righe sotto sono spostate a destra e ~return~ dice che cosa restituire.`],
    [r`~linspace~ e ~arange~`, r`~linspace(a, b, n)~ dà $n$ punti con gli estremi inclusi. ~arange(a, b, h)~ esclude ~b~.`],
    [r`Che cosa fa ~np.diag~?`, r`Da un vettore costruisce la matrice diagonale, da una matrice estrae la diagonale.`],
    [r`~A[:, 1]~ e ~A[:, 1:2]~ su una matrice con 3 righe`, r`Shape ~(3,)~ e shape ~(3, 1)~. L’indice singolo toglie l’asse.`],
    [r`~x[::-1]~ e ~x[:-1]~`, r`Il primo rovescia, il secondo prende tutto tranne l’ultimo.`],
    [r`~A * B~ e ~A @ B~`, r`Elemento per elemento il primo, prodotto riga per colonna il secondo.`],
    [r`~A.sum(axis=0)~`, r`Una somma per ogni colonna, perché le righe spariscono.`],
    [r`In che ordine legge ~reshape~?`, r`Riga per riga.`],
    [r`~np.outer(u, v)~`, r`La matrice $uv^T$, con elementi $u_i v_j$ e rango 1.`],
  ],
}
