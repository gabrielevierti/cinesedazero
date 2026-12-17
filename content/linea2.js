// Linea 2 · Vita quotidiana (lezioni 7–12)
module.exports = [
  {
    n: 7,
    zh: "我 会 说 一点儿 汉语",
    it: "Parlo un po' di cinese",
    sub: "Lingue, studio, saper fare",
    goals: ["Dire che lingue parli e che cosa sai fare", "Chiedere come si legge, si scrive, si dice", "Usare 会, 一点儿 e 怎么"],
    dialoghi: [
      {
        titolo: "Parli cinese?",
        scena: "A una festa, Gao Ming attacca discorso con Anna.",
        righe: [
          ["高明", "你好！你 会 说 汉语 吗？", "Ciao! Sai parlare cinese?"],
          ["安娜", "我 会 说 一点儿。", "Lo parlo un po'."],
          ["高明", "你 的 汉语 很 好！你 也 会 写 汉字 吗？", "Il tuo cinese è ottimo! Sai anche scrivere i caratteri?"],
          ["安娜", "我 会 读 一点儿，不 会 写。", "So leggere un po', scrivere no."],
          ["高明", "你 的 老师 是 谁？", "Chi è la tua insegnante?"],
          ["安娜", "王 老师。她 很 好！", "La professoressa Wang. È bravissima!"],
        ],
      },
      {
        titolo: "Come si legge?",
        scena: "Marco e Xiaoxue studiano insieme.",
        righe: [
          ["马可", "小雪，这个 字 怎么 读？", "Xiaoxue, come si legge questo carattere?"],
          ["小雪", "这个 字 读 “家”，“我 家” 的 “家”。", "Si legge «jiā», come in «casa mia»."],
          ["马可", "那个 字 呢？", "E quello?"],
          ["小雪", "那 是 “学”，“学习” 的 “学”。你 会 写 吗？", "Quello è «xué» di «studiare». Lo sai scrivere?"],
          ["马可", "不 会。我 会 说 一点儿 中文，不 会 写 汉字。", "No. So parlare un po' di cinese, ma non so scrivere i caratteri."],
          ["小雪", "没关系，我 是 你 的 老师！", "Non fa niente: la tua insegnante sono io!"],
        ],
      },
    ],
    grammatica: [
      {
        t: "会: saper fare",
        h: `<div class="schema">soggetto + 会 + verbo</div>
<p>[[会]] è il «sapere» delle cose imparate: parlare una lingua, scrivere, più avanti guidare e cucinare. Si mette davanti al verbo, che resta com'è.</p>
<p>La negazione è [[不 会]] (attento: <i class="py">bú huì</i>, perché [[会]] è un quarto tono). La domanda si fa con [[吗]] oppure con [[会 不{bu} 会]].</p>`,
        es: [["我 会 说 汉语。", "So parlare cinese."], ["他 不 会 写 汉字。", "Lui non sa scrivere i caratteri."], ["你 会 不{bu} 会 说 意大利语？", "Sai parlare italiano?"]],
      },
      {
        t: "一点儿: un po'",
        h: `<div class="schema">verbo + 一点儿 (+ nome)</div>
<p>[[一点儿]] va <b>dopo</b> il verbo: [[会 说 一点儿 汉语]]. Per rispondere puoi fermarti lì: [[会 一点儿]].</p>
<p>Quella r finale è il suono tipico di Pechino: la lingua si arriccia all'indietro mentre finisci la sillaba.</p>`,
        es: [["我 会 说 一点儿 汉语。", "So parlare un po' di cinese."], ["她 会 写 一点儿 汉字。", "Sa scrivere qualche carattere."]],
      },
      {
        t: "怎么 + verbo: come si fa?",
        h: `<div class="schema">怎么 + verbo</div>
<p>[[怎么]] chiede il modo. Con tre verbi copri quasi tutte le domande da studente: [[怎么 读]] (come si legge), [[怎么 写]] (come si scrive), [[怎么 说]] (come si dice).</p>`,
        es: [["这个 字 怎么 读？", "Come si legge questo carattere?"], ["你 的 名字 怎么 写？", "Come si scrive il tuo nome?"], ["“朋友” 意大利语 怎么 说？", "Come si dice «péngyou» in italiano?"]],
      },
      {
        t: "汉语 o 中文? 学 o 学习?",
        h: `<p>[[汉语]] è «la lingua degli Han», l'etnia maggioritaria; [[中文]] è «la lingua della Cina». Nella vita di tutti i giorni sono intercambiabili. [[汉字]] sono i caratteri, [[字]] è il singolo carattere.</p>
<p>[[学]] e [[学习]] vogliono dire entrambi «studiare». [[学]] vuole quasi sempre un oggetto ([[学 汉语]]); [[学习]] è un po' più formale e può stare anche da solo.</p>`,
        es: [["我 学 汉语。", "Studio cinese."], ["我们 都 学习 中文。", "Studiamo tutti cinese."], ["我 听，你 说。", "Io ascolto, tu parli."]],
      },
    ],
    frasi: [
      ["你 会 说 汉语 吗？", "Sai parlare cinese?"],
      ["我 会 说 一点儿 汉语。", "So parlare un po' di cinese."],
      ["这个 字 怎么 读？", "Come si legge questo carattere?"],
      ["她 不 会 写 汉字。", "Lei non sa scrivere i caratteri."],
      ["我 的 朋友 都 学习 中文。", "I miei amici studiano tutti cinese."],
      ["你 的 名字 怎么 写？", "Come si scrive il tuo nome?"],
      ["我 听，你 说。", "Io ascolto, tu parli."],
    ],
    cloze: [
      ["我 [会] 说 汉语。", "So parlare cinese.", ["是", "有", "的"]],
      ["这个 字 [怎么] 读？", "Come si legge questo carattere?", ["什么", "谁", "哪"]],
      ["她 会 说 [一点儿] 中文。", "Parla un po' di cinese.", ["很", "都", "也"]],
      ["他 不 会 [写] 汉字。", "Non sa scrivere i caratteri.", ["说", "听", "叫"]],
      ["我们 [学习] 汉语。", "Studiamo cinese.", ["高兴", "名字", "朋友"]],
      ["你 [听]，这 是 汉语 吗？", "Ascolta: questo è cinese?", ["写", "叫", "有"]],
    ],
    nota: {
      t: "Quale cinese stai imparando",
      h: `<p>Quello di questo corso è il [[普通话{pǔtōnghuà}]], la «lingua comune»: il mandarino standard, basato sulla pronuncia di Pechino, insegnato a scuola e usato in tv in tutta la Cina. Accanto vivono decine di altre parlate, spesso incomprensibili tra loro: il cantonese di Hong Kong, lo shanghainese, l'hokkien.</p>
<p>La scrittura invece è una sola. Un pechinese e un cantonese che non si capiscono a voce leggono lo stesso giornale: è uno dei motivi per cui i caratteri non sono mai stati sostituiti da un alfabeto.</p>`,
    },
  },

  {
    n: 8,
    zh: "你 在 哪儿 工作？",
    it: "Dove lavori?",
    sub: "Lavoro, scuola, dove si trova qualcuno",
    goals: ["Dire che lavoro fai e dove", "Parlare di scuola e università", "Mettere il luogo al posto giusto con 在"],
    dialoghi: [
      {
        titolo: "Che lavoro fai?",
        scena: "Marco e Xiaoxue fanno due passi dopo la lezione.",
        righe: [
          ["小雪", "马可，你 做 什么 工作？", "Marco, che lavoro fai?"],
          ["马可", "我 在 一 家 意大利 公司 工作。你 呢？", "Lavoro in un'azienda italiana. E tu?"],
          ["小雪", "我 不 工作，我 是 大学生。", "Io non lavoro, sono una studentessa universitaria."],
          ["马可", "你 在 哪儿 学习？", "Dove studi?"],
          ["小雪", "我 在 北京 大学 学习。", "Studio all'Università di Pechino."],
          ["马可", "你 爸爸 妈妈 也 在 北京 吗？", "Anche i tuoi genitori sono a Pechino?"],
          ["小雪", "不 在，他们 在 上海。我 爸爸 是 医生，在 医院 工作；我 妈妈 是 小学 老师。", "No, sono a Shanghai. Mio papà è medico e lavora in ospedale; mia mamma è maestra elementare."],
        ],
      },
      {
        titolo: "E i tuoi fratelli?",
        scena: "La conversazione continua.",
        righe: [
          ["马可", "你 弟弟 妹妹 呢？他们 也 是 大学生 吗？", "E i tuoi fratelli? Anche loro vanno all'università?"],
          ["小雪", "不 是。两 个 弟弟 是 中学生，妹妹 是 小学生。", "No. I due fratelli vanno alle medie, la sorellina alle elementari."],
          ["马可", "他们 的 学校 在 哪里？", "Dov'è la loro scuola?"],
          ["小雪", "都 在 上海。", "Sono tutte a Shanghai."],
        ],
      },
    ],
    grammatica: [
      {
        t: "在: trovarsi in un posto",
        h: `<div class="schema">soggetto + 在 + luogo</div>
<p>Per dire dove si trova qualcuno o qualcosa non si usa [[是]] ma [[在]], che da solo vuol dire «essere a, trovarsi a». La negazione è [[不 在]], che vale anche «non c'è».</p>`,
        es: [["我 在 米兰。", "Sono a Milano."], ["老师 不 在 学校。", "L'insegnante non è a scuola."], ["你 的 公司 在 哪儿？", "Dov'è la tua azienda?"]],
      },
      {
        t: "Il luogo viene prima del verbo",
        h: `<div class="schema">soggetto + 在 + luogo + verbo</div>
<p>Questa è la regola d'ordine più importante della lezione. In italiano «lavoro <b>a Milano</b>», in cinese «io <b>a Milano</b> lavoro»: prima si dice dove, poi che cosa si fa.</p>
<p class="occhio">Sbagliato: 我工作在米兰. Giusto: [[我 在 米兰 工作]].</p>`,
        es: [["我 在 公司 工作。", "Lavoro in azienda."], ["她 在 大学 学习 汉语。", "Studia cinese all'università."], ["你 在 哪儿 工作？", "Dove lavori?"]],
      },
      {
        t: "Dire che lavoro si fa",
        h: `<p>La domanda è [[你 做 什么 工作？]], «tu fai che lavoro?». Si risponde con [[是]] più la professione, senza articolo, oppure dicendo dove si lavora.</p>
<p>[[家]], che conosci come «casa», fa anche da classificatore per aziende, negozi e ristoranti: [[一 家 公司]].</p>`,
        es: [["你 做 什么 工作？", "Che lavoro fai?"], ["我 是 医生。", "Sono medico."], ["他 在 一 家 中国 公司 工作。", "Lavora in un'azienda cinese."]],
      },
      {
        t: "哪儿 e 哪里; 大, 中, 小",
        h: `<p>[[哪儿]] e [[哪里]] vogliono dire tutti e due «dove». Il primo è tipico del nord e di Pechino, il secondo del sud e della lingua scritta. Usa quello che preferisci.</p>
<p>La scuola si costruisce con tre aggettivi: [[小学]] (piccola scuola, le elementari), [[中学]] (scuola di mezzo, medie e superiori), [[大学]] (grande scuola, l'università). Aggiungi [[生{shēng}]] e hai lo studente: [[小学生]], [[中学生]], [[大学生]].</p>`,
        es: [["我 妹妹 是 小学生。", "Mia sorella minore fa le elementari."], ["他 是 大学 老师。", "È professore universitario."], ["你们 的 学校 在 哪里？", "Dov'è la vostra scuola?"]],
      },
    ],
    frasi: [
      ["你 做 什么 工作？", "Che lavoro fai?"],
      ["我 在 医院 工作。", "Lavoro in ospedale."],
      ["你 在 哪儿 学习 汉语？", "Dove studi cinese?"],
      ["她 妈妈 是 中学 老师。", "Sua mamma è insegnante alle medie."],
      ["我 哥哥 在 一 家 公司 工作。", "Mio fratello maggiore lavora in un'azienda."],
      ["他们 的 学校 在 哪里？", "Dov'è la loro scuola?"],
      ["王 医生 不 在 医院。", "Il dottor Wang non è in ospedale."],
    ],
    cloze: [
      ["我 [在] 北京 工作。", "Lavoro a Pechino.", ["是", "有", "做"]],
      ["你 做 什么 [工作]？", "Che lavoro fai?", ["公司", "学校", "医院"]],
      ["你 在 [哪儿] 学习？", "Dove studi?", ["什么", "谁", "哪"]],
      ["我 爸爸 是 [医生]。", "Mio papà è medico.", ["医院", "公司", "大学"]],
      ["他 在 一 [家] 公司 工作。", "Lavora in un'azienda.", ["口", "岁", "们"]],
      ["妹妹 八 岁，她 是 [小学生]。", "Mia sorella ha otto anni, fa le elementari.", ["大学生", "医生", "老师"]],
    ],
    nota: {
      t: "La scuola in Cina",
      h: `<p>Sei anni di [[小学]], poi sei di [[中学]], divisi in tre di medie e tre di superiori. In fondo c'è il [[高考{gāokǎo}]], l'esame nazionale di ammissione all'università: due o tre giorni di prove che decidono in quale ateneo si entra. Nei giorni dell'esame le città deviano il traffico intorno alle scuole per non disturbare i candidati.</p>
<p>[[北京 大学]], dove studia Xiaoxue, è una delle università più prestigiose del paese.</p>`,
    },
  },

  {
    n: 9,
    zh: "今天 几 月 几 号？",
    it: "Che giorno è oggi?",
    sub: "Date, giorni della settimana, andare e venire",
    goals: ["Dire la data e il giorno della settimana", "Usare 去 e 来", "Mettere il tempo al posto giusto nella frase"],
    dialoghi: [
      {
        titolo: "Quanti ne abbiamo?",
        scena: "In ufficio, Anna guarda l'agenda.",
        righe: [
          ["安娜", "马可，今天 几 月 几 号？", "Marco, quanti ne abbiamo oggi?"],
          ["马可", "今天 十二 月 十六 号。", "Oggi è il 16 dicembre."],
          ["安娜", "今天 星期 几？", "Che giorno della settimana è?"],
          ["马可", "今天 星期+三。", "Oggi è mercoledì."],
          ["安娜", "明天 星期+四，我 去 上海。", "Domani è giovedì: vado a Shanghai."],
          ["马可", "你 去 上海 做 什么？", "Che cosa vai a fare a Shanghai?"],
          ["安娜", "我 去 上海 工作。星期天 我 在 北京。", "Ci vado per lavoro. Domenica sono a Pechino."],
        ],
      },
      {
        titolo: "Quando arriva tua sorella?",
        scena: "Gao Ming sa che la sorella di Marco verrà in Cina.",
        righe: [
          ["高明", "马可，你 姐姐 几 月 来 中国？", "Marco, in che mese viene in Cina tua sorella?"],
          ["马可", "她 一 月 来，一 月 十 号。", "Viene a gennaio, il 10 gennaio."],
          ["高明", "一 月 十 号 是 星期 几？", "Che giorno è il 10 gennaio?"],
          ["马可", "是 星期日。", "È domenica."],
          ["高明", "很 好！星期日 我 不 工作，我 和 你 去！", "Benissimo! Di domenica non lavoro: vengo con te!"],
        ],
      },
    ],
    grammatica: [
      {
        t: "La data: dal grande al piccolo",
        h: `<div class="schema">anno 年 + mese 月 + giorno 号 + 星期…</div>
<p>In italiano diciamo «mercoledì 16 dicembre 2026», dal piccolo al grande. Il cinese fa il contrario: prima l'anno, poi il mese, poi il giorno, alla fine il giorno della settimana.</p>
<p>I mesi non hanno nomi: sono numerati. Gennaio è [[一 月]], dicembre [[十二 月]]. L'anno si legge cifra per cifra, seguito da [[年]]. Per il giorno si usa [[号]] parlando e [[日]] scrivendo.</p>`,
        es: [["今天 十二 月 十六 号。", "Oggi è il 16 dicembre."], ["今年 是 二〇二六 年。", "Quest'anno è il 2026."], ["明天 是 一 月 一 日。", "Domani è il primo gennaio."], ["一 年 有 十二 个 月。", "Un anno ha dodici mesi."]],
      },
      {
        t: "I giorni della settimana sono numerati",
        h: `<p>Anche qui niente nomi: [[星期]] («settimana») più un numero da uno a sei. Lunedì è [[星期+一]], sabato [[星期+六]]. Solo la domenica fa eccezione: [[星期日]] nello scritto, [[星期天]] nel parlato.</p>
<p>Come per l'età, [[是]] si può omettere: [[今天 星期+三]]. Nella negazione torna: [[今天 不 是 星期天]].</p>`,
        es: [["今天 星期+五。", "Oggi è venerdì."], ["昨天 是 星期+四。", "Ieri era giovedì."], ["明天 星期 几？", "Che giorno è domani?"], ["今天 不 是 星期天。", "Oggi non è domenica."]],
      },
      {
        t: "Il tempo viene prima del verbo",
        h: `<div class="schema">soggetto + quando + verbo</div>
<p>Come il luogo, anche il momento va <b>prima</b> del verbo. Può stare subito dopo il soggetto oppure in testa alla frase, mai alla fine.</p>
<p class="occhio">Sbagliato: 我去上海明天. Giusto: [[我 明天 去 上海]] oppure [[明天 我 去 上海]].</p>`,
        es: [["我 明天 去 上海。", "Domani vado a Shanghai."], ["星期+六 我们 不 工作。", "Il sabato non lavoriamo."], ["她 几 号 来？", "Che giorno viene?"]],
      },
      {
        t: "去 e 来, e andare a fare qualcosa",
        h: `<div class="schema">去 / 来 + luogo + verbo</div>
<p>[[去]] è andare (allontanarsi da chi parla), [[来]] è venire (avvicinarsi). Il luogo segue subito, senza preposizione: [[去 上海]].</p>
<p>Per dire «vado a Shanghai <b>a lavorare</b>» basta mettere il secondo verbo in coda: [[去 上海 工作]]. Niente «a», niente «per».</p>`,
        es: [["我 去 学校。", "Vado a scuola."], ["她 来 中国 学习 汉语。", "Viene in Cina a studiare cinese."], ["你 去 哪儿？", "Dove vai?"]],
      },
    ],
    frasi: [
      ["今天 几 月 几 号？", "Quanti ne abbiamo oggi?"],
      ["明天 是 星期+五。", "Domani è venerdì."],
      ["我 星期+一 去 北京。", "Lunedì vado a Pechino."],
      ["她 几 号 来 意大利？", "Che giorno viene in Italia?"],
      ["昨天 是 十 月 三 号。", "Ieri era il 3 ottobre."],
      ["星期天 我们 不 工作。", "La domenica non lavoriamo."],
      ["我 明天 去 医院。", "Domani vado in ospedale."],
      ["你 去 中国 做 什么？", "Che cosa vai a fare in Cina?"],
    ],
    cloze: [
      ["今天 星期 [几]？", "Che giorno della settimana è oggi?", ["什么", "哪", "谁"]],
      ["今天 十二 月 十六 [号]。", "Oggi è il 16 dicembre.", ["年", "岁", "个"]],
      ["我 明天 [去] 上海。", "Domani vado a Shanghai.", ["是", "叫", "有"]],
      ["[昨天] 是 星期+二，今天 是 星期+三。", "Ieri era martedì, oggi è mercoledì.", ["明天", "今年", "星期"]],
      ["她 [来] 中国 学习 汉语。", "Viene in Cina a studiare cinese.", ["叫", "的", "号"]],
      ["一 [年] 有 十二 个 月。", "Un anno ha dodici mesi.", ["月", "号", "日"]],
    ],
    nota: {
      t: "Il verbo non ha tempi",
      h: `<p>Forse l'hai già notato: [[去]] vale «vado», «andavo», «andrò». Il verbo cinese non cambia mai forma. A dire <i>quando</i> ci pensano le parole di tempo: [[昨天]], [[今天]], [[明天]].</p>
<p>[[昨天 我 在 北京]] è «ieri ero a Pechino»; [[明天 我 在 北京]] è «domani sarò a Pechino». Stessa frase, cambia una parola. Per chi viene dall'italiano, con i suoi tempi e modi, è una liberazione.</p>`,
    },
  },

  {
    n: 10,
    zh: "现在 几 点？",
    it: "Che ore sono?",
    sub: "L'ora, le parti della giornata, darsi appuntamento",
    goals: ["Dire e chiedere l'ora", "Distinguere mattina, pomeriggio e sera", "Chiedere «quando» e «hai tempo?»"],
    dialoghi: [
      {
        titolo: "Che ore sono?",
        scena: "Mattina. Marco è in ritardo.",
        righe: [
          ["马可", "小雪，现在 几 点？", "Xiaoxue, che ore sono?"],
          ["小雪", "现在 八 点 半。", "Sono le otto e mezza."],
          ["马可", "八 点 半？我 九 点 去 公司！", "Le otto e mezza? Alle nove vado in ufficio!"],
          ["小雪", "你 中午 有 时间 吗？", "A mezzogiorno hai tempo?"],
          ["马可", "中午 没有 时间，晚上 有。", "A mezzogiorno no, la sera sì."],
          ["小雪", "好，晚上 七 点，我 去 你 的 公司。", "Bene: stasera alle sette passo dal tuo ufficio."],
        ],
      },
      {
        titolo: "Quando vieni?",
        scena: "Anna invita Gao Ming a casa.",
        righe: [
          ["安娜", "高明，你 什么 时候 来 我 家？", "Gao Ming, quando vieni a casa mia?"],
          ["高明", "明天 下午 两 点，好 吗？", "Domani pomeriggio alle due, va bene?"],
          ["安娜", "两 点 我 不 在 家。三 点 十 分 呢？", "Alle due non sono a casa. E alle tre e dieci?"],
          ["高明", "好。我 三 点 十 分 去。", "Va bene. Vengo alle tre e dieci."],
        ],
      },
    ],
    grammatica: [
      {
        t: "L'ora: 点, 分, 半",
        h: `<div class="schema">numero + 点 (+ numero + 分)</div>
<p>[[点]] segna l'ora, [[分]] i minuti. «E mezza» è [[半]]. Sotto i dieci minuti si inserisce uno zero: le dieci e cinque sono [[十 点 零 五 分]].</p>
<p class="occhio">Le due sono [[两 点]], mai 二点. Ma le dodici restano [[十二 点]].</p>`,
        es: [["现在 九 点。", "Sono le nove."], ["现在 两 点 十五 分。", "Sono le due e un quarto."], ["现在 十 点 零 五 分。", "Sono le dieci e cinque."], ["现在 六 点 半。", "Sono le sei e mezza."]],
      },
      {
        t: "Le parti della giornata",
        h: `<p>Nel parlato non si usano le 24 ore: si dice in che parte della giornata siamo, e quella parola va <b>prima</b> dell'ora. È di nuovo la regola «dal grande al piccolo».</p>
<table class="mini"><tr><td>[[早上]]</td><td>la mattina presto</td></tr><tr><td>[[上午]]</td><td>la mattinata</td></tr><tr><td>[[中午]]</td><td>mezzogiorno</td></tr><tr><td>[[下午]]</td><td>il pomeriggio</td></tr><tr><td>[[晚上]]</td><td>la sera</td></tr></table>
<p>[[白天]] è «di giorno», finché c'è luce.</p>`,
        es: [["早上 七 点", "le sette di mattina"], ["上午 十 点", "le dieci di mattina"], ["下午 四 点 半", "le quattro e mezza del pomeriggio"], ["晚上 九 点", "le nove di sera"]],
      },
      {
        t: "L'ordine completo della frase",
        h: `<div class="schema">chi + quando + dove + che cosa fa</div>
<p>Unendo le regole delle ultime lezioni ottieni lo scheletro di quasi ogni frase cinese: soggetto, tempo, luogo, verbo. In italiano l'ordine è libero; in cinese questo è l'ordine.</p>`,
        es: [["我 早上 八 点 去 学校。", "La mattina alle otto vado a scuola."], ["他 明天 下午 来。", "Viene domani pomeriggio."], ["我们 晚上 在 家。", "La sera siamo a casa."], ["我 白天 工作，晚上 学习 汉语。", "Di giorno lavoro, la sera studio cinese."]],
      },
      {
        t: "什么时候, 有时间, 早 e 晚",
        h: `<p>[[什么 时候]] è «quando», alla lettera «che momento». [[有 时间]] è «avere tempo»; il contrario, come sempre con [[有]], è [[没有 时间]].</p>
<p>[[早]] è «presto» e [[晚]] è «tardi». Da soli fanno anche da saluto: tra colleghi la mattina basta dire [[早！]]</p>`,
        es: [["你 什么 时候 去 中国？", "Quando vai in Cina?"], ["你 明天 有 时间 吗？", "Domani hai tempo?"], ["老师 早！", "Buongiorno, professore!"], ["早上 好！", "Buongiorno!"], ["晚上 好！", "Buonasera!"], ["现在 很 晚。", "Adesso è tardi."]],
      },
    ],
    frasi: [
      ["现在 几 点？", "Che ore sono?"],
      ["现在 下午 三 点 半。", "Sono le tre e mezza del pomeriggio."],
      ["你 什么 时候 来 我 家？", "Quando vieni a casa mia?"],
      ["我 早上 八 点 去 学校。", "La mattina alle otto vado a scuola."],
      ["你 明天 有 时间 吗？", "Domani hai tempo?"],
      ["我们 晚上 九 点 在 家。", "La sera alle nove siamo a casa."],
      ["他 白天 工作，晚上 学习。", "Di giorno lavora, la sera studia."],
    ],
    cloze: [
      ["现在 几 [点]？", "Che ore sono?", ["分", "号", "岁"]],
      ["现在 [两] 点 十 分。", "Sono le due e dieci.", ["二", "半", "零"]],
      ["你 [什么] 时候 去 上海？", "Quando vai a Shanghai?", ["怎么", "哪儿", "谁"]],
      ["我 今天 没有 [时间]。", "Oggi non ho tempo.", ["时候", "现在", "白天"]],
      ["现在 八 点 [半]。", "Sono le otto e mezza.", ["分", "早", "晚"]],
      ["[晚上] 十 点 很 晚。", "Le dieci di sera è tardi.", ["上午", "中午", "下午"]],
    ],
    nota: {
      t: "Sopra e sotto il mezzogiorno",
      h: `<p>[[午{wǔ}]] è il mezzogiorno. [[上{shàng}]] vuol dire «sopra» e [[下{xià}]] «sotto»: così [[上午]] è ciò che sta sopra il mezzogiorno, cioè prima, e [[下午]] ciò che sta sotto, cioè dopo. Il tempo in cinese scorre dall'alto verso il basso, come un testo scritto in colonna. Ritroverai la stessa idea in molte altre parole.</p>
<p>Tutta la Cina, larga quanto gli Stati Uniti, ha un solo fuso orario: quello di Pechino. Nell'estremo ovest il sole può sorgere alle dieci del mattino.</p>`,
    },
  },

  {
    n: 11,
    zh: "我 七 点 起床",
    it: "Mi alzo alle sette",
    sub: "La giornata tipo, quanto dura un'azione",
    goals: ["Raccontare la tua giornata", "Distinguere l'ora (quando) dalla durata (per quanto)", "Usare i verbi fatti di due pezzi come 睡觉 e 上班"],
    dialoghi: [
      {
        titolo: "La giornata di Marco",
        scena: "Xiaoxue non capisce come faccia Marco a fare tutto.",
        righe: [
          ["小雪", "马可，你 早上 几 点 起床？", "Marco, a che ora ti alzi la mattina?"],
          ["马可", "我 六 点 半 起床，八 点 上班。", "Mi alzo alle sei e mezza e alle otto comincio a lavorare."],
          ["小雪", "很 早！你 几 点 下班？", "Presto! A che ora stacchi?"],
          ["马可", "下午 六 点 下班。我 一 天 工作 九 个 小时。", "Alle sei del pomeriggio. Lavoro nove ore al giorno."],
          ["小雪", "你 很 忙！晚上 你 做 什么？", "Sei impegnatissimo! E la sera che fai?"],
          ["马可", "晚上 七 点 我 去 上课，学习 汉语。九 点 下课，十 点 回 家，十一 点 睡觉。", "Alle sette vado a lezione di cinese. Finisco alle nove, alle dieci torno a casa e alle undici vado a dormire."],
          ["小雪", "你 一 天 睡 几 个 小时？", "Quante ore dormi per notte?"],
          ["马可", "七 个 半 小时。", "Sette ore e mezza."],
        ],
      },
      {
        titolo: "E la sorellina?",
        scena: "Marco chiede della famiglia di Xiaoxue.",
        righe: [
          ["马可", "你 妹妹 几 点 上学？", "A che ora va a scuola tua sorella?"],
          ["小雪", "她 七 点 四十 分 上学。她 上午 有 课，下午 也 有 课。", "Alle sette e quaranta. Ha lezione la mattina e anche il pomeriggio."],
          ["马可", "小学生 也 很 忙！", "Anche gli scolari hanno da fare!"],
          ["小雪", "是，她 下午 四 点 半 下课，回 家 学习。", "Sì: finisce alle quattro e mezza, torna a casa e studia."],
        ],
      },
    ],
    grammatica: [
      {
        t: "Quando o per quanto tempo?",
        h: `<p>Il cinese tiene separate due idee che in italiano si confondono facilmente.</p>
<table class="mini"><tr><th>Il momento (quando)</th><th>La durata (per quanto)</th></tr>
<tr><td>[[点]], [[分]]</td><td>[[小时]], [[分钟]]</td></tr>
<tr><td><b>prima</b> del verbo</td><td><b>dopo</b> il verbo</td></tr>
<tr><td>[[我 八 点 上班]]</td><td>[[我 工作 八 个 小时]]</td></tr></table>
<p>[[小时]] vuole il classificatore [[个]]; [[分钟]] e [[天]] no. «E mezza» si infila dopo il classificatore: [[七 个 半 小时]].</p>`,
        es: [["我 一 天 工作 八 个 小时。", "Lavoro otto ore al giorno."], ["她 睡 七 个 半 小时。", "Lei dorme sette ore e mezza."], ["我们 学习 四十 分钟。", "Studiamo per quaranta minuti."], ["他 在 北京 工作 三 天。", "Lavora a Pechino per tre giorni."]],
      },
      {
        t: "Verbi in due pezzi",
        h: `<p>[[睡觉]], [[起床]], [[上班]], [[下班]], [[上课]], [[下课]], [[上学]] sembrano parole uniche, ma sono un verbo con il suo oggetto incollato: [[睡觉]] è «dormire un sonno», [[上课]] «salire in lezione».</p>
<p>Per ora ti basta una conseguenza: l'oggetto ce l'hanno già, quindi non puoi aggiungerne un altro. E se vuoi dire per quanto tempo, usi solo il primo pezzo: [[睡 八 个 小时]].</p>
<p class="occhio">Non 上课汉语, ma [[上 汉语+课]]: la materia va in mezzo.</p>`,
        es: [["我 十一 点 睡觉。", "Vado a dormire alle undici."], ["我 睡 八 个 小时。", "Dormo otto ore."], ["今天 我 不 上班。", "Oggi non lavoro."], ["我们 上 汉语+课。", "Abbiamo lezione di cinese."]],
      },
      {
        t: "上 comincia, 下 finisce; 回 torna",
        h: `<p>Ritrovi l'idea di [[上午]] e [[下午]]: [[上]] è salire, cominciare; [[下]] è scendere, finire. [[上班]] attacchi, [[下班]] stacchi; [[上课]] comincia la lezione, [[下课]] finisce.</p>
<p>[[回]] è «tornare» e, come [[去]] e [[来]], vuole subito il luogo: [[回 家]], [[回 国]], [[回 公司]].</p>`,
        es: [["我 六 点 回 家。", "Alle sei torno a casa."], ["他 明天 回 国。", "Domani torna nel suo paese."], ["你 今天 忙 吗？", "Oggi hai da fare?"], ["我 今天 不 忙。", "Oggi sono libero."]],
      },
    ],
    frasi: [
      ["你 早上 几 点 起床？", "A che ora ti alzi la mattina?"],
      ["我 晚上 十一 点 睡觉。", "La sera vado a dormire alle undici."],
      ["她 一 天 工作 八 个 小时。", "Lei lavora otto ore al giorno."],
      ["我 六 点 下班，七 点 回 家。", "Stacco alle sei e alle sette torno a casa."],
      ["你 今天 有 课 吗？", "Oggi hai lezione?"],
      ["他 星期+六 不 上班。", "Il sabato lui non lavora."],
      ["我 妹妹 七 点 半 上学。", "Mia sorella va a scuola alle sette e mezza."],
      ["我们 上午 上课，下午 不 上课。", "La mattina abbiamo lezione, il pomeriggio no."],
    ],
    cloze: [
      ["我 早上 六 点 [起床]。", "La mattina mi alzo alle sei.", ["睡觉", "下班", "下课"]],
      ["他 一 天 工作 八 个 [小时]。", "Lavora otto ore al giorno.", ["分钟", "点", "天"]],
      ["我 晚上 十 点 [回] 家。", "La sera alle dieci torno a casa.", ["有", "是", "叫"]],
      ["你 今天 [忙] 吗？", "Oggi hai da fare?", ["课", "天", "回"]],
      ["我们 九 点 [上课]，十一 点 下课。", "Cominciamo la lezione alle nove e finiamo alle undici.", ["下班", "睡觉", "起床"]],
      ["我 学习 三十 [分钟] 汉字。", "Studio i caratteri per trenta minuti.", ["点", "号", "岁"]],
    ],
    nota: {
      t: "La pennichella è una cosa seria",
      h: `<p>In Cina il pranzo è presto, verso mezzogiorno, e subito dopo arriva il [[午睡{wǔshuì}]], il sonnellino. A scuola è in orario: i bambini dormono con la testa sul banco. In molti uffici, dopo pranzo, si spengono le luci e i colleghi tirano fuori cuscini e brandine.</p>
<p>La giornata comincia presto: le lezioni alle elementari partono intorno alle otto, e nei parchi alle sei del mattino trovi già gruppi di pensionati che fanno ginnastica.</p>`,
    },
  },

  {
    n: 12,
    zh: "你 喜欢 吃 什么？",
    it: "Che cosa ti piace mangiare?",
    sub: "Cibo, bevande, gusti",
    goals: ["Dire che cosa ti piace e che cosa no", "Nominare cibi e bevande di tutti i giorni", "Costruire parole come 好吃 e 好喝"],
    dialoghi: [
      {
        titolo: "Ravioli o baozi?",
        scena: "Ora di pranzo. Si parla di cibo, naturalmente.",
        righe: [
          ["小雪", "马可，你 喜欢 吃 什么？", "Marco, che cosa ti piace mangiare?"],
          ["马可", "我 很 喜欢 吃 饺子。饺子 很 好吃！", "Mi piacciono tanto i ravioli. Sono buonissimi!"],
          ["小雪", "包子 呢？你 喜欢 不{bu} 喜欢？", "E i baozi? Ti piacciono?"],
          ["马可", "也 喜欢。我 早上 吃 包子，喝 牛奶。", "Anche quelli. La mattina mangio baozi e bevo latte."],
          ["小雪", "意大利+人 早上 吃 什么？", "Che cosa mangiano gli italiani la mattina?"],
          ["马可", "我们 吃 面包，喝 咖啡。意大利+人 都 爱 喝 咖啡！", "Mangiamo pane e beviamo caffè. Gli italiani adorano tutti il caffè!"],
          ["小雪", "我 不 喝 咖啡，我 爱 喝 茶。", "Io il caffè non lo bevo: adoro il tè."],
        ],
      },
      {
        titolo: "Riso o noodles?",
        scena: "Anna interroga Gao Ming.",
        righe: [
          ["安娜", "高明，你 喜欢 吃 米饭 吗？", "Gao Ming, ti piace il riso?"],
          ["高明", "我 不 喜欢 吃 米饭，我 喜欢 吃 面条儿。", "Il riso non mi piace, mi piacciono i noodles."],
          ["安娜", "我 也 喜欢 面条儿。你 吃 水果 吗？", "Anche a me. Mangi frutta?"],
          ["高明", "吃，我 一 天 吃 两 个 苹果。", "Sì, mangio due mele al giorno."],
          ["安娜", "鸡蛋 呢？", "E le uova?"],
          ["高明", "我 早上 吃 一 个 鸡蛋，喝 一点儿 水。", "La mattina mangio un uovo e bevo un po' d'acqua."],
        ],
      },
    ],
    grammatica: [
      {
        t: "喜欢: a me piace = io gradisco",
        h: `<div class="schema">chi + 喜欢 + cosa / verbo</div>
<p>In italiano «mi piacciono i ravioli» ha i ravioli come soggetto. In cinese il soggetto è la persona: [[我 喜欢 饺子]], «io gradisco i ravioli». Molto più semplice.</p>
<p>Spesso si aggiunge il verbo: [[喜欢 吃]], [[喜欢 喝]]. Per rafforzare si mette [[很]] davanti. [[爱]] è più forte: è «adorare», e anche «amare» una persona.</p>`,
        es: [["我 喜欢 吃 面条儿。", "Mi piacciono i noodles."], ["她 不 喜欢 喝 牛奶。", "A lei non piace il latte."], ["你 喜欢 什么 水果？", "Che frutta ti piace?"], ["我 爱 你！", "Ti amo!"]],
      },
      {
        t: "Verbo + 不 + verbo con le parole di due sillabe",
        h: `<p>La domanda ad alternativa della lezione 6 funziona con tutti i verbi: [[喝 不{bu} 喝]], [[吃 不{bu} 吃]]. Con un verbo di due sillabe si ripete tutto: [[喜欢 不{bu} 喜欢]].</p>`,
        es: [["你 喜欢 不{bu} 喜欢 吃 苹果？", "Ti piacciono le mele?"], ["你 喝 不{bu} 喝 茶？", "Bevi tè?"]],
      },
      {
        t: "好 + verbo: buono da…",
        h: `<div class="schema">好 + verbo = aggettivo</div>
<p>Con [[好]] davanti a un verbo si fabbricano aggettivi: [[好吃]] è «buono da mangiare», [[好喝]] «buono da bere». Più avanti troverai «bello da vedere», «bello da sentire», «divertente». È il primo esempio di come il cinese costruisce le parole a mattoncini.</p>`,
        es: [["饺子 很 好吃。", "I ravioli sono buonissimi."], ["这个 茶 很 好喝。", "Questo tè è molto buono."], ["包子 不 好吃 吗？", "I baozi non sono buoni?"]],
      },
      {
        t: "Due azioni di fila, senza «e»",
        h: `<p>[[和]] unisce solo nomi. Per mettere in fila due azioni non serve niente: una virgola, e si va avanti.</p>
<p class="occhio">Sbagliato: 我吃面包和喝咖啡. Giusto: [[我 吃 面包，喝 咖啡]].</p>`,
        es: [["我 吃 米饭，他 吃 面条儿。", "Io mangio riso, lui noodles."], ["我们 早上 吃 包子，喝 茶。", "La mattina mangiamo baozi e beviamo tè."]],
      },
    ],
    frasi: [
      ["你 喜欢 吃 什么？", "Che cosa ti piace mangiare?"],
      ["我 很 喜欢 吃 饺子。", "Mi piacciono molto i ravioli."],
      ["她 不 喝 牛奶。", "Lei non beve latte."],
      ["意大利+人 都 爱 喝 咖啡。", "Gli italiani adorano tutti il caffè."],
      ["我 早上 吃 面包 和 鸡蛋。", "La mattina mangio pane e uova."],
      ["这个 苹果 很 好吃。", "Questa mela è buonissima."],
      ["你 喝 不{bu} 喝 茶？", "Bevi tè?"],
      ["我 妈妈 喜欢 吃 水果。", "A mia mamma piace la frutta."],
    ],
    cloze: [
      ["我 喜欢 [喝] 茶。", "Mi piace bere il tè.", ["吃", "听", "写"]],
      ["饺子 很 [好吃]。", "I ravioli sono buonissimi.", ["好喝", "高兴", "忙"]],
      ["你 [喜欢] 吃 面条儿 吗？", "Ti piacciono i noodles?", ["认识", "学习", "工作"]],
      ["我 早上 [吃] 一 个 鸡蛋。", "La mattina mangio un uovo.", ["喝", "说", "读"]],
      ["她 不 喝 牛奶，她 喝 [水]。", "Non beve latte, beve acqua.", ["面包", "米饭", "苹果"]],
      ["苹果 是 [水果]。", "La mela è un frutto.", ["饺子", "包子", "鸡蛋"]],
    ],
    nota: {
      t: "Ravioli, baozi e tè rosso",
      h: `<p>[[饺子]] sono mezzelune di pasta ripiena, bollite o saltate: nel nord della Cina sono il piatto delle feste, e a Capodanno si preparano tutti insieme. [[包子]] sono panini soffici cotti al vapore, con dentro carne o verdure: la colazione da passeggio per eccellenza.</p>
<p>Il tè che noi chiamiamo «nero» in cinese è [[红茶{hóngchá}]], «tè rosso», dal colore dell'infuso. Il più bevuto è però quello verde, [[绿茶{lǜchá}]]. E al ristorante l'acqua arriva calda: l'acqua fredda, per tradizione, fa male allo stomaco.</p>`,
    },
  },
];
