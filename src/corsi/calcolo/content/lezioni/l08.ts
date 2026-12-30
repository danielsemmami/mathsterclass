import { def, ex, f, p, py, q, r, thm, trap, w, type Lesson } from '../../../../lesson/tipi'

export const l08: Lesson = {
  n: 8,
  intro: r`Hai cento misure e una formula con due parametri. Cento equazioni e due incognite, e nessuna retta passa per tutti i punti. Allora si cambia domanda e si cerca la $x$ che sbaglia di meno. È la domanda più frequente di tutti gli appelli, e la risposta si disegna con un triangolo rettangolo.`,
  sections: [
    {
      title: 'Quando il sistema non ha soluzione',
      blocks: [
        p(r`Parti da un caso piccolo. Vuoi una retta $x_1 + x_2t$ che passi per i punti $(0, 1)$, $(1, 2)$ e $(2, 2)$. Le incognite sono $x_1$, l’altezza in $t = 0$, e $x_2$, la pendenza. Ogni punto dà un’equazione.

$$\begin{cases} x_1 + 0\,x_2 = 1 \\ x_1 + 1\,x_2 = 2 \\ x_1 + 2\,x_2 = 2 \end{cases} \qquad A = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix} \quad b = \begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}$$

Le prime due danno $x_1 = 1$ e $x_2 = 1$, ma allora la terza direbbe $3 = 2$. Nessuna retta passa per tutti e tre i punti.`),
        p(r`Succede quasi sempre quando le equazioni sono più delle incognite. $A$ ha $m$ righe, una per ogni misura, e $n$ colonne, una per ogni incognita. Se $m > n$ il sistema si dice **sovradeterminato**. Non potendo avere $Ax = b$, si cerca la $x$ che rende $Ax$ il più vicino possibile a $b$.`),
        f(r`x^* = \arg\min_{x\in\R^n}\ \|\ink{a}{b - Ax}\|_2^2 = \arg\min_x \sum_{i=1}^m \ink{b}{r_i(x)^2}`, [
          ['a', 'b - Ax', r`Il **residuo** $r$, un vettore con un numero per ogni equazione. Dice quanto manca per soddisfarla.`],
          ['b', 'r_i(x)^2', r`Il quadrato dell’errore sulla singola equazione. $\arg\min$ indica la $x$ che rende minima la somma.`],
        ]),
        ex('Quale retta sbaglia di meno', r`I punti sono $(0, 1)$, $(1, 2)$ e $(2, 2)$. Le due rette da provare hanno $x = (1, 1)^T$ e $x = \left(\tfrac76, \tfrac12\right)^T$.`, r`Calcola la somma dei quadrati dei residui per tutte e due e scegli la retta che sbaglia di meno.`, [
          [r`Prendi $x = (1, 1)^T$. Per ogni punto calcola l’altezza misurata meno quella della retta, cioè $r = b - Ax$. Poi eleva al quadrato e somma.`, r`x = (1, 1)^T \;\Rightarrow\; r = (0,\ 0,\ -1)^T, \quad\br 0 + 0 + 1 = 1`, r`Passa per due punti e sbaglia tutto sul terzo.`],
          [r`Rifai il conto con $x = \left(\tfrac76, \tfrac12\right)^T$ e confronta le due somme.`, r`x = \left(\tfrac76, \tfrac12\right)^T \;\Rightarrow\; r = \left(-\tfrac16,\ \tfrac13,\ -\tfrac16\right)^T, \quad\br \tfrac1{36} + \tfrac4{36} + \tfrac1{36} = \tfrac16`, r`Non passa per nessun punto e la somma dei quadrati è sei volte più piccola. È la migliore possibile.`],
        ]),
        w('quadrati-residui'),
        p(r`I quadrati impediscono agli errori di segno opposto di cancellarsi, puniscono di più gli errori grandi e portano a un sistema lineare. Il prezzo è che un dato anomalo pesa tantissimo. Anche $\sum|r_i|$ sarebbe sensata, ma il valore assoluto non ha derivata in zero e non porta a un sistema lineare.`),
      ],
    },
    {
      title: 'Esiste sempre, è unica solo a volte',
      blocks: [
        thm('Esistenza e unicità', r`Il problema dei minimi quadrati ha **sempre almeno una soluzione**. Quante sono lo decide il rango, cioè quante colonne indipendenti ha $A$.

- Se $\operatorname{rg}(A) = n$, tutte le colonne sono indipendenti e la soluzione è **unica**.
- Se $\operatorname{rg}(A) < n$, le soluzioni sono **infinite**. Hanno tutte lo stesso residuo e fra loro ce n’è una sola di lunghezza minima.`),
        p(r`Perché infinite? Se le colonne non sono indipendenti c’è un vettore $z \ne 0$ con $Az = 0$. Allora $A(x + z) = Ax$. Sommando $z$ a una soluzione si ottiene un altro vettore con lo stesso residuo, e lo stesso vale per $2z$, $3z$ e così via.`),
        trap(r`È la domanda più ripetuta di tutte, in ogni variante. *Non ammette soluzioni* è sempre falso. *Una e una sola soluzione* vale se e solo se $\operatorname{rg}(A) = n$, il numero di **colonne**. L’alternativa $\operatorname{rg}(A) = m$ è impossibile quando $m > n$. Con $\operatorname{rg}(A) = k < n$ le soluzioni sono infinite.`),
        q(r`$A \in \R^{6\times3}$ con $\operatorname{rg}(A) = 3$. Il problema $\min\|Ax - b\|_2^2$…`, ['ha infinite soluzioni, perché le equazioni sono troppe', r`non ha soluzione se $b \notin \operatorname{Im}(A)$`, r`ha una sola soluzione, qualunque sia $b$`], 2, r`Il rango è uguale al numero di colonne, quindi la soluzione è unica. Se $b$ non sta nell’immagine il sistema $Ax = b$ non ha soluzione, ma il minimo c’è lo stesso.`),
      ],
    },
    {
      title: 'Una proiezione',
      blocks: [
        p(r`Quando $x$ varia, $Ax$ descrive l’immagine di $A$, cioè tutte le combinazioni delle sue colonne. Il vettore $b$ di solito sta fuori. Il punto dell’immagine più vicino a $b$ si trova scendendo in verticale, e si chiama **proiezione ortogonale**. Lì il residuo è perpendicolare all’immagine.`),
        w('proiezione'),
        ex('Dal residuo perpendicolare alle equazioni normali', r`Il residuo è $r = b - Ax$. Nella soluzione migliore è perpendicolare a ogni colonna di $A$. Le colonne sono $c_1, \dots, c_n$.`, r`Trasforma questa condizione in un sistema da cui si ricava $x$.`, [
          [r`Scrivi che $r$ è perpendicolare a ogni colonna. Due vettori sono perpendicolari quando il prodotto scalare è zero.`, r`c_1^Tr = 0, \quad c_2^Tr = 0, \quad \dots, \quad c_n^Tr = 0`, r`Sono $n$ equazioni, una per colonna.`],
          [r`Scrivi le $n$ equazioni tutte insieme con $A^T$.`, r`A^T(b - Ax) = 0`, r`Funziona perché le righe di $A^T$ sono le colonne di $A$.`],
          [r`Togli la parentesi e porta $A^TAx$ dall’altra parte.`, r`A^TA\,x = A^Tb`, r`Questo sistema si chiama **equazioni normali**.`],
        ]),
        f(r`\ink{a}{A^TA}\,x = \ink{b}{A^Tb}`, [
          ['a', 'A^TA', r`Una matrice quadrata $n \times n$, piccola anche se i dati sono milioni. L’elemento $(i,j)$ è il prodotto scalare fra le colonne $i$ e $j$.`],
          ['b', 'A^Tb', r`Un vettore di $n$ numeri, i prodotti scalari fra le colonne di $A$ e $b$.`],
        ]),
        trap(r`$A^T$ sta da **tutte e due** le parti. $A^TAx = b$, $A^TAx = Ab$ e $AA^Tx = A^Tb$ sono sbagliate, e con $A$ rettangolare spesso non tornano nemmeno le dimensioni. Anche $x = A^{-1}b$ non ha senso, perché $A$ non è quadrata.`),
        thm('Quando si possono risolvere in un modo solo', r`La matrice $A^TA$ è **invertibile se e solo se** $\operatorname{rg}(A) = n$, cioè se le colonne di $A$ sono indipendenti.`, [
          r`$A^TA$ è quadrata. Una matrice quadrata è invertibile quando l’unico vettore che manda in $0$ è lo $0$. In quel caso è **iniettiva**, e una matrice quadrata iniettiva è anche suriettiva, quindi è un **isomorfismo**.`,
          r`Prendi un vettore $z$ con $A^TAz = 0$ e moltiplica a sinistra per $z^T$. Viene $z^TA^TAz = 0$. Ma $z^TA^TAz = (Az)^T(Az) = \|Az\|_2^2$, e solo il vettore nullo ha lunghezza zero, quindi $Az = 0$.`,
          r`$Az$ è una somma delle colonne di $A$ moltiplicate per i numeri di $z$. Se le colonne sono indipendenti fa $0$ solo quando quei numeri sono tutti zero, cioè $z = 0$. Quindi solo lo $0$ va in $0$.`,
          r`Se invece $\operatorname{rg}(A) < n$ c’è uno $z \ne 0$ con $Az = 0$, e allora anche $A^TAz = 0$. La matrice $A^TA$ non è invertibile.`,
        ]),
        thm('Perché si usa Cholesky', r`Se $\operatorname{rg}(A) = n$, la matrice $A^TA$ è **simmetrica e definita positiva**. Sono proprio le ipotesi di Cholesky.`, [
          r`È simmetrica perché trasponendo un prodotto l’ordine si inverte, $(A^TA)^T = A^T(A^T)^T = A^TA$.`,
          r`È definita positiva perché $z^TA^TAz = \|Az\|_2^2$, che per $z \ne 0$ è maggiore di zero. Se il rango è più piccolo di $n$ può anche fare zero, e la matrice è solo semidefinita positiva.`,
        ]),
        p(r`Quindi si parte dalle equazioni normali $A^TAx = A^Tb$, si fattorizza la matrice $A^TA = LL^T$ e si risolvono i due sistemi triangolari del capitolo 7.

$$L\,y = A^Tb \qquad\qquad L^Tx = y$$

**Si arriva allo stesso sistema con le derivate.** Il gradiente di $\frac12\|Ax - b\|_2^2$ è $A^T(Ax - b)$, e il capitolo 11 mostra come si calcola. Nel punto di minimo vale zero, quindi $A^TAx = A^Tb$.

La scritta $x^* = (A^TA)^{-1}A^Tb$ dice la stessa cosa in una riga e vale solo se $\operatorname{rg}(A) = n$. È comoda nei ragionamenti. Per fare i conti l’inversa non si calcola, perché costa di più e aggiunge arrotondamenti.`),
      ],
    },
    {
      title: 'I conti a mano',
      blocks: [
        p(r`1. Scrivi $A$, una riga per ogni misura, e $b$, le misure.
2. Calcola $A^TA$. Sulla diagonale ci sono le somme dei quadrati delle colonne.
3. Calcola $A^Tb$.
4. Risolvi il sistema $n \times n$.
5. Calcola i residui e controlla che siano ortogonali a ogni colonna. È un controllo veloce e becca quasi tutti gli errori.`),
        w('equazioni-normali'),
        ex('Quattro equazioni e due incognite', r`Ai tempi $0, 1, 2, 3$ si misurano i valori $1, 2, 2, 4$. Le colonne di $A$ sono $c_1 = (1,1,1,1)^T$ e $c_2 = (0,1,2,3)^T$, il termine noto è $b = (1,2,2,4)^T$.`, r`Trova la retta $x_1 + x_2t$ che passa più vicina alle misure, usando le equazioni normali. Poi calcola il residuo e controllalo.`, [
          [r`Calcola $A^TA$ e $A^Tb$. Ogni numero è un prodotto scalare fra due colonne, oppure fra una colonna e $b$.`, r`A^TA = \begin{pmatrix} 4 & 6 \\ 6 & 14 \end{pmatrix} \qquad A^Tb = \begin{pmatrix} 9 \\ 18 \end{pmatrix}`, r`$4 = c_1^Tc_1$, $6 = c_1^Tc_2$, $14 = c_2^Tc_2$, $9 = c_1^Tb$ e $18 = c_2^Tb$.`],
          [r`Risolvi $4x_1 + 6x_2 = 9$ e $6x_1 + 14x_2 = 18$. Ricava $x_1$ dalla prima equazione e mettilo nella seconda.`, r`x_1 = \frac{9 - 6x_2}{4} \;\Rightarrow\; 13.5 + 5x_2 = 18 \br\Rightarrow\; x_2 = 0.9,\ x_1 = 0.9`, r`La retta è $0.9 + 0.9\,t$.`],
          [r`Calcola quanto vale la retta ai quattro tempi.`, r`Ax = (0.9,\ 1.8,\ 2.7,\ 3.6)^T`],
          [r`Calcola il residuo, cioè misura meno retta, una per volta.`, r`r = b - Ax = (0.1,\ 0.2,\ -0.7,\ 0.4)^T`],
          [r`Controlla che il residuo sia perpendicolare alle due colonne di $A$.`, r`0.1 + 0.2 - 0.7 + 0.4 = 0 \qquad 0 \cdot 0.1 + 0.2 - 1.4 + 1.2 = 0`, r`Tutti e due i prodotti scalari sono zero, quindi il conto è giusto.`],
        ]),
        ex('Gli stessi numeri con Cholesky', r`Le equazioni normali di prima hanno $A^TA = \begin{pmatrix} 4 & 6 \\ 6 & 14 \end{pmatrix}$ e $A^Tb = \begin{pmatrix} 9 \\ 18 \end{pmatrix}$.`, r`Risolvi $A^TA\,x = A^Tb$ con la fattorizzazione $A^TA = LL^T$.`, [
          [r`Trova $L$, una colonna per volta come nel capitolo 5.`, r`L = \begin{pmatrix} 2 & 0 \\ 3 & \sqrt5 \end{pmatrix}`, r`$\sqrt4 = 2$, $6/2 = 3$ e $\sqrt{14 - 3^2} = \sqrt5$.`],
          [r`Risolvi $Ly = A^Tb$ partendo dalla prima riga.`, r`Ly = A^Tb \;\Rightarrow\; y_1 = \tfrac92 = 4.5, \quad\br y_2 = \frac{18 - 3 \cdot 4.5}{\sqrt5} = \frac{4.5}{\sqrt5}`],
          [r`Risolvi $L^Tx = y$ partendo dall’ultima riga.`, r`L^Tx = y \;\Rightarrow\; x_2 = \frac{4.5}{5} = 0.9, \quad\br x_1 = \frac{4.5 - 3 \cdot 0.9}{2} = 0.9`, r`Viene la stessa retta di prima.`],
        ]),
        q(r`$A = \begin{pmatrix} 1 & 1 \\ 1 & -1 \\ 1 & 0 \end{pmatrix}$ e $b = (3, 1, 2)^T$. La soluzione ai minimi quadrati è…`, [r`$(2, 1)^T$`, r`$(1, 2)^T$`, r`$(2, \tfrac12)^T$`], 0, r`$A^TA = \operatorname{diag}(3, 2)$ e $A^Tb = (6, 2)^T$, quindi $x = (2, 1)^T$. Le colonne sono ortogonali e il sistema si separa.`),
        p(r`Le equazioni normali hanno un difetto. I valori singolari di $A^TA$ sono i quadrati di quelli di $A$, quindi anche il numero di condizione si eleva al **quadrato**, $K_2(A^TA) = K_2(A)^2$. Se $K_2(A) = 10^8$ si arriva a $10^{16}$ e in doppia precisione si perde tutto.`),
      ],
    },
    {
      title: 'La soluzione con la SVD',
      blocks: [
        p(r`Le equazioni normali si risolvono solo se le colonne sono indipendenti, ed elevano al quadrato il numero di condizione. La SVD non ha nessuno dei due problemi. L’idea è girare gli assi finché la matrice diventa diagonale. A quel punto ogni incognita sta per conto suo.`),
        ex('Come nasce la formula, passo per passo', r`Si conosce la SVD $A = U\Sigma V^T$. Il rango è $r$, quindi solo $\sigma_1, \dots, \sigma_r$ sono diversi da zero.`, r`Trova la $x$ che rende più piccola possibile la lunghezza $\|Ax - b\|_2$.`, [
          [r`Moltiplica il vettore $Ax - b$ per $U^T$ e chiediti se la sua lunghezza cambia.`, r`\|Ax - b\|_2 = \|U^T(Ax - b)\|_2`, r`$U^T$ è ortogonale, cioè gira i vettori senza cambiarne la lunghezza (capitolo 4). Il minimo quindi non cambia.`],
          [r`Al posto di $A$ metti $U\Sigma V^T$ e semplifica $U^TU$. Per scrivere meno si danno due nomi, $y = V^Tx$ e $g = U^Tb$.`, r`U^T(Ax - b) = \underbrace{U^TU}_{I}\Sigma V^Tx - U^Tb \br = \Sigma y - g`, r`Sono $x$ e $b$ visti con gli assi girati. Il numero $g_i$ è $u_i^Tb$.`],
          [r`Scrivi il vettore $\Sigma y - g$ una riga per volta.`, r`\Sigma y - g = (\sigma_1y_1 - g_1,\ \dots,\ \sigma_ry_r - g_r,\br {-g_{r+1}},\ \dots,\ -g_m)^T`, r`$\Sigma$ è diagonale, quindi nella riga $i$ c’è solo $y_i$. Dopo la riga $r$ i valori singolari sono zero e resta solo $-g_i$.`],
          [r`Calcola la lunghezza al quadrato, cioè la somma dei quadrati delle righe.`, r`\|Ax - b\|_2^2 = \sum_{i=1}^{r}(\sigma_iy_i - g_i)^2 \br + \sum_{i=r+1}^{m}g_i^2`, r`Le $y_i$ stanno solo nella prima somma.`],
          [r`Scegli le $y_i$ che rendono la somma più piccola possibile.`, r`y_i = \frac{g_i}{\sigma_i} = \frac{u_i^Tb}{\sigma_i} \qquad i = 1, \dots, r`, r`La seconda somma non si può cambiare. La prima è fatta di quadrati e il meglio che può fare è zero, scegliendo ogni $y_i$ così.`],
          [r`Torna da $y$ a $x$. Siccome $y = V^Tx$ e $V$ è ortogonale, $x = Vy$.`, r`x = Vy = \sum_{i=1}^{r}\frac{u_i^Tb}{\sigma_i}\,v_i`, r`È la somma delle colonne $v_i$ moltiplicate per i numeri $y_i$. Le $y_i$ dopo la $r$ non compaiono nel conto, e qui sono messe a zero.`],
        ]),
        ex('Con i numeri', r`La matrice $A = \begin{pmatrix} 3 & 0 \\ 0 & 2 \\ 0 & 0 \end{pmatrix}$ è già diagonale, quindi $U$ e $V$ sono identità, $\sigma_1 = 3$ e $\sigma_2 = 2$. Il termine noto è $b = (6, 4, 1)^T$.`, r`Trova la $x$ che rende minimo $\|Ax - b\|_2$ e quanto errore resta.`, [
          [r`Scrivi $\|Ax - b\|_2^2$ come somma di tre quadrati, uno per riga.`, r`\|Ax - b\|_2^2 = (3x_1 - 6)^2 + (2x_2 - 4)^2 + 1^2`, r`Due pezzi che si possono annullare e uno che resta.`],
          [r`Scegli $x_1$ e $x_2$ in modo da azzerare i primi due quadrati.`, r`x_1 = \tfrac63 = 2 \qquad x_2 = \tfrac42 = 2`, r`Ogni volta $g_i$ diviso $\sigma_i$.`],
          [r`Guarda che cosa è rimasto.`, r`\min_x \|Ax - b\|_2^2 = 1`, r`È la parte che $A$ non può raggiungere, perché la terza riga è tutta zero.`],
        ]),
        thm('Tutte le soluzioni', r`Se $r = \operatorname{rg}(A)$, le soluzioni sono

$$x = \sum_{i=1}^{r}\frac{u_i^Tb}{\sigma_i}\,v_i + \sum_{i=r+1}^{n}\alpha_i v_i \qquad \alpha_i \in \R$$

e il minimo vale $\displaystyle\min_x\|Ax - b\|_2^2 = \sum_{i=r+1}^{m}(u_i^Tb)^2$.`, [
          r`I primi $r$ numeri di $y$ sono obbligati. Gli altri, da $r + 1$ a $n$, non compaiono nella somma da rendere minima, quindi sono liberi. Sono gli $\alpha_i$.`,
          r`Le direzioni $v_{r+1}, \dots, v_n$ stanno nel nucleo di $A$. Sommarle non cambia $Ax$, quindi nemmeno il residuo.`,
        ]),
        def(r`Che cos’è $x^\dagger$`, r`Fra tutte le soluzioni si sceglie la **più corta**, e si chiama $x^\dagger$, che si legge *x dagger*. Si ottiene mettendo a zero tutti gli $\alpha_i$.`),
        f(r`x^\dagger = \sum_{i=1}^{\ink{a}{r}} \ink{b}{\frac{u_i^Tb}{\sigma_i}}\,v_i = A^+b`, [
          ['a', 'r', r`La somma si ferma al **rango**.`],
          ['b', r`\frac{u_i^Tb}{\sigma_i}`, r`Un numero, che moltiplica il vettore $v_i$.`],
        ]),
        p(r`**Perché si ferma a $r$.** $V$ non cambia le lunghezze, quindi $\|x\|_2^2 = \|y\|_2^2 = y_1^2 + \dots + y_r^2 + \alpha_{r+1}^2 + \dots + \alpha_n^2$. I primi numeri sono obbligati, gli altri possono solo allungare $x$, e la scelta più corta è metterli a zero. Dopo $r$ poi $\sigma_i = 0$, e una divisione per zero non avrebbe senso.

**Perché è uguale ad $A^+b$.** La pseudoinversa del capitolo 6 è $A^+ = V_r\Sigma_r^{-1}U_r^T$. Applicata a $b$ fa tre mosse. $U_r^Tb$ calcola i numeri $u_i^Tb$, poi $\Sigma_r^{-1}$ divide ognuno per $\sigma_i$, infine $V_r$ li usa per sommare i vettori $v_i$. È la stessa formula, letta un fattore alla volta.

Se $\operatorname{rg}(A) = n$ non c’è niente di libero. $x^\dagger$ è l’unica soluzione ed è la stessa delle equazioni normali.`),
        ex('La più corta fra infinite', r`C’è una sola equazione, $x_1 + x_2 = 2$. Quindi $A = \begin{pmatrix} 1 & 1 \end{pmatrix}$, $b = 2$ e il rango è $1$, meno delle $2$ incognite.`, r`Fra tutte le soluzioni trova la più corta, $x^\dagger$.`, [
          [r`Scrivi qualche coppia di numeri che dà $2$ e chiediti quante ce ne sono.`, r`(2, 0), \quad (0, 2), \quad (3, -1), \quad (1, 1), \quad \dots`, r`Le soluzioni sono infinite e tutte precise.`],
          [r`Trova $\sigma_1$, $u_1$ e $v_1$. La matrice ha una riga sola, quindi $\sigma_1$ è la lunghezza di quella riga, $v_1$ è la riga divisa per la sua lunghezza e $u_1$ è $1$.`, r`\sigma_1 = \sqrt2 \qquad u_1 = 1 \qquad v_1 = \tfrac1{\sqrt2}(1, 1)^T`],
          [r`Metti i tre numeri nella formula $x^\dagger = \dfrac{u_1^Tb}{\sigma_1}\,v_1$.`, r`x^\dagger = \frac{1 \cdot 2}{\sqrt2}\cdot\tfrac{1}{\sqrt2}(1, 1)^T = (1, 1)^T`, r`È lunga $\sqrt2$. Le altre sono più lunghe, per esempio $(2, 0)$ misura $2$.`],
        ]),
        w('norma-minima'),
        trap(r`La stessa formula con la somma fino a $n$ invece che fino al rango è l’alternativa sbagliata preferita quando $\operatorname{rg}(A) < n$. E in quel caso non esiste nemmeno $(A^TA)^{-1}$.`),
        p(r`In NumPy fa tutto ~np.linalg.lstsq~, che vuol dire *least squares*, minimi quadrati. Usa la SVD e restituisce quattro cose.`),
        py(`
A = np.array([[1., 0.], [1., 1.], [1., 2.], [1., 3.]])
b = np.array([1., 2., 2., 4.])

# x      la soluzione, quella più corta se ce ne sono tante
# res    la somma dei quadrati dei residui
# rango  il rango di A
# sv     i valori singolari di A
# rcond  sotto quale soglia un valore singolare conta come zero,
#        con None la sceglie NumPy in base alla precisione dei numeri
x, res, rango, sv = np.linalg.lstsq(A, b, rcond=None)

print(x)          # i due coefficienti della retta
print(res)        # 0.01 + 0.04 + 0.49 + 0.16
print(rango)      # 2 colonne indipendenti, soluzione unica
print(b - A @ x)  # i residui`, `
[0.9 0.9]
[0.7]
2
[ 0.1  0.2 -0.7  0.4]`),
        q(r`$\operatorname{rg}(A) = r < n$. La soluzione ai minimi quadrati di norma minima è…`, [r`$\displaystyle\sum_{i=1}^{n}\frac{u_i^Tb}{\sigma_i}v_i$`, r`$\displaystyle\sum_{i=1}^{r}\frac{u_i^Tb}{\sigma_i}v_i$`, r`$(A^TA)^{-1}A^Tb$`], 1, r`Ci si ferma al rango, perché dopo i valori singolari sono zero. La terza formula richiede $A^TA$ invertibile, che qui non lo è.`),
      ],
    },
  ],
  cards: [
    [r`Il problema dei minimi quadrati`, r`$\min_x\|Ax - b\|_2^2$, con $A \in \R^{m\times n}$ e di solito $m > n$.`],
    [r`Quando ha soluzione?`, r`Sempre.`],
    [r`Quando la soluzione è unica?`, r`Se e solo se $\operatorname{rg}(A) = n$, il numero di colonne.`],
    [r`Che cos’è $Ax^*$?`, r`La proiezione ortogonale di $b$ sull’immagine di $A$. Il residuo è perpendicolare a tutte le colonne.`],
    [r`Equazioni normali`, r`$A^TAx = A^Tb$. Vengono da $A^T(b - Ax) = 0$, cioè dal residuo perpendicolare alle colonne.`],
    [r`Quando $A^TA$ è definita positiva?`, r`Quando $\operatorname{rg}(A) = n$. In generale è simmetrica semidefinita positiva.`],
    [r`Il difetto delle equazioni normali`, r`$K_2(A^TA) = K_2(A)^2$, e servono colonne indipendenti.`],
    [r`Soluzione di norma minima con la SVD`, r`$x^\dagger = \sum_{i=1}^{r}\frac{u_i^Tb}{\sigma_i}v_i = A^+b$, con la somma fino al rango.`],
    [r`Quanto vale il minimo di $\|Ax - b\|_2^2$?`, r`$\sum_{i>r}(u_i^Tb)^2$`],
    [r`Perché i quadrati e non i valori assoluti?`, r`La funzione è derivabile e porta a un sistema lineare. Il prezzo è la sensibilità agli outlier.`],
    [r`Perché $A^TA$ è invertibile se $\operatorname{rg}(A) = n$?`, r`Se $A^TAz = 0$ allora $\|Az\|_2^2 = 0$, quindi $Az = 0$ e $z = 0$. Solo lo zero va in zero.`],
    [r`Perché con le equazioni normali si usa Cholesky?`, r`Perché $A^TA$ è simmetrica e, se $\operatorname{rg}(A) = n$, definita positiva. Poi $Ly = A^Tb$ e $L^Tx = y$.`],
    [r`Che cos’è $x^\dagger$?`, r`La soluzione ai minimi quadrati più corta. Se il rango è $n$ è l’unica.`],
  ],
}
