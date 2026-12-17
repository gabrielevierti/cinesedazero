# Elenchi ufficiali

- `hsk1.json`: le 300 parole del livello 1 del Syllabus HSK pubblicato nel novembre 2025, con pinyin, categoria grammaticale e livello.
- `chars1.txt`: i 246 caratteri da riconoscere al livello 1.

Vengono dalla copia aperta del sistema di consultazione ufficiale (<https://www.chinesetest.cn/syllabus>) curata dal progetto [ofou/hsk](https://github.com/ofou/hsk), distribuita con licenza MIT (testo in `licenze/MIT-ofou-hsk.txt`).

`build.js` li usa come riferimento: ogni parola del corso deve essere in `hsk1.json` (o dichiarata come extra in `content/lexicon.js`), e tutte le 300 devono essere assegnate a una lezione.
