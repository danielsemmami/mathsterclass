import { def, ex, f, p, py, q, r, thm, trap, w, type Lesson } from '../../../../lesson/tipi'

export const l06: Lesson = {
  n: 6,
  intro: r`Ogni matrice, anche rettangolare, anche singolare, fa sempre la stessa cosa. Gira lo spazio, lo allunga lungo gli assi e lo gira di nuovo. La decomposizione ai valori singolari separa le tre mosse, e una volta separate si legge tutto quello che c’è da sapere sulla matrice. Funziona così bene che si usa per comprimere immagini.`,
  sections: [
    {
      title: 'Il teorema, parola per parola',
      blocks: [
        thm('Esistenza della SVD', r`Per **ogni** matrice $A \in \R^{m \times n}$ esistono $U \in \R^{m\times m}$ e $V \in \R^{n\times n}$ **ortogonali** e $\Sigma \in \R^{m\times n}$ **diagonale** tali che

$$A = U\Sigma V^T \qquad\br \sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_p \ge 0 \qquad\br p = \min(m, n)$$`),
        f(r`A = \ink{a}{U}\,\ink{b}{\Sigma}\,\ink{c}{V^T}`, [
          ['a', 'U', r`Le sue colonne $u_i$ sono i vettori singolari sinistri, una base ortonormale di $\R^m$.`],
          ['b', r`\Sigma`, r`Ha la stessa forma di $A$ e solo zeri fuori dalla diagonale. Sulla diagonale ci sono i **valori singolari** $\sigma_i$, mai negativi e in ordine decrescente.`],
          ['c', 'V^T', r`Le righe di $V^T$, cioè le colonne $v_i$ di $V$, sono i vettori singolari destri, una base ortonormale di $\R^n$.`],
        ]),
        p(r`Per calcolare $Ax = U\Sigma V^Tx$ si parte da destra. Prima $V^T$ gira il vettore, poi $\Sigma$ lo allunga lungo gli assi, infine $U$ lo gira di nuovo. Girare non cambia le lunghezze, quindi tutto l’allungamento sta in $\Sigma$.`),
        w('svd-cerchio'),
        ex('Il caso più semplice', r`La matrice $A = \begin{pmatrix} 3 & 0 \\ 0 & -2 \end{pmatrix}$ allunga di 3 il primo asse, allunga di 2 il secondo e lo ribalta.`, r`Trova $U$, $\Sigma$ e $V$ con $A = U\Sigma V^T$.`, [
          [r`Scrivi in $\Sigma$ di quanto si allunga ogni asse.`, r`\Sigma = \begin{pmatrix} 3 & 0 \\ 0 & 2 \end{pmatrix}`, r`I valori singolari sono gli allungamenti, senza segno.`],
          [r`Prendi $V = I$ e metti in $U$ il segno che manca.`, r`V = I \qquad U = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}`, r`Il segno meno finisce in $U$. Moltiplicando $U\Sigma V^T$ si ritrova $A$.`],
        ]),
        trap(r`Ogni parola del teorema è stata usata come trabocchetto. La SVD esiste **sempre**, non serve che $A$ sia quadrata né che abbia rango massimo. I valori singolari sono **non negativi**, quindi alcuni possono essere zero. $\Sigma$ è **diagonale**, non ortogonale.`),
        p(r`Letta colonna per colonna, la formula dice che $A$ manda ogni $v_i$ in un multiplo di $u_i$.

$$Av_i = \sigma_i u_i \qquad A^T u_i = \sigma_i v_i$$

I valori singolari sono **unici**, cioè li decide $A$ e nessuno può trovarne altri. Le matrici $U$ e $V$ no. Se si cambia segno a $u_i$ e a $v_i$ insieme, i due meno si annullano e il prodotto resta $A$. Per questo un conto a mano e NumPy possono dare vettori con segni opposti.`),
      ],
    },
    {
      title: 'Valori singolari e autovalori',
      blocks: [
        p(r`Metti $U\Sigma V^T$ al posto di $A$ nel prodotto $A^TA$. Siccome $U^TU = I$, le $U$ spariscono.

$$A^TA = (V\Sigma^TU^T)(U\Sigma V^T) = V(\Sigma^T\Sigma)V^T$$

Al centro resta una matrice diagonale con i numeri $\sigma_i^2$. È la forma del teorema spettrale del capitolo 4, quindi i $\sigma_i^2$ sono gli **autovalori** di $A^TA$.

$$\sigma_i = \sqrt{\lambda_i(A^T A)}$$

$A^TA$ dipende solo da $A$, e per questo i valori singolari sono unici. I $v_i$ sono autovettori di $A^TA$, gli $u_i$ sono autovettori di $AA^T$. Le due matrici hanno gli stessi autovalori **non nulli** $\sigma_1^2, \dots, \sigma_r^2$, e la più grande delle due ha in più degli zeri.`),
        ex('Una SVD a mano', r`La matrice è $A = \begin{pmatrix} 3 & 0 \\ 4 & 5 \end{pmatrix}$. Nel capitolo 4 si è visto che $A^TA = \begin{pmatrix} 25 & 20 \\ 20 & 25 \end{pmatrix}$ ha autovalori $45$ e $5$.`, r`Trova i valori singolari $\sigma_1, \sigma_2$, le colonne $v_1, v_2$ di $V$ e le colonne $u_1, u_2$ di $U$.`, [
          [r`I valori singolari sono le radici degli autovalori di $A^TA$. Mettili dal più grande al più piccolo.`, r`\sigma_1 = \sqrt{45} = 3\sqrt5 \qquad \sigma_2 = \sqrt5`],
          [r`Trova gli autovettori di $A^TA$ e dividi ognuno per la sua lunghezza.`, r`v_1 = \tfrac{1}{\sqrt2}(1, 1)^T \qquad v_2 = \tfrac{1}{\sqrt2}(1, -1)^T`, r`$(1, 1)^T$ e $(1, -1)^T$ sono lunghi $\sqrt2$.`],
          [r`Calcola $u_i = \dfrac{Av_i}{\sigma_i}$, prima con $i = 1$ e poi con $i = 2$.`, r`u_1 = \tfrac{1}{\sqrt{10}}(1, 3)^T \qquad \br u_2 = \tfrac{1}{\sqrt{10}}(3, -1)^T`, r`Sono lunghi 1 e il prodotto scalare è $3 - 3 = 0$, come deve essere.`],
        ]),
        trap(r`I valori singolari **non** sono gli autovalori di $A$, né quelli di $A^TA$. Sono le radici di questi ultimi. La matrice $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ ha autovalori $0, 0$ e valori singolari $1, 0$. Coincidono con gli autovalori di $A$ solo se $A$ è simmetrica semidefinita positiva.`),
        q(r`Quale affermazione è vera per la SVD $A = U\Sigma V^T$?`, [r`$U$ e $V$ sono determinate in modo unico da $A$`, r`I valori singolari sono determinati in modo unico da $A$`, r`Esiste solo se $A$ ha rango massimo`], 1, r`I $\sigma_i^2$ sono autovalori di $A^TA$, che dipende solo da $A$. I segni di $u_i$ e $v_i$ si possono invece cambiare a coppie.`),
        q(r`$A \in \R^{2\times3}$ ha valori singolari $5$ e $2$. Quali sono gli autovalori di $A^TA$?`, [r`$5,\ 2,\ 0$`, r`$25,\ 4,\ 0$`, r`$25,\ 4$`], 1, r`$A^TA$ è $3 \times 3$, quindi ha tre autovalori. Sono i quadrati dei valori singolari più uno zero.`),
        p(r`In pratica nessuno calcola la SVD passando per $A^TA$, perché formare quel prodotto eleva al quadrato il numero di condizione e rovina i valori singolari piccoli. Le librerie lavorano direttamente su $A$, con un costo di ordine $mn\cdot\min(m, n)$.`),
      ],
    },
    {
      title: 'Che cosa si legge nei valori singolari',
      blocks: [
        def('La tabella da sapere a memoria', r`Con i valori singolari in ordine decrescente, e $r$ quanti sono diversi da zero,

- il **rango** è $r$,
- $\|A\|_2 = \sigma_1$, il più grande,
- $\|A\|_F = \sqrt{\sigma_1^2 + \dots + \sigma_r^2}$,
- $K_2(A) = \dfrac{\sigma_1}{\sigma_n}$, il più grande diviso il più piccolo, se nessuno è zero. È il numero di condizione, spiegato nel capitolo 7,
- $\operatorname{Im}(A)$ è generata da $u_1, \dots, u_r$ e $\ker(A)$ da $v_{r+1}, \dots, v_n$.`),
        ex('Una domanda tipica', r`La matrice $A$ è $4 \times 4$ e ha valori singolari $4, 3, 2, 2$.`, r`Trova il rango, la norma 2, il numero di condizione $K_2$ e la norma di Frobenius.`, [
          [r`Il rango è quanti valori singolari sono diversi da zero. La norma 2 è il più grande.`, r`\operatorname{rg}(A) = 4 \qquad \|A\|_2 = 4`],
          [r`Per $K_2$ dividi il più grande per il più piccolo. Per Frobenius somma i quadrati e fai la radice.`, r`K_2(A) = \tfrac42 = 2 \qquad \|A\|_F = \sqrt{16 + 9 + 4 + 4} = \sqrt{33}`],
        ]),
        q(r`$A \in \R^{5\times3}$ ha valori singolari $6, 2, 0$. Allora…`, [r`$\operatorname{rg}(A) = 3$ e $\|A\|_2 = 6$`, r`$\operatorname{rg}(A) = 2$ e $\|A\|_F = \sqrt{40}$`, r`$\operatorname{rg}(A) = 2$ e $\|A\|_2 = 8$`], 1, r`Due valori singolari non nulli, quindi rango 2. $\|A\|_F = \sqrt{36 + 4} = \sqrt{40}$ e $\|A\|_2 = 6$, il più grande, non la somma.`),
        p(r`Nei conti al computer un valore singolare non viene quasi mai esattamente zero. Il rango si decide confrontandoli con una soglia piccola in proporzione a $\sigma_1$.`),
      ],
    },
    {
      title: 'Le dimensioni e NumPy',
      blocks: [
        p(r`Nella forma **completa** $U$ è $m \times m$, $\Sigma$ è $m \times n$ e $V$ è $n \times n$. Se $A$ ha più righe che colonne, le ultime righe di $\Sigma$ sono tutte zeri, e le ultime colonne di $U$ vengono moltiplicate per zero. Sono numeri che non servono.

La forma **ridotta** li butta via. Con $p = \min(m, n)$ restano $U$ con $p$ colonne, $p$ valori singolari e $V^T$ con $p$ righe. Il prodotto è ancora $A$.`),
        w('forme-svd'),
        py(`
A = np.array([[3., 1.], [1., 3.], [1., 1.]])
# full_matrices=False chiede la forma ridotta
U, s, VT = np.linalg.svd(A, full_matrices=False)
print(U.shape, s.shape, VT.shape)
# np.diag(s) mette i valori singolari sulla diagonale
print(np.allclose(U @ np.diag(s) @ VT, A))`, `
(3, 2) (2,) (2, 2)
True`),
        trap(r`~s~ è un **vettore**, non la matrice $\Sigma$. E ~VT~ è già $V^T$, quindi $v_1$ è la prima **riga** ~VT[0]~, mentre $u_1$ è la prima **colonna** ~U[:, 0]~.`),
        q(r`$A \in \R^{7\times3}$. Con ~U, s, VT = np.linalg.svd(A, full_matrices=False)~ si ottiene…`, [r`~U~ $7\times7$, ~s~ con 3 elementi, ~VT~ $3\times3$`, r`~U~ $7\times3$, ~s~ con 3 elementi, ~VT~ $3\times3$`, r`~U~ $7\times3$, ~s~ matrice $3\times3$, ~VT~ $3\times3$`], 1, r`Nella forma ridotta $U$ è $m \times p$ con $p = \min(7, 3) = 3$. ~s~ è sempre un vettore.`),
      ],
    },
    {
      title: 'Diadi e approssimazioni di rango basso',
      blocks: [
        p(r`Una colonna per una riga dà una matrice intera, che si chiama **diade**.

$$\begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}\begin{pmatrix} 1 & 10 \end{pmatrix} = \begin{pmatrix} 1 & 10 \\ 2 & 20 \\ 3 & 30 \end{pmatrix}$$

Ogni riga è un multiplo di $(1, 10)$, quindi il rango è 1. Bastano cinque numeri per scriverne sei, e con matrici grandi il risparmio è enorme. La SVD dice che ogni matrice è una somma di diadi, ordinate dalla più importante alla meno importante.`),
        f(r`A = \underbrace{\ink{a}{\sigma_1 u_1 v_1^T}}_{D_1} + \underbrace{\ink{b}{\sigma_2 u_2 v_2^T}}_{D_2} + \dots + \sigma_r u_r v_r^T`, [
          ['a', 'D_1', r`La diade che pesa di più. Ha le stesse dimensioni di $A$ e rango 1.`],
          ['b', 'D_2', r`La correzione successiva. Dato che $u_i$ e $v_i$ hanno norma 1, quanto conta lo dice solo $\sigma_i$.`],
        ]),
        p(r`Fermandosi dopo $k$ diadi si ottiene $A_k$, un’approssimazione di rango $k$. Con un’immagine, dove la matrice sono i pixel, si vede benissimo che cosa aggiunge ogni diade.`),
        w('rango-k'),
        thm('Eckart e Young', r`$A_k$ è la **migliore** approssimazione di $A$ fra tutte le matrici di rango al più $k$, e

$$\|A - A_k\|_2 = \sigma_{k+1} \qquad \|A - A_k\|_F = \sqrt{\sigma_{k+1}^2 + \dots + \sigma_r^2}$$`, [
          r`Per la formula dell’errore basta guardare che cosa resta. $A - A_k = \sigma_{k+1}u_{k+1}v_{k+1}^T + \dots + \sigma_r u_r v_r^T$ è già scritta come SVD, con valori singolari $\sigma_{k+1}, \dots, \sigma_r$.`,
          r`La norma 2 di una matrice è il suo valore singolare più grande, quindi $\sigma_{k+1}$. La norma di Frobenius è la radice della somma dei quadrati di tutti quelli rimasti.`,
        ]),
        ex('Con i numeri', r`La matrice $A$ ha valori singolari $8, 4, 2, 1$. Si tengono i primi due e si ottiene l’approssimazione $A_2$.`, r`Calcola quanto si sbaglia mettendo $A_2$ al posto di $A$, in norma 2, in norma di Frobenius e come errore relativo in norma 2.`, [
          [r`In norma 2 l’errore è il primo valore singolare scartato.`, r`\|A - A_2\|_2 = \sigma_3 = 2`],
          [r`In norma di Frobenius contano tutti i valori scartati. Somma i loro quadrati e fai la radice.`, r`\|A - A_2\|_F = \sqrt{2^2 + 1^2} = \sqrt5`],
          [r`Dividi l’errore in norma 2 per $\|A\|_2$, che è il valore singolare più grande.`, r`\frac{\|A - A_2\|_2}{\|A\|_2} = \frac28 = 0.25`, r`Si sbaglia del 25%.`],
        ]),
        trap(r`L’errore è $\sigma_{k+1}$. Le alternative $\sigma_k$ e $\sigma_1$ sono quelle preparate per chi va di fretta, e se compaiono solo loro la risposta giusta è *nessuna delle altre*.`),
        def('Quanto si risparmia', r`Una matrice $m \times n$ contiene $mn$ numeri. $A_k$ ne richiede $k(m + n + 1)$, cioè $k$ colonne di $U$, $k$ colonne di $V$ e $k$ valori singolari. Conviene finché

$$k < \frac{mn}{m + n + 1}$$`),
        q(r`Un’immagine $100 \times 200$ viene approssimata con rango $k = 10$. Quanti numeri servono?`, ['$20\\,000$', '$3\\,010$', '$3\\,000$'], 1, r`$10\,(100 + 200 + 1) = 3010$. Chi risponde $3000$ dimentica i 10 valori singolari.`),
      ],
    },
    {
      title: 'La pseudoinversa',
      blocks: [
        p(r`L’inversa rifà il percorso al contrario. Se $A = U\Sigma V^T$ è quadrata e non singolare, $A^{-1} = V\Sigma^{-1}U^T$, dove $\Sigma^{-1}$ contiene i numeri $1/\sigma_i$. Se un valore singolare è zero, $1/0$ non esiste. Se $A$ è rettangolare l’inversa non c’è proprio.

La **pseudoinversa** inverte solo quello che si può invertire. Tiene i valori singolari diversi da zero e lascia stare gli altri.`),
        def('Pseudoinversa di Moore e Penrose', r`Esiste per ogni $A \in \R^{m\times n}$ di rango $r$. Con $U_r$ e $V_r$ si indicano le prime $r$ colonne di $U$ e di $V$.

$$A^+ = V_r\,\Sigma_r^{-1}\,U_r^T \qquad \Sigma_r^{-1} = \operatorname{diag}(1/\sigma_1, \dots, 1/\sigma_r)$$

Ha dimensioni $n \times m$, scambiate rispetto ad $A$. Se $A$ è quadrata e invertibile, $A^+ = A^{-1}$.`),
        ex('Due pseudoinverse a mano', r`Le matrici sono $B = \begin{pmatrix} 4 & 0 \\ 0 & 0 \end{pmatrix}$ e $C = \begin{pmatrix} 3 & 0 \\ 0 & 2 \\ 0 & 0 \end{pmatrix}$, tutte e due diagonali.`, r`Trova le pseudoinverse $B^+$ e $C^+$.`, [
          [r`In $B$ inverti il $4$ e lascia zero dove c’è zero.`, r`B^+ = \begin{pmatrix} \tfrac14 & 0 \\ 0 & 0 \end{pmatrix}`, r`Uno zero non si può invertire, quindi resta zero.`],
          [r`In $C$ scambia righe e colonne, poi inverti $3$ e $2$.`, r`C^+ = \begin{pmatrix} \tfrac13 & 0 & 0 \\ 0 & \tfrac12 & 0 \end{pmatrix}`, r`Da $3 \times 2$ diventa $2 \times 3$.`],
        ]),
        p(r`Nel capitolo 8 la pseudoinversa darà la soluzione ai minimi quadrati più corta.`),
      ],
    },
    {
      title: 'La PCA',
      blocks: [
        p(r`L’analisi delle componenti principali cerca le direzioni lungo cui i dati variano di più. Immagina una nuvola di punti allungata e inclinata. La prima componente è la direzione della nuvola, la seconda è quella perpendicolare. Se tieni solo la prima, ogni punto si descrive con un numero solo e si perde poco.`),
        w('pca'),
        def('La ricetta', r`$X$ è la tabella dei dati, con $N$ osservazioni sulle righe.

1. **Centrare**, cioè togliere a ogni colonna la sua media. Il risultato si chiama $X_c$.
2. Calcolare la SVD ridotta $X_c = U\Sigma V^T$.
3. Le direzioni principali sono le righe di $V^T$. I loro numeri si chiamano *loadings*.
4. La varianza lungo $v_i$ è $\sigma_i^2/(N-1)$, e la frazione spiegata è $\sigma_i^2 / \sum_j \sigma_j^2$.
5. Le nuove coordinate, gli *score*, sono $Z = X_cV = U\Sigma$.`),
        trap(r`Senza centrare i dati la prima direzione punta verso la media della nuvola e non lungo la nuvola. È l’errore più comune, e nel grafico qui sopra lo puoi fare apposta.`),
        p(r`Funziona perché la matrice di covarianza dei dati è $C = \frac{1}{N-1}X_c^TX_c$, quindi le direzioni principali sono i suoi autovettori e le varianze i suoi autovalori. La ricostruzione con $k$ componenti è una SVD troncata, e per Eckart e Young è la migliore possibile. Se le variabili hanno scale molto diverse conviene anche dividere ogni colonna per la sua deviazione standard.

Nei quiz degli ultimi anni la PCA non è mai stata chiesta. Serve per i lavori con i dati veri.`),
      ],
    },
  ],
  cards: [
    [r`Per quali matrici esiste la SVD?`, r`Per tutte, rettangolari e singolari comprese.`],
    [r`$A = U\Sigma V^T$, com’è fatto ogni fattore?`, r`$U$ e $V$ ortogonali, $\Sigma$ diagonale con $\sigma_1 \ge \dots \ge \sigma_p \ge 0$.`],
    [r`Legame fra valori singolari e autovalori`, r`$\sigma_i = \sqrt{\lambda_i(A^TA)}$. Non sono gli autovalori di $A$.`],
    [r`Che cosa sono $v_i$ e $u_i$?`, r`Autovettori di $A^TA$ e di $AA^T$. E $Av_i = \sigma_iu_i$.`],
    [r`Rango, norma 2 e norma di Frobenius dai valori singolari`, r`Quanti sono non nulli, il più grande, la radice della somma dei quadrati.`],
    [r`$K_2(A)$ dai valori singolari`, r`$\sigma_{\max}/\sigma_{\min}$`],
    [r`Che cos’è una diade?`, r`$\sigma_iu_iv_i^T$, una matrice grande come $A$ e di rango 1.`],
    [r`Errore della migliore approssimazione di rango $k$ in norma 2`, r`$\sigma_{k+1}$, il primo valore singolare scartato.`],
    [r`Numeri necessari per memorizzare $A_k$`, r`$k(m + n + 1)$`],
    [r`~np.linalg.svd~ restituisce…`, r`~U~, il **vettore** ~s~ e ~VT~, che è già $V^T$. Il vettore $v_1$ è la riga ~VT[0]~.`],
    [r`Pseudoinversa`, r`$A^+ = V_r\Sigma_r^{-1}U_r^T$, esiste sempre. Se $A$ è invertibile coincide con $A^{-1}$.`],
    [r`Primo passo della PCA`, r`Centrare i dati. Poi SVD di $X_c$, e le direzioni sono le righe di $V^T$.`],
  ],
}
