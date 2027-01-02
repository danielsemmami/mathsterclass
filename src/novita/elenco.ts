/** Che cosa è cambiato, dal più recente. `corso` manca quando riguarda tutta l'app. */
export interface Novita {
  data: string // AAAA-MM-GG, è anche il nome con cui si ricorda chi l'ha già letta
  titolo: string
  gruppi: { nome: string; corso?: 'asd' | 'calcolo'; voci: { t: string; to?: string }[] }[]
}

export const NOVITA: Novita[] = [
  {
    data: '2027-01-02',
    titolo: 'Il piano di studi non salta più i capitoli',
    gruppi: [
      {
        nome: 'Piano di studi',
        voci: [
          { t: 'Quando finisci le cose di oggi, quelle che leggi per domani sono le stesse che trovi la mattina dopo. Prima un capitolo poteva sparire dall’elenco finché non ricaricavi la pagina.', to: '/piano' },
          { t: 'Se un giorno non studi, il giorno dopo si riparte dalle cose rimaste indietro.' },
          { t: 'Gli esercizi e le domande già fatti non tornano più nei giorni seguenti.' },
          { t: 'A mezzanotte il piano passa al giorno nuovo da solo, anche se l’app è rimasta aperta.' },
          { t: 'Se cambi la data dell’esame o i giorni liberi, quello che hai già fatto oggi resta spuntato.' },
        ],
      },
    ],
  },
  {
    data: '2026-12-30',
    titolo: 'Equazioni differenziali e immagini riscritte',
    gruppi: [
      {
        nome: 'Lezioni',
        corso: 'calcolo',
        voci: [
          { t: 'Il capitolo 12 parte da un caffè che si raffredda. Ogni simbolo ha un nome e un numero prima di finire in una formula.', to: '/studia/12' },
          { t: 'Il capitolo 13 spiega chi sono $K$, $\\delta$ e $y^\\delta$. In fondo c’è come si mostrano le immagini in Python.', to: '/studia/13' },
          { t: 'Nel capitolo 11 c’è come si calcola il gradiente di una norma, con il quadrato e senza.', to: '/studia/11' },
          { t: 'Nel capitolo 2 c’è perché le formule contano da 1 e Python da 0.', to: '/studia/2' },
          { t: 'Nel capitolo 5 il costo di LU e di Cholesky è contato passo per passo.', to: '/studia/5' },
          { t: 'Nel capitolo 9 c’è il polinomio che passa per tutti i punti, nel 10 un punto fisso fatto con la calcolatrice.', to: '/studia/9' },
        ],
      },
      {
        nome: 'Domande ed esercizi',
        corso: 'calcolo',
        voci: [
          { t: '51 domande nuove. Molte chiedono quale riga di codice serve, per esempio per mostrare una foto in grigio.', to: '/esercizi?tipo=c-quiz-13' },
          { t: '17 domande poco chiare sono state riscritte con tutti i dati.' },
          { t: 'Negli esercizi sui costi si usano $n^3/3$ e $n^3/6$.', to: '/esercizi?tipo=c-costo' },
        ],
      },
      {
        nome: 'Telefono',
        voci: [
          { t: 'La pagina non si sposta più di lato.' },
          { t: 'Le tabelle e le formule larghe si adattano allo schermo.' },
        ],
      },
    ],
  },
  {
    data: '2026-12-28',
    titolo: 'Esempi svolti con la consegna',
    gruppi: [
      {
        nome: 'Lezioni',
        voci: [
          { t: 'Ogni esempio svolto comincia dalla consegna, con i dati e la richiesta.', to: '/studia/5' },
          { t: 'Ogni passo dice che cosa fare. Il risultato resta coperto finché non lo chiedi.' },
        ],
      },
      {
        nome: 'Metodi ed esercizi',
        voci: [
          { t: 'In «Prova tu» c’è scritto che cosa bisogna trovare.' },
          { t: 'Quando una domanda si ferma a metà c’è scritto di completare la frase.', to: '/esercizi' },
        ],
      },
      {
        nome: 'Correzioni',
        corso: 'calcolo',
        voci: [
          { t: 'Nel capitolo 5 gli esempi con il pivoting e con Cholesky finiscono con le matrici scritte per intero.', to: '/studia/5' },
          { t: 'Nel capitolo 11 le incognite e i passi del gradiente hanno nomi diversi.', to: '/studia/11' },
        ],
      },
    ],
  },
  {
    data: '2026-12-28',
    titolo: 'Calcolo numerico spiegato meglio',
    gruppi: [
      {
        nome: 'Capitoli riscritti',
        corso: 'calcolo',
        voci: [
          { t: 'Nel capitolo 2 le funzioni si scrivono solo con ~def~. Spiegati ~import~, ~axis~ e i tre prodotti.', to: '/studia/2' },
          { t: 'Nel capitolo 4 è scritto quando una matrice deve essere quadrata, e perché.', to: '/studia/4' },
          { t: 'Nel capitolo 6 la teoria viene prima della domanda, con una diade calcolata a mano.', to: '/studia/6' },
          { t: 'Nel capitolo 7 si capisce che cos’è $y$ quando si risolve con LU e con Cholesky, e che cosa sono $K_1$, $K_2$ e $K_\\infty$.', to: '/studia/7' },
          { t: 'Il capitolo 8 parte dalle equazioni normali. Poi mostra passo per passo da dove viene la formula con la SVD e che cos’è $x^\\dagger$.', to: '/studia/8' },
          { t: 'Nel capitolo 9 la matrice dei dati si chiama sempre $X$ e si costruisce una riga alla volta.', to: '/studia/9' },
          { t: 'Nel capitolo 10 ci sono i passaggi della bisezione, il motivo per cui servono le derivate, la convergenza lineare con i numeri e che cosa succede in un minimo.', to: '/studia/10' },
          { t: 'Capitoli 11, 12 e 13 più chiari, con esempi piccoli accanto alle formule.', to: '/studia/11' },
          { t: 'Nelle lezioni ogni codice ha i commenti, compresi i parametri strani come ~rcond=None~.', to: '/studia/8' },
        ],
      },
      {
        nome: 'Figure e domande',
        corso: 'calcolo',
        voci: [
          { t: 'Nella somma di diadi le due immagini usano la stessa scala, quindi con $k = 1$ sono uguali.', to: '/studia/6' },
          { t: 'Nel capitolo 13 si cambia il valore di un pixel e si vede che cosa fa ogni funzione.', to: '/studia/13' },
          { t: 'Quando si prova un metodo il conto resta coperto finché non si risponde.', to: '/algoritmo/lu?vista=prova' },
          { t: 'Le domande sulle inverse dicono sempre che rango ha la matrice.' },
        ],
      },
      {
        nome: 'In tutta l’app',
        voci: [
          { t: 'Sul telefono c’è la freccia per tornare indietro, in alto a sinistra.' },
          { t: 'Figure e grafi non bloccano più lo scorrimento della pagina.' },
          { t: 'Carte, frasi al volo e domande già sapute danno punti solo la prima volta.', to: '/carte' },
          { t: 'Sotto i campi numerici ci sono i tasti per radice, frazione e potenza.' },
          { t: 'Sul computer la barra laterale sta attaccata al bordo.' },
          { t: 'Dagli esercizi si apre la teoria del capitolo e poi si torna all’esercizio.', to: '/esercizi' },
        ],
      },
    ],
  },
  {
    data: '2026-12-24',
    titolo: 'Un’app sola per Android e iPhone',
    gruppi: [
      {
        nome: 'Telefono',
        voci: [
          { t: 'La stessa app si installa su Android e su iPhone, con icona e nome nuovi.', to: '/telefono' },
          { t: 'La tastiera si apre solo quando tocchi un campo.' },
          { t: 'Nella corsa contro il fantasma il tempo non si ferma mai.', to: '/arena/fantasma' },
        ],
      },
    ],
  },
]
/** Il segno che resta quando si apre la pagina o si chiude l'avviso. */
export const chiaveNovita = `novita:${NOVITA[0].data}-${NOVITA.filter((n) => n.data === NOVITA[0].data).length}`
