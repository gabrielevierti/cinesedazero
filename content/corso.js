// La struttura del corso: i livelli, e per ogni livello le sue linee.
// Per aggiungere un livello basta una voce in più qui sotto (vedi "Aggiungere un livello" nel README).
// - lessico:   il file con parole, extra e schede dei caratteri del livello (come lexicon.js)
// - parole:    l'elenco ufficiale delle parole del livello; ogni parola va assegnata a una lezione
// - caratteri: l'elenco ufficiale dei caratteri del livello (facoltativo, serve solo per il confronto)
// - linee:     in ordine; ogni file contiene le lezioni di quella linea
// Le linee e le lezioni si numerano di seguito per tutto il corso: il livello 2 comincia dalla linea 5
// e dalla lezione 25. I percorsi sono relativi a content/, tranne quelli degli elenchi ufficiali.
module.exports = {
  livelli: [
    {
      n: 1,
      nome: "HSK 1",
      lessico: "lexicon.js",
      parole: "ref/hsk1.json",
      caratteri: "ref/chars1.txt",
      linee: [
        { nome: "Primi incontri", file: "linea1.js" },
        { nome: "Vita quotidiana", file: "linea2.js" },
        { nome: "In giro", file: "linea3.js" },
        { nome: "Raccontare", file: "linea4.js" },
      ],
    },
  ],
};
