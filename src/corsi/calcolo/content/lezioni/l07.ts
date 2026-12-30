import { algo, def, ex, f, p, py, q, r, thm, trap, w, type Lesson } from '../../../../lesson/tipi'

export const l07: Lesson = {
  n: 7,
  intro: r`Risolvere un sistema lineare è la cosa che i computer fanno più spesso senza che nessuno se ne accorga. In questo capitolo impari a farlo con pochi conti usando le fattorizzazioni, e soprattutto a capire quando il risultato non merita fiducia. A volte la colpa è dell’algoritmo. A volte è proprio il problema a essere delicato.`,
  sections: [
    {
      title: 'Quando la soluzione esiste',
      blocks: [
        thm('Sei modi di dire la stessa cosa', r`Per una matrice **quadrata** $A \in \R^{n\times n}$ queste frasi sono vere tutte insieme oppure false tutte insieme.

1. $A$ è non singolare.
2. $\det A \ne 0$.
3. Le colonne sono indipendenti, $\operatorname{rg}(A) = n$.
4. L’unico vettore che $A$ manda in zero è lo zero, $\ker(A) = \{0\}$.
5. Esiste $A^{-1}$.
6. Il sistema $Ax = b$ ha **una sola** soluzione per ogni $b$.`),
        p(r`In particolare, se $A$ è non singolare il sistema $Ax = 0$ ha solo la soluzione nulla. Se invece $A$ è singolare, a seconda di $b$ il sistema può non avere soluzioni oppure averne infinite.

La formula $x = A^{-1}b$ è giusta ma non si usa per fare i conti. Calcolare l’inversa costa più che risolvere il sistema e aggiunge arrotondamenti inutili. Si usa una fattorizzazione, che è un **metodo diretto**, oppure per matrici enormi e quasi vuote un **metodo iterativo**, che costruisce approssimazioni sempre migliori.`),
      ],
    },
    {
      title: 'Sistemi triangolari',
      blocks: [
        p(r`Se la matrice è triangolare il sistema è quasi già risolto. Con una triangolare **inferiore** si parte dalla prima equazione e si va giù, ed è la **sostituzione in avanti**. Con una **superiore** si parte dall’ultima e si sale, ed è la **sostituzione all’indietro**.`),
        ex('Due equazioni', r`Il sistema è $\begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}\begin{pmatrix} y_1 \\ y_2 \end{pmatrix} = \begin{pmatrix} 3 \\ 11 \end{pmatrix}$ e la matrice è triangolare inferiore.`, r`Trova $y_1$ e $y_2$.`, [
          [r`Leggi la prima riga. Contiene solo $y_1$.`, r`y_1 = 3`],
          [r`Metti $y_1$ nella seconda riga e ricava $y_2$.`, r`3 \cdot 3 + y_2 = 11 \;\Rightarrow\; y_2 = 2`, r`Nella seconda riga è rimasta un’incognita sola.`],
        ]),
        w('sostituzioni'),
        algo('avanti', 'indietro'),
        def('Il costo', r`La prima riga chiede un’operazione, la seconda due, l’ultima $n$. La somma $1 + 2 + \dots + n$ fa circa $\frac{n^2}2$ moltiplicazioni, e le addizioni sono altrettante. Con $n = 300$ sono 45 000. Nei quiz è scritto anche $O(n^2/2)$.`),
        trap(r`$\frac{n^3}3$ è il costo della **fattorizzazione** LU. Con $n = 300$ sono 9 milioni di moltiplicazioni, duecento volte quelle di un sistema triangolare.`),
      ],
    },
    {
      title: 'Risolvere con una fattorizzazione',
      blocks: [
        p(r`Vuoi risolvere $Ax = b$ e sai già che $A = LU$. Al posto di $A$ scrivi $LU$.

$$L\,(Ux) = b$$

Il pezzo fra parentesi, $Ux$, è un vettore che ancora non conosci. Gli si dà un nome, **$y$**. Così il sistema difficile diventa due sistemi facili, da risolvere uno dopo l’altro.`),
        f(r`L\,\underbrace{(U\ink{b}{x})}_{\ink{a}{y}} = b \quad\longrightarrow\quad \begin{cases} L\,\ink{a}{y} = b \\ U\,\ink{b}{x} = \ink{a}{y} \end{cases}`, [
          ['a', 'y', r`È un risultato di passaggio, uguale a $Ux$. Si trova per primo, perché in $Ly = b$ è l’unica incognita. $L$ è triangolare inferiore e si va in avanti.`],
          ['b', 'x', r`È la soluzione. Adesso $y$ si conosce e in $Ux = y$ manca solo $x$. $U$ è triangolare superiore e si va all’indietro.`],
        ]),
        ex('LU dall’inizio alla fine', r`Si parte da $A = \begin{pmatrix} 2 & 1 \\ 6 & 5 \end{pmatrix}$ e $b = \begin{pmatrix} 3 \\ 11 \end{pmatrix}$. La fattorizzazione è già fatta, con $L = \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}$ e $U = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$.`, r`Risolvi $Ax = b$ usando $L$ e $U$.`, [
          [r`Risolvi $Ly = b$ partendo dalla prima riga.`, r`Ly = b \;\Rightarrow\; y_1 = 3, \quad\br 3 \cdot 3 + y_2 = 11 \;\Rightarrow\; y = (3, 2)^T`, r`È il conto di prima.`],
          [r`Adesso $y$ si conosce. Risolvi $Ux = y$ partendo dall’ultima riga.`, r`Ux = y \;\Rightarrow\; 2x_2 = 2, \quad\br 2x_1 + x_2 = 3 \;\Rightarrow\; x = (1, 1)^T`],
          [r`Controlla moltiplicando $A$ per la soluzione. Deve uscire $b$.`, r`A\,(1, 1)^T = (3, 11)^T`, r`Il controllo torna.`],
        ]),
        p(r`E $y$ che cos’è? È il termine noto che avresti alla fine dell’eliminazione di Gauss. Mentre togliendo righe $A$ diventa $U$, le stesse mosse trasformano $b$ in $y$. Nell’esempio si toglie tre volte la prima riga, e $11 - 3\cdot3 = 2$ è proprio $y_2$.

Con **Cholesky** il ragionamento è identico. $A = LL^T$, quindi $L\,(L^Tx) = b$ e il nome $y$ si dà a $L^Tx$. La matrice $L^T$ è la trasposta di una triangolare inferiore, quindi è triangolare **superiore** e fa il lavoro di $U$.`),
        ex('Lo stesso con Cholesky', r`Si parte da $A = \begin{pmatrix} 4 & 2 \\ 2 & 5 \end{pmatrix}$ e $b = \begin{pmatrix} 8 \\ 12 \end{pmatrix}$. La fattorizzazione $A = LL^T$ è già fatta, con $L = \begin{pmatrix} 2 & 0 \\ 1 & 2 \end{pmatrix}$.`, r`Risolvi $Ax = b$ usando $L$ e $L^T$.`, [
          [r`Risolvi $Ly = b$ partendo dalla prima riga.`, r`Ly = b \;\Rightarrow\; 2y_1 = 8, \quad\br y_1 + 2y_2 = 12 \;\Rightarrow\; y = (4, 4)^T`],
          [r`Risolvi $L^Tx = y$ partendo dall’ultima riga.`, r`L^Tx = y \;\Rightarrow\; 2x_2 = 4, \quad\br 2x_1 + x_2 = 4 \;\Rightarrow\; x = (1, 2)^T`, r`Si parte dal basso perché $L^T = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ è triangolare superiore.`],
        ]),
        p(r`Con il pivoting si conosce $PA = LU$. Moltiplicando per $P$ tutti e due i lati di $Ax = b$ si ottiene $LUx = Pb$. Se le righe di $A$ sono state scambiate, anche i numeri di $b$ vanno scambiati allo stesso modo.

Il vantaggio grosso arriva quando i termini noti sono tanti. La fattorizzazione costa circa $\frac{n^3}3$ con la LU e $\frac{n^3}6$ con Cholesky, e si fa una volta sola. Poi ogni nuovo $b$ richiede due sostituzioni da $\frac{n^2}2$, cioè $n^2$ in tutto.

| Fattorizzazione | Primo sistema | Secondo sistema |
|---|---|---|
| $A = LU$ | $Ly = b$ | $Ux = y$ |
| $PA = LU$ | $Ly = Pb$ | $Ux = y$ |
| $A = LL^T$ | $Ly = b$ | $L^Tx = y$ |`),
        ex('Con il pivoting', r`Nel capitolo 5 si è trovato $PA = LU$, con $P$ che scambia la prima e la terza riga, $L = \begin{pmatrix} 1 & 0 & 0 \\ \tfrac12 & 1 & 0 \\ 0 & -\tfrac47 & 1 \end{pmatrix}$ e $U = \begin{pmatrix} 2 & 3 & 1 \\ 0 & -\tfrac72 & -\tfrac72 \\ 0 & 0 & -1 \end{pmatrix}$. Il termine noto è $b = (3, 0, 7)^T$.`, r`Risolvi $Ax = b$.`, [
          [r`Le righe di $A$ sono state scambiate, quindi scambia nello stesso modo anche quelle di $b$.`, r`Pb = (7, 0, 3)^T`],
          [r`Risolvi $Ly = Pb$ partendo dalla prima riga.`, r`y_1 = 7, \quad y_2 = 0 - \tfrac12\cdot7 = -\tfrac72, \quad\br y_3 = 3 + \tfrac47\cdot\left(-\tfrac72\right) = 1`],
          [r`Risolvi $Ux = y$ partendo dall’ultima riga.`, r`x_3 = -1, \quad x_2 = 2, \quad x_1 = 1`, r`La soluzione è $x = (1, 2, -1)^T$.`],
        ]),
        trap(r`Con $PA = LU$ si risolve $Ly = Pb$ **e poi** $Ux = y$. Anche l’ordine fa parte della risposta. In un appello le due equazioni erano giuste ma scritte al contrario, e la risposta corretta era *nessuna delle altre*. Qualche chiave vecchia accetta $Ly = P^{-1}b$, che è giusto solo se si intende $A = PLU$ oppure se $P$ è un solo scambio.`),
        q(r`Se $PA = LU$, il sistema $Ax = b$ si risolve con…`, [r`$Ly = Pb$ e poi $Ux = y$`, r`$Ly = b$ e poi $Ux = y$`, r`$Ux = y$ e poi $Ly = Pb$`], 0, r`Moltiplicando $Ax = b$ per $P$ si ottiene $LUx = Pb$. Prima si trova $y = Ux$ con $L$, poi $x$ con $U$.`),
      ],
    },
    {
      title: 'Il condizionamento',
      blocks: [
        p(r`I dati arrivano sempre con un piccolo errore, se non altro perché vanno arrotondati. La domanda è quanto si sposta il risultato. Se si sposta poco il problema è **ben condizionato**, se può spostarsi molto è **mal condizionato**. Dipende dal problema e non da come lo risolvi.

Si comincia da una funzione, $y = f(x)$. Se il dato si sposta di poco, di $\delta x$, il risultato si sposta di circa $f'(x)\,\delta x$, perché la derivata dice quanto è ripida la funzione in quel punto. Dividendo per $y$ e per $x$ si passa agli errori relativi.`),
        f(r`\frac{|\tilde y - y|}{|y|} \;\approx\; \ink{a}{\left|\frac{x\,f'(x)}{f(x)}\right|} \cdot \ink{b}{\frac{|\delta x|}{|x|}}`, [
          ['a', 'K', r`Il fattore di amplificazione per il problema $y = f(x)$.`],
          ['b', r`|\delta x|/|x|`, r`L’errore relativo che c’era già nel dato.`],
        ]),
        ex('Stesso errore, due destini', r`Il dato $x = 1.001$ ha un errore relativo di $10^{-4}$. Le funzioni sono $f(x) = \sqrt x$ e $f(x) = x - 1$.`, r`Calcola $K = \left|\dfrac{x\,f'(x)}{f(x)}\right|$ per tutte e due e trova quale ingrandisce l’errore.`, [
          [r`Comincia da $f(x) = \sqrt x$. La derivata è $\dfrac{1}{2\sqrt x}$.`, r`f(x) = \sqrt x \;\Rightarrow\; K = \tfrac12`, r`L’errore si dimezza. Problema tranquillo.`],
          [r`Passa a $f(x) = x - 1$. La derivata è $1$.`, r`f(x) = x - 1 \;\Rightarrow\; K = \frac{1.001}{0.001} \approx 1001`, r`L’errore diventa circa il 10%. È la cancellazione del capitolo 1, vista da un’altra parte.`],
        ]),
        w('rette-parallele'),
        def('Numero di condizione', r`Per una matrice **quadrata e non singolare** è il prodotto fra la norma di $A$ e la norma della sua inversa.

$$K_p(A) = \|A\|_p\,\|A^{-1}\|_p$$

La $p$ in basso dice **quale norma** si usa per misurare le due matrici. Le norme sono quelle del capitolo 4.

| Simbolo | Come si calcola |
|---|---|
| $K_1(A)$ | Con la norma 1. La massima somma per **colonne** dei valori assoluti di $A$, moltiplicata per quella di $A^{-1}$ |
| $K_\infty(A)$ | Con la norma infinito. La massima somma per **righe** dei valori assoluti di $A$, moltiplicata per quella di $A^{-1}$ |
| $K_2(A)$ | Con la norma 2. Il valore singolare più grande diviso il più piccolo, $\sigma_{\max}/\sigma_{\min}$ |`),
        p(r`Perché in norma 2 esce un rapporto? La norma 2 di $A$ è il suo valore singolare più grande, $\sigma_{\max}$. L’inversa fa il percorso al contrario, quindi i suoi valori singolari sono $1/\sigma_i$, e il più grande di questi è $1/\sigma_{\min}$. Il prodotto è $\sigma_{\max}/\sigma_{\min}$.

Quando si scrive solo $K(A)$ la norma si può scegliere, purché sia sempre la stessa. I valori cambiano un po’ da una norma all’altra, il giudizio sulla matrice resta quello. Il più piccolo possibile è $1$. Se $K(A)$ è circa $10^k$, si possono perdere circa $k$ cifre.`),
        ex('Tre numeri di condizione della stessa matrice', r`La matrice è $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$.`, r`Calcola $K_1(A)$, $K_\infty(A)$ e $K_2(A)$.`, [
          [r`Trova l’inversa. In una $2 \times 2$ si scambiano i due numeri della diagonale, si cambia segno agli altri due e si divide per il determinante, che qui è $1$.`, r`A^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}`],
          [r`Per $K_1$ somma i valori assoluti di ogni colonna e prendi la somma più grande, prima in $A$ e poi in $A^{-1}$. Moltiplica i due numeri.`, r`K_1(A) = \|A\|_1\,\|A^{-1}\|_1 \br = 3 \cdot 3 = 9`, r`Le somme sono $3$ e $2$ per $A$, $2$ e $3$ per l’inversa.`],
          [r`Per $K_\infty$ fai lo stesso con le righe.`, r`K_\infty(A) = \|A\|_\infty\,\|A^{-1}\|_\infty \br = 3 \cdot 3 = 9`, r`Viene uguale perché $A$ è simmetrica.`],
          [r`Per $K_2$ dividi il valore singolare più grande per il più piccolo. $A$ è simmetrica definita positiva, quindi i valori singolari sono gli autovalori.`, r`K_2(A) = \frac{\sigma_{\max}}{\sigma_{\min}} \approx \frac{2.618}{0.382} \approx 6.85`, r`Con traccia $3$ e determinante $1$ gli autovalori sono $\frac{3 \pm \sqrt5}{2}$.`],
        ]),
        thm('Che cosa garantisce', r`Il sistema giusto è $Ax = b$, con $A$ non singolare e $b \ne 0$. Se il termine noto ha un errore $\delta b$, la soluzione si sposta di $\delta x$, cioè $A(x + \delta x) = b + \delta b$. Allora

$$\frac{\|\delta x\|}{\|x\|} \;\le\; K(A)\,\frac{\|\delta b\|}{\|b\|}$$`, [
          r`Sottraendo le due equazioni resta $A\,\delta x = \delta b$, quindi $\delta x = A^{-1}\delta b$ e $\|\delta x\| \le \|A^{-1}\|\,\|\delta b\|$.`,
          r`Da $b = Ax$ segue $\|b\| \le \|A\|\,\|x\|$, cioè $\dfrac{1}{\|x\|} \le \dfrac{\|A\|}{\|b\|}$.`,
          r`Moltiplicando le due disuguaglianze si ottiene $\|A^{-1}\|\,\|A\|$ davanti all’errore relativo sul dato, che è proprio $K(A)$.`,
        ]),
        w('caso-peggiore'),
        p(r`La disuguaglianza dà il **caso peggiore**. Con certe perturbazioni l’errore cresce molto meno. Se anche $A$ è perturbata, all’errore su $b$ si somma quello su $A$, purché le perturbazioni siano piccole.`),
        trap(r`Mal condizionato vuol dire $K(A)$ grande. Non basta che sia grande $\|A\|$ da sola. Moltiplicando $A$ per un milione la norma cresce e $K$ resta uguale, perché l’inversa rimpicciolisce della stessa quantità. E nella disuguaglianza $K(A)$ sta **a destra** e moltiplica l’errore sul dato.`),
        p(r`Con la matrice di prima $K_\infty(A) = 9$. Un errore dell’1% su $b$ può diventare al massimo del 9% su $x$.`),
        q(r`$K(A) = 10^5$ e il termine noto ha un errore relativo di $10^{-8}$. L’errore relativo sulla soluzione è…`, [r`esattamente $10^{-3}$`, r`al più $10^{-3}$`, r`al più $10^{-13}$`], 1, r`La stima è un limite superiore, quindi *al più*. $10^5 \cdot 10^{-8} = 10^{-3}$.`),
      ],
    },
    {
      title: 'Leggere il risultato',
      blocks: [
        p(r`C’è una regola pratica comoda. Risolvendo un sistema si perdono circa $\log_{10}K(A)$ cifre decimali. Con $K(A) = 10^6$ se ne vanno circa 6 delle 16 che il computer tiene.

Per una matrice diagonale $K_2$ si legge a occhio, perché i valori singolari sono i valori assoluti dei numeri sulla diagonale.`),
        w('cifre-perse'),
        py(`
# matrice di Hilbert 12 x 12, nella casella (i, j) c'è 1/(i+j+1)
H = np.zeros((12, 12))
for i in range(12):
    for j in range(12):
        H[i, j] = 1 / (i + j + 1)

# np.linalg.cond calcola K in norma 2
# .2e scrive il numero con due decimali e la potenza di 10
print(f"{np.linalg.cond(H):.2e}")

# una diagonale con scale molto diverse, 1 diviso 0.001
D = np.diag([1, 1e-3])
print(np.linalg.cond(D))`, `
1.81e+16
1000.0`),
        def('Residuo ed errore', r`Si chiama $\hat x$ la soluzione calcolata e $x$ quella vera. Il **residuo** $\|b - A\hat x\|$ dice quanto $\hat x$ soddisfa le equazioni. L’**errore** $\|x - \hat x\|$ dice quanto è lontana da quella vera. Se il sistema è mal condizionato il residuo può essere piccolissimo e l’errore grande.`),
        trap(r`Un algoritmo stabile non può rimediare a un problema mal condizionato. L’errore **inerente**, quello che c’è già nei dati, dipende sia da $A$ sia da $b$ e viene amplificato da $K(A)$ comunque si facciano i conti.`),
        q(r`$A = \operatorname{diag}(10^{-3}, 1, 10)$. Quanto vale $K_2(A)$?`, [r`$10^4$`, r`$10$`, r`$10^{-4}$`], 0, r`Valori singolari $10, 1, 10^{-3}$. Il più grande diviso il più piccolo fa $10^4$. Un numero di condizione minore di 1 non esiste.`),
      ],
    },
  ],
  cards: [
    [r`Quando $Ax = b$ ha una sola soluzione per ogni $b$?`, r`Quando $A$ è non singolare, cioè $\det A \ne 0$, rango $n$, nucleo $\{0\}$.`],
    [r`Perché non si calcola $A^{-1}b$?`, r`Costa più che risolvere il sistema e introduce arrotondamenti inutili.`],
    [r`Costo di un sistema triangolare`, r`Circa $n^2/2$ moltiplicazioni. La fattorizzazione LU ne fa circa $n^3/3$, molte di più.`],
    [r`Risolvere con $PA = LU$`, r`Prima $Ly = Pb$, poi $Ux = y$.`],
    [r`Risolvere con Cholesky`, r`Prima $Ly = b$, poi $L^Tx = y$.`],
    [r`Definizione di $K(A)$`, r`$\|A\|\,\|A^{-1}\|$, sempre $\ge 1$. In norma 2 è $\sigma_{\max}/\sigma_{\min}$.`],
    [r`La disuguaglianza del condizionamento`, r`$\dfrac{\|\delta x\|}{\|x\|} \le K(A)\dfrac{\|\delta b\|}{\|b\|}$`],
    [r`Condizionamento e stabilità`, r`Il primo è del problema, la seconda è dell’algoritmo.`],
    [r`Quante cifre si perdono?`, r`Circa $\log_{10}K(A)$.`],
    [r`Residuo piccolo vuol dire errore piccolo?`, r`Solo se il sistema è ben condizionato.`],
    [r`Moltiplico $A$ per $10^6$. Che cosa succede a $K(A)$?`, r`Niente. $\|A\|$ cresce e $\|A^{-1}\|$ cala della stessa quantità.`],
    [r`Che cos’è $y$ in $Ly = b$ e $Ux = y$?`, r`Un nome per $Ux$, o per $L^Tx$ con Cholesky. È il termine noto alla fine dell’eliminazione di Gauss.`],
    [r`Differenza fra $K_1$, $K_2$ e $K_\infty$`, r`Cambia la norma usata per $A$ e per $A^{-1}$. Somme per colonne, valori singolari, somme per righe.`],
  ],
}
