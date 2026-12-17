// Linea 3 · In giro (lezioni 13–18)
module.exports = [
  {
    n: 13,
    zh: "我 想 喝 茶",
    it: "Vorrei un tè",
    sub: "Al ristorante: volere, ordinare, proporre",
    goals: ["Ordinare da mangiare e da bere", "Distinguere 想 e 要", "Proporre qualcosa con 吧 e chiedere con 请"],
    dialoghi: [
      {
        titolo: "Andiamo a pranzo?",
        scena: "Mezzogiorno. Gao Ming passa a prendere Anna.",
        righe: [
          ["高明", "安娜，中午 我们 去 饭店 吃 午饭 吧！", "Anna, a mezzogiorno andiamo a pranzo al ristorante!"],
          ["安娜", "好！去 哪 家 饭店？", "Va bene! In quale ristorante?"],
          ["高明", "去 那 家 中国 饭店 吧，他们 的 菜 很 好吃。", "Andiamo in quel ristorante cinese: i loro piatti sono ottimi."],
          ["安娜", "你 想 吃 什么 菜？", "Che piatti hai voglia di mangiare?"],
          ["高明", "我 想 吃 饺子。你 呢？", "Ho voglia di ravioli. E tu?"],
          ["安娜", "我 想 吃 面条儿。", "Io di noodles."],
        ],
      },
      {
        titolo: "Al tavolo",
        scena: "Arriva il cameriere con il blocchetto.",
        righe: [
          ["Cameriere", "你们 好！你们 要 什么？", "Buongiorno! Che cosa prendete?"],
          ["高明", "我们 要 饺子 和 面条儿。", "Prendiamo ravioli e noodles."],
          ["Cameriere", "好。你们 想 喝 什么？", "Bene. Da bere?"],
          ["安娜", "我 要 一 杯 茶。", "Per me una tazza di tè."],
          ["高明", "请 给 我 一 杯 水。", "A me un bicchiere d'acqua, per favore."],
          ["Cameriere", "还 要 什么？", "Desiderate altro?"],
          ["高明", "还 要 两 个 包子。谢谢！", "Anche due baozi. Grazie!"],
          ["安娜", "这 家 饭店 的 菜 很 好吃！", "I piatti di questo ristorante sono ottimi!"],
          ["高明", "晚饭 也 来 这 家 吃 吧！", "Veniamo qui anche per cena!"],
          ["安娜", "晚上 我 想 在 家 做饭。你 来 我 家 吃 吧！", "Stasera ho voglia di cucinare a casa. Vieni a mangiare da me!"],
        ],
      },
    ],
    grammatica: [
      {
        t: "想 e 要: vorrei e voglio",
        h: `<p>[[想]] davanti a un verbo è il desiderio gentile: «avrei voglia di», «vorrei». [[要]] è la volontà decisa, ed è la parola con cui si ordina: può reggere un verbo oppure direttamente la cosa.</p>
<table class="mini"><tr><td>[[我 想 喝 茶]]</td><td>avrei voglia di un tè</td></tr><tr><td>[[我 要 一 杯 茶]]</td><td>un tè (lo ordino)</td></tr></table>
<p class="occhio">Per dire «non mi va» si usa [[不 想]]. [[不要{búyào}]] è un'altra cosa: un divieto, «non farlo!». Lo vedrai più avanti.</p>`,
        es: [["我 想 喝 茶。", "Vorrei un tè."], ["我 要 一 杯 水。", "Un bicchiere d'acqua."], ["你 想 不{bu} 想 吃 饺子？", "Ti vanno i ravioli?"], ["我 不 想 吃 早饭。", "Non ho voglia di fare colazione."]],
      },
      {
        t: "吧: dai, facciamo così",
        h: `<div class="schema">frase + 吧</div>
<p>[[吧]] in fondo alla frase trasforma un ordine in una proposta: «andiamo, dai». Ammorbidisce tutto quello che tocca.</p>
<p>Messo dopo un'affermazione chiede conferma, come il nostro «vero?»: [[你 是 意大利+人 吧？]]</p>`,
        es: [["我们 去 吃 午饭 吧！", "Andiamo a pranzo!"], ["你 喝 茶 吧。", "Prendi un tè, dai."], ["你 是 意大利+人 吧？", "Sei italiano, vero?"]],
      },
      {
        t: "请 e 给: chiedere per favore",
        h: `<div class="schema">请 + 给 + persona + cosa</div>
<p>[[请]] apre una richiesta gentile e si mette all'inizio. [[给]] è «dare» e regge due oggetti di fila, senza preposizioni: prima a chi, poi che cosa. [[请 给 我]]… è il «mi dia…» da usare ovunque.</p>
<p>Da solo, [[请]] davanti a un verbo è un invito: [[请 喝 茶]], «prego, prenda un tè».</p>`,
        es: [["请 给 我 一 杯 茶。", "Mi dia una tazza di tè, per favore."], ["妈妈 给 我 一 个 苹果。", "La mamma mi dà una mela."], ["请 喝 茶！", "Prego, prenda un tè!"]],
      },
      {
        t: "杯: il bicchiere che conta",
        h: `<p>[[杯子]] è il bicchiere o la tazza come oggetto. Senza [[子{zi}]], [[杯]] diventa un classificatore: conta le bevande a bicchieri, proprio come in italiano.</p>`,
        es: [["一 杯 牛奶", "un bicchiere di latte"], ["两 杯 咖啡", "due caffè"], ["我 有 三 个 杯子。", "Ho tre tazze."]],
      },
      {
        t: "还: e poi?",
        h: `<p>[[还]] aggiunge qualcosa a quanto già detto: «ancora, in più». Come [[也]] e [[都]], sta davanti al verbo. [[还 要 什么？]] è la domanda di ogni cameriere e di ogni negoziante.</p>`,
        es: [["你 还 要 什么？", "Desidera altro?"], ["我 要 米饭，还 要 一 个 鸡蛋。", "Prendo il riso e anche un uovo."], ["他 会 说 汉语，还 会 说 意大利语。", "Parla cinese e anche italiano."]],
      },
      {
        t: "I tre pasti",
        h: `<p>[[饭]] è il riso cotto e, per estensione, il pasto. Con [[早]], [[午{wǔ}]] e [[晚]] davanti ottieni [[早饭]], [[午饭]], [[晚饭]]. [[吃 饭]] è «mangiare» in generale, [[做饭]] è «cucinare».</p>`,
        es: [["你 几 点 吃 晚饭？", "A che ora ceni?"], ["我 不 吃 早饭。", "Non faccio colazione."], ["爸爸 在 家 做饭。", "Papà cucina a casa."]],
      },
    ],
    frasi: [
      ["你 想 吃 什么？", "Che cosa hai voglia di mangiare?"],
      ["我 要 一 杯 茶。", "Vorrei una tazza di tè."],
      ["请 给 我 一 杯 水。", "Mi dia un bicchiere d'acqua, per favore."],
      ["我们 去 饭店 吃 午饭 吧！", "Andiamo a pranzo al ristorante!"],
      ["你 还 要 什么？", "Desidera altro?"],
      ["我 妈妈 很 喜欢 做饭。", "A mia mamma piace molto cucinare."],
      ["这 家 饭店 的 菜 很 好吃。", "I piatti di questo ristorante sono ottimi."],
      ["你 几 点 吃 晚饭？", "A che ora ceni?"],
    ],
    cloze: [
      ["我 [想] 吃 饺子。", "Ho voglia di ravioli.", ["给", "请", "还"]],
      ["请 [给] 我 一 杯 茶。", "Mi dia una tazza di tè, per favore.", ["想", "吧", "还"]],
      ["我们 去 吃 饭 [吧]！", "Andiamo a mangiare!", ["的", "很", "也"]],
      ["我 要 一 [杯] 牛奶。", "Vorrei un bicchiere di latte.", ["口", "家", "岁"]],
      ["你 [还] 要 什么？", "Desidera altro?", ["很", "的", "吧"]],
      ["我 早上 七 点 吃 [早饭]。", "Faccio colazione alle sette di mattina.", ["午饭", "晚饭", "饭店"]],
    ],
    nota: {
      t: "A tavola in Cina",
      h: `<p>Al ristorante non si ordina un piatto a testa: si scelgono insieme più piatti, che arrivano al centro del tavolo, spesso su un piano girevole, e ognuno si serve con le bacchette. Il riso arriva in una ciotola a parte, per tutti.</p>
<p>Per chiamare il cameriere si dice ad alta voce [[服务员{fúwùyuán}]]: non è maleducato, è normale. La mancia non si usa. E oggi quasi ovunque si ordina e si paga dal telefono, inquadrando un codice sul tavolo.</p>`,
    },
  },

  {
    n: 14,
    zh: "多少 钱？",
    it: "Quanto costa?",
    sub: "Prezzi, numeri grandi, contrattare",
    goals: ["Chiedere e dire i prezzi", "Usare centinaia e migliaia", "Dire «troppo!» con 太…了 e chiedere uno sconto"],
    dialoghi: [
      {
        titolo: "Al mercato",
        scena: "Anna ha visto delle tazze da tè.",
        righe: [
          ["安娜", "请问，这个 杯子 多少 钱？", "Scusi, quanto costa questa tazza?"],
          ["Venditore", "八十 块。", "Ottanta yuan."],
          ["安娜", "八十 块？太 贵 了！便宜 一点儿 吧！", "Ottanta? Troppo cara! Mi faccia un po' di sconto!"],
          ["Venditore", "不 贵！你 买 几 个？", "Non è cara! Quante ne compra?"],
          ["安娜", "我 买 两 个。两 个 一百 块，好 吗？", "Ne compro due. Due a cento yuan, va bene?"],
          ["Venditore", "一百 块 太 少 了！一百二十 吧。", "Cento è troppo poco! Facciamo centoventi."],
          ["安娜", "好 吧，给 你 钱。", "D'accordo, ecco i soldi."],
        ],
      },
      {
        titolo: "Chi spende di più?",
        scena: "Marco e Xiaoxue fanno i conti.",
        righe: [
          ["马可", "小雪，这 家 饭店 的 饺子 多少 钱？", "Xiaoxue, quanto costano i ravioli in questo ristorante?"],
          ["小雪", "三十 块。不 贵，很 好吃。", "Trenta yuan. Non sono cari e sono buonissimi."],
          ["马可", "他们 也 卖 包子 吗？", "Vendono anche i baozi?"],
          ["小雪", "卖，包子 很 便宜，五 块 钱 一 个。", "Sì, e costano pochissimo: cinque yuan l'uno."],
          ["马可", "我 一 个 月 吃 饭 要 两千 块！", "Per mangiare spendo duemila yuan al mese!"],
          ["小雪", "太 多 了！我 一 个 月 一千 块，是 你 的 一半。", "Troppi! Io mille al mese: la metà di te."],
        ],
      },
    ],
    grammatica: [
      {
        t: "多少钱? e come si dice un prezzo",
        h: `<div class="schema">cosa + 多少 钱？ → cosa + numero + 块</div>
<p>La moneta cinese è lo yuan. Sui cartellini è scritto [[元]], ma parlando si dice quasi sempre [[块]], alla lettera «pezzo». Come per l'età e le date, il prezzo si dice senza verbo: [[一 杯 茶 二十 块]].</p>
<p>Per dire «l'uno» si mette la quantità in fondo: [[五 块 钱 一 个]].</p>`,
        es: [["这个 多少 钱？", "Quanto costa questo?"], ["一 杯 茶 二十 块。", "Una tazza di tè costa venti yuan."], ["包子 五 块 钱 一 个。", "I baozi costano cinque yuan l'uno."], ["牛奶 十二 元。", "Il latte costa dodici yuan."]],
      },
      {
        t: "几 o 多少?",
        h: `<p>Tutti e due chiedono «quanti». [[几]] si usa quando ti aspetti un numero piccolo e vuole sempre il classificatore: [[几 个]]. [[多少]] va bene per qualunque quantità e il classificatore è facoltativo: [[多少 人]], [[多少 钱]].</p>`,
        es: [["你们 学校 有 多少 学生？", "Quanti studenti ha la vostra scuola?"], ["你 有 多少 钱？", "Quanti soldi hai?"], ["你 有 几 个 杯子？", "Quante tazze hai?"]],
      },
      {
        t: "Cento e mille",
        h: `<p>[[百]] è cento e [[千]] è mille. Si costruiscono come le decine, ma l'uno si dice sempre: cento è [[一百]], mai solo 百. Se in mezzo manca una cifra si inserisce [[零]]: 105 è [[一百零五]].</p>
<div data-w="numeri" data-max="9999"></div>`,
        es: [["一百", "cento"], ["三百五十", "trecentocinquanta"], ["两千", "duemila"], ["一千五百", "millecinquecento"], ["一百零五", "centocinque"]],
      },
      {
        t: "太…了: troppo!",
        h: `<div class="schema">太 + aggettivo + 了</div>
<p>[[太]] e [[了]] abbracciano l'aggettivo e fanno un'esclamazione. Spesso è una lamentela ([[太 贵 了]]), ma può essere entusiasmo: [[太 好 了！]] è «fantastico!».</p>
<p>Senza [[了]] e con [[不]] davanti il tono si abbassa: [[不 太 贵]], «non tanto caro».</p>
<p class="occhio">Questo [[了]] fa parte della formula. La particella [[了]] ha altri due usi importanti, che troverai sulla Linea 4.</p>`,
        es: [["太 贵 了！", "Troppo caro!"], ["太 好 了！", "Fantastico!"], ["这个 不 太 贵。", "Questo non è tanto caro."]],
      },
      {
        t: "Aggettivo + 一点儿: un po' più…",
        h: `<p>Ritrovi [[一点儿]], stavolta dopo un aggettivo: vuol dire «un po' più». [[便宜 一点儿]] è «un po' più economico», ed è la frase con cui si comincia a contrattare.</p>
<p>[[一半]] è «la metà»: contrattando, è da lì che di solito si parte.</p>`,
        es: [["便宜 一点儿 吧！", "Un po' di sconto, dai!"], ["你 早 一点儿 来 吧。", "Vieni un po' prima."], ["我 吃 一半，你 吃 一半。", "Metà la mangio io, metà tu."]],
      },
    ],
    frasi: [
      ["这个 多少 钱？", "Quanto costa questo?"],
      ["太 贵 了，便宜 一点儿 吧！", "Troppo caro, mi faccia un po' di sconto!"],
      ["我 想 买 两 个 杯子。", "Vorrei comprare due tazze."],
      ["包子 五 块 钱 一 个。", "I baozi costano cinque yuan l'uno."],
      ["这 家 饭店 的 菜 不 贵。", "I piatti di questo ristorante non sono cari."],
      ["你们 卖 不{bu} 卖 茶？", "Vendete tè?"],
      ["我 没有 钱。", "Non ho soldi."],
      ["一 杯 咖啡 三十 块，太 贵 了！", "Un caffè trenta yuan: troppo caro!"],
    ],
    cloze: [
      ["这个 多少 [钱]？", "Quanto costa questo?", ["块", "元", "贵"]],
      ["[太] 贵 了！", "Troppo caro!", ["都", "也", "和"]],
      ["这个 不 贵，很 [便宜]。", "Questo non è caro, costa pochissimo.", ["好吃", "高兴", "忙"]],
      ["我 想 [买] 一 个 杯子。", "Vorrei comprare una tazza.", ["贵", "少", "块"]],
      ["一 杯 茶 二十 [块]。", "Una tazza di tè costa venti yuan.", ["个", "岁", "口"]],
      ["两千 的 [一半] 是 一千。", "La metà di duemila è mille.", ["多少", "一点儿", "百"]],
    ],
    nota: {
      t: "Soldi che non si vedono più",
      h: `<p>La moneta si chiama [[人民币{rénmínbì}]], «moneta del popolo», e il simbolo è ¥. Ma nelle città cinesi i contanti sono quasi spariti: dal supermercato al banchetto della frutta si paga inquadrando un codice con il telefono.</p>
<p>Contrattare è normale nei mercati e nei negozietti per turisti, dove il primo prezzo è un invito a trattare. Nei supermercati e nei centri commerciali i prezzi sono fissi.</p>`,
    },
  },

  {
    n: 15,
    zh: "我 想 买 一些 东西",
    it: "Devo comprare un po' di cose",
    sub: "Fare la spesa, questi e quelli, alcuni e altri",
    goals: ["Fare la spesa al supermercato e in negozio", "Passare dal singolare al plurale con 些", "Dire «alcuni… altri…» con 有的"],
    dialoghi: [
      {
        titolo: "Al supermercato",
        scena: "Sabato mattina. Il frigo di Marco è vuoto.",
        righe: [
          ["马可", "小雪，我 想 去 超市 买 一些 东西。你 去 不{bu} 去？", "Xiaoxue, voglio andare al supermercato a comprare un po' di cose. Vieni?"],
          ["小雪", "去！我 也 要 买 东西。你 要 买 什么？", "Sì! Devo fare la spesa anch'io. Che cosa devi comprare?"],
          ["马可", "我 要 买 水果、牛奶 和 面包。", "Devo comprare frutta, latte e pane."],
          ["小雪", "这些 苹果 很 好，那些 不 好。", "Queste mele sono belle, quelle no."],
          ["马可", "这些 多少 钱？", "Queste quanto costano?"],
          ["小雪", "十 块 钱 三 个。", "Dieci yuan per tre."],
          ["马可", "不 贵。这 家 超市 的 东西 都 很 便宜 吗？", "Non sono care. In questo supermercato costa tutto così poco?"],
          ["小雪", "有的 便宜，有的 贵。水果 便宜，咖啡 很 贵！", "Alcune cose sì, altre no. La frutta costa poco, il caffè è carissimo!"],
        ],
      },
      {
        titolo: "In un negozio di tè",
        scena: "Anna cerca un regalo da portare in Italia.",
        righe: [
          ["Commessa", "您 好！您 要 买 什么？", "Buongiorno! Che cosa desidera?"],
          ["安娜", "我 想 买 一些 茶。你们 有 哪些 茶？", "Vorrei comprare del tè. Quali tè avete?"],
          ["Commessa", "这些 都 是 中国 茶。有些 贵，有些 不 贵。", "Questi sono tutti tè cinesi. Alcuni sono cari, altri no."],
          ["安娜", "哪些 好喝？", "Quali sono buoni?"],
          ["Commessa", "这些 和 那些 都 很 好喝。", "Sia questi sia quelli sono ottimi."],
          ["安娜", "好，我 买 这些。这 家 商店 的 东西 很 好！", "Bene, prendo questi. In questo negozio avete cose bellissime!"],
        ],
      },
    ],
    grammatica: [
      {
        t: "些: il plurale di questo e quello",
        h: `<p>[[些]] è un classificatore speciale: indica una quantità imprecisa, più di uno. Prende il posto di [[个]] e rende plurali i dimostrativi.</p>
<table class="mini"><tr><td>[[这个]]</td><td>questo</td><td>[[这些]]</td><td>questi</td></tr><tr><td>[[那个]]</td><td>quello</td><td>[[那些]]</td><td>quelli</td></tr><tr><td>[[哪个]]</td><td>quale?</td><td>[[哪些]]</td><td>quali?</td></tr><tr><td>[[一 个]]</td><td>uno</td><td>[[一些]]</td><td>alcuni, un po' di</td></tr></table>
<p>Nel parlato [[一些]] si accorcia spesso in [[些]]: [[买 些 水果]].</p>`,
        es: [["这些 东西 都 很 贵。", "Queste cose sono tutte care."], ["那些 人 是 谁？", "Chi sono quelle persone?"], ["你 喜欢 哪些 水果？", "Quali frutti ti piacciono?"], ["我 想 买 些 水果。", "Vorrei comprare un po' di frutta."]],
      },
      {
        t: "有的…有的…: alcuni… altri…",
        h: `<div class="schema">有的 (+ nome) …，有的 (+ nome) …</div>
<p>Per dividere un gruppo in due si ripete [[有的]]: «alcuni fanno così, altri cosà». [[有些]] vuol dire la stessa cosa e si usa allo stesso modo.</p>`,
        es: [["有的 人 喜欢 喝 茶，有的 人 喜欢 喝 咖啡。", "Ad alcuni piace il tè, ad altri il caffè."], ["有些 东西 很 便宜。", "Alcune cose costano pochissimo."], ["这些 苹果 有的 好吃，有的 不 好吃。", "Di queste mele alcune sono buone, altre no."]],
      },
      {
        t: "东西: una cosa da est a ovest",
        h: `<p>[[东西]] è scritto con «est» e «ovest» e vuol dire «cosa, oggetto». [[买 东西]] è «fare la spesa» o «fare shopping»; [[吃 东西]] è «mangiare qualcosa».</p>
<p>Ricordi «andare a fare qualcosa» della lezione 9? Qui lo usi di continuo: [[去 超市 买 东西]].</p>`,
        es: [["我 去 超市 买 东西。", "Vado al supermercato a fare la spesa."], ["你 想 吃 东西 吗？", "Vuoi mangiare qualcosa?"], ["这 是 什么 东西？", "Che cos'è questa roba?"], ["她 去 商店 买 茶。", "Va in negozio a comprare il tè."]],
      },
      {
        t: "都 guarda sempre indietro",
        h: `<p>[[都]] riassume ciò che lo precede. Per questo il gruppo va detto <b>prima</b>, anche quando in italiano lo metteremmo dopo: «mi piacciono tutti» diventa «questi, io tutti gradisco».</p>`,
        es: [["这些 都 是 我 的。", "Questi sono tutti miei."], ["我 的 朋友 都 在 北京。", "I miei amici sono tutti a Pechino."], ["这些 茶 我 都 喜欢。", "Questi tè mi piacciono tutti."]],
      },
    ],
    frasi: [
      ["我 想 去 超市 买 东西。", "Voglio andare al supermercato a fare la spesa."],
      ["这些 苹果 多少 钱？", "Quanto costano queste mele?"],
      ["那些 东西 都 很 贵。", "Quelle cose sono tutte molto care."],
      ["你 要 买 哪些 东西？", "Quali cose devi comprare?"],
      ["有的 便宜，有的 贵。", "Alcune costano poco, altre tanto."],
      ["我 买 一些 水果 和 牛奶。", "Compro un po' di frutta e del latte."],
      ["这 家 商店 不 卖 面包。", "Questo negozio non vende pane."],
    ],
    cloze: [
      ["我 去 [超市] 买 东西。", "Vado al supermercato a fare la spesa.", ["医院", "大学", "公司"]],
      ["[这些] 苹果 很 好吃。", "Queste mele sono buonissime.", ["这个", "那个", "哪个"]],
      ["你 想 买 什么 [东西]？", "Che cosa vuoi comprare?", ["商店", "超市", "钱"]],
      ["[有的] 人 喜欢 茶，有的 人 喜欢 咖啡。", "Ad alcuni piace il tè, ad altri il caffè.", ["哪些", "什么", "多少"]],
      ["我 想 买 [一些] 水果。", "Vorrei comprare un po' di frutta.", ["有的", "哪", "很"]],
      ["那些 人 [都] 是 学生。", "Quelle persone sono tutte studenti.", ["些", "的", "和"]],
    ],
    nota: {
      t: "L'11 novembre",
      h: `<p>In Cina gran parte degli acquisti passa dal telefono: si ordina la sera e il pacco arriva il giorno dopo, a volte dopo poche ore. La data più attesa dell'anno è l'11 novembre, il [[双十一{Shuāng_Shíyī}]], «doppio undici»: nata come festa scherzosa dei single (11/11, quattro uno soli soletti), è diventata la più grande giornata di sconti del mondo.</p>
<p>Per la spesa di tutti i giorni restano i mercati di quartiere, dove frutta e verdura si scelgono a mano e si pesano al momento.</p>`,
    },
  },

  {
    n: 16,
    zh: "这 件 衣服 真 漂亮！",
    it: "Che bel vestito!",
    sub: "Vestiti, complimenti, grande e piccolo",
    goals: ["Comprare un vestito e dire se ti piace", "Fare un complimento con 真", "Usare 的 dopo un aggettivo: «quello nuovo», «quello grande»"],
    dialoghi: [
      {
        titolo: "Che bello!",
        scena: "Anna arriva in ufficio con un vestito nuovo.",
        righe: [
          ["小雪", "安娜，你 今天 的 衣服 真 漂亮！是 新 的 吗？", "Anna, il tuo vestito di oggi è proprio bello! È nuovo?"],
          ["安娜", "是 新 的，我 很 喜欢。", "Sì, è nuovo. Mi piace tanto."],
          ["小雪", "多少 钱？", "Quanto costa?"],
          ["安娜", "三百 块。不 贵 吧？", "Trecento yuan. Non è caro, vero?"],
          ["小雪", "不 贵！我 也 想 买 一 件。", "No! Ne voglio comprare uno anch'io."],
        ],
      },
      {
        titolo: "In negozio",
        scena: "Il giorno dopo, Xiaoxue e Anna sono nel negozio.",
        righe: [
          ["小雪", "你好，我 想 买 一 件 衣服。", "Buongiorno, vorrei comprare un vestito."],
          ["Commessa", "这 件 好 吗？这 是 新 的。", "Questo va bene? È un modello nuovo."],
          ["小雪", "很 好看！这 件 太 小 了，有 大 一点儿 的 吗？", "Bello! Ma è troppo piccolo: ce n'è uno un po' più grande?"],
          ["Commessa", "有，这 件 大 一点儿。", "Sì, questo è un po' più grande."],
          ["小雪", "这 件 很 好。安娜，好看 吗？", "Questo va bene. Anna, mi sta bene?"],
          ["安娜", "真 好看！你 穿 这 件 很 漂亮。", "Benissimo! Con questo stai proprio bene."],
          ["小雪", "好，我 买 这 件。", "Bene, prendo questo."],
        ],
      },
    ],
    grammatica: [
      {
        t: "件: il classificatore dei vestiti",
        h: `<p>I capi d'abbigliamento si contano con [[件]]. E come [[个]], anche [[件]] si aggancia a [[这]], [[那]] e [[哪]]: [[这 件]] è «questo (capo)». Quando è chiaro di che cosa si parla, il nome si può tacere: [[我 买 这 件]].</p>`,
        es: [["我 想 买 两 件 衣服。", "Vorrei comprare due vestiti."], ["这 件 衣服 多少 钱？", "Quanto costa questo vestito?"], ["你 喜欢 哪 件？", "Quale ti piace?"]],
      },
      {
        t: "真: davvero!",
        h: `<div class="schema">真 + aggettivo</div>
<p>[[真]] è la parola dei complimenti e delle esclamazioni. Rispetto a [[很]], che è neutro, [[真]] dice che lo pensi sul serio.</p>
<table class="mini"><tr><td>[[很 漂亮]]</td><td>è bello (lo constato)</td></tr><tr><td>[[真 漂亮]]</td><td>che bello!</td></tr><tr><td>[[太 漂亮 了]]</td><td>bellissimo, è perfino troppo!</td></tr></table>`,
        es: [["你 的 衣服 真 漂亮！", "Il tuo vestito è davvero bello!"], ["这个 菜 真 好吃！", "Questo piatto è proprio buono!"], ["今天 真 忙！", "Oggi che giornata piena!"]],
      },
      {
        t: "Aggettivo + 的: quello nuovo, quello grande",
        h: `<p>Un aggettivo breve si attacca al nome direttamente: [[新 衣服]]. Se è lungo, o ha [[很]] davanti, serve [[的]] a fare da colla: [[很 漂亮 的 衣服]].</p>
<p>E se togli il nome, [[的]] resta a sostituirlo: [[新 的]] è «quello nuovo», [[大 的]] «quello grande», [[我 的]] «il mio».</p>`,
        es: [["这 是 新 的。", "Questo è nuovo."], ["我 要 大 的，不 要 小 的。", "Voglio quello grande, non quello piccolo."], ["她 有 很 多 漂亮 的 衣服。", "Ha un sacco di bei vestiti."]],
      },
      {
        t: "大一点儿, 小一点儿",
        h: `<p>La formula «aggettivo + [[一点儿]]» della lezione 14 è perfetta in negozio. Con [[的]] in coda diventa «uno un po' più…»: [[有 大 一点儿 的 吗？]]</p>
<p>[[好看]] è fatto come [[好吃]]: «buono da guardare», cioè bello. Vale per cose e persone. [[漂亮]] è «carino, elegante».</p>`,
        es: [["有 小 一点儿 的 吗？", "Ce n'è uno un po' più piccolo?"], ["这 件 贵 一点儿。", "Questo costa un po' di più."], ["你 穿 这 件 很 好看。", "Questo ti sta molto bene."]],
      },
    ],
    frasi: [
      ["这 件 衣服 真 漂亮！", "Questo vestito è davvero bello!"],
      ["我 想 买 一 件 新 衣服。", "Vorrei comprare un vestito nuovo."],
      ["这 件 太 小 了。", "Questo è troppo piccolo."],
      ["有 大 一点儿 的 吗？", "Ce n'è uno un po' più grande?"],
      ["你 今天 穿 什么？", "Che cosa ti metti oggi?"],
      ["那 件 衣服 很 好看，也 不 贵。", "Quel vestito è bello e non è nemmeno caro."],
      ["我 喜欢 穿 漂亮 的 衣服。", "Mi piace indossare bei vestiti."],
    ],
    cloze: [
      ["我 想 买 一 [件] 衣服。", "Vorrei comprare un vestito.", ["口", "杯", "家"]],
      ["你 的 衣服 [真] 漂亮！", "Il tuo vestito è davvero bello!", ["都", "还", "吧"]],
      ["这 件 太 [小] 了，我 要 大 的。", "Questo è troppo piccolo, lo voglio grande.", ["新", "多", "好"]],
      ["她 今天 [穿] 新 衣服。", "Oggi indossa un vestito nuovo.", ["吃", "喝", "读"]],
      ["这 件 衣服 是 [新] 的。", "Questo vestito è nuovo.", ["真", "很", "太"]],
      ["这 件 很 [好看]，我 买 这 件。", "Questo è bello, lo prendo.", ["好吃", "好喝", "高兴"]],
    ],
    nota: {
      t: "Come si risponde a un complimento",
      h: `<p>Da noi a un complimento si risponde «grazie». In Cina la risposta tradizionale è schermirsi: [[哪里，哪里！]], alla lettera «dove, dove?», cioè «ma no, figurati». È la stessa parola che usi per chiedere «dove», qui raddoppiata.</p>
<p>Oggi, soprattutto tra i giovani, va benissimo anche un semplice [[谢谢]]. Ma se rispondi [[哪里，哪里！]] a chi loda il tuo cinese, farai un figurone.</p>`,
    },
  },

  {
    n: 17,
    zh: "桌子 上 有 一 本 书",
    it: "Sul tavolo c'è un libro",
    sub: "Cose di casa, animali, sopra, sotto e dentro",
    goals: ["Dire che cosa c'è in un posto", "Dire dove si trova una cosa con 上, 下, 里", "Usare i classificatori 本 e 只, e il pronome 它"],
    dialoghi: [
      {
        titolo: "La stanza di Marco",
        scena: "Xiaoxue vede per la prima volta l'appartamento di Marco.",
        righe: [
          ["小雪", "马可，这 是 你 的 房间 吗？真 大！", "Marco, questa è la tua stanza? Che grande!"],
          ["马可", "是。房间 里 有 一 个 桌子、两 个 椅子，还 有 一 个 电视。", "Sì. Dentro ci sono un tavolo, due sedie e anche una televisione."],
          ["小雪", "桌子 上 有 很 多 书！都 是 汉语 书 吗？", "Sul tavolo ci sono un sacco di libri! Sono tutti di cinese?"],
          ["马可", "有 三 本 汉语 书，五 本 意大利语 书。", "Tre sono di cinese, cinque in italiano."],
          ["小雪", "你 的 手机 在 哪儿？", "Dov'è il tuo cellulare?"],
          ["马可", "在 电脑 上 吧……不 在！在 椅子 下！", "Sul computer, credo… No! È sotto la sedia!"],
        ],
      },
      {
        titolo: "Cani e gatti",
        scena: "Anna adora gli animali.",
        righe: [
          ["安娜", "小雪，你 家 有 狗 吗？", "Xiaoxue, a casa tua c'è un cane?"],
          ["小雪", "没有 狗，有 两 只 猫。", "Cani no: ci sono due gatti."],
          ["安娜", "它们 叫 什么 名字？", "Come si chiamano?"],
          ["小雪", "大 的 叫 “包子”，小 的 叫 “饺子”。", "Quello grande si chiama «Baozi», quello piccolo «Jiaozi»."],
          ["安娜", "名字 真 好！它们 现在 在 哪儿？", "Che bei nomi! Adesso dove sono?"],
          ["小雪", "“包子” 在 我 的 房间 里，“饺子” 在 桌子 下。它 很 喜欢 在 桌子 下 睡觉。", "«Baozi» è in camera mia, «Jiaozi» sotto il tavolo: adora dormire lì sotto."],
          ["安娜", "我 家 有 一 只 小 狗，它 三 岁。", "A casa mia c'è un cagnolino: ha tre anni."],
        ],
      },
    ],
    grammatica: [
      {
        t: "Nome + 上, 下, 里: le preposizioni vanno dopo",
        h: `<div class="schema">cosa + 上 / 下 / 里</div>
<p>«Sul tavolo» in cinese è «tavolo-sopra»: la parola di posizione segue il nome invece di precederlo. [[上]] è sopra, [[下]] è sotto, [[里]] è dentro.</p>
<p>Conosci già [[上]] e [[下]] da [[上班]] e [[下课]]: l'idea di salire e scendere è la stessa.</p>`,
        es: [["桌子 上", "sul tavolo"], ["椅子 下", "sotto la sedia"], ["房间 里", "nella stanza"], ["书 里", "nel libro"]],
      },
      {
        t: "在 oppure 有? Dipende da che cosa sai già",
        h: `<p>Due costruzioni per dire dove stanno le cose, con due funzioni diverse.</p>
<table class="mini"><tr><th>La cosa è nota: dove sta?</th><th>Il posto è noto: che cosa c'è?</th></tr>
<tr><td>cosa + [[在]] + luogo</td><td>luogo + [[有]] + cosa</td></tr>
<tr><td>[[书 在 桌子 上]]</td><td>[[桌子 上 有 一 本 书]]</td></tr>
<tr><td>il libro è sul tavolo</td><td>sul tavolo c'è un libro</td></tr></table>
<p>La seconda è il nostro «c'è, ci sono»: il luogo apre la frase, senza [[在]] davanti. Per dire che non c'è niente: [[没有]].</p>`,
        es: [["电脑 在 桌子 上。", "Il computer è sul tavolo."], ["猫 在 椅子 下。", "Il gatto è sotto la sedia."], ["房间 里 有 两 个 人。", "Nella stanza ci sono due persone."], ["我 家 没有 电视。", "A casa mia non c'è la televisione."]],
      },
      {
        t: "本 e 只, e il punto sui classificatori",
        h: `<p>[[本]] conta i libri e tutto ciò che è rilegato. [[只]] conta gli animali. Ecco quelli incontrati fin qui:</p>
<table class="mini"><tr><td>[[个]]</td><td>persone, e quasi tutto il resto</td></tr><tr><td>[[口]]</td><td>membri della famiglia</td></tr><tr><td>[[家]]</td><td>aziende, negozi, ristoranti</td></tr><tr><td>[[杯]]</td><td>bevande</td></tr><tr><td>[[件]]</td><td>vestiti</td></tr><tr><td>[[本]]</td><td>libri</td></tr><tr><td>[[只]]</td><td>animali</td></tr></table>
<p>Se non ricordi quello giusto, usa [[个]]: non è elegante, ma ti capiscono tutti.</p>`,
        es: [["三 本 书", "tre libri"], ["一 只 猫", "un gatto"], ["两 只 狗", "due cani"], ["这 本 书 很 好。", "Questo libro è molto bello."]],
      },
      {
        t: "它, e 很多",
        h: `<p>[[它]] è il pronome per cose e animali, [[它们]] il plurale. Si pronuncia <i class="py">tā</i>, esattamente come [[他]] e [[她]]: a voce i tre pronomi sono identici, li distingue solo la scrittura.</p>
<p>«Molti» davanti a un nome è [[很 多]]: [[很 多 书]], [[很 多 人]]. Da solo, [[多]] non basta.</p>`,
        es: [["我 有 一 只 狗，它 很 小。", "Ho un cane, è piccolo."], ["它们 都 是 我 的。", "Sono tutti miei."], ["我 有 很 多 书。", "Ho molti libri."], ["超市 里 有 很 多 人。", "Al supermercato c'è molta gente."]],
      },
    ],
    frasi: [
      ["桌子 上 有 一 本 书。", "Sul tavolo c'è un libro."],
      ["我 的 手机 在 哪儿？", "Dov'è il mio cellulare?"],
      ["房间 里 有 两 个 椅子。", "Nella stanza ci sono due sedie."],
      ["我 家 有 一 只 猫 和 一 只 狗。", "A casa mia ci sono un gatto e un cane."],
      ["猫 在 椅子 下 睡觉。", "Il gatto dorme sotto la sedia."],
      ["电脑 在 桌子 上。", "Il computer è sul tavolo."],
      ["我 想 买 一 本 汉语 书。", "Vorrei comprare un libro di cinese."],
      ["它们 都 很 小。", "Sono tutti piccoli."],
    ],
    cloze: [
      ["桌子 [上] 有 一 个 电脑。", "Sul tavolo c'è un computer.", ["的", "是", "很"]],
      ["我 有 三 [本] 书。", "Ho tre libri.", ["只", "件", "杯"]],
      ["她 家 有 两 [只] 猫。", "A casa sua ci sono due gatti.", ["本", "件", "口"]],
      ["手机 [在] 桌子 上。", "Il cellulare è sul tavolo.", ["有", "里", "的"]],
      ["房间 [里] 有 一 个 电视。", "Nella stanza c'è una televisione.", ["在", "是", "和"]],
      ["这 是 我 的 狗，[它] 三 岁。", "Questo è il mio cane, ha tre anni.", ["他们", "你们", "这些"]],
    ],
    nota: {
      t: "Tre pronomi, un suono solo",
      h: `<p>Fino a un secolo fa esisteva un unico pronome di terza persona, [[他]], buono per tutti. Il carattere [[她]], con la donna [[女]] al posto della persona, è entrato nell'uso intorno agli anni Venti del Novecento, quando gli scrittori cinesi cominciarono a tradurre le lingue europee e sentirono il bisogno di un «lei». [[它]] per cose e animali si è fissato nello stesso periodo.</p>
<p>La pronuncia però non è mai cambiata: <i class="py">tā</i> per tutti e tre. Quando un cinese parla italiano e confonde «lui» e «lei», adesso sai perché.</p>`,
    },
  },

  {
    n: 18,
    zh: "书店 在 哪儿？",
    it: "Dov'è la libreria?",
    sub: "Chiedere la strada, davanti e dietro, qui e là",
    goals: ["Chiedere e dire dove si trova un posto", "Usare davanti, dietro, dentro, fuori", "Dire «non so dove…» con 知道"],
    dialoghi: [
      {
        titolo: "Scusi, c'è una libreria?",
        scena: "Anna si è persa in un quartiere che non conosce.",
        righe: [
          ["安娜", "请问，这儿 有 书店 吗？", "Scusi, c'è una libreria da queste parti?"],
          ["Passante", "有，电影院 后边 有 一 家 书店。", "Sì, dietro il cinema c'è una libreria."],
          ["安娜", "电影院 在 哪儿？", "E il cinema dov'è?"],
          ["Passante", "在 那边，学校 的 前边。", "Laggiù, davanti alla scuola."],
          ["安娜", "我 不 知道 学校 在 哪儿……", "Non so dov'è la scuola…"],
          ["Passante", "没关系，我 也 去 那边。你 和 我 去 吧！", "Non importa, vado anch'io da quella parte. Venga con me!"],
          ["安娜", "太 好 了，谢谢 您！", "Fantastico, grazie!"],
        ],
      },
      {
        titolo: "Dove sei?",
        scena: "Marco e Xiaoxue si cercano al cinema, a colpi di messaggi vocali.",
        righe: [
          ["马可", "小雪，我 在 电影院 前边。你 在 哪里？", "Xiaoxue, sono davanti al cinema. Tu dove sei?"],
          ["小雪", "我 在 电影院 里边。你 来 这儿 吧！", "Sono dentro. Vieni qui!"],
          ["马可", "里边 人 很 多，我 不 知道 你 在 哪儿。", "Dentro c'è tanta gente, non so dove sei."],
          ["小雪", "我 在 一 家 小 店 的 前边，这 家 店 卖 水 和 咖啡。", "Sono davanti a un negozietto che vende acqua e caffè."],
          ["马可", "我 知道 了！你 在 那儿，我 去 找 你。", "Ho capito! Resta lì, vengo a cercarti."],
        ],
      },
    ],
    grammatica: [
      {
        t: "前边, 后边, 里边, 外边",
        h: `<p>Alle posizioni della lezione scorsa si aggiungono [[前]] (davanti), [[后]] (dietro) e [[外]] (fuori). Con il suffisso [[边]], «lato», diventano parole autonome, che possono stare anche da sole.</p>
<table class="mini"><tr><td>[[前边]]</td><td>davanti</td><td>[[后边]]</td><td>dietro</td></tr><tr><td>[[里边]]</td><td>dentro</td><td>[[外边]]</td><td>fuori</td></tr><tr><td>[[上边]]</td><td>sopra</td><td>[[下边]]</td><td>sotto</td></tr></table>
<p>Dopo un nome vanno bene tutte e due le forme: [[学校 前]] o [[学校 前边]], con o senza [[的]] in mezzo.</p>`,
        es: [["书店 在 电影院 后边。", "La libreria è dietro il cinema."], ["外边 有 很 多 人。", "Fuori c'è molta gente."], ["我 在 学校 前边。", "Sono davanti alla scuola."], ["猫 在 椅子 下边，书 在 桌子 上边。", "Il gatto è sotto la sedia, il libro sopra il tavolo."], ["学校 前 有 一 家 店。", "Davanti alla scuola c'è un negozio."], ["我 家 后 有 一 个 小 超市。", "Dietro casa mia c'è un piccolo supermercato."], ["学校 外 有 一 家 小 店。", "Fuori dalla scuola c'è un negozietto."]],
      },
      {
        t: "Luogo + 是: lì c'è proprio…",
        h: `<p>Oltre a [[有]], dopo un luogo può venire [[是]]. La differenza è sottile: [[有]] dice che lì esiste qualcosa, tra le altre cose; [[是]] dice che quello spazio è occupato da una cosa precisa.</p>`,
        es: [["学校 前边 是 一 家 书店。", "Davanti alla scuola c'è una libreria."], ["我 家 后边 是 超市。", "Dietro casa mia c'è il supermercato."], ["电影院 里边 有 一 家 小 店。", "Dentro il cinema c'è un negozietto."]],
      },
      {
        t: "这儿, 那儿 e compagnia",
        h: `<p>«Qui» e «là» seguono lo stesso schema di «dove». [[这儿]], [[那儿]], [[哪儿]] sono le forme del nord; [[这里]], [[那里]], [[哪里]] quelle del sud e dello scritto. [[这边]] e [[那边]] indicano una direzione: «da questa parte», «da quella parte».</p>
<p>Un uso da ricordare: persona + [[这儿]] o [[那儿]] vuol dire «da qualcuno». [[你 来 我 这儿 吧]]: «vieni da me».</p>`,
        es: [["你 来 这儿 吧。", "Vieni qui."], ["那里 有 一 家 电影院。", "Là c'è un cinema."], ["书店 在 那边。", "La libreria è da quella parte."], ["这里 没有 超市。", "Qui non ci sono supermercati."], ["学校 的 两 边 都 有 商店。", "Su entrambi i lati della scuola ci sono negozi."]],
      },
      {
        t: "知道, e la domanda dentro la frase",
        h: `<p>[[知道]] è «sapere» un fatto. Dopo [[知道]] puoi attaccare una domanda intera così com'è, senza cambiare l'ordine: [[我 不 知道 他 在 哪儿]].</p>
<p>Attenzione a non confonderlo con gli altri due «sapere-conoscere»: [[认识]] è conoscere una persona, [[会]] è saper fare.</p>`,
        es: [["你 知道 书店 在 哪儿 吗？", "Sai dov'è la libreria?"], ["我 不 知道 他 是 谁。", "Non so chi è."], ["我 认识 他，不 知道 他 的 名字。", "Lo conosco di vista, ma non so come si chiama."]],
      },
      {
        t: "找: cercare",
        h: `<p>[[找]] è «cercare». [[去 找]] più una persona è «andare da qualcuno». Al telefono o alla porta, [[您 找 谁？]] è «chi cerca?».</p>`,
        es: [["你 找 什么？", "Che cosa cerchi?"], ["我 找 我 的 手机。", "Cerco il mio cellulare."], ["请问，您 找 谁？", "Scusi, chi cerca?"]],
      },
    ],
    frasi: [
      ["请问，书店 在 哪儿？", "Scusi, dov'è la libreria?"],
      ["电影院 在 学校 后边。", "Il cinema è dietro la scuola."],
      ["我 不 知道 他 在 哪儿。", "Non so dov'è lui."],
      ["你 来 这儿 吧！", "Vieni qui!"],
      ["学校 前边 有 一 家 书店。", "Davanti alla scuola c'è una libreria."],
      ["外边 有 很 多 人。", "Fuori c'è molta gente."],
      ["你 找 什么？", "Che cosa cerchi?"],
      ["超市 在 那边，不 在 这边。", "Il supermercato è da quella parte, non da questa."],
    ],
    cloze: [
      ["请问，电影院 在 [哪儿]？", "Scusi, dov'è il cinema?", ["这儿", "那儿", "什么"]],
      ["我 不 [知道] 书店 在 哪儿。", "Non so dov'è la libreria.", ["认识", "学习", "喜欢"]],
      ["书店 在 学校 [前边]。", "La libreria è davanti alla scuola.", ["后边", "里边", "外边"]],
      ["我 [找] 我 的 手机，你 知道 它 在 哪儿 吗？", "Cerco il mio cellulare, sai dov'è?", ["卖", "穿", "喝"]],
      ["你 来 [这儿] 吧！", "Vieni qui!", ["哪儿", "那些", "这些"]],
      ["学校 后边 [是] 一 家 超市。", "Dietro la scuola c'è un supermercato.", ["在", "的", "很"]],
    ],
    nota: {
      t: "A Pechino si gira con la bussola",
      h: `<p>Pechino è costruita come una scacchiera orientata sui punti cardinali, e i pechinesi danno le indicazioni così: non «a destra», ma «verso est». Preparati a sentire [[东{dōng}]] est, [[南{nán}]] sud, [[西{xī}]] ovest, [[北{běi}]] nord. Li hai già incontrati: [[北京]] è «la capitale del nord», [[东西]] è «est-ovest».</p>
<p>Anche gli indirizzi vanno dal grande al piccolo, come le date: prima il paese, poi la città, il quartiere, la via, e solo alla fine il numero civico e il nome.</p>`,
    },
  },
];
