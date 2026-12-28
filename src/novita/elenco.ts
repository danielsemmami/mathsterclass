/** Che cosa è cambiato, dal più recente. `corso` manca quando riguarda tutta l'app. */
export interface Novita {
  data: string // AAAA-MM-GG, è anche il nome con cui si ricorda chi l'ha già letta
  titolo: string
  gruppi: { nome: string; corso?: 'asd' | 'calcolo'; voci: { t: string; to?: string }[] }[]
}

export const NOVITA: Novita[] = [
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
          { t: 'Capitoli 11, 12 e 13 ripuliti, con un esempio piccolo prima di ogni formula.', to: '/studia/11' },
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
export const chiaveNovita = `novita:${NOVITA[0].data}`
