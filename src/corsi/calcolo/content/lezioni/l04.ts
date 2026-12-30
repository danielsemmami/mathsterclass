import { def, ex, f, p, py, q, r, thm, trap, w, type Lesson } from '../../../../lesson/tipi'

export const l04: Lesson = {
  n: 4,
  intro: r`Per dire che due vettori sono vicini, o che un errore è piccolo, serve un modo di misurare la lunghezza. Ce ne sono diversi e danno risultati diversi. In questo capitolo impari a usarli a mano senza sbagliare, e a riconoscere le matrici che si comportano bene.`,
  sections: [
    {
      title: 'Prodotto scalare e angoli',
      blocks: [
        p(r`Un vettore $x$ è una colonna di numeri, e $x^T$ è lo stesso vettore messo in riga. Il **prodotto scalare** di due vettori lunghi uguali è un numero solo. Con $x = (1, 2, 3)^T$ e $y = (4, 0, -1)^T$ viene $1\cdot4 + 2\cdot0 + 3\cdot(-1) = 1$.`),
        f(r`\ink{a}{x^T y} = \sum_i x_i y_i \qquad \cos\vartheta = \frac{\ink{a}{x^T y}}{\ink{b}{\|x\|_2\,\|y\|_2}}`, [
          ['a', r`x^T y`, r`Si moltiplicano le componenti corrispondenti e si somma. Esce un numero.`],
          ['b', r`\|x\|_2\,\|y\|_2`, r`Le lunghezze dei due vettori. Dividendo per loro resta solo l’angolo.`],
        ]),
        p(r`Due vettori sono **ortogonali** quando $x^T y = 0$. Un insieme di vettori è **ortonormale** quando sono ortogonali a due a due e in più hanno tutti lunghezza 1. Nell’analisi dei dati il coseno misura quanto due osservazioni si somigliano senza badare alla scala.`),
      ],
    },
    {
      title: 'Le norme dei vettori',
      blocks: [
        def('Norma', r`Una funzione $\|\cdot\| : \R^n \to \R$ è una norma se per ogni $x, y$ e ogni numero $\alpha$ valgono tre proprietà.

1. $\|x\| \ge 0$, e vale $0$ solo per il vettore nullo.
2. $\|\alpha x\| = |\alpha|\,\|x\|$.
3. $\|x + y\| \le \|x\| + \|y\|$, la disuguaglianza triangolare.`),
        p(r`Il simbolo $\|\cdot\|$ si legge *norma di* e vuol dire lunghezza. Il numero in basso dice quale norma si sta usando. Le tre che si usano davvero sono

$$\|x\|_1 = \sum_i |x_i| \qquad \|x\|_2 = \sqrt{\sum_i x_i^2} \qquad \|x\|_\infty = \max_i |x_i|$$`),
        w('palle'),
        p(r`I contorni che vedi sono le *sfere* delle tre norme. In dimensione finita tutte le norme sono **equivalenti**, danno numeri diversi ma sono d’accordo su che cosa converge e che cosa no. Vale sempre $\|x\|_\infty \le \|x\|_2 \le \|x\|_1 \le n\,\|x\|_\infty$.`),
        ex('Le tre norme a mano', r`Il vettore è $v = (1, -4, 2, -2)$.`, r`Calcola $\|v\|_1$, $\|v\|_\infty$ e $\|v\|_2$.`, [
          [r`Per la norma 1 togli i segni e somma tutto.`, r`\|v\|_1 = 1 + 4 + 2 + 2 = 9`],
          [r`Per la norma infinito prendi il valore assoluto più grande.`, r`\|v\|_\infty = 4`],
          [r`Per la norma 2 eleva ogni numero al quadrato, somma e fai la radice.`, r`\|v\|_2 = \sqrt{1 + 16 + 4 + 4} = 5`],
        ]),
        trap(r`Nella norma 1 si sommano i **valori assoluti**. Sommando con i segni verrebbe $-3$, e fra le alternative del quiz c’è quasi sempre un $3$ che aspetta.`),
        ex('Errore relativo in norma infinito', r`Il vettore $v = (10^6, 5)^T$ è stato approssimato con $\tilde v = (999998, 2)^T$.`, r`Calcola l’errore relativo con la norma infinito.`, [
          [r`Sottrai i due vettori e prendi il valore assoluto più grande.`, r`v - \tilde v = (2, 3)^T \qquad \|v - \tilde v\|_\infty = 3`],
          [r`Dividi per la norma infinito di $v$.`, r`\frac{3}{\|v\|_\infty} = \frac{3}{10^6} = 3 \cdot 10^{-6}`, r`La seconda componente da sola è sbagliata del 60%, ma questa norma guarda solo la più grande.`],
        ]),
      ],
    },
    {
      title: 'Matrici ortogonali',
      blocks: [
        def('Due parole che servono subito', r`Una matrice è **quadrata** se ha tante righe quante colonne. Solo una matrice quadrata ha il **determinante**, che per una $2 \times 2$ è $\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$. Se il determinante è diverso da zero la matrice si dice **non singolare** e ha un’inversa $A^{-1}$, con $A^{-1}A = AA^{-1} = I$.`),
        def('Tre famiglie di matrici quadrate', r`- $A$, **quadrata**, è **simmetrica** se $A = A^T$.
- $Q$, **quadrata**, è **ortogonale** se le sue colonne sono ortonormali. In formule $Q^T Q = QQ^T = I$, quindi $Q^{-1} = Q^T$.
- $P$, **quadrata**, è di **permutazione** se si ottiene mescolando le righe dell’identità. $PA$ mescola le righe di $A$, $AP$ ne mescola le colonne.`),
        p(r`Perché devono essere quadrate? Se $A$ è $3 \times 2$, la trasposta $A^T$ è $2 \times 3$. Due matrici con forme diverse non possono essere uguali, quindi $A$ non può essere simmetrica. Per le ortogonali serve l’inversa, e l’inversa ce l’hanno solo le quadrate.

Una matrice rettangolare alta può avere le colonne ortonormali, come quella formata dalle prime due colonne di $I_3$. Per lei vale $Q^TQ = I$ e non vale $QQ^T = I$, quindi **non** si chiama ortogonale.`),
        thm('Le ortogonali non deformano', r`Se $Q$ è ortogonale, allora $\det Q = \pm 1$, quindi $Q$ è invertibile, e $\|Qx\|_2 = \|x\|_2$ per ogni $x$. Si conservano lunghezze, distanze e angoli.`, [
          r`$\|Qx\|_2^2 = (Qx)^T(Qx) = x^T Q^T Q\, x = x^T x = \|x\|_2^2$, perché $Q^TQ = I$. Lo stesso conto con $x$ e $y$ mostra che si conservano i prodotti scalari.`,
          r`Per il determinante, $1 = \det I = \det(Q^T Q) = \det(Q^T)\det(Q) = (\det Q)^2$. Un numero reale con quadrato 1 è $1$ oppure $-1$.`,
        ]),
        p(r`Le rotazioni hanno determinante $1$, le riflessioni $-1$. Per controllare se una matrice è ortogonale si fanno due verifiche. Ogni colonna deve avere somma dei quadrati uguale a 1, e ogni coppia di colonne deve avere prodotto scalare 0. Se una colonna sola ha norma diversa da 1 hai già finito.`),
        ex('È ortogonale?', r`La matrice è $U = \dfrac13\begin{pmatrix} 2 & 1 & 2 \\ 2 & -2 & -1 \\ 1 & 2 & -2 \end{pmatrix}$.`, r`Controlla se $U$ è ortogonale, cioè se le sue colonne sono lunghe 1 e perpendicolari fra loro.`, [
          [r`Lascia da parte il $\tfrac13$. Per ogni colonna somma i quadrati dei tre numeri.`, r`4 + 4 + 1 = 9,\quad\br 1 + 4 + 4 = 9,\quad\br 4 + 1 + 4 = 9`, r`Il $\tfrac13$ al quadrato divide tutto per $9$, quindi ogni colonna è lunga 1.`],
          [r`Fai il prodotto scalare di ogni coppia di colonne.`, r`2 - 4 + 2 = 0,\quad\br 4 - 2 - 2 = 0,\quad\br 2 + 2 - 4 = 0`, r`Viene sempre zero, quindi le colonne sono perpendicolari. $U$ è ortogonale.`],
        ]),
        trap(r`Ortogonale non vuol dire simmetrica, né uguale alla propria inversa. La rotazione $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ è ortogonale e non è nessuna delle due. Quello che segue sempre è che è **non singolare**. E attenzione alla frase *le colonne sono vettori ortogonali*, che non basta, devono anche avere norma 1.`),
        q(r`$U$ è una matrice ortogonale. Quale affermazione è sempre vera?`, [r`$U = U^{-1}$`, r`$U$ è simmetrica`, r`$U$ è non singolare`], 2, r`$\det U = \pm 1$, che non è zero. Le altre due valgono solo per qualche matrice ortogonale, non per tutte.`),
      ],
    },
    {
      title: 'Matrici definite positive',
      blocks: [
        p(r`Prendi una matrice quadrata $A$ e un vettore $x$. Il conto $x^TAx$ dà un numero solo. Con $A = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ viene $2x_1^2 + 3x_2^2$, che è positivo per ogni $x$ diverso da zero. Le matrici che si comportano così hanno un nome.`),
        def('Definite e indefinite', r`Una matrice **quadrata e simmetrica** $A$ è **definita positiva** se $x^T A x > 0$ per ogni $x \ne 0$. È **semidefinita positiva** se $x^T A x \ge 0$, ed è **indefinita** se il segno cambia da un vettore all’altro.`),
        w('definita'),
        thm('Come si riconosce', r`I **minori principali di testa** sono i determinanti dei quadrati in alto a sinistra, prima $1 \times 1$, poi $2 \times 2$, fino alla matrice intera. Una matrice simmetrica è definita positiva **se e solo se** sono tutti strettamente positivi. È il criterio di Sylvester.`),
        p(r`A mano si va per esclusione.

1. Controlla la simmetria.
2. Guarda la diagonale. Se un elemento $a_{ii}$ è zero o negativo hai finito, non è definita positiva. Prendendo $x = e_i$, infatti, $x^T A x$ pesca proprio $a_{ii}$.
3. Se la diagonale va bene, calcola i minori di testa. Devono essere tutti positivi.

C’è anche un modo con gli autovalori, e lo trovi alla fine della prossima sezione.`),
        ex('Sylvester passo per passo', r`La matrice $S = \begin{pmatrix} 4 & 2 & 2 \\ 2 & 5 & 1 \\ 2 & 1 & 5 \end{pmatrix}$ è simmetrica.`, r`Stabilisci se $S$ è definita positiva con il criterio di Sylvester.`, [
          [r`Si guardano i quadrati che partono dall’angolo in alto a sinistra. Il primo è $1 \times 1$, cioè solo il primo numero.`, r`4 > 0`],
          [r`Calcola il determinante del quadrato $2 \times 2$ in alto a sinistra.`, r`4 \cdot 5 - 2 \cdot 2 = 16 > 0`],
          [r`Calcola il determinante di tutta la matrice, sviluppando lungo la prima riga.`, r`4\,(25 - 1) - 2\,(10 - 2) + 2\,(2 - 10) \br = 96 - 16 - 16 = 64 > 0`, r`I tre determinanti sono tutti positivi, quindi $S$ è definita positiva.`],
        ]),
        q(r`$A = \begin{pmatrix} 2 & 2 & -1 \\ 2 & 0 & 2 \\ -1 & 2 & 3 \end{pmatrix}$. Che cosa puoi dire?`, ['È simmetrica e definita positiva', 'È simmetrica ma non definita positiva', 'Non è simmetrica'], 1, r`È simmetrica, ma $a_{22} = 0$. Con $x = e_2$ si ottiene $x^T A x = 0$, e per la definizione serve strettamente maggiore. Non occorre nessun determinante.`),
      ],
    },
    {
      title: 'Autovalori e autovettori',
      blocks: [
        p(r`Una matrice **quadrata** prende un vettore e ne dà un altro della stessa lunghezza, di solito girato. Ci sono però delle direzioni speciali in cui il vettore si allunga e basta. Con $A = \operatorname{diag}(3, 1)$, la matrice con $3$ e $1$ sulla diagonale e zeri altrove, il vettore $(1, 0)^T$ diventa $(3, 0)^T$.`),
        f(r`A\,\ink{a}{v} = \ink{b}{\lambda}\,\ink{a}{v} \qquad v \ne 0`, [
          ['a', 'v', r`L’autovettore, una direzione che $A$ non piega.`],
          ['b', r`\lambda`, r`L’autovalore, cioè di quanto si allunga o si accorcia. Se è negativo il verso si ribalta.`],
        ]),
        w('autovettori'),
        p(r`Per trovarli si scrive $Av = \lambda v$ come $(A - \lambda I)v = 0$. Se $v$ non è zero, la matrice $A - \lambda I$ manda in zero un vettore diverso da zero, quindi il suo determinante è zero. Per una matrice $2 \times 2$ il conto diventa

$$\lambda^2 - (\operatorname{tr} A)\,\lambda + \det A = 0$$

dove la **traccia** è la somma della diagonale. Se la matrice è diagonale o triangolare non serve nemmeno l’equazione, gli autovalori sono gli elementi diagonali. In generale la somma degli autovalori è la traccia e il loro prodotto è il determinante.`),
        ex('Autovalori di una 2 per 2', r`La matrice è $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$.`, r`Trova gli autovalori di $A$ e un autovettore per il più grande.`, [
          [r`Calcola la traccia, cioè la somma della diagonale, e il determinante.`, r`\operatorname{tr} A = 4 \qquad \det A = 3`],
          [r`Scrivi l’equazione $\lambda^2 - (\operatorname{tr} A)\,\lambda + \det A = 0$ e trova le due soluzioni.`, r`\lambda^2 - 4\lambda + 3 = (\lambda - 1)(\lambda - 3) = 0`, r`Quindi $\lambda_1 = 3$ e $\lambda_2 = 1$.`],
          [r`Per $\lambda = 3$ cerca un vettore $v$ diverso da zero con $(A - 3I)v = 0$.`, r`(A - 3I)v = 0 \;\Rightarrow\; v_1 = v_2 \;\Rightarrow \br v = (1, 1)^T`, r`Vanno bene anche tutti i suoi multipli.`],
          [r`Controlla moltiplicando $A$ per il vettore trovato.`, r`A(1,1)^T = (3, 3)^T`, r`È proprio $3$ volte $(1, 1)^T$. Questo controllo costa una moltiplicazione e va sempre fatto.`],
        ]),
        thm('Teorema spettrale', r`Se $A$ è reale e **simmetrica**, i suoi autovalori sono reali e si può scegliere una base **ortonormale** di autovettori. In formule $A = V \Lambda V^T$ con $V$ ortogonale e $\Lambda$ diagonale.`),
        p(r`Qui si chiude il discorso delle definite positive. Una matrice simmetrica è definita positiva **se e solo se** tutti i suoi autovalori sono strettamente positivi. Per esempio $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ ha autovalori $3$ e $1$, quindi lo è.`),
        p(r`Per una matrice quadrata qualunque con $n$ autovettori indipendenti vale $A = V\Lambda V^{-1}$, e si dice **diagonalizzabile**. Autovalori tutti distinti lo garantiscono, autovalori ripetuti non lo escludono.`),
        def('Raggio spettrale', r`$\rho(A) = \max_i |\lambda_i(A)|$, il più grande autovalore **in modulo**.`),
        trap(r`Per $\operatorname{diag}(1, -5)$ il massimo autovalore è $1$, mentre il raggio spettrale è $5$. Il raggio spettrale non è mai negativo, quindi un’alternativa come $-5$ si scarta subito.`),
        q(r`$A = \begin{pmatrix} 2 & 1 \\ 0 & -3 \end{pmatrix}$. Quanto vale $\rho(A)$?`, ['$2$', '$-3$', '$3$'], 2, r`È triangolare, quindi gli autovalori sono $2$ e $-3$. In modulo il più grande è $3$.`),
      ],
    },
    {
      title: 'Le norme delle matrici',
      blocks: [
        p(r`Una matrice trasforma vettori, quindi ha senso misurarla con quanto li può allungare. Si prova ogni vettore $x$, si guarda di quanto cresce la sua lunghezza e si tiene il caso peggiore. È l’idea della **norma indotta**, e vale anche per le matrici rettangolari.

$$\|A\| = \max_{x \ne 0} \frac{\|Ax\|}{\|x\|}$$`),
        w('stiramento'),
        thm('Le tre norme indotte', r`$$\|A\|_1 = \max_j \sum_i |a_{ij}| \qquad \|A\|_\infty = \max_i \sum_j |a_{ij}| \qquad \|A\|_2 = \sqrt{\rho(A^T A)}$$`),
        p(r`Per ricordare chi somma che cosa basta la forma del simbolo. L’1 è un tratto verticale, quindi si sommano le **colonne**. Il simbolo $\infty$ è sdraiato, quindi si sommano le **righe**.`),
        w('norme-matrice'),
        ex('La norma 2 a mano', r`La matrice è $A = \begin{pmatrix} 3 & 0 \\ 4 & 5 \end{pmatrix}$.`, r`Calcola $\|A\|_2$, cioè la radice dell’autovalore più grande di $A^TA$.`, [
          [r`Calcola $A^TA$.`, r`A^T A = \begin{pmatrix} 25 & 20 \\ 20 & 25 \end{pmatrix}`],
          [r`Trova i suoi autovalori con la traccia e il determinante.`, r`\lambda^2 - 50\lambda + 225 = 0 \;\Rightarrow\; \lambda = 45,\ 5`, r`Traccia 50, determinante $625 - 400 = 225$.`],
          [r`Prendi il più grande e fai la radice.`, r`\|A\|_2 = \sqrt{45} = 3\sqrt5 \approx 6.71`, r`Se $A$ fosse diagonale basterebbe prendere il più grande elemento in modulo.`],
        ]),
        trap(r`Nella norma 2 la **radice** c’è. $\|A\|_2 = \rho(A^TA)$ senza radice è falso, basta provare $A = 2I$, che ha norma 2 e $\rho(A^TA) = 4$. Qualche vecchia chiave del quiz lo dà per buono, e negli appelli successivi per la stessa domanda la risposta accettata è *nessuna delle precedenti*.`),
        def('Norma di Frobenius', r`$$\|A\|_F = \sqrt{\sum_{i,j} a_{ij}^2}$$

Tratta la matrice come un lungo vettore. È una norma matriciale ma **non è indotta** da nessuna norma vettoriale. Lo si vede con l’identità, che per ogni norma indotta ha norma $1$ e per Frobenius ha norma $\sqrt n$.`),
        p(r`Tutte queste norme rispettano la disuguaglianza $\|AB\| \le \|A\|\,\|B\|$, che servirà per capire quanto cresce un errore quando attraversa più calcoli. E vale sempre $\|A\|_2 \le \|A\|_F$.`),
        py(`
A = np.array([[1., -2.], [3., 4.]])
# il secondo argomento sceglie la norma
print(np.linalg.norm(A, 1))       # massima somma per colonne
print(np.linalg.norm(A, np.inf))  # massima somma per righe
print(np.linalg.norm(A, 2))       # il massimo allungamento
print(np.linalg.norm(A, 'fro'))   # la norma di Frobenius`, `
6.0
7.0
5.116672736016927
5.477225575051661`),
      ],
    },
    {
      title: 'Rango, nucleo, immagine',
      blocks: [
        def('Tre parole, una matrice $m \\times n$', r`- L’**immagine** $\operatorname{Im}(A)$ è l’insieme di tutti i vettori $Ax$, cioè quello che si può ottenere combinando le colonne.
- Il **nucleo** $\ker(A)$ è l’insieme dei vettori che $A$ manda in zero.
- Il **rango** è quante colonne indipendenti ci sono, cioè la dimensione dell’immagine. Le colonne sono **indipendenti** quando nessuna si ottiene combinando le altre.`),
        thm('Il conto torna sempre', r`$$\operatorname{rg}(A) + \dim \ker(A) = n \qquad\qquad \operatorname{rg}(A) \le \min(m, n)$$

dove $n$ è il numero di **colonne**.`),
        ex('Rango e nucleo a occhio', r`La matrice è $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \\ 3 & 6 \end{pmatrix}$.`, r`Trova il rango di $A$ e un vettore $x$ diverso da zero con $Ax = 0$.`, [
          [r`Confronta le due colonne e conta quante sono indipendenti. Quello è il rango. Le colonne che avanzano danno la dimensione del nucleo.`, r`\operatorname{rg}(A) = 1 \qquad \dim\ker(A) = 2 - 1 = 1`, r`La seconda colonna è il doppio della prima, quindi quella indipendente è una sola.`],
          [r`Scrivi il legame fra le colonne come una somma che vale zero. I numeri davanti alle colonne sono il vettore cercato.`, r`2\cdot\text{col}_1 - \text{col}_2 = 0 \;\Rightarrow\; \br A(2, -1)^T = 0`, r`La relazione fra le colonne dice già qual è il vettore del nucleo.`],
        ]),
        p(r`Se $\operatorname{rg}(A) = n$ la matrice ha **rango massimo per colonne**, le colonne sono indipendenti e il nucleo contiene solo lo zero. Nel capitolo 8 questa condizione deciderà se la soluzione ai minimi quadrati è una sola.`),
        q(r`$A$ è una matrice $5 \times 3$ con rango $2$. Che dimensione ha il nucleo?`, ['$1$', '$2$', '$3$'], 0, r`Si usa il numero di colonne. $3 - 2 = 1$. Chi usa le righe risponde $3$.`),
      ],
    },
  ],
  cards: [
    [r`$\|x\|_1$, $\|x\|_2$, $\|x\|_\infty$`, r`Somma dei valori assoluti, radice della somma dei quadrati, massimo valore assoluto.`],
    [r`Quando $Q$ è ortogonale?`, r`Quando le colonne sono ortonormali, $Q^TQ = I$. Allora $Q^{-1} = Q^T$, $\det Q = \pm1$ e $\|Qx\|_2 = \|x\|_2$.`],
    [r`Che cosa **non** segue dall’ortogonalità?`, r`Che sia simmetrica, definita positiva o uguale alla propria inversa.`],
    [r`Definita positiva`, r`Simmetrica con $x^TAx > 0$ per ogni $x \ne 0$. Equivale ad autovalori tutti $> 0$ e a minori principali di testa tutti $> 0$.`],
    [r`Il controllo più veloce per escludere la definitezza positiva`, r`Un elemento diagonale $\le 0$.`],
    [r`Autovalori di una $2\times2$`, r`$\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0$`],
    [r`Raggio spettrale`, r`$\rho(A) = \max_i|\lambda_i|$, il massimo **modulo** degli autovalori.`],
    [r`$\|A\|_1$ e $\|A\|_\infty$`, r`Massima somma per colonne e massima somma per righe, sempre con i valori assoluti.`],
    [r`$\|A\|_2$`, r`$\sqrt{\rho(A^TA)}$, con la radice.`],
    [r`Frobenius è una norma indotta?`, r`No, perché $\|I\|_F = \sqrt n$ mentre ogni norma indotta dà $\|I\| = 1$.`],
    [r`Rango e nucleo`, r`$\operatorname{rg}(A) + \dim\ker(A) = n$, il numero di colonne.`],
    [r`Teorema spettrale`, r`Se $A$ è reale e simmetrica, $A = V\Lambda V^T$ con $V$ ortogonale e autovalori reali.`],
  ],
}
