import { def, ex, f, p, py, q, r, trap, thm, w, type Lesson } from '../../../../lesson/tipi'

export const l09: Lesson = {
  n: 9,
  intro: r`Con abbastanza parametri si può far passare una curva per qualunque insieme di punti. È una pessima idea quasi sempre. In questo capitolo impari a costruire un modello con i minimi quadrati, a misurare onestamente quanto è buono e a tenerlo a bada quando comincia a inseguire il rumore.`,
  sections: [
    {
      title: 'Dai dati alla matrice',
      blocks: [
        p(r`Hai tre misure, $(0, 1)$, $(1, 3)$ e $(2, 4)$. In ogni coppia il primo numero, $x_i$, è quello che sai, per esempio l’ora. Il secondo, $y_i$, è quello che hai misurato. Vuoi una formula che dia $y$ a partire da $x$, e provi con una retta.

$$f(x;\theta) = \theta_0 + \theta_1x$$

I numeri da trovare sono $\theta_0$ e $\theta_1$, e si chiamano **coefficienti**. Per ogni dato la retta fa una previsione, che si scrive $\hat y_i$ e si legge *y cappuccio*.

$$\begin{aligned} \hat y_1 &= 1\cdot\theta_0 + 0\cdot\theta_1 \\ \hat y_2 &= 1\cdot\theta_0 + 1\cdot\theta_1 \\ \hat y_3 &= 1\cdot\theta_0 + 2\cdot\theta_1 \end{aligned} \qquad\text{cioè}\qquad \hat y = \underbrace{\begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix}}_{X}\begin{pmatrix} \theta_0 \\ \theta_1 \end{pmatrix}$$`),
        def('Che cos’è la matrice $X$', r`È la tabella dei numeri che moltiplicano i coefficienti. Ha **una riga per ogni dato** e **una colonna per ogni coefficiente**. La prima colonna è fatta di uni, perché $\theta_0$ non è moltiplicato per niente. La seconda contiene le $x$ dei dati, perché moltiplicano $\theta_1$. Con questa matrice tutte le previsioni si scrivono insieme, $\hat y = X\theta$.`),
        p(r`Se la retta non basta si aggiungono potenze di $x$. Una parabola $\theta_0 + \theta_1x + \theta_2x^2$ ha un coefficiente in più, quindi $X$ ha una colonna in più, con i quadrati delle $x$. Un polinomio di grado $k$ ha $k + 1$ coefficienti e $X$ ha $k + 1$ colonne.`),
        f(r`X = \begin{pmatrix} 1 & x_1 & x_1^2 & \cdots & x_1^k \\ 1 & x_2 & x_2^2 & \cdots & x_2^k \\ \vdots & \vdots & \vdots & & \vdots \\ 1 & x_m & x_m^2 & \cdots & x_m^k \end{pmatrix} \in \R^{\ink{a}{m} \times \ink{b}{(k+1)}}`, [
          ['a', 'm', r`Quante righe, una per ogni **dato**.`],
          ['b', '(k+1)', r`Quante colonne, una per ogni **coefficiente**.`],
        ]),
        p(r`Una matrice fatta così si chiama di **Vandermonde**. L’elemento nella riga $i$ e nella colonna $j$ è $X_{ij} = x_i^{\,j}$, con $j$ che parte da 0.

Trovare i coefficienti migliori è lo stesso problema del capitolo 8. Cambiano solo i nomi.

| Capitolo 8 | Qui | Che cos’è |
|---|---|---|
| $A$ | $X$ | la matrice, una riga per ogni dato |
| $x$ | $\theta$ | quello che si cerca |
| $b$ | $y$ | le misure |
| $r = b - Ax$ | $e = y - X\theta$ | i residui |

Occhio alla lettera $x$. Nel capitolo 8 era l’incognita, qui è un dato che conosci già. Le equazioni normali $A^TAx = A^Tb$ diventano

$$X^TX\,\theta = X^Ty$$

e hanno una sola soluzione se le colonne di $X$ sono indipendenti. Con un polinomio di grado $k$ basta avere almeno $k + 1$ valori di $x$ diversi fra loro.`),
        ex('Una retta calcolata a mano', r`I dati $(x_i, y_i)$ sono $(0, 1)$, $(1, 3)$ e $(2, 4)$. Il modello è la retta $\theta_0 + \theta_1x$.`, r`Trova $\theta_0$ e $\theta_1$ con le equazioni normali $X^TX\,\theta = X^Ty$. Poi calcola le previsioni e i residui.`, [
          [r`Scrivi la matrice $X$, una riga per ogni dato, con un 1 nella prima colonna e la $x$ nella seconda. In $y$ vanno le misure.`, r`X = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix} \qquad y = \begin{pmatrix} 1 \\ 3 \\ 4 \end{pmatrix}`],
          [r`Calcola $X^TX$ e $X^Ty$.`, r`X^TX = \begin{pmatrix} 3 & 3 \\ 3 & 5 \end{pmatrix} \qquad X^Ty = \begin{pmatrix} 8 \\ 11 \end{pmatrix}`, r`Dentro $X^TX$ ci sono quanti dati hai, la somma delle $x$ e la somma delle $x^2$. Dentro $X^Ty$ la somma delle $y$ e la somma dei prodotti $x_iy_i$.`],
          [r`Risolvi il sistema $2 \times 2$ con l’inversa. Ti serve il determinante.`, r`\det = 6 \;\Rightarrow \br \theta = \frac16\begin{pmatrix} 5 & -3 \\ -3 & 3 \end{pmatrix}\begin{pmatrix} 8 \\ 11 \end{pmatrix} \br = \begin{pmatrix} 7/6 \\ 3/2 \end{pmatrix}`, r`La retta è $\frac76 + \frac32x$.`],
          [r`Calcola che cosa prevede la retta per $x = 0, 1, 2$.`, r`\hat y = X\theta = \left(\tfrac76,\ \tfrac83,\ \tfrac{25}6\right)`],
          [r`Calcola i residui, cioè misura meno previsione.`, r`e = y - \hat y = \left(-\tfrac16,\ \tfrac13,\ -\tfrac16\right)`, r`La loro somma è zero. Succede sempre quando il modello contiene il termine costante $\theta_0$.`],
        ]),
        q(r`Per approssimare 8 dati con una parabola ai minimi quadrati, la matrice $X$ è…`, [r`$8 \times 3$ con $X_{ij} = x_i^{\,j}$`, r`$3 \times 8$ con $X_{ij} = x_j^{\,i}$`, r`$8 \times 8$, la matrice completa`], 0, r`Una riga per dato e una colonna per coefficiente. La parabola ne ha tre, $\theta_0, \theta_1, \theta_2$.`),
        trap(r`Leggi bene gli indici. Con 5 dati e una parabola valgono $i = 0, \dots, 4$ e $j = 0, 1, 2$. In un appello erano scambiati in **tutte** le alternative con la formula giusta, e la risposta era *nessuna delle altre*.`),
      ],
    },
    {
      title: 'Misurare l’errore',
      blocks: [
        def('Le misure', r`Gli errori sono i residui $e_i = y_i - \hat y_i$, uno per ognuno degli $m$ dati. Con $\bar y$ si indica la media delle $y$.

- $SSE = \sum_i e_i^2$, la somma dei quadrati degli errori.
- $MSE = \dfrac{SSE}{m}$, la loro media.
- $RMSE = \sqrt{MSE}$, la radice della media.
- $SST = \sum_i(y_i - \bar y)^2$, l’errore che farebbe chi risponde sempre con la media.
- $R^2 = 1 - \dfrac{SSE}{SST}$, quanto si guadagna rispetto alla media.`),
        ex('Sulla retta di prima', r`I residui sono $-\frac16, \frac13, -\frac16$. Le misure sono $1, 3, 4$, con media $\bar y = \frac83$.`, r`Calcola $SSE$, $MSE$, $RMSE$ e $R^2$.`, [
          [r`$SSE$ è la somma dei quadrati dei residui. Dividila per il numero di dati, $3$, e hai $MSE$. La radice di $MSE$ è $RMSE$.`, r`SSE = \tfrac1{36} + \tfrac4{36} + \tfrac1{36} = \tfrac16 \qquad MSE = \tfrac1{18} \qquad RMSE \approx 0.24`, r`In media la retta sbaglia di circa un quarto di unità.`],
          [r`$SST$ è la somma dei quadrati di misura meno media. Calcolala e poi usa $R^2 = 1 - \dfrac{SSE}{SST}$.`, r`SST = \tfrac{25}9 + \tfrac19 + \tfrac{16}9 = \tfrac{14}3 \qquad R^2 = 1 - \tfrac1{28} \approx 0.96`, r`Molto meglio che rispondere sempre $\frac83$.`],
        ]),
        p(r`$SSE$ è proprio la quantità che si minimizza, ma cresce con il numero di dati e ha l’unità di $y$ al quadrato. $RMSE$ ha la stessa unità di $y$, quindi si legge meglio.`),
        w('erre-quadro'),
        p(r`$R^2 = 1$ vuol dire previsioni perfette, $R^2 = 0$ vuol dire come la media, $R^2 < 0$ peggio della media. Con i minimi quadrati e l’intercetta, sui dati usati per la stima, sta sempre fra 0 e 1. Su dati nuovi può diventare negativo.`),
        ex('Leggere i numeri', r`Un modello ha $SSE = 12$ su $m = 48$ dati, con $SST = 60$.`, r`Calcola $MSE$, $RMSE$ e $R^2$.`, [
          [r`Dividi $SSE$ per il numero di dati. Poi fai la radice.`, r`MSE = \frac{12}{48} = 0.25 \qquad RMSE = \sqrt{0.25} = 0.5`],
          [r`Dividi $SSE$ per $SST$ e togli il risultato da 1.`, r`R^2 = 1 - \frac{12}{60} = 0.8`, r`L’errore quadratico è il 20% di quello che farebbe la media.`],
        ]),
        trap(r`Un $R^2$ alto non è una percentuale di previsioni giuste, non dimostra un rapporto di causa e non garantisce buone previsioni. Aggiungendo parametri l’$R^2$ di training **non scende mai**, anche quando il modello peggiora.`),
      ],
    },
    {
      title: 'Troppo rigido, troppo flessibile',
      blocks: [
        p(r`Che grado conviene scegliere? Con un grado basso la curva è rigida e non riesce a seguire i dati. Con un grado alto passa vicino a tutti i punti, ma fra un punto e l’altro fa salti senza senso. Per accorgersene servono dei dati tenuti da parte, il **test**, che la curva non ha mai visto.`),
        w('grado'),
        p(r`**La curva che passa per tutti i punti.** Per due punti con $x$ diverse passa una retta sola. Per tre punti passa un solo polinomio di grado al massimo 2. In generale, per $n + 1$ punti con le $x_i$ tutte diverse passa **un solo** polinomio di grado al massimo $n$. Si chiama polinomio **interpolante**, e su quei punti l’errore è zero.

Se si permette un grado più alto diventano infiniti. Per $(0, 1)$ e $(1, 3)$ passa la retta $1 + 2x$, ma anche $1 + 2x + c\,x(x - 1)$ con qualunque numero $c$, perché l’ultimo pezzo vale zero in $x = 0$ e in $x = 1$.

**La forma di Lagrange** scrive il polinomio interpolante senza risolvere sistemi. Con gli stessi due punti

$$p(x) = 1\cdot(1 - x) + 3\cdot x$$

Il pezzo $1 - x$ vale 1 nel primo punto e 0 nel secondo. Il pezzo $x$ fa il contrario. I numeri davanti sono le altezze dei punti, $1$ e $3$. Con più punti si scrive $p(x) = \sum_i y_i\,\ell_i(x)$, dove il polinomio $\ell_i$ vale 1 in $x_i$ e 0 in tutti gli altri punti. I coefficienti sono proprio le $y_i$.`),
        p(r`L’errore di **training** non aumenta mai al crescere del grado, perché ogni famiglia di polinomi contiene le precedenti. Se guardi solo quello, il grado più alto sembra sempre il migliore. L’errore di **test** racconta un’altra storia. Scende finché il modello coglie la forma vera e poi risale.

L’underfitting si vede subito, perché il residuo è grande. L’overfitting si nasconde, perché il residuo è piccolo per finta.`),
        def('Come si valuta un modello', r`1. Si separano i dati in training e test.
2. Si stimano i coefficienti usando **solo** il training.
3. Si calcola l’errore sul test.
4. Si sceglie il grado in base all’errore sui dati non usati. A parità di errore vince il modello più semplice.`),
        q(r`Aumentando il grado del polinomio, l’errore di training…`, ['non aumenta mai', 'prima scende e poi risale', 'aumenta sempre'], 0, r`Un polinomio di grado 5 può sempre imitare quello di grado 4 mettendo a zero l’ultimo coefficiente, quindi non può fare peggio sugli stessi dati. È l’errore di test che prima scende e poi risale.`),
      ],
    },
    {
      title: 'La regolarizzazione di Tikhonov',
      blocks: [
        p(r`Quando il grado è troppo alto i coefficienti diventano enormi, alcuni positivi e altri negativi, e si compensano a vicenda. Basta cambiare di poco un dato e la curva cambia tutta. L’idea è aggiungere alla somma degli errori una multa, tanto più alta quanto più grandi sono i coefficienti. Si chiama regolarizzazione di **Tikhonov**, oppure regressione **ridge**.`),
        f(r`\min_\theta\ \tfrac12\ink{a}{\|X\theta - y\|_2^2} + \tfrac{\ink{b}{\lambda}}{2}\ink{c}{\|\theta\|_2^2}`, [
          ['a', r`\|X\theta - y\|_2^2`, r`Quanto il modello si allontana dai dati.`],
          ['b', r`\lambda`, r`Si legge *lambda*. È un numero positivo che scegli tu e dice quanto pesa la multa.`],
          ['c', r`\|\theta\|_2^2`, r`Quanto sono grandi i coefficienti.`],
        ]),
        w('ridge'),
        thm('Le equazioni di Tikhonov', r`Il minimo si trova risolvendo

$$(X^TX + \lambda I)\,\theta = X^Ty$$

cioè le equazioni normali con $\lambda$ sommato a ogni numero della diagonale. Per $\lambda > 0$ la matrice è sempre simmetrica **definita positiva**, quindi la soluzione è unica anche se $X$ non ha rango massimo, e si trova con Cholesky.`, [
          r`Nel minimo le derivate rispetto ai coefficienti sono tutte zero. Il vettore di queste derivate si chiama gradiente, e per una norma al quadrato si calcola con la regola del capitolo 11. Quello del primo termine è $X^T(X\theta - y)$, quello del secondo è $\lambda\theta$. La somma uguale a zero, raccogliendo $\theta$, dà la formula.`,
          r`Se $X^TXv = \mu v$ allora $(X^TX + \lambda I)v = (\mu + \lambda)v$. Ogni autovalore $\mu \ge 0$ si sposta di $\lambda$ verso destra, quindi diventa strettamente positivo.`,
        ]),
        ex('Che cosa cambia con $\\lambda$', r`Se due colonne di $X$ sono uguali può venire $X^TX = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$. Con la regolarizzazione al suo posto si usa $X^TX + \lambda I$.`, r`Controlla con il determinante quale delle due matrici si può invertire.`, [
          [r`Calcola il determinante di $X^TX$.`, r`\det\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} = 0`, r`Non si può invertire. Le equazioni normali avrebbero infinite soluzioni.`],
          [r`Aggiungi $\lambda$ ai due numeri della diagonale e rifai il determinante.`, r`\det\begin{pmatrix} 1 + \lambda & 1 \\ 1 & 1 + \lambda \end{pmatrix} = \lambda^2 + 2\lambda > 0`, r`Con qualsiasi $\lambda > 0$ si può invertire e la soluzione torna a essere una sola.`],
        ]),
        p(r`Anche il numero di condizione migliora. Gli autovalori di $X^TX$ sono $\sigma_i^2$, e sommando $\lambda$ il rapporto passa da $\dfrac{\sigma_{\max}^2}{\sigma_{\min}^2}$ a $\dfrac{\sigma_{\max}^2 + \lambda}{\sigma_{\min}^2 + \lambda}$, che è più piccolo.`),
        p(r`Con $\lambda = 0$ si ritrovano le equazioni normali. Con $\lambda$ troppo piccolo torna l’overfitting, con $\lambda$ troppo grande i coefficienti si schiacciano verso zero e arriva l’underfitting. Il valore giusto non lo dice la formula. Se ne provano diversi e si tiene quello che sbaglia di meno su dati non usati per la stima, che si chiamano **insieme di validazione**. È più facile che indovinare il grado, perché i valori buoni sono tanti.`),
        trap(r`La penalità $\|\theta\|_2^2$ rimpicciolisce tutti i coefficienti ma **non** li annulla esattamente. A dare coefficienti proprio nulli è un’altra penalità, $\|\theta\|_1$. E le equazioni normali si ritrovano mettendo a zero il **parametro** $\lambda$, non i coefficienti.`),
        py(`
x = np.linspace(0, 1, 15)   # 15 valori di x fra 0 e 1
y = np.sin(2*np.pi*x)       # le misure, qui prese da un seno

# la matrice X con 10 colonne, cioè 1, x, x^2, ..., x^9
# increasing=True mette le potenze dalla più bassa alla più alta
X = np.vander(x, 10, increasing=True)

lam = 1e-3                  # la penalità, 0.001
# X.T è la trasposta, np.eye(10) l'identità 10 x 10
# solve(M, v) risolve il sistema M th = v
th = np.linalg.solve(X.T @ X + lam*np.eye(10), X.T @ y)
print(X.shape, th.shape)    # 15 dati, 10 coefficienti`, `
(15, 10) (10,)`),
        q(r`Aumentando $\lambda$ nella regolarizzazione di Tikhonov…`, ['l’errore di training può solo diminuire', 'la norma dei coefficienti diminuisce, e se si esagera si ha underfitting', 'si ottengono coefficienti esattamente nulli'], 1, r`La multa tira i coefficienti verso zero senza annullarli. L’errore di training semmai cresce, perché il modello è meno libero.`),
      ],
    },
  ],
  cards: [
    [r`Dimensioni della matrice $X$ per $m$ dati e grado $k$`, r`$m \times (k+1)$, una riga per dato e una colonna per coefficiente. $X_{ij} = x_i^{\,j}$ con $j = 0, \dots, k$.`],
    [r`Perché la regressione polinomiale è *lineare*?`, r`Perché è lineare nei parametri $\theta$, anche se non lo è in $x$.`],
    [r`$MSE$ e $RMSE$`, r`$MSE = SSE/m$ e $RMSE = \sqrt{MSE}$, che ha la stessa unità di $y$.`],
    [r`$R^2$`, r`$1 - SSE/SST$. Vale 1 se le previsioni sono perfette, 0 se il modello fa come la media.`],
    [r`L’errore di training al crescere del grado`, r`Non aumenta mai. Per questo non basta a scegliere il modello.`],
    [r`Come si riconosce l’overfitting?`, r`Errore di training basso e errore di test alto.`],
    [r`Equazioni di Tikhonov`, r`$(X^TX + \lambda I)\theta = X^Ty$`],
    [r`Perché $X^TX + \lambda I$ è sempre invertibile?`, r`Gli autovalori diventano $\mu_i + \lambda \ge \lambda > 0$.`],
    [r`$\lambda = 0$ e $\lambda$ enorme`, r`Con zero si ritrovano le equazioni normali, con valori enormi i coefficienti si schiacciano e si ha underfitting.`],
    [r`Tikhonov annulla i coefficienti?`, r`No, li rimpicciolisce. A renderli esattamente nulli è la penalità con la norma 1.`],
    [r`Le equazioni normali con i nomi della regressione`, r`$X^TX\,\theta = X^Ty$. $X$ è la matrice dei dati, $\theta$ i coefficienti, $y$ le misure.`],
    [r`Quanti polinomi passano per $n + 1$ punti con le $x$ diverse?`, r`Uno solo di grado al massimo $n$. Con un grado più alto sono infiniti.`],
    [r`La forma di Lagrange`, r`$p(x) = \sum_i y_i\,\ell_i(x)$, dove $\ell_i$ vale 1 in $x_i$ e 0 negli altri punti. I coefficienti sono le $y_i$.`],
  ],
}
