// Linea 4 · Raccontare (lezioni 19–24)
module.exports = [
  {
    n: 19,
    zh: "你 怎么 去？",
    it: "Come ci vai?",
    sub: "Mezzi di trasporto, abitare, arrivare",
    goals: ["Dire con che mezzo ti sposti", "Dire dove abiti e quanto ci metti ad arrivare", "Mettere in fila due verbi: prendere il treno, andare a Shanghai"],
    dialoghi: [
      {
        titolo: "Come vai al lavoro?",
        scena: "Xiaoxue scopre che Marco non ha la macchina.",
        righe: [
          ["小雪", "马可，你 住 在 哪儿？", "Marco, dove abiti?"],
          ["马可", "我 住 在 学校 那边。", "Abito dalle parti della scuola."],
          ["小雪", "你 怎么 去 公司？开车 吗？", "Come vai in ufficio? In macchina?"],
          ["马可", "不，我 没有 车。我 坐 出租车 去，二十 分钟 到。", "No, non ho la macchina. Ci vado in taxi: in venti minuti sono lì."],
          ["小雪", "坐 出租车 很 贵 吧？", "Il taxi costa caro, no?"],
          ["马可", "不 太 贵，三十 块 钱。你 呢？你 会 开车 吗？", "Non tanto: trenta yuan. E tu? Sai guidare?"],
          ["小雪", "我 会，我 开 我 爸爸 的 车。", "Sì, guido la macchina di mio papà."],
        ],
      },
      {
        titolo: "Treno o aereo?",
        scena: "Anna deve andare a Shanghai per lavoro.",
        righe: [
          ["安娜", "高明，星期+五 我 要 去 上海。", "Gao Ming, venerdì devo andare a Shanghai."],
          ["高明", "你 怎么 去？坐 飞机 吗？", "Come ci vai? In aereo?"],
          ["安娜", "我 想 坐 火车 去。坐 火车 几 个 小时 到？", "Vorrei andarci in treno. In quante ore si arriva?"],
          ["高明", "四 个 半 小时。坐 飞机 两 个 小时 到。", "Quattro ore e mezza. In aereo, due."],
          ["安娜", "飞机 太 贵 了！我 坐 火车，上午 九 点 去，下午 一 点 半 到。", "L'aereo costa troppo! Prendo il treno: parto alle nove e arrivo all'una e mezza."],
          ["高明", "你 在 上海 住 哪儿？", "E a Shanghai dove alloggi?"],
          ["安娜", "住 在 朋友 家。", "A casa di un'amica."],
        ],
      },
    ],
    grammatica: [
      {
        t: "Prima il mezzo, poi il viaggio",
        h: `<div class="schema">坐 / 开 + mezzo + 去 / 来 + luogo</div>
<p>«Vado a Shanghai in treno» in cinese è «io siedo-treno vado Shanghai»: prima come, poi dove. Due verbi in fila, nell'ordine in cui le cose succedono: prima sali sul treno, poi arrivi.</p>
<p>Sui mezzi dove si sta seduti si usa [[坐]], «sedersi»: [[坐 火车]], [[坐 飞机]], [[坐 出租车]]. Se guidi tu, [[开车]].</p>`,
        es: [["我 坐 飞机 去 北京。", "Vado a Pechino in aereo."], ["他 开车 去 公司。", "Va in ufficio in macchina."], ["我们 坐 出租车 去 吧。", "Andiamoci in taxi."], ["你 怎么 来 学校？", "Come vieni a scuola?"]],
      },
      {
        t: "怎么去? Come ci si arriva?",
        h: `<p>[[怎么]] più un verbo di movimento chiede il mezzo o la strada. È la domanda del viaggiatore: [[去]] più il posto, più [[怎么 去]] oppure [[怎么 坐 车]].</p>`,
        es: [["你 怎么 去 上海？", "Come vai a Shanghai?"], ["去 医院 怎么 坐 车？", "Che mezzo si prende per l'ospedale?"]],
      },
      {
        t: "到: arrivare",
        h: `<p>[[到]] è «arrivare» e vuole subito il luogo, come [[去]]. Davanti puoi mettere l'ora ([[八 点 到]]) o il tempo che ci vuole ([[二十 分钟 到]]).</p>
<p>[[到 了！]] è quello che dici, o che dice il tassista, quando siete arrivati.</p>`,
        es: [["我 八 点 到 公司。", "Arrivo in ufficio alle otto."], ["火车 几 点 到 上海？", "A che ora arriva il treno a Shanghai?"], ["我们 到 了！", "Siamo arrivati!"]],
      },
      {
        t: "住在…, e 不太",
        h: `<p>[[住]] è «abitare» e anche «alloggiare». Il luogo può andare dopo, con [[在]]: [[我 住 在 米兰]]. È uno dei pochi verbi che lo permettono.</p>
<p>[[不 太]] davanti a un aggettivo abbassa il tono: «non molto», «non tanto».</p>`,
        es: [["你 住 在 哪儿？", "Dove abiti?"], ["我 住 在 米兰。", "Abito a Milano."], ["她 住 在 朋友 家。", "Sta a casa di un'amica."], ["我 今天 不 太 忙。", "Oggi non ho molto da fare."]],
      },
      {
        t: "开: guidare, aprire, accendere",
        h: `<p>[[开]] da solo è «aprire» e «accendere»: [[开 电脑]], [[开 电视]]. Con [[车]] diventa «guidare»: [[开车]]. Siccome guidare si impara, per dire «so guidare» ci vuole [[会]].</p>`,
        es: [["你 会 开车 吗？", "Sai guidare?"], ["我 开 我 爸爸 的 车。", "Guido la macchina di mio papà."], ["请 开 电脑。", "Accendi il computer, per favore."]],
      },
    ],
    frasi: [
      ["你 怎么 去 公司？", "Come vai in ufficio?"],
      ["我 坐 火车 去 上海。", "Vado a Shanghai in treno."],
      ["她 不 会 开车。", "Lei non sa guidare."],
      ["你 住 在 哪儿？", "Dove abiti?"],
      ["我们 坐 出租车 去 饭店 吧。", "Andiamo al ristorante in taxi."],
      ["飞机 几 点 到 北京？", "A che ora arriva l'aereo a Pechino?"],
      ["我 哥哥 开车 去 上班。", "Mio fratello va al lavoro in macchina."],
      ["我 住 在 学校 后边。", "Abito dietro la scuola."],
    ],
    cloze: [
      ["我 [坐] 飞机 去 北京。", "Vado a Pechino in aereo.", ["吃", "穿", "住"]],
      ["你 [怎么] 去 学校？", "Come vai a scuola?", ["什么", "哪", "谁"]],
      ["他 会 [开车]。", "Lui sa guidare.", ["火车", "飞机", "出租车"]],
      ["我 [住] 在 北京。", "Abito a Pechino.", ["坐", "到", "开"]],
      ["火车 下午 三 点 [到] 上海。", "Il treno arriva a Shanghai alle tre del pomeriggio.", ["住", "坐", "开"]],
      ["我 没有 车，我 坐 [出租车] 去 公司。", "Non ho la macchina, vado in ufficio in taxi.", ["电脑", "电视", "手机"]],
    ],
    nota: {
      t: "Il paese dei treni veloci",
      h: `<p>La Cina ha la rete ferroviaria ad alta velocità più estesa del mondo. Il treno veloce si chiama [[高铁{gāotiě}]] e collega Pechino e Shanghai, a più di milleduecento chilometri di distanza, in circa quattro ore e mezza: il viaggio di Anna è realistico.</p>
<p>In città ci si muove in [[地铁{dìtiě}]], la metropolitana, o in taxi, che si chiama dal telefono. I nomi delle fermate sono scritti in caratteri e in pinyin: un ottimo esercizio di lettura, e l'idea da cui nasce la mappa di questo corso.</p>`,
    },
  },

  {
    n: 20,
    zh: "喂，你 在 做 什么 呢？",
    it: "Pronto, che cosa stai facendo?",
    sub: "Al telefono, azioni in corso, tempo libero",
    goals: ["Rispondere al telefono e dire chi sei", "Dire che cosa stai facendo in questo momento", "Proporre un film o una gita e darsi appuntamento"],
    dialoghi: [
      {
        titolo: "Pronto?",
        scena: "Sabato pomeriggio. Marco chiama Xiaoxue.",
        righe: [
          ["马可", "喂，小雪，你 好！你 现在 在 做 什么 呢？", "Pronto, Xiaoxue, ciao! Che cosa stai facendo?"],
          ["小雪", "我 在 看 电视 呢。你 呢？", "Sto guardando la tv. E tu?"],
          ["马可", "我 在 学习 汉字。你 晚上 有 事 吗？", "Sto studiando i caratteri. Stasera hai impegni?"],
          ["小雪", "没事。有 什么 事 吗？", "No. Perché, che c'è?"],
          ["马可", "我 想 去 看 电影，你 想 不{bu} 想 去？", "Vorrei andare al cinema: ti va di venire?"],
          ["小雪", "好！什么 电影？", "Sì! Che film?"],
          ["马可", "一 个 意大利 电影，朋友 都 说 很 好看。", "Un film italiano: gli amici dicono tutti che è bello."],
          ["小雪", "太 好 了！几 点 见？", "Fantastico! A che ora ci vediamo?"],
          ["马可", "七 点 半，电影院 前边 见。", "Alle sette e mezza, davanti al cinema."],
          ["小雪", "好，晚上 见！", "Bene, a stasera!"],
        ],
      },
      {
        titolo: "Chi è che canta?",
        scena: "Anna telefona a Gao Ming e sente un gran baccano.",
        righe: [
          ["安娜", "喂，高明？我 是 安娜。谁 在 唱 歌？", "Pronto, Gao Ming? Sono Anna. Chi è che canta?"],
          ["高明", "是 我 妹妹，她 正在 唱 歌 呢。", "È mia sorella: sta cantando proprio adesso."],
          ["安娜", "这个 歌 真 好听！", "Che bella questa canzone!"],
          ["高明", "她 很 喜欢 唱 歌。你 在 做 什么？", "Le piace tanto cantare. Tu che fai?"],
          ["安娜", "我 在 和 你 说话！", "Io? Sto parlando con te!"],
          ["高明", "我 知道！你 有 什么 事？", "Lo so! Dimmi tutto."],
          ["安娜", "星期天 你 有 时间 吗？我们 去 长城 玩 吧！", "Domenica hai tempo? Andiamo a fare una gita alla Grande Muraglia!"],
          ["高明", "好！长城 很 好玩儿。我 开车，早上 八 点 见！", "Sì! Alla Grande Muraglia ci si diverte. Guido io: ci vediamo alle otto di mattina!"],
        ],
      },
    ],
    grammatica: [
      {
        t: "Stare facendo: 在 + verbo (+ 呢)",
        h: `<div class="schema">soggetto + 在 / 正在 + verbo (+ 呢)</div>
<p>Conosci [[在]] come «trovarsi a». Davanti a un verbo vuol dire «stare facendo», il nostro gerundio: [[我 在 看 电视]], «sto guardando la tv». [[正在]] è più preciso: «proprio in questo momento». In fondo alla frase si aggiunge volentieri [[呢]], che rafforza l'idea di qualcosa in corso.</p>
<p>Per negare: [[没 在]]. [[我 没 在 睡觉]], «non sto dormendo».</p>`,
        es: [["我 在 看 书。", "Sto leggendo."], ["她 正在 打电话 呢。", "Sta telefonando proprio adesso."], ["你 在 做 什么 呢？", "Che cosa stai facendo?"], ["他们 在 说话 呢。", "Stanno parlando."], ["我 没 在 睡觉。", "Non sto dormendo."]],
      },
      {
        t: "Al telefono",
        h: `<p>Si risponde con [[喂]]. Sul dizionario ha il quarto tono, ma al telefono tutti lo dicono salendo, come una domanda: «wéi?». Poi ci si presenta con [[我 是]]… e non con [[我 叫]]…</p>
<p>Per chiedere di qualcuno: nome + [[在 吗？]], «c'è?».</p>`,
        es: [["喂，你 好！", "Pronto, buongiorno!"], ["喂，我 是 马可。", "Pronto, sono Marco."], ["请问，王 老师 在 吗？", "Scusi, c'è la professoressa Wang?"]],
      },
      {
        t: "看, 见, 听",
        h: `<p>[[看]] è guardare con attenzione: la tv, un film, e anche un libro, perché leggere in silenzio è «guardare» un libro. [[看 朋友]] è «andare a trovare un amico». [[听]] è ascoltare.</p>
<p>[[见]] è «incontrare», ed è il pezzo di [[再见]]. Con un momento davanti fa da saluto: [[明天 见]], «a domani».</p>
<p>E con [[好]] davanti nascono due nuovi aggettivi, come [[好吃]]: [[好看]] «bello da vedere» e [[好听]] «bello da sentire».</p>`,
        es: [["我 喜欢 看 电影。", "Mi piace guardare i film."], ["明天 我 去 看 朋友。", "Domani vado a trovare un amico."], ["明天 见！", "A domani!"], ["星期+六 见！", "A sabato!"], ["这个 歌 很 好听。", "Questa canzone è molto bella."]],
      },
      {
        t: "有事 e 没事",
        h: `<p>[[事]] è una faccenda, un impegno. [[你 有 事 吗？]] può voler dire «hai da fare?» oppure «hai bisogno di qualcosa?», secondo il contesto. Si conta con [[件]], come i vestiti: [[一 件 事]].</p>
<p>[[没事]] è «sono libero» e anche «non è niente»: una risposta comoda a [[对不起]] e a [[谢谢]].</p>`,
        es: [["你 今天 有 事 吗？", "Oggi hai impegni?"], ["我 没事。", "Sono libero."], ["我 有 两 件 事。", "Ho due cose da fare."]],
      },
      {
        t: "打电话, 唱歌, 说话, 玩",
        h: `<p>Altri verbi in due pezzi, come [[睡觉]]: [[打电话]] è «colpire il telefono», [[说话]] «dire parole». In mezzo si può infilare qualcosa: [[打 一 个 电话]].</p>
<p>[[玩]] è «giocare» e, per gli adulti, «divertirsi, andare in giro». [[去]] più un posto più [[玩]] è «andare a fare una gita». [[好玩儿]] è «divertente».</p>`,
        es: [["他 在 打电话。", "Sta telefonando."], ["我 想 打 一 个 电话。", "Vorrei fare una telefonata."], ["我们 去 上海 玩 吧！", "Andiamo a fare un giro a Shanghai!"], ["孩子+们 在 外边 玩。", "I bambini giocano fuori."], ["这个 很 好玩儿。", "Questo è molto divertente."]],
      },
    ],
    frasi: [
      ["你 在 做 什么 呢？", "Che cosa stai facendo?"],
      ["我 在 看 电视 呢。", "Sto guardando la televisione."],
      ["她 正在 打电话。", "Sta telefonando proprio ora."],
      ["我们 晚上 去 看 电影 吧！", "Stasera andiamo al cinema!"],
      ["你 今天 晚上 有 事 吗？", "Stasera hai impegni?"],
      ["这个 歌 真 好听！", "Questa canzone è davvero bella!"],
      ["明天 早上 八 点 见！", "Ci vediamo domani mattina alle otto!"],
      ["孩子+们 在 外边 玩。", "I bambini giocano fuori."],
    ],
    cloze: [
      ["我 [在] 看 电视 呢。", "Sto guardando la tv.", ["是", "有", "的"]],
      ["[喂]，你 好！请问 王 老师 在 吗？", "Pronto, buongiorno! C'è la professoressa Wang?", ["吗", "呢", "吧"]],
      ["她 正在 [打电话]。", "Sta telefonando.", ["电话", "电影", "电视"]],
      ["这个 电影 很 [好看]。", "Questo film è molto bello.", ["好听", "好吃", "好喝"]],
      ["明天 [见]！", "A domani!", ["唱", "读", "玩"]],
      ["你 晚上 有 [事] 吗？", "Stasera hai impegni?", ["歌", "见", "玩"]],
    ],
    nota: {
      t: "Vocali, karaoke e bye bye",
      h: `<p>In Cina si telefona poco e si mandano moltissimi messaggi vocali: è normale vedere qualcuno che parla al telefono tenendolo davanti alla bocca come un panino. Per salutarsi, tra amici, si dice spesso [[拜拜{báibái}]], preso dall'inglese «bye bye».</p>
<p>Cantare è un passatempo nazionale. Il karaoke, che qui si scrive [[卡拉{kǎlā}]] seguito dalle lettere OK, si fa in salette private affittate a ore, con gli amici o con i colleghi dopo cena. Nessuno si aspetta che tu sia intonato: conta partecipare.</p>`,
    },
  },

  {
    n: 21,
    zh: "我 可以 问 一 个 问题 吗？",
    it: "Posso fare una domanda?",
    sub: "In classe: permessi, richieste, domande",
    goals: ["Chiedere il permesso e fare una domanda", "Distinguere i tre «potere»: 会, 能, 可以", "Chiedere di ripetere, dire «giusto» e «sbagliato»"],
    dialoghi: [
      {
        titolo: "A lezione",
        scena: "La professoressa Wang spiega la lezione 3. Marco alza la mano.",
        righe: [
          ["马可", "王 老师，我 可以 问 一 个 问题 吗？", "Professoressa Wang, posso fare una domanda?"],
          ["王老师", "可以，你 问 吧。", "Certo, chiedi pure."],
          ["马可", "第+三 课 的 这个 字 怎么 读？", "Come si legge questo carattere della lezione 3?"],
          ["王老师", "这个 字 读 “读”，“读书” 的 “读”。", "Si legge «dú», come in «dúshū»."],
          ["马可", "对不起，老师，请 您 再 说 一下。", "Mi scusi, professoressa, può ripetere?"],
          ["王老师", "“读书”。你 读 一下。", "«Dúshū». Prova a leggerlo tu."],
          ["马可", "“读书”。对 不{bu} 对？", "«Dúshū». Giusto?"],
          ["王老师", "对！很 好！", "Giusto! Molto bene!"],
        ],
      },
      {
        titolo: "Domani non posso",
        scena: "Alla fine della lezione, Anna si avvicina alla cattedra.",
        righe: [
          ["安娜", "老师，我 明天 有 事，不 能 来 上课。", "Professoressa, domani ho un impegno e non posso venire a lezione."],
          ["王老师", "没 问题。你 星期+四 能 来 吗？", "Nessun problema. Giovedì riesci a venire?"],
          ["安娜", "能。星期+四 我 可以 早 一点儿 来，问 您 两 个 问题。", "Sì. Giovedì posso arrivare un po' prima e farle due domande."],
          ["王老师", "好。你 在 家 读 一下 第+五 课。", "Bene. A casa da' una letta alla lezione 5."],
          ["安娜", "好 的，谢谢 老师！", "Va bene, grazie professoressa!"],
        ],
      },
    ],
    grammatica: [
      {
        t: "I tre «potere»: 会, 能, 可以",
        h: `<p>L'italiano «potere» in cinese si divide in tre, e ognuno ha il suo compito.</p>
<table class="mini"><tr><td>[[会]]</td><td>so farlo, l'ho imparato</td><td>[[我 会 开车]]</td></tr><tr><td>[[能]]</td><td>ci riesco, le circostanze lo permettono</td><td>[[我 明天 不 能 来]]</td></tr><tr><td>[[可以]]</td><td>ho il permesso, si può</td><td>[[我 可以 坐 这儿 吗？]]</td></tr></table>
<p>So guidare ([[会]]), ma oggi ho un impegno e non posso accompagnarti ([[不 能]]); e comunque qui non si può parcheggiare ([[不 可以]]).</p>
<p>Come risposta, [[可以]] da solo vale «certo, va bene».</p>`,
        es: [["我 会 开车。", "So guidare."], ["我 明天 不 能 来。", "Domani non posso venire."], ["我 可以 坐 这儿 吗？", "Posso sedermi qui?"], ["这儿 不 能 打电话。", "Qui non si può telefonare."]],
      },
      {
        t: "Verbo + 一下: un attimo",
        h: `<div class="schema">verbo + 一下</div>
<p>[[一下]] dopo un verbo dice che l'azione è breve, fatta un momento. Soprattutto rende gentile una richiesta: [[你 来 一下]] è «vieni un attimo», molto più morbido di un secco [[你 来]].</p>`,
        es: [["我 问 一下。", "Chiedo un attimo."], ["请 你 看 一下。", "Da' un'occhiata, per favore."], ["你 来 一下！", "Vieni un attimo!"]],
      },
      {
        t: "再: un'altra volta",
        h: `<p>[[再]] davanti a un verbo è «di nuovo», per qualcosa che deve ancora succedere. Lo conosci da [[再见]], «vedersi di nuovo». [[请 再 说 一下]] è la frase salvavita di ogni studente.</p>`,
        es: [["请 再 说 一下。", "Può ripetere, per favore?"], ["你 明天 再 来 吧。", "Torna domani."], ["我 想 再 吃 一 个。", "Ne vorrei mangiare un altro."]],
      },
      {
        t: "问: chiedere per sapere",
        h: `<div class="schema">问 + persona + domanda</div>
<p>Come [[给]], anche [[问]] regge due oggetti di fila: a chi chiedi e che cosa. [[问题]] è la domanda, e anche il problema: [[没 问题]] è «nessun problema».</p>
<p class="occhio">[[问]] è chiedere per sapere. Per chiedere un favore o una cosa si usa [[请]].</p>`,
        es: [["我 想 问 你 一 个 问题。", "Vorrei farti una domanda."], ["她 问 我 几 点 下课。", "Mi chiede a che ora finisce la lezione."], ["你 去 问 老师 吧。", "Va' a chiedere all'insegnante."]],
      },
      {
        t: "对: giusto, e «nei confronti di»",
        h: `<p>[[对]] è «giusto, corretto». [[对 不{bu} 对？]] in fondo alla frase è il nostro «giusto?»; la risposta è [[对]] oppure [[不 对]].</p>
<p>Davanti a una persona, [[对]] vuol dire «verso, nei confronti di»: [[他 对 我 很 好]], «è buono con me».</p>`,
        es: [["你 说 的 很 对。", "Quello che dici è giustissimo."], ["这个 字 不 对。", "Questo carattere è sbagliato."], ["老师 对 我们 很 好。", "L'insegnante è molto buona con noi."]],
      },
      {
        t: "第: primo, secondo, terzo",
        h: `<div class="schema">第 + numero (+ classificatore + nome)</div>
<p>Con [[第]] davanti un numero diventa ordinale: [[第+一]] primo, [[第+二]] secondo. Si usa [[二]], non [[两]].</p>
<p>[[读书]] è «leggere libri», ma soprattutto «studiare, andare a scuola»: [[在 北京 读书]] è «studiare a Pechino».</p>`,
        es: [["第+一 课", "la prima lezione"], ["第+二 个 问题", "la seconda domanda"], ["今天 是 我 第+一 天 上班。", "Oggi è il mio primo giorno di lavoro."], ["我 弟弟 在 北京 读书。", "Mio fratello minore studia a Pechino."]],
      },
    ],
    frasi: [
      ["我 可以 问 一 个 问题 吗？", "Posso fare una domanda?"],
      ["请 您 再 说 一下。", "Può ripetere, per favore?"],
      ["我 明天 不 能 来 上课。", "Domani non posso venire a lezione."],
      ["这个 字 怎么 读，你 知道 吗？", "Sai come si legge questo carattere?"],
      ["我 可以 坐 这儿 吗？", "Posso sedermi qui?"],
      ["老师 对 我们 很 好。", "L'insegnante è molto buona con noi."],
      ["今天 我们 学习 第+六 课。", "Oggi studiamo la lezione 6."],
      ["她 哥哥 在 上海 读书。", "Suo fratello maggiore studia a Shanghai."],
    ],
    cloze: [
      ["我 [可以] 问 一 个 问题 吗？", "Posso fare una domanda?", ["知道", "喜欢", "认识"]],
      ["请 你 [再] 说 一下。", "Ripeti, per favore.", ["很", "太", "都"]],
      ["我 今天 很 忙，不 [能] 去 看 电影。", "Oggi ho molto da fare, non posso andare al cinema.", ["是", "有", "的"]],
      ["你 看 [一下]，这个 字 对 不{bu} 对？", "Da' un'occhiata: questo carattere è giusto?", ["一半", "有的", "多少"]],
      ["今天 是 [第] 三 天。", "Oggi è il terzo giorno.", ["个", "号", "岁"]],
      ["我 想 [问] 老师 一 个 问题。", "Vorrei fare una domanda all'insegnante.", ["说", "读", "听"]],
    ],
    nota: {
      t: "Il kit di sopravvivenza in classe",
      h: `<p>Con le parole di questa lezione puoi già cavartela in un corso tenuto tutto in cinese: [[请 再 说 一下]] (può ripetere?), [[这个 字 怎么 读？]] (come si legge?), [[这个 怎么 说？]] (come si dice?), [[对 不{bu} 对？]] (è giusto?).</p>
<p>Ne manca una sola, che arriva al livello 2 ma conviene imparare subito: [[我 不 懂{dǒng}]], «non capisco». Dirla senza imbarazzo è il primo passo per capire.</p>`,
    },
  },

  {
    n: 22,
    zh: "今天 天气 怎么样？",
    it: "Che tempo fa oggi?",
    sub: "Il meteo, e il 了 che segna un cambiamento",
    goals: ["Parlare del tempo che fa", "Chiedere «com'è?» con 怎么样", "Usare 了 per dire che qualcosa è cambiato"],
    dialoghi: [
      {
        titolo: "Pechino chiama Shanghai",
        scena: "Xiaoxue è tornata a Shanghai dai suoi. Anna la chiama.",
        righe: [
          ["安娜", "喂，小雪，上海 今天 天气 怎么样？", "Pronto, Xiaoxue, che tempo fa oggi a Shanghai?"],
          ["小雪", "不 太 好，在 下雨 呢。北京 呢？", "Non un granché: sta piovendo. E a Pechino?"],
          ["安娜", "北京 不 下雨，天气 很 好。", "A Pechino non piove, il tempo è bello."],
          ["小雪", "冷 不{bu} 冷？", "Fa freddo?"],
          ["安娜", "非常 冷！昨天 下 雪 了。", "Freddissimo! Ieri ha nevicato."],
          ["小雪", "真 的 吗？我 很 喜欢 雪！上海 不 下 雪，我 想 去 北京 看 雪。", "Davvero? Adoro la neve! A Shanghai non nevica: vorrei venire a Pechino a vederla."],
          ["安娜", "你 来 吧！这儿 很 冷，你 要 穿 很 多 衣服！", "Vieni! Qui fa freddo: devi coprirti bene!"],
        ],
      },
      {
        titolo: "Agosto e gennaio",
        scena: "Marco e Gao Ming confrontano Pechino e Milano.",
        righe: [
          ["马可", "高明，北京 八 月 的 天气 怎么样？", "Gao Ming, com'è il tempo a Pechino ad agosto?"],
          ["高明", "八 月 非常 热，雨 也 很 多。", "Ad agosto fa caldissimo e piove anche molto."],
          ["马可", "米兰 八 月 也 很 热。", "Anche a Milano ad agosto fa molto caldo."],
          ["高明", "一 月 呢？下 雪 吗？", "E a gennaio? Nevica?"],
          ["马可", "一 月 很 冷，有的 时候 下 雪。", "A gennaio fa freddo e ogni tanto nevica."],
          ["高明", "你 看，外边 下雨 了！", "Guarda, fuori si è messo a piovere!"],
          ["马可", "没关系，雨 很 小。", "Non importa, è una pioggerella."],
        ],
      },
    ],
    grammatica: [
      {
        t: "怎么样: com'è?",
        h: `<div class="schema">argomento + 怎么样？</div>
<p>[[怎么样]] chiede un giudizio: com'è, come va. Metti prima la cosa di cui parli, poi [[怎么样]]: il tempo, il lavoro, un ristorante.</p>
<p>Dopo una proposta vale «che ne dici?»: [[我们 去 看 电影，怎么样？]]</p>`,
        es: [["今天 天气 怎么样？", "Che tempo fa oggi?"], ["你 的 新 工作 怎么样？", "Come va il nuovo lavoro?"], ["我们 明天 去 长城，怎么样？", "Domani andiamo alla Grande Muraglia, che ne dici?"]],
      },
      {
        t: "Piove, nevica: frasi senza soggetto",
        h: `<p>[[下雨]] è «scende pioggia», [[下 雪]] «scende neve»: verbo più oggetto, e nessun soggetto, come in italiano «piove». Se vuoi descrivere la pioggia, diventa lei il soggetto: [[雨 很 大]], «piove forte».</p>`,
        es: [["今天 下雨。", "Oggi piove."], ["明天 不 下雨。", "Domani non piove."], ["外边 在 下 雪 呢。", "Fuori sta nevicando."], ["昨天 的 雨 很 大。", "Ieri ha piovuto forte."]],
      },
      {
        t: "了 in fondo alla frase: adesso è così",
        h: `<div class="schema">frase + 了 = le cose sono cambiate</div>
<p>Ecco il primo dei due grandi usi di [[了]]. Messo alla fine della frase segnala una situazione nuova: prima non era così, adesso sì.</p>
<table class="mini"><tr><td>[[天气 很 冷]]</td><td>fa freddo</td></tr><tr><td>[[天气 冷 了]]</td><td>si è fatto freddo</td></tr><tr><td>[[下雨 了]]</td><td>si è messo a piovere</td></tr><tr><td>[[我 知道 了]]</td><td>adesso ho capito</td></tr></table>
<p>Con [[不]] dice che qualcosa è finito: [[不 下雨 了]], «ha smesso di piovere»; [[我 不 吃 了]], «non mangio più».</p>`,
        es: [["下雨 了！", "Si è messo a piovere!"], ["天气 冷 了。", "Si è fatto freddo."], ["现在 十一 点 了。", "Ormai sono le undici."], ["我 不 想 吃 了。", "Non ho più voglia di mangiare."], ["她 今年 三十 岁 了。", "Quest'anno ha compiuto trent'anni."]],
      },
      {
        t: "Quanto freddo? La scala completa",
        h: `<p>Adesso li hai tutti. Dal meno al più:</p>
<table class="mini"><tr><td>[[不 冷]]</td><td>non fa freddo</td></tr><tr><td>[[不 太 冷]]</td><td>non fa tanto freddo</td></tr><tr><td>[[很 冷]]</td><td>fa freddo</td></tr><tr><td>[[真 冷]]</td><td>che freddo!</td></tr><tr><td>[[非常 冷]]</td><td>fa freddissimo</td></tr><tr><td>[[太 冷 了]]</td><td>fa troppo freddo!</td></tr></table>
<p>[[有的 时候]] è «a volte, ogni tanto».</p>`,
        es: [["今天 不 太 冷。", "Oggi non fa tanto freddo."], ["北京 的 八 月 非常 热。", "A Pechino agosto è caldissimo."], ["今天 真 热！", "Che caldo oggi!"], ["我 有的 时候 坐 出租车 去 公司。", "Ogni tanto vado in ufficio in taxi."]],
      },
    ],
    frasi: [
      ["今天 天气 怎么样？", "Che tempo fa oggi?"],
      ["外边 下雨 了。", "Fuori si è messo a piovere."],
      ["北京 一 月 非常 冷。", "A Pechino a gennaio fa freddissimo."],
      ["明天 不 下雨，天气 很 好。", "Domani non piove, il tempo è bello."],
      ["今天 太 热 了！", "Oggi fa troppo caldo!"],
      ["我 很 喜欢 看 雪。", "Mi piace molto guardare la neve."],
      ["天气 冷 了，你 要 穿 很 多 衣服。", "Si è fatto freddo: devi coprirti bene."],
      ["上海 八 月 的 雨 很 多。", "Ad agosto a Shanghai piove molto."],
    ],
    cloze: [
      ["今天 天气 [怎么样]？", "Che tempo fa oggi?", ["什么", "多少", "哪儿"]],
      ["外边 [下雨] 了。", "Fuori si è messo a piovere.", ["天气", "下课", "下班"]],
      ["北京 一 月 很 [冷]。", "A Pechino a gennaio fa molto freddo.", ["热", "忙", "贵"]],
      ["今天 [非常] 热。", "Oggi fa caldissimo.", ["天气", "雨", "雪"]],
      ["现在 十二 点 [了]，我们 去 吃 饭 吧。", "Ormai è mezzogiorno, andiamo a mangiare.", ["吗", "呢", "的"]],
      ["昨天 的 [雪] 很 大。", "Ieri ha nevicato tanto.", ["冷", "热", "天"]],
    ],
    nota: {
      t: "Un paese, tutti i climi",
      h: `<p>La Cina è grande quasi quanto l'Europa intera e ha tutti i climi possibili. A Pechino l'inverno è secco e gelido, con il termometro spesso sotto zero; a Shanghai è umido e piovoso; nell'isola di [[海南{Hǎinán}]], all'estremo sud, si fa il bagno tutto l'anno.</p>
<p>Più a nord ancora, nella città di [[哈尔滨{Hā’ěrbīn}]], ogni inverno si costruisce un'intera città di ghiaccio, con palazzi e torri illuminati dall'interno. Per i cinesi parlare del tempo, come da noi, è il modo più semplice di attaccare discorso.</p>`,
    },
  },

  {
    n: 23,
    zh: "你 怎么 了？",
    it: "Che cos'hai?",
    sub: "Salute, sensazioni, consigli e divieti",
    goals: ["Dire come ti senti e chiedere a qualcuno che cos'ha", "Dare consigli e divieti con 要 e 不要", "Distinguere 有点儿 da 一点儿"],
    dialoghi: [
      {
        titolo: "Non hai una bella faccia",
        scena: "Lunedì mattina. Marco arriva a lezione pallido.",
        righe: [
          ["小雪", "马可，你 怎么 了？", "Marco, che cos'hai?"],
          ["马可", "我 觉得 有点儿 冷，很 想 睡觉。", "Ho un po' freddo e ho tanto sonno."],
          ["小雪", "你 是 不{bu} 是 生病 了？", "Non è che ti sei ammalato?"],
          ["马可", "我 不 知道。昨天 天气 很 冷，我 穿 的 衣服 太 少 了。", "Non lo so. Ieri faceva freddo ed ero vestito troppo leggero."],
          ["小雪", "你 今天 不要 去 上班 了，去 医院 看病 吧。", "Oggi non andare al lavoro: va' in ospedale a farti visitare."],
          ["马可", "没事，我 在 家 休息 一下，喝 一点儿 热 水。", "Non è niente: riposo un po' a casa e bevo un po' d'acqua calda."],
          ["小雪", "不 可以！你 要 去 看 医生。我 和 你 去。", "Non se ne parla! Devi farti vedere da un medico. Ti accompagno io."],
        ],
      },
      {
        titolo: "Dal medico",
        scena: "In ospedale, mezz'ora dopo.",
        righe: [
          ["Medico", "你 怎么 了？", "Che cosa si sente?"],
          ["马可", "医生，我 觉得 很 冷，不 想 吃 东西。", "Dottore, ho molto freddo e non ho voglia di mangiare."],
          ["Medico", "几 天 了？", "Da quanti giorni?"],
          ["马可", "两 天 了。医生，我 的 病 怎么样？", "Da due giorni. Dottore, è grave?"],
          ["Medico", "没 什么 大 问题。你 要 在 家 休息 三 天，不要 工作，不要 喝 咖啡，要 喝 很 多 水。", "Niente di grave. Deve riposare a casa tre giorni: niente lavoro, niente caffè, e beva molta acqua."],
          ["马可", "好 的，谢谢 医生！", "Va bene, grazie dottore!"],
        ],
      },
    ],
    grammatica: [
      {
        t: "怎么了? Che succede?",
        h: `<p>[[怎么]] più il [[了]] del cambiamento: «com'è diventato?», cioè «che cosa è successo?». Si chiede a una persona che non ha una bella faccia, e anche di una cosa che non funziona.</p>`,
        es: [["你 怎么 了？", "Che cos'hai?"], ["你 的 手机 怎么 了？", "Che cos'ha il tuo telefono?"]],
      },
      {
        t: "有点儿 e 一点儿: non confonderli",
        h: `<p>Tutti e due vogliono dire «un po'», ma occupano posti diversi e hanno un sapore diverso.</p>
<table class="mini"><tr><th>有点儿</th><th>一点儿</th></tr>
<tr><td><b>prima</b> dell'aggettivo</td><td><b>dopo</b> il verbo o l'aggettivo</td></tr>
<tr><td>[[有点儿 冷]]</td><td>[[喝 一点儿 水]]</td></tr>
<tr><td>fa un po' (troppo) freddo</td><td>bere un po' d'acqua</td></tr>
<tr><td>[[有点儿 贵]]</td><td>[[便宜 一点儿]]</td></tr>
<tr><td>è un po' caro, purtroppo</td><td>un po' più economico</td></tr></table>
<p class="occhio">[[有点儿]] porta sempre una sfumatura di fastidio: si usa per le cose che non ti vanno. Mai 一点儿冷.</p>`,
        es: [["今天 有点儿 冷。", "Oggi fa un po' freddo."], ["这 件 衣服 有点儿 贵。", "Questo vestito è un po' caro."], ["我 有点儿 忙。", "Sono un po' impegnato."], ["请 给 我 一点儿 水。", "Mi dia un po' d'acqua, per favore."]],
      },
      {
        t: "觉得: secondo me, mi sento",
        h: `<div class="schema">chi + 觉得 + frase</div>
<p>[[觉得]] introduce una sensazione ([[我 觉得 很 冷]], «sento freddo») o un'opinione ([[我 觉得 这个 电影 很 好看]], «trovo che questo film sia bello»). Dopo viene una frase intera, senza nessun «che».</p>`,
        es: [["我 觉得 汉语 很 好玩儿。", "Trovo che il cinese sia divertente."], ["你 觉得 这 家 饭店 怎么样？", "Che ne pensi di questo ristorante?"], ["我 觉得 有点儿 热。", "Ho un po' caldo."]],
      },
      {
        t: "要 e 不要: devi, non devi",
        h: `<p>Davanti a un verbo, [[要]] può voler dire «devi»: è il tono dei consigli e delle prescrizioni. Il suo contrario [[不要]] è un divieto: «non farlo».</p>
<p>Con [[了]] in fondo, [[不要]] chiede di smettere: [[不要 说话 了]], «basta parlare».</p>`,
        es: [["不要 说话！", "Non parlate!"], ["你 不要 喝 咖啡 了。", "Smetti di bere caffè."], ["你 要 喝 很 多 水。", "Devi bere molta acqua."], ["你 要 在 家 休息。", "Devi riposare a casa."]],
      },
      {
        t: "生病, 看病, e …的时候",
        h: `<p>[[生病]] è «ammalarsi»: «nasce una malattia». Quasi sempre lo trovi con il [[了]] del cambiamento: [[他 生病 了]]. [[看病]] è «farsi visitare», mentre [[看 医生]] è «andare dal medico».</p>
<p>Frase + [[的 时候]] è «quando…»: [[上课 的 时候]], «durante la lezione».</p>`,
        es: [["他 生病 了，今天 不 来。", "Si è ammalato, oggi non viene."], ["我 明天 去 医院 看病。", "Domani vado in ospedale a farmi visitare."], ["她 的 病 好 了。", "È guarita."], ["吃 饭 的 时候 不要 看 手机。", "Quando si mangia non si guarda il telefono."]],
      },
    ],
    frasi: [
      ["你 怎么 了？", "Che cos'hai?"],
      ["我 觉得 有点儿 冷。", "Ho un po' freddo."],
      ["他 生病 了，不 能 来 上班。", "Si è ammalato, non può venire al lavoro."],
      ["你 要 去 医院 看病。", "Devi andare in ospedale a farti visitare."],
      ["你 在 家 休息 两 天 吧。", "Riposati a casa due giorni."],
      ["不要 喝 咖啡，要 喝 水。", "Non bere caffè, bevi acqua."],
      ["你 觉得 这个 医生 怎么样？", "Che ne pensi di questo medico?"],
      ["上课 的 时候 不要 说话。", "Durante la lezione non si parla."],
    ],
    cloze: [
      ["你 [怎么] 了？", "Che cos'hai?", ["什么", "哪", "谁"]],
      ["今天 [有点儿] 冷。", "Oggi fa un po' freddo.", ["一点儿", "一下", "一些"]],
      ["我 [觉得] 这个 电影 很 好看。", "Trovo che questo film sia molto bello.", ["休息", "生病", "工作"]],
      ["你 生病 了，[不要] 去 上班。", "Sei malato, non andare al lavoro.", ["没有", "很", "再"]],
      ["你 在 家 [休息] 一下 吧。", "Riposati un po' a casa.", ["生病", "看病", "觉得"]],
      ["他 [生病] 了，在 医院。", "Si è ammalato, è in ospedale.", ["下课", "起床", "好吃"]],
    ],
    nota: {
      t: "Bevi tanta acqua calda",
      h: `<p>Il rimedio universale cinese sta in quattro sillabe: [[多 喝 热 水]], «bevi tanta acqua calda». Raffreddore, mal di pancia, stanchezza, delusione d'amore: la risposta è sempre quella, al punto che la frase è diventata una battuta sul prendersi cura di qualcuno con poco sforzo.</p>
<p>Non è solo un modo di dire. L'acqua si beve calda tutto l'anno, tutti girano con il thermos e l'acqua bollente è gratuita in stazioni, treni e aeroporti. E quando non si sta bene non si va dal medico di famiglia, che non esiste: si va direttamente in [[医院]].</p>`,
    },
  },

  {
    n: 24,
    zh: "昨天 你 做 什么 了？",
    it: "Che cosa hai fatto ieri?",
    sub: "Raccontare che cosa è successo, parlare di progetti",
    goals: ["Raccontare un'azione compiuta con 了", "Dire che cosa non è successo con 没", "Parlare dell'anno scorso e dell'anno prossimo"],
    dialoghi: [
      {
        titolo: "Una domenica sulla Muraglia",
        scena: "Lunedì. Xiaoxue vuole sapere com'è andata la gita.",
        righe: [
          ["小雪", "马可，昨天 你 做 什么 了？", "Marco, che cosa hai fatto ieri?"],
          ["马可", "昨天 我 和 高明 去 了 长城。他 开车，我们 早上 七 点 到 了 长城。", "Ieri sono andato alla Grande Muraglia con Gao Ming. Guidava lui: alle sette di mattina eravamo già lì."],
          ["小雪", "是 吗？长城 上 人 多 不{bu} 多？", "Davvero? C'era tanta gente sulla Muraglia?"],
          ["马可", "非常 多！我 看见 了 很 多 意大利+人，还 听见 有 人 说 意大利语。", "Tantissima! Ho visto molti italiani e ho perfino sentito parlare italiano."],
          ["小雪", "你们 去 饭店 吃 午饭 了 吗？", "Siete andati a pranzo al ristorante?"],
          ["马可", "没 去。我们 买 了 一些 面包 和 水果，在 车 里 吃 了。", "No. Abbiamo comprato pane e frutta e abbiamo mangiato in macchina."],
          ["小雪", "你 买 东西 了 吗？", "Hai comprato qualcosa?"],
          ["马可", "买 了！我 买 了 一 件 衣服，衣服 上 有 四 个 字：“我 爱 长城”。", "Sì! Una maglietta con quattro caratteri sopra: «Io amo la Grande Muraglia»."],
        ],
      },
      {
        titolo: "L'anno scorso, l'anno prossimo",
        scena: "Fine del corso. Gao Ming fa il punto con Anna.",
        righe: [
          ["高明", "安娜，你 去年 在 哪儿 工作？", "Anna, dove lavoravi l'anno scorso?"],
          ["安娜", "去年 我 在 米兰 工作，没有 学 汉语。今年 我 来 了 北京。", "L'anno scorso lavoravo a Milano e non studiavo cinese. Quest'anno sono venuta a Pechino."],
          ["高明", "你 的 汉语 非常 好！你 学 了 多少 个 汉字？", "Il tuo cinese è ottimo! Quanti caratteri hai imparato?"],
          ["安娜", "学 了 两百四十六 个！", "Duecentoquarantasei!"],
          ["高明", "太 好 了！明年 你 想 做 什么？", "Fantastico! E l'anno prossimo che cosa vorresti fare?"],
          ["安娜", "明年 我 想 在 中国 工作，还 要 学 很 多 新 的 汉字。", "L'anno prossimo vorrei lavorare in Cina, e devo anche imparare tanti caratteri nuovi."],
          ["高明", "我 觉得 你 可以！", "Secondo me ce la fai!"],
        ],
      },
    ],
    grammatica: [
      {
        t: "了 dopo il verbo: fatto!",
        h: `<div class="schema">verbo + 了 + quantità + oggetto</div>
<p>Ecco il secondo grande uso di [[了]]. Attaccato al verbo dice che l'azione è stata portata a termine: [[我 买 了 一 本 书]], «ho comprato un libro».</p>
<p>Se l'oggetto è semplice, senza numeri, [[了]] scivola volentieri in fondo alla frase: [[我 吃 饭 了]], «ho mangiato».</p>
<p class="occhio">[[了]] non è un passato! Segna un'azione <b>compiuta</b>, non un tempo. Per le situazioni e le abitudini del passato non si usa: [[去年 我 在 米兰 工作]], senza [[了]]. Lo stesso con [[是]], [[在]], [[有]], [[喜欢]], [[觉得]].</p>`,
        es: [["我 买 了 一 本 书。", "Ho comprato un libro."], ["她 喝 了 两 杯 茶。", "Ha bevuto due tazze di tè."], ["昨天 我 看 了 一 个 电影。", "Ieri ho visto un film."], ["我们 到 了！", "Siamo arrivati!"], ["去年 我 在 上海 工作。", "L'anno scorso lavoravo a Shanghai."]],
      },
      {
        t: "没: non è successo",
        h: `<div class="schema">没 (有) + verbo, senza 了</div>
<p>Un'azione che non è avvenuta si nega con [[没]] o [[没有]], e [[了]] sparisce: non c'è nessuna azione compiuta da segnalare.</p>
<table class="mini"><tr><td>[[我 不 吃 早饭]]</td><td>non faccio colazione (di solito, o non voglio)</td></tr><tr><td>[[我 没 吃 早饭]]</td><td>non ho fatto colazione</td></tr></table>
<p>[[不]] nega abitudini, volontà e futuro; [[没]] nega i fatti.</p>`,
        es: [["我 昨天 没 去 上班。", "Ieri non sono andato al lavoro."], ["他 没有 吃 早饭。", "Non ha fatto colazione."], ["我 不 吃 早饭。", "Io non faccio colazione."]],
      },
      {
        t: "Hai fatto? …了吗 / …了没有",
        h: `<p>Le domande si fanno con [[了 吗]] oppure con [[了 没有]] in fondo. Si risponde ripetendo il verbo con [[了]], oppure con [[没有]].</p>
<p>[[你 吃 饭 了 吗？]] non è sempre una vera domanda: tra conoscenti è un saluto, come «tutto bene?». Non devi raccontare il menu: basta [[吃 了]], e si chiede a propria volta [[你 呢？]]</p>`,
        es: [["你 吃 饭 了 吗？", "Hai mangiato?"], ["吃 了，你 呢？", "Sì, e tu?"], ["你 买 手机 了 没有？", "Hai comprato il telefono?"], ["你 看见 我 的 猫 了 吗？", "Hai visto il mio gatto?"]],
      },
      {
        t: "看 e 看见, 听 e 听见",
        h: `<p>[[看]] è guardare, [[看见]] è vedere; [[听]] è ascoltare, [[听见]] è sentire. Il primo è il gesto, il secondo il risultato: si può guardare senza vedere niente.</p>`,
        es: [["我 看见 他 了。", "L'ho visto."], ["你 听见 了 吗？", "Hai sentito?"], ["我 听 了，没 听见。", "Ho ascoltato, ma non ho sentito niente."]],
      },
      {
        t: "I due 了 a confronto",
        h: `<table class="mini"><tr><th>了 dopo il verbo</th><th>了 in fondo alla frase</th></tr>
<tr><td>azione compiuta</td><td>situazione cambiata</td></tr>
<tr><td>[[我 吃 了 三 个 饺子]]</td><td>[[我 不 吃 了]]</td></tr>
<tr><td>ho mangiato tre ravioli</td><td>non mangio più</td></tr></table>
<p>Possono stare insieme: [[我 吃 了 三 个 饺子 了]] è «di ravioli ne ho già mangiati tre», e forse non è finita.</p>`,
        es: [["我 吃 了 三 个 饺子。", "Ho mangiato tre ravioli."], ["我 不 吃 了。", "Non mangio più."], ["他 买 了 新 手机 了。", "Si è comprato il telefono nuovo."]],
      },
      {
        t: "E il futuro?",
        h: `<p>Nessuna forma speciale nemmeno qui. Basta una parola di tempo, e se serve un verbo come [[要]] o [[想]] a dire l'intenzione.</p>
<p>[[上]] e [[下]] tornano un'ultima volta: [[上 个 星期]] è la settimana scorsa, [[下 个 星期]] la prossima; [[上 个 月]] e [[下 个 月]] il mese scorso e il prossimo. Per gli anni: [[去年]], [[今年]], [[明年]].</p>`,
        es: [["明年 我 要 去 中国。", "L'anno prossimo andrò in Cina."], ["我 明天 去 北京。", "Domani vado a Pechino."], ["上 个 月 我 很 忙。", "Il mese scorso ho avuto molto da fare."], ["下 个 星期 我 去 上海。", "La settimana prossima vado a Shanghai."]],
      },
    ],
    frasi: [
      ["昨天 你 做 什么 了？", "Che cosa hai fatto ieri?"],
      ["我 买 了 一 本 书。", "Ho comprato un libro."],
      ["她 昨天 没 来 上课。", "Ieri lei non è venuta a lezione."],
      ["你 吃 饭 了 吗？", "Hai mangiato?"],
      ["我 在 学校 看见 了 你 的 朋友。", "A scuola ho visto il tuo amico."],
      ["去年 我 在 意大利 工作。", "L'anno scorso lavoravo in Italia."],
      ["明年 我 要 去 中国 学习 汉语。", "L'anno prossimo andrò in Cina a studiare cinese."],
      ["你 听见 了 吗？外边 下雨 了。", "Hai sentito? Fuori si è messo a piovere."],
    ],
    cloze: [
      ["我 昨天 买 [了] 一 件 衣服。", "Ieri ho comprato un vestito.", ["吗", "呢", "吧"]],
      ["他 昨天 [没] 去 上班。", "Ieri non è andato al lavoro.", ["不", "很", "都"]],
      ["你 吃 饭 了 [吗]？", "Hai mangiato?", ["呢", "很", "的"]],
      ["我 [看见] 他 了，他 在 那边。", "L'ho visto, è laggiù.", ["听见", "觉得", "休息"]],
      ["[去年] 我 二十四 岁，今年 我 二十五 岁。", "L'anno scorso avevo ventiquattro anni, quest'anno ne ho venticinque.", ["明年", "昨天", "明天"]],
      ["[明年] 我 想 去 中国。", "L'anno prossimo vorrei andare in Cina.", ["去年", "昨天", "现在"]],
    ],
    nota: {
      t: "Capolinea. E adesso?",
      h: `<p>Con questa fermata hai percorso tutte e quattro le linee: 300 parole e 246 caratteri, cioè l'intero programma del livello 1 del nuovo esame HSK. Puoi presentarti, ordinare al ristorante, contrattare al mercato, chiedere la strada, raccontare la tua giornata e quello che hai fatto ieri.</p>
<p>Il livello 2 aggiunge altre 200 parole e, per la prima volta, chiede di scrivere a mano 100 caratteri. Prima di ripartire, però, passa dal Ripasso finché le parole di oggi non ti vengono senza pensarci. Il segreto è la costanza: [[一 天 学 一点儿]], ogni giorno si impara un po'.</p>`,
    },
  },
];
