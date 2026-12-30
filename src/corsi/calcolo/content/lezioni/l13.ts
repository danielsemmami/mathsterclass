import { algo, def, ex, f, p, py, q, r, thm, trap, w, type Lesson } from '../../../../lesson/tipi'

export const l13: Lesson = {
  n: 13,
  intro: r`Una foto è una matrice di numeri, e un filtro è un conto su quella matrice. Prima si impara a leggere un’immagine e a cambiarla. Poi si guarda come nasce una foto sfocata e come si prova a rimetterla a fuoco. In fondo c’è il codice per fare tutto in Python.`,
  sections: [
    {
      title: 'Un’immagine è una griglia di numeri',
      blocks: [
        p(r`Una foto in scala di grigi è una griglia di caselle, i **pixel**. In ogni casella c’è un numero che dice quanta luce c’è, da 0 per il nero a 1 per il bianco. I numeri in mezzo sono i grigi, e $0.5$ è il grigio medio. Cambiare una foto vuol dire cambiare quei numeri.`),
        w('pixel'),
        p(r`Un’immagine in scala di grigi alta $M$ pixel e larga $N$ è una matrice con $M$ righe e $N$ colonne. In Python un pixel si legge ~img[i, j]~, **prima la riga e poi la colonna**, contando da zero. ~img[0, 0]~ è il primo in alto a sinistra e ~img[1, 0]~ è quello subito sotto.

A colori ogni pixel ha tre numeri, quanto rosso, quanto verde e quanto blu. Si dice **RGB**, dalle iniziali inglesi dei tre colori, e l’array diventa $M \times N \times 3$.`),
        trap(r`Lo ~shape~ comincia con l’**altezza**. Una foto larga 640 e alta 427 ha ~shape~ uguale a ~(427, 640, 3)~, anche se a voce si dice 640 per 427.`),
        p(r`**Da 0 a 255 oppure da 0 a 1.** Nei file i valori di solito sono interi a 8 bit. Con 8 bit si scrivono $2^8 = 256$ numeri diversi, da 0 per il nero a 255 per il bianco. Per fare i conti è più comodo averli fra 0 e 1, e basta dividere per 255. Un pixel che vale 51 diventa $51/255 = 0.2$.

Se i valori vanno da un minimo a un massimo qualunque si usa $\dfrac{v - \min}{\max - \min}$, dove $v$ è il valore del pixel. Il più piccolo diventa 0 e il più grande 1.

**La stessa funzione su tutti i pixel.** Con $v$ fra 0 e 1, $v^2$ scurisce i grigi, per esempio $0.5$ diventa $0.25$. La radice $\sqrt v$ li schiarisce, $0.25$ diventa $0.5$. Con $1 - v$ si ottiene il negativo.`),
        q(r`Un’immagine RGB larga 640 pixel e alta 427 ha ~shape~…`, ['~(640, 427, 3)~', '~(427, 640, 3)~', '~(3, 640, 427)~'], 1, r`Righe, cioè altezza, poi colonne, cioè larghezza, poi i tre colori.`),
      ],
    },
    {
      title: 'I bordi',
      blocks: [
        p(r`Un bordo è un punto in cui il valore cambia di colpo. Prendi una riga di pixel $0.2,\ 0.2,\ 0.9,\ 0.9$. Le differenze fra un pixel e quello prima sono $0,\ 0.7,\ 0$, e il numero grande dice dove sta il bordo.

In un’immagine $A$ si guarda in due direzioni. Chiama $a_{i,j}$ il pixel nella riga $i$ e nella colonna $j$. $D_x$ è la differenza con il pixel a destra, $D_y$ quella con il pixel sotto.

$$(D_xA)_{i,j} = a_{i,j+1} - a_{i,j} \qquad\br (D_yA)_{i,j} = a_{i+1,j} - a_{i,j}$$

Le due differenze insieme formano il **gradiente** dell’immagine. La sua lunghezza si calcola con il teorema di Pitagora.

$$|\nabla A|_{i,j} = \sqrt{(D_xA)_{i,j}^2 + (D_yA)_{i,j}^2}$$

Dove l’immagine è tutta uguale viene zero, sui bordi viene un numero grande.`),
        ex('Il gradiente in un pixel', r`Un pixel vale $0.2$. Quello alla sua destra vale $0.6$ e quello sotto vale $0.5$.`, r`Calcola le due differenze e la lunghezza del gradiente in quel pixel.`, [
          [r`Fai le differenze, sempre vicino meno pixel.`, r`D_x = 0.6 - 0.2 = 0.4 \qquad D_y = 0.5 - 0.2 = 0.3`, r`Verso destra l’immagine schiarisce di $0.4$, verso il basso di $0.3$.`],
          [r`Applica Pitagora.`, r`\sqrt{0.4^2 + 0.3^2} = \sqrt{0.25} = 0.5`, r`In una zona tutta uguale le due differenze sono zero e il gradiente è zero.`],
        ]),
      ],
    },
    {
      title: 'Applicare un nucleo',
      blocks: [
        p(r`Un **filtro** cambia ogni pixel guardando quelli vicini. Quanto conta ogni vicino lo dice una matrice piccola di pesi, di solito $3 \times 3$, che si chiama **nucleo** $K$. Lo si appoggia sull’immagine con il centro sul pixel da cambiare, si moltiplicano le caselle che si sovrappongono e si sommano i nove prodotti. Il risultato è il nuovo valore di quel pixel.

Nella figura ci sono tre nuclei. I primi due fanno una **media** dei vicini e sfocano. Il terzo si chiama **Sobel**, ha pesi negativi sopra e positivi sotto, quindi misura quanto cambia l’immagine andando verso il basso. Serve a trovare i bordi.`),
        w('filtro-pixel'),
        ex('Un nucleo su un elemento', r`L’immagine è $B = \begin{pmatrix} 1 & 0 & 1 & 2 \\ -3 & 1 & -\frac12 & 4 \\ 0 & 2 & -2 & 0 \\ 1 & -1 & 0 & -2 \end{pmatrix}$ e il nucleo è $K = \begin{pmatrix} 0 & \frac12 & 0 \\ \frac12 & 1 & \frac12 \\ 0 & \frac12 & 0 \end{pmatrix}$.`, r`Applica $K$ all’elemento $(2, 3)$ di $B$, cioè seconda riga e terza colonna, e trova il numero che prende il suo posto.`, [
          [r`Appoggia il centro di $K$ sull’elemento $(2, 3)$. Leggi in $B$ il numero al centro e i quattro vicini.`, r`\text{centro } -\tfrac12, \quad \text{vicini } 1,\ -2,\ 1,\ 4`, r`I vicini sono sopra, sotto, a sinistra e a destra. Gli angoli di $K$ sono zero e non contano.`],
          [r`Moltiplica ogni numero per il peso di $K$ che ci sta sopra e somma.`, r`1\cdot\left(-\tfrac12\right) + \tfrac12(1 - 2 + 1 + 4) = -\tfrac12 + 2 = \tfrac32`],
          [r`Scrivi il risultato al posto dell’elemento $(2, 3)$.`, r`\text{La nuova matrice ha } \tfrac32 \text{ in } (2, 3)`, r`Tutto il resto resta uguale.`],
        ]),
        trap(r`Cambia **solo** l’elemento a cui si applica il nucleo. Fra le alternative c’è spesso una matrice con il numero giusto al posto giusto e un altro elemento ritoccato di nascosto. In quel caso la risposta è *nessuna delle altre*.`),
        p(r`**La formula.** Le caselle del nucleo si numerano partendo dal centro. $a$ dice di quante righe ti sposti, $-1$ per la riga sopra, $0$ per la stessa e $1$ per quella sotto. $b$ fa lo stesso con le colonne, $-1$ a sinistra e $1$ a destra. Il simbolo $\sum$ vuol dire che si fanno tutti e nove i casi e si sommano i risultati.`),
        f(r`(K \star A)_{ij} = \sum_{a,b=-1}^{1} \ink{a}{K_{a,b}}\,A_{\ink{b}{i+a},\,j+b} \qquad (K * A)_{ij} = \sum_{a,b=-1}^{1} K_{a,b}\,A_{\ink{c}{i-a},\,j-b}`, [
          ['a', 'K_{a,b}', r`Il peso della casella spostata di $a$ righe e $b$ colonne dal centro.`],
          ['b', 'i + a', r`Con il più si ha la **correlazione**, scritta con $\star$. Il nucleo si appoggia così com’è, come nell’esempio.`],
          ['c', 'i - a', r`Con il meno si ha la **convoluzione**, scritta con $*$. È come girare il nucleo di 180° e poi appoggiarlo.`],
        ]),
        trap(r`Se il nucleo girato di 180° resta uguale, correlazione e convoluzione danno lo stesso numero. Con **Sobel** cambia il segno, e le soluzioni dei quiz a volte usano una e a volte l’altra. Calcola con il nucleo com’è. Se il risultato non c’è ma c’è il suo opposto, scegli l’opposto.`),
        algo('convoluzione'),
        py(`
import numpy as np

# l'immagine, qui una matrice 4 x 4
A = np.array([[4,-1,-3,-2], [-3,5,-4,6], [2,-5,1,-3], [-1,2,-2,4]])
# il nucleo di Sobel
S = np.array([[-1,-2,-1], [0,0,0], [1,2,1]])

# il quadrato 3 x 3 attorno all'elemento (2, 3), che in Python è A[1, 2]
# servono le righe 0, 1, 2 e le colonne 1, 2, 3
zona = A[0:3, 1:4]

# * moltiplica casella per casella, np.sum somma i nove prodotti
print(np.sum(zona * S))

# [::-1, ::-1] rovescia righe e colonne, cioè gira il nucleo di 180 gradi
print(np.sum(zona * S[::-1, ::-1]))`, `
3
-3`),
        q(r`$A = \begin{pmatrix} 2 & 0 & 1 \\ 1 & 3 & -1 \\ 0 & 2 & 4 \end{pmatrix}$. Applicando $\frac19\begin{pmatrix} 1&1&1\\1&1&1\\1&1&1 \end{pmatrix}$ all’elemento centrale si ottiene…`, [r`$A$ con $\frac{12}{9}$ al centro e gli altri elementi invariati`, r`$A$ con $\frac43$ al centro e tutti gli altri divisi per 9`, r`$A$ con $3$ al centro`], 0, r`La somma dei nove numeri è 12, diviso 9 fa $\frac43$. Gli altri elementi non si toccano.`),
      ],
    },
    {
      title: 'I filtri più usati',
      blocks: [
        p(r`Per filtrare una foto intera si fa lo stesso conto su ogni pixel, usando sempre i valori **vecchi** dei vicini.`),
        w('filtri'),
        def('La somma dei pesi', r`Prendi una zona dove tutti i pixel valgono $c$. Il nucleo dà $c$ per la somma dei suoi pesi.

Se i pesi sommano a **1** la zona resta com’è, e il filtro sfoca o aumenta la nitidezza. Se sommano a **0** la zona diventa zero, e il filtro cerca i bordi.`),
        p(r`I nomi che si incontrano più spesso sono questi.

- **Box blur**, nucleo $n \times n$ con tutti i pesi uguali a $1/n^2$. È la media dei vicini.
- **Gaussiano**, una media in cui i pixel vicini al centro contano di più. I pesi sono proporzionali a $e^{-(a^2+b^2)/(2\sigma^2)}$, e il numero $\sigma$ dice quanto è larga la sfocatura.
- **Motion blur**, nucleo $1 \times n$ con pesi $1/n$. Imita una foto mossa in orizzontale.
- **Sobel**, una differenza in una direzione e una media nell’altra.`),
        def('Che cosa succede ai lati', r`Sui pixel del bordo il nucleo esce dall’immagine e mancano dei vicini. Si può fingere che fuori ci siano zeri, che l’immagine si rifletta come in uno specchio, che si ripeta l’ultimo valore o che si ricominci dal lato opposto. In pratica si aggiunge una cornice, e con un nucleo $k \times k$ l’immagine allargata è $(M + k - 1) \times (N + k - 1)$.`),
        p(r`**Quanto è grande il risultato.** Dipende da dove si permette al nucleo di stare. In SciPy si sceglie con la parola ~mode~. L’esempio è un’immagine $5 \times 5$ con un nucleo $3 \times 3$. Nell’ultima colonna $n$ è il lato dell’immagine e $k$ quello del nucleo.

| ~mode~ | dove può stare il nucleo | esempio | lato |
|---|---|---|---|
| ~'full'~ | ovunque tocchi l’immagine | $7 \times 7$ | $n + k - 1$ |
| ~'same'~ | con il centro su un pixel | $5 \times 5$ | $n$ |
| ~'valid'~ | tutto dentro l’immagine | $3 \times 3$ | $n - k + 1$ |`),
        q(r`Quale nucleo lascia invariata un’immagine costante?`, [r`$\begin{pmatrix} 0&1&0\\1&-4&1\\0&1&0 \end{pmatrix}$`, r`$\frac18\begin{pmatrix} -1&0&1\\-2&0&2\\-1&0&1 \end{pmatrix}$`, r`$\frac1{16}\begin{pmatrix} 1&2&1\\2&4&2\\1&2&1 \end{pmatrix}$`], 2, r`I suoi pesi sommano a 1. Gli altri due sommano a 0 e di un’immagine costante fanno tutta zeri.`),
      ],
    },
    {
      title: 'Come si forma un’immagine rovinata',
      blocks: [
        p(r`Scatti una foto e viene sfocata. Fra la scena vera e la foto succedono due cose. Prima lo strumento **sfoca**, perché la luce di un punto finisce anche sui pixel accanto. Poi il sensore aggiunge **rumore**, cioè un piccolo errore a caso su ogni pixel.

| simbolo | che cos’è | lo conosci? |
|---|---|---|
| $x_{true}$ | l’immagine vera, nitida | no, è quella che cerchi |
| $K$ | l’**operatore che descrive la degradazione**, cioè come lo strumento sfoca | sì |
| $Kx_{true}$ | l’immagine sfocata, ancora senza rumore | no |
| $\delta$ | il rumore, un piccolo errore per ogni pixel | no, sai solo che è piccolo |
| $y^\delta$ | l’immagine rovinata, cioè la foto che hai | sì |

**Operatore** vuol dire una regola che prende un’immagine e ne restituisce un’altra. Qui prende quella nitida e restituisce quella sfocata. *True* in inglese vuol dire vera. La lettera $\delta$ si legge *delta*, e in $y^\delta$ sta in alto per ricordare che dentro a $y$ c’è del rumore. Non è un esponente.`),
        w('cinque-pixel'),
        ex('Cinque pixel in fila', r`L’immagine vera è una riga di cinque pixel, tutta nera con un punto bianco in mezzo, $x_{true} = (0, 0, 1, 0, 0)$. La sfocatura mette al posto di ogni pixel la media fra lui e i due vicini, e fuori dalla riga è tutto nero. Il rumore è $\delta = (0.02,\ -0.01,\ 0.03,\ 0,\ 0.01)$.`, r`Trova l’immagine sfocata $Kx_{true}$, la matrice $K$ e la foto $y^\delta$.`, [
          [r`Fai la media per ogni pixel. Per il secondo è $(0 + 0 + 1)/3$.`, r`Kx_{true} = \left(0,\ \tfrac13,\ \tfrac13,\ \tfrac13,\ 0\right)`, r`Il punto bianco è diventato una macchia larga tre pixel. Quella macchia si chiama **PSF**, dall’inglese *point spread function*.`],
          [r`Scrivi le stesse medie come prodotto di una matrice per $x_{true}$. Ogni riga dice quanto contano i cinque pixel veri per un pixel della foto.`, r`K = \frac13\begin{pmatrix} 1&1&0&0&0\\1&1&1&0&0\\0&1&1&1&0\\0&0&1&1&1\\0&0&0&1&1 \end{pmatrix}`, r`La terza riga fa la media del secondo, del terzo e del quarto pixel. È il nucleo $\frac13(1, 1, 1)$, spostato di un posto a ogni riga.`],
          [r`Somma il rumore, pixel per pixel. Usa $\frac13 \approx 0.33$.`, r`y^\delta = (0.02,\ 0.32,\ 0.36,\ 0.33,\ 0.01)`, r`Di tutti questi numeri, quando scatti la foto vedi solo questi ultimi cinque.`],
        ]),
        f(r`\ink{d}{y^\delta} = \ink{a}{K}\,\ink{b}{x_{true}} + \ink{c}{\delta}`, [
          ['d', r`y^\delta`, r`La foto che hai, sfocata e con il rumore.`],
          ['a', 'K', r`L’operatore che descrive la degradazione, cioè la sfocatura dello strumento.`],
          ['b', 'x_{true}', r`L’immagine vera, che non conosci.`],
          ['c', r`\delta`, r`Il rumore del sensore.`],
        ]),
        p(r`**Con una foto intera** è uguale. Si mettono tutti i pixel in una colonna lunghissima, una riga dopo l’altra, e la matrice $K$ ha una riga e una colonna per ogni pixel. Una foto $100 \times 100$ ha $10\,000$ pixel, quindi $K$ è $10\,000 \times 10\,000$. Il **nucleo** $3 \times 3$ è la ricetta per un pixel, la **matrice** $K$ è la stessa ricetta scritta per tutti i pixel insieme.

**La stessa formula con altre lettere.** Spesso si scrive $y = Ax + \eta$, dove $\eta$ si legge *eta*. $A$ è l’operatore che descrive la degradazione, cioè la nostra $K$. $x$ è l’immagine nitida, $\eta$ è il rumore e $y$ è l’immagine rovinata. Le immagini sono $x$ e $y$. $A$ è quello che trasforma una nell’altra.`),
        q(r`Nel modello $y = Ax + \eta$ per immagini sfocate, che cosa rappresenta $A$?`, ['L’operatore che descrive la degradazione', 'La matrice dell’immagine nitida', 'La matrice dell’immagine degradata'], 0, r`$A$ dice come lo strumento sfoca. L’immagine nitida è $x$, quella degradata è $y$ e $\eta$ è il rumore.`),
        w('modello-immagine'),
        trap(r`Il rumore si somma **dopo** la sfocatura, perché nasce quando il sensore registra. Le alternative $K(x_{true} + \delta)$ e $Kx_{true} + K\delta$ sfocherebbero anche il rumore. È una domanda che torna in quasi tutti gli appelli recenti.`),
      ],
    },
    {
      title: 'Il problema inverso',
      blocks: [
        p(r`Hai la foto rovinata $y^\delta$ e sai come sfoca lo strumento, cioè $K$. Vuoi tornare all’immagine nitida. Si chiama **problema inverso** perché si parte dall’effetto e si cerca la causa.

Verrebbe da risolvere il sistema $Kx = y^\delta$, ma il risultato è inguardabile. La sfocatura rende i dettagli fini quasi invisibili, e per farli tornare bisogna moltiplicarli per numeri enormi. Il rumore, che sta nella stessa foto, viene moltiplicato per gli stessi numeri.

Con le parole dei capitoli 6 e 7, $K$ ha valori singolari minuscoli, quindi è **molto mal condizionata**.`),
        ex('Che cosa fa un valore singolare minuscolo', r`La sfocatura ha due valori singolari. $\sigma_1 = 1$ riguarda le forme grandi e $\sigma_2 = 0.001$ i dettagli fini. Il rumore vale $0.01$ in tutti e due.`, r`Trova quanto diventa grande il rumore quando si inverte. Poi guarda che cosa cambia con la regolarizzazione, con $\lambda = 0.01$.`, [
          [r`Invertire vuol dire dividere per $\sigma$. Dividi il rumore prima per $\sigma_1$ e poi per $\sigma_2$.`, r`\frac{0.01}{\sigma_1} = 0.01 \qquad \frac{0.01}{\sigma_2} = 10`, r`Nei dettagli fini il rumore diventa mille volte più grande. Un pixel sta fra 0 e 1, quindi un errore di 10 copre tutto.`],
          [r`Con la regolarizzazione al posto di $\frac1\sigma$ si usa $\dfrac{\sigma}{\sigma^2 + \lambda}$. Calcolalo per i due valori singolari.`, r`\frac{1}{1 + 0.01} \approx 0.99 \qquad \br \frac{0.001}{0.000001 + 0.01} \approx 0.1`, r`Per $\sigma_1$ si passa da $1$ a $0.99$, quasi uguale. Per $\sigma_2$ si passa da $1000$ a $0.1$, e il rumore non esplode più.`],
        ]),
        p(r`**Tikhonov.** Come nel capitolo 9, invece di pretendere $Kx = y^\delta$ si cerca l’immagine $x$ che rende più piccola una somma di due pezzi.

$$\min_x\ \tfrac12\|Kx - y^\delta\|_2^2 + \tfrac\lambda2\|x\|_2^2$$

Il primo pezzo sfoca di nuovo la tua $x$ e la confronta con la foto. È piccolo se $x$ spiega bene quello che vedi. Il secondo è una multa per i pixel troppo grandi, quelli che nascono quando il rumore esplode. Il numero $\lambda > 0$ dice quanto pesa la multa.`),
        ex('Dal minimo al sistema', r`La funzione da rendere minima è $\varphi(x) = \tfrac12\|Kx - y^\delta\|_2^2 + \tfrac\lambda2\|x\|_2^2$.`, r`Trova il sistema lineare che dà il punto di minimo. Nel punto di minimo il gradiente vale zero.`, [
          [r`Calcola il gradiente del primo pezzo, con la regola del capitolo 11.`, r`\nabla\,\tfrac12\|Kx - y^\delta\|_2^2 = K^T(Kx - y^\delta)`, r`Il 2 che scende dall’esponente si semplifica con $\frac12$.`],
          [r`Calcola il gradiente del secondo pezzo.`, r`\nabla\,\tfrac\lambda2\|x\|_2^2 = \lambda x`],
          [r`Somma i due gradienti e metti uguale a zero.`, r`K^TKx - K^Ty^\delta + \lambda x = 0`],
          [r`Porta $K^Ty^\delta$ a destra e raccogli $x$.`, r`(K^TK + \lambda I)\,x = K^Ty^\delta`, r`Raccogliendo $x$ da $\lambda x$ compare l’identità $I$, perché a una matrice si può sommare solo una matrice.`],
        ]),
        thm('Tikhonov per le immagini', r`Per ogni $\lambda > 0$ il minimo è uno solo e risolve

$$(K^TK + \lambda I)\,x = K^Ty^\delta$$

Con la SVD di $K$, che ha valori singolari $\sigma_i$ e vettori $u_i$ e $v_i$, si scrive anche $\displaystyle x = \sum_i\frac{\sigma_i}{\sigma_i^2 + \lambda}\,(u_i^Ty^\delta)\,v_i$. Dove $\sigma_i$ è grande non cambia quasi niente, dove è minuscolo il fattore si spegne invece di esplodere.`),
        w('ricostruzione'),
        p(r`Con $\lambda$ troppo piccolo torna il rumore, con $\lambda$ troppo grande l’immagine si appiattisce. Con più rumore serve un $\lambda$ più grande.

Al posto dei pixel si possono multare le differenze fra pixel vicini, cioè il gradiente $\nabla x$. Con $\|\nabla x\|_2^2$ l’immagine diventa liscia e i bordi si sfumano. Con $\|\nabla x\|_1$, che si chiama **variazione totale**, il rumore sparisce e i bordi restano netti.

Quando l’immagine è grande la matrice $K$ non si costruisce mai. Per una foto da dieci milioni di pixel avrebbe $10^{14}$ elementi, cioè centomila miliardi. Si scrive una funzione che sfoca, e il minimo si cerca con il metodo del gradiente del capitolo 11.

**Dare un voto alla ricostruzione.** Se l’immagine vera si conosce, come nelle prove, si usa il **PSNR**. Prima si calcola $\mathrm{MSE}$, la media dei quadrati delle differenze fra i pixel delle due immagini. Poi

$$\mathrm{PSNR} = 10\log_{10}\frac{\max(x_{true})^2}{\mathrm{MSE}}$$

Si misura in decibel, e più è alto più le due immagini si somigliano. Con pixel fra 0 e 1 e $\mathrm{MSE} = 0.01$ viene $10\log_{10}100 = 20$ decibel.`),
        q(r`Perché non basta risolvere $Kx = y^\delta$?`, [r`Perché $K$ è mal condizionata e il rumore verrebbe amplificato`, r`Perché $K$ non è mai quadrata`, r`Perché il rumore è negativo`], 0, r`La sfocatura ha valori singolari quasi nulli. Dividere il rumore per numeri così piccoli lo fa esplodere.`),
      ],
    },
    {
      title: 'Le immagini in Python',
      blocks: [
        p(r`Per vedere un’immagine si usa **Matplotlib**, la libreria che disegna grafici e figure. Il comando è ~imshow~, da *image show*, cioè mostra l’immagine.`),
        py(`
import numpy as np
import matplotlib.pyplot as plt

# un'immagine 3 x 3, da 0 (nero) a 1 (bianco)
img = np.array([[0.0, 0.5, 1.0],
                [0.2, 0.6, 0.9],
                [0.4, 0.7, 0.8]])
print(img.shape)  # 3 righe e 3 colonne

# cmap='gray'     colora i numeri con i grigi
# vmin=0, vmax=1  lo 0 è il nero e l'1 è il bianco
plt.imshow(img, cmap='gray', vmin=0, vmax=1)
plt.colorbar()    # aggiunge a lato la scala dei grigi
plt.show()        # mostra la figura`, `
(3, 3)`),
        p(r`**Che cos’è ~cmap~?** È la *color map*, la tabella che dà un colore a ogni numero. Se non la scrivi, Matplotlib usa quella chiamata ~viridis~ e la foto in scala di grigi esce viola, verde e gialla. I numeri sono giusti, sono i colori a essere sbagliati. Con ~cmap='gray'~ il più piccolo è nero e il più grande è bianco.

**A che cosa servono ~vmin~ e ~vmax~?** Dicono quale numero è il nero e quale è il bianco. Se non li scrivi, Matplotlib prende il minimo e il massimo di quella immagine. Con valori da 0 a 255 si scrive ~vmin=0, vmax=255~.`),
        w('imshow'),
        trap(r`Un’immagine con tutti i valori fra $0.4$ e $0.6$ è un grigio quasi uniforme. Mostrata senza ~vmin~ e ~vmax~ sembra piena di neri e di bianchi, perché $0.4$ viene disegnato nero e $0.6$ bianco.`),
        p(r`**A colori** basta ~plt.imshow(img)~. In un array $M \times N \times 3$ ogni pixel ha già il suo rosso, verde e blu, quindi ~cmap~ non serve e viene ignorata.

**Grigi oppure bianco e nero.** In scala di grigi ci sono tutti i valori fra 0 e 1. In bianco e nero ce ne sono solo due. Si ottengono confrontando ogni pixel con una soglia, per esempio ~img > 0.5~.`),
        py(`
import numpy as np

# una foto 2 x 3 con valori da 0 a 255
foto = np.array([[  0,  51, 102],
                 [153, 204, 255]])

print(foto.shape)     # altezza e larghezza
print(foto[0, 1])     # riga 0, colonna 1
img = foto / 255      # porta i valori fra 0 e 1
print(img)
print(1 - img)        # il negativo
print(img > 0.5)      # bianco e nero, True dove è chiaro
print(foto[:, 0:2])   # ritaglio, solo le colonne 0 e 1
print(foto[:, ::-1])  # allo specchio, colonne al contrario`, `
(2, 3)
51
[[0.  0.2 0.4]
 [0.6 0.8 1. ]]
[[1.  0.8 0.6]
 [0.4 0.2 0. ]]
[[False False False]
 [ True  True  True]]
[[  0  51]
 [153 204]]
[[102  51   0]
 [255 204 153]]`),
        p(r`Con i colori c’è un indice in più, che sceglie rosso, verde o blu.`),
        py(`
import numpy as np

# una foto a colori 1 x 2, un pixel rosso e uno bianco
rgb = np.array([[[255, 0, 0], [255, 255, 255]]])

print(rgb.shape)         # altezza, larghezza, colori
print(rgb[:, :, 0])      # il rosso di ogni pixel
# axis=2 fa la media lungo i colori, e la foto diventa grigia
print(rgb.mean(axis=2))`, `
(1, 2, 3)
[[255 255]]
[[ 85. 255.]]`),
        trap(r`Le foto lette da un file spesso hanno il tipo ~uint8~, interi da 0 a 255. Oltre 255 si ricomincia da zero, quindi $200 + 100$ fa $44$ e una zona chiara diventa scura. Prima di fare conti dividi per 255, così passi ai numeri con la virgola.`),
        p(r`**Rovinare una foto apposta.** Questo è il modello $y^\delta = Kx_{true} + \delta$ scritto in Python. ~convolve2d~ viene da SciPy e fa la convoluzione, cioè applica $K$ senza costruire la matrice.`),
        py(`
import numpy as np
from scipy.signal import convolve2d

x_true = np.zeros((5, 5))     # tutta nera
x_true[2, 2] = 9              # un punto luminoso al centro
nucleo = np.ones((3, 3)) / 9  # media dei nove vicini

# mode='same' dà un risultato grande quanto x_true
sfocata = convolve2d(x_true, nucleo, mode='same')
print(sfocata)

# il rumore, un piccolo numero a caso per ogni pixel
rng = np.random.default_rng(0)
delta = 0.1 * rng.standard_normal(x_true.shape)
y_delta = sfocata + delta     # il rumore arriva dopo`, `
[[0. 0. 0. 0. 0.]
 [0. 1. 1. 1. 0.]
 [0. 1. 1. 1. 0.]
 [0. 1. 1. 1. 0.]
 [0. 0. 0. 0. 0.]]`),
        q(r`~img~ è una matrice con valori da 0 a 1. Quale riga la mostra in scala di grigi, con lo 0 nero e l’1 bianco?`, [r`~plt.imshow(img)~`, r`~plt.imshow(img, cmap='gray', vmin=0, vmax=1)~`, r`~plt.plot(img, cmap='gray')~`], 1, r`Senza ~cmap~ si usa ~viridis~ e si vedono viola e giallo. ~plt.plot~ disegna linee, non immagini.`),
        q(r`~foto~ ha valori interi da 0 a 255. Come si ottiene il suo negativo?`, [r`~1 - foto~`, r`~-foto~`, r`~255 - foto~`], 2, r`Il nero 0 deve diventare 255 e il bianco 255 deve diventare 0. ~1 - foto~ va bene solo se i valori sono fra 0 e 1.`),
      ],
    },
  ],
  cards: [
    [r`~shape~ di un’immagine RGB alta $M$ e larga $N$`, r`~(M, N, 3)~, prima l’altezza.`],
    [r`Dov’è il pixel ~[0, 0]~?`, r`In alto a sinistra.`],
    [r`Come si applica un nucleo a un elemento?`, r`Si prende il quadrato attorno, si moltiplica casella per casella, si somma. Cambia solo quell’elemento.`],
    [r`Correlazione e convoluzione`, r`La convoluzione usa il nucleo girato di 180°. Se girandolo resta uguale coincidono, con Sobel cambia il segno.`],
    [r`Pesi che sommano a 1 e pesi che sommano a 0`, r`I primi lasciano uguali le zone uniformi, i secondi le portano a zero e trovano i bordi.`],
    [r`Il modello di formazione dell’immagine`, r`$y^\delta = Kx_{true} + \delta$. Foto rovinata uguale operatore di sfocatura per immagine vera, più rumore.`],
    [r`Che cos’è la PSF?`, r`La macchia che lo strumento produce al posto di un punto luminoso.`],
    [r`Perché la sfocatura è difficile da invertire?`, r`Ha valori singolari piccolissimi, quindi è mal condizionata e amplifica il rumore.`],
    [r`Ricostruzione con Tikhonov`, r`$(K^TK + \lambda I)x = K^Ty^\delta$`],
    [r`Variazione totale`, r`Multa $\|\nabla x\|_1$, le differenze fra pixel vicini, e conserva i bordi netti.`],
    [r`In $y = Ax + \eta$ che cos’è $A$?`, r`L’operatore che descrive la degradazione, per esempio la sfocatura. $x$ è l’immagine nitida, $\eta$ il rumore, $y$ la foto rovinata.`],
    [r`Come si mostra una matrice in scala di grigi?`, r`~plt.imshow(img, cmap='gray')~ e poi ~plt.show()~.`],
    [r`A che cosa servono ~vmin~ e ~vmax~?`, r`Dicono quale numero è il nero e quale è il bianco. Senza, sono il minimo e il massimo dell’immagine.`],
    [r`Che cosa succede senza ~cmap~?`, r`Una matrice di grigi viene colorata con ~viridis~, dal viola al giallo.`],
    [r`Come si porta una foto da 0-255 a 0-1?`, r`~foto / 255~`],
    [r`Che cos’è il PSNR?`, r`Un voto in decibel a una ricostruzione. Più è alto, più somiglia all’immagine vera.`],
  ],
}
