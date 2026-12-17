// Linea 1 · Primi incontri (lezioni 1–6)
// Le frasi sono scritte parola per parola (spazi tra le parole): il pinyin lo genera build.js.
module.exports = [
  {
    n: 1,
    zh: "你好！",
    it: "Ciao!",
    sub: "Salutare, ringraziare, chiedere scusa",
    goals: ["Salutare una persona, un gruppo, un insegnante", "Dire grazie e prego, scusa e non fa niente", "Usare 您 per dare del Lei"],
    dialoghi: [
      {
        titolo: "Il primo giorno di corso",
        scena: "Pechino, lunedì mattina. La professoressa Wang entra in aula.",
        righe: [
          ["王老师", "同学+们 好！", "Buongiorno, ragazzi!"],
          ["Studenti", "老师 好！", "Buongiorno, professoressa!"],
          ["马可", "王 老师，您 好！", "Professoressa Wang, buongiorno!"],
          ["王老师", "你好，马可！", "Ciao, Marco!"],
        ],
      },
      {
        titolo: "In corridoio",
        scena: "Marco urta una ragazza e le fa cadere i libri.",
        righe: [
          ["马可", "对不起！", "Scusa!"],
          ["小雪", "没关系。", "Non fa niente."],
          ["马可", "你好！", "Ciao!"],
          ["小雪", "你好！谢谢！", "Ciao! Grazie!"],
          ["马可", "不客气。再见！", "Prego. Arrivederci!"],
          ["小雪", "再见！", "Arrivederci!"],
        ],
      },
    ],
    grammatica: [
      {
        t: "Il saluto: qualcuno + 好",
        h: `<p>[[你好]] alla lettera è «tu bene». Per salutare qualcun altro basta cambiare la prima parola e lasciare [[好]] in fondo. Non serve nessun verbo.</p>
<div class="schema">persona + 好</div>
<p>Con lo stesso schema saluti la classe, un gruppo di amici o il tuo insegnante.</p>`,
        es: [["老师 好！", "Buongiorno, professore!"], ["大家 好！", "Ciao a tutti!"], ["你们 好！", "Ciao a voi!"]],
      },
      {
        t: "你 e 您: il tu e il Lei",
        h: `<p>[[你]] è «tu». [[您]] è la forma di cortesia, come il nostro «Lei»: si usa con insegnanti, persone anziane, clienti. Per ricordarlo guarda il carattere: è [[你]] con sotto [[心{xīn}]], il cuore. Un «tu» detto con il cuore.</p>
<p class="occhio">Il verbo non cambia mai: in cinese non esistono coniugazioni, né per il tu né per il Lei.</p>`,
        es: [["您 好！", "Buongiorno! (a Lei)"], ["王 老师，谢谢 您！", "Professoressa Wang, La ringrazio!"]],
      },
      {
        t: "们: il plurale delle persone",
        h: `<p>I nomi cinesi non hanno plurale: [[老师]] vuol dire «insegnante» e anche «insegnanti». Solo per le persone esiste il suffisso [[们]], che è obbligatorio con i pronomi ([[你]] → [[你们]]) e facoltativo con i nomi ([[同学]] → [[同学+们]]).</p>
<p class="occhio">[[们]] si pronuncia senza tono, leggero. E non si usa mai per le cose.</p>`,
        es: [["你们 好！", "Ciao a voi!"], ["同学+们，再见！", "Arrivederci, ragazzi!"], ["谢谢 老师+们！", "Grazie, professori!"]],
      },
      {
        t: "Botta e risposta",
        h: `<p>Quattro formule che funzionano sempre in coppia. Imparale come un riflesso.</p>
<table class="mini"><tr><th>Dici</th><th>Ti rispondono</th></tr>
<tr><td>[[谢谢]]</td><td>[[不客气]]</td></tr>
<tr><td>[[对不起]]</td><td>[[没关系]]</td></tr>
<tr><td>[[你好]]</td><td>[[你好]]</td></tr>
<tr><td>[[再见]]</td><td>[[再见]]</td></tr></table>
<p>[[再见]] alla lettera è «di nuovo vedersi», proprio come «arrivederci».</p>`,
        es: [["谢谢 你！", "Ti ringrazio!"], ["谢谢 大家！", "Grazie a tutti!"]],
      },
    ],
    frasi: [
      ["谢谢 老师！", "Grazie, professoressa!"],
      ["同学+们，再见！", "Arrivederci, ragazzi!"],
      ["王 老师，再见！", "Arrivederci, professoressa Wang!"],
      ["老师，对不起！", "Professoressa, mi scusi!"],
      ["王 老师，您 好！", "Professoressa Wang, buongiorno!"],
      ["你们 好！", "Ciao a voi!"],
    ],
    cloze: [
      ["老师 [好]！", "Buongiorno, professoressa!", ["们", "您", "再见"]],
      ["[您] 好！", "Buongiorno! (dando del Lei)", ["们", "谢谢", "再见"]],
      ["同学 [们] 好！", "Buongiorno, ragazzi!", ["您", "你", "好"]],
      ["对不起！ [没关系]。", "— Scusa! — Non fa niente.", ["不客气", "再见", "谢谢"]],
      ["谢谢！ [不客气]。", "— Grazie! — Prego.", ["对不起", "你好", "大家"]],
    ],
    nota: {
      t: "Prima il cognome, poi il titolo",
      h: `<p>In cinese si dice «Wang professoressa», non «professoressa Wang»: prima il cognome, poi il titolo. Per questo senti [[王 老师]]. Vale per tutti i titoli che incontrerai.</p>
<p>Un dettaglio di pronuncia: [[你好]] ha due terzi toni di fila. Quando succede, il primo sale come un secondo tono: si scrive <i class="py">nǐ hǎo</i> ma si dice «ní hǎo». Lo trovi spiegato nelle Fondamenta, alla fermata sui toni che cambiano.</p>`,
    },
  },

  {
    n: 2,
    zh: "你 叫 什么 名字？",
    it: "Come ti chiami?",
    sub: "Presentarsi, dire chi è qualcuno",
    goals: ["Dire il tuo nome e chiedere quello degli altri", "Costruire frasi con 是 e negarle con 不", "Fare domande con 吗, 什么, 谁 e 呢"],
    dialoghi: [
      {
        titolo: "Come ti chiami?",
        scena: "Marco e la ragazza del corridoio si presentano.",
        righe: [
          ["小雪", "你好！你 叫 什么 名字？", "Ciao! Come ti chiami?"],
          ["马可", "我 叫 马可。你 呢？", "Mi chiamo Marco. E tu?"],
          ["小雪", "我 叫 小雪。你 是 老师 吗？", "Mi chiamo Xiaoxue. Sei un insegnante?"],
          ["马可", "我 不 是 老师，我 是 学生。", "Non sono un insegnante, sono uno studente."],
        ],
      },
      {
        titolo: "Chi è lei?",
        scena: "Passano due persone. Marco è curioso.",
        righe: [
          ["马可", "请问，她 是 谁？", "Scusa, lei chi è?"],
          ["小雪", "她 是 王 老师。", "È la professoressa Wang."],
          ["马可", "他 呢？他 是 老师 吗？", "E lui? È un insegnante?"],
          ["小雪", "不 是，他 是 学生。他 叫 高明。", "No, è uno studente. Si chiama Gao Ming."],
        ],
      },
    ],
    grammatica: [
      {
        t: "是: il verbo essere (ma solo tra due nomi)",
        h: `<div class="schema">A + 是 + B</div>
<p>[[是]] collega due nomi: «A è B». Non si coniuga: è la stessa parola per sono, sei, è, siamo. E non ci sono articoli: [[我 是 学生]] vale «sono studente» e «sono uno studente».</p>
<p>Per negare metti [[不]] davanti al verbo: [[不 是]].</p>
<p class="occhio">[[不]] è un quarto tono (<i class="py">bù</i>), ma davanti a un altro quarto tono diventa secondo: <i class="py">bú shì</i>. In tutto il corso lo trovi già scritto così.</p>`,
        es: [["我 是 学生。", "Sono uno studente."], ["她 是 老师。", "Lei è un'insegnante."], ["他 不 是 老师。", "Lui non è un insegnante."]],
      },
      {
        t: "吗: la domanda sì/no",
        h: `<div class="schema">frase + 吗？</div>
<p>Prendi una frase normale, aggiungi [[吗]] alla fine e hai una domanda. L'ordine delle parole non cambia e la voce non deve salire come in italiano: il punto interrogativo lo fa [[吗]].</p>
<p>In cinese non esiste un «sì» buono per tutto: si risponde ripetendo il verbo. [[是]] per dire sì, [[不 是]] per dire no.</p>`,
        es: [["你 是 学生 吗？", "Sei uno studente?"], ["是，我 是 学生。", "Sì, sono uno studente."], ["不 是，我 是 老师。", "No, sono un insegnante."]],
      },
      {
        t: "什么 e 谁: la parola interrogativa resta al suo posto",
        h: `<p>In italiano la parola interrogativa va all'inizio: «<b>chi</b> è lei?». In cinese resta dove starebbe la risposta: [[她 是 谁？]] alla lettera è «lei è chi?», perché la risposta sarà [[她 是 王 老师]].</p>
<p>Lo stesso con [[什么]]: [[你 叫 什么 名字？]] è «tu ti chiami che nome?».</p>
<p class="occhio">Se c'è già una parola interrogativa, [[吗]] non si mette.</p>`,
        es: [["她 叫 什么 名字？", "Come si chiama lei?"], ["他 是 谁？", "Chi è lui?"], ["谁 是 老师？", "Chi è l'insegnante?"]],
      },
      {
        t: "呢: «e tu?»",
        h: `<div class="schema">nome o pronome + 呢？</div>
<p>[[呢]] rilancia la stessa domanda su un'altra persona, senza ripeterla tutta.</p>`,
        es: [["我 叫 马可，你 呢？", "Mi chiamo Marco, e tu?"], ["我 是 学生，他 呢？", "Io sono studente, e lui?"]],
      },
    ],
    frasi: [
      ["你 叫 什么 名字？", "Come ti chiami?"],
      ["我 不 是 老师。", "Non sono un insegnante."],
      ["他 叫 什么 名字？", "Come si chiama lui?"],
      ["请问，您 是 王 老师 吗？", "Scusi, Lei è la professoressa Wang?"],
      ["我 是 学生，你 呢？", "Io sono studente, e tu?"],
      ["她 不 是 学生，她 是 老师。", "Lei non è una studentessa, è un'insegnante."],
      ["谁 是 马可？", "Chi è Marco?"],
    ],
    cloze: [
      ["我 [叫] 安娜。", "Mi chiamo Anna.", ["吗", "谁", "呢"]],
      ["你 是 学生 [吗]？", "Sei uno studente?", ["谁", "什么", "不"]],
      ["他 [不] 是 老师。", "Lui non è un insegnante.", ["吗", "叫", "谁"]],
      ["她 是 [谁]？", "Chi è lei?", ["什么", "吗", "呢"]],
      ["你 叫 [什么] 名字？", "Come ti chiami?", ["谁", "吗", "是"]],
      ["我 叫 马可，你 [呢]？", "Mi chiamo Marco, e tu?", ["谁", "是", "不"]],
    ],
    nota: {
      t: "Come sono fatti i nomi cinesi",
      h: `<p>Il cognome viene prima ed è quasi sempre di una sillaba sola: [[王]], [[李]], [[高{Gāo}]]. Il nome segue e ha una o due sillabe. [[高明]] è quindi il signor Gao, di nome Ming.</p>
<p>I cognomi sono pochi: i cento più diffusi coprono la grande maggioranza della popolazione, e milioni di persone si chiamano [[王]] o [[李]]. I nomi invece sono liberi: i genitori li compongono scegliendo caratteri con un bel significato. [[小雪]] è «piccola neve».</p>
<p>[[请问]] è la formula gentile per fermare qualcuno prima di una domanda: «scusi, posso chiedere…».</p>`,
    },
  },

  {
    n: 3,
    zh: "你 是 哪 国 人？",
    it: "Di che paese sei?",
    sub: "Nazionalità, presentare un amico",
    goals: ["Dire di dove sei", "Presentare qualcuno con 这是…", "Usare 的, 也, 都 e 很"],
    dialoghi: [
      {
        titolo: "Di dove sei?",
        scena: "Marco e Xiaoxue continuano a chiacchierare.",
        righe: [
          ["小雪", "马可，你 是 哪 国 人？", "Marco, di che paese sei?"],
          ["马可", "我 是 意大利+人。你 呢？", "Sono italiano. E tu?"],
          ["小雪", "我 是 中国+人。", "Sono cinese."],
          ["马可", "认识 你 很 高兴！", "Piacere di conoscerti!"],
          ["小雪", "认识 你 我 也 很 高兴！", "Il piacere è anche mio!"],
        ],
      },
      {
        titolo: "Ti presento un'amica",
        scena: "Arriva Anna, una collega di Marco.",
        righe: [
          ["马可", "小雪，这 是 我 的 朋友 安娜。", "Xiaoxue, questa è la mia amica Anna."],
          ["小雪", "你好，安娜！你 也 是 意大利+人 吗？", "Ciao, Anna! Anche tu sei italiana?"],
          ["安娜", "是，我们 都 是 意大利+人。", "Sì, siamo tutti e due italiani."],
          ["小雪", "那 是 谁？他 也 是 你们 的 朋友 吗？", "E quello chi è? È un vostro amico anche lui?"],
          ["安娜", "不 是，他 是 我们 的 老师。", "No, è il nostro insegnante."],
        ],
      },
    ],
    grammatica: [
      {
        t: "的: «di», ma al contrario",
        h: `<div class="schema">chi possiede + 的 + cosa</div>
<p>[[我 的 朋友]] è «il mio amico», alla lettera «io-di-amico». L'ordine è rovesciato rispetto all'italiano: prima il possessore, poi [[的]], poi la cosa. «Il nome dell'insegnante» diventa [[老师 的 名字]].</p>
<p>Non esistono mio, mia, miei, mie: [[我 的]] vale per tutti. Lo stesso per [[你 的]], [[他 的]], [[我们 的]].</p>`,
        es: [["这 是 我 的 朋友。", "Questo è il mio amico."], ["那 是 你 的 老师 吗？", "Quello è il tuo insegnante?"], ["他们 的 老师 是 中国+人。", "Il loro insegnante è cinese."]],
      },
      {
        t: "也 e 都 stanno sempre davanti al verbo",
        h: `<div class="schema">soggetto + 也 / 都 + verbo</div>
<p>[[也]] è «anche», [[都]] è «tutti, entrambi». In italiano «anche» si sposta («anch'io», «sono anche…»), in cinese no: il posto è uno solo, dopo il soggetto e prima del verbo.</p>
<p>Se servono tutti e due, l'ordine è [[也 都]].</p>
<p class="occhio">[[都]] riassume quello che viene prima: quindi il soggetto deve essere plurale.</p>`,
        es: [["我 也 是 学生。", "Anch'io sono studente."], ["他们 都 是 中国+人。", "Loro sono tutti cinesi."], ["我们 也 都 是 学生。", "Anche noi siamo tutti studenti."]],
      },
      {
        t: "Gli aggettivi fanno da verbo: 很 + aggettivo",
        h: `<div class="schema">soggetto + 很 + aggettivo</div>
<p>Ecco la prima vera sorpresa. Per dire «sono contento» <b>non</b> si usa [[是]]: l'aggettivo fa già da verbo. Davanti ci va quasi sempre [[很]], che qui non vuol dire davvero «molto»: riempie il posto e basta.</p>
<p class="occhio">Sbagliato: 我是高兴. Giusto: [[我 很 高兴]]. Per negare: [[我 不 高兴]], senza [[很]].</p>`,
        es: [["我 很 高兴。", "Sono contento."], ["她 很 好。", "Lei sta bene."], ["老师 不 高兴。", "L'insegnante non è contento."]],
      },
      {
        t: "哪国人, 这 e 那",
        h: `<p>[[哪]] è «quale»: [[哪 国 人]] è «persona di quale paese». Per rispondere basta il nome del paese più [[人]]: [[中国+人]], [[意大利+人]].</p>
<p>[[这]] («questo») e [[那]] («quello») servono per indicare e presentare: [[这 是]]…, [[那 是]]…</p>
<p class="occhio">Attento ai toni: [[哪]] con il terzo tono è una domanda, [[那]] con il quarto è «quello».</p>`,
        es: [["你 是 哪 国 人？", "Di che paese sei?"], ["这 是 谁？", "Questo chi è?"], ["那 是 我 的 同学。", "Quello è un mio compagno di classe."]],
      },
    ],
    frasi: [
      ["你 是 哪 国 人？", "Di che paese sei?"],
      ["这 是 我 的 朋友。", "Questo è il mio amico."],
      ["我们 都 是 意大利+人。", "Siamo tutti italiani."],
      ["认识 你 很 高兴！", "Piacere di conoscerti!"],
      ["他 也 是 我 的 同学。", "Anche lui è un mio compagno di classe."],
      ["那 不 是 我们 的 老师。", "Quello non è il nostro insegnante."],
      ["她们 都 很 高兴。", "Loro sono tutte contente."],
    ],
    cloze: [
      ["这 是 我 [的] 朋友。", "Questo è il mio amico.", ["也", "都", "很"]],
      ["我 [也] 是 意大利+人。", "Anch'io sono italiano.", ["的", "哪", "吗"]],
      ["你 是 [哪] 国 人？", "Di che paese sei?", ["那", "这", "谁"]],
      ["认识 你 [很] 高兴。", "Piacere di conoscerti.", ["是", "的", "吗"]],
      ["他们 [都] 是 学生。", "Loro sono tutti studenti.", ["的", "很", "吗"]],
      ["[那] 是 谁？", "Quello chi è?", ["哪", "都", "也"]],
    ],
    nota: {
      t: "Il Paese di Mezzo e i paesi «a orecchio»",
      h: `<p>[[中国]] è fatto di [[中{zhōng}]] «centro» e [[国]] «paese»: il Paese di Mezzo. Molti nomi stranieri invece sono trascritti a orecchio, con caratteri scelti per il suono: [[意大利]] imita «Italia», [[米兰]] «Milano», [[罗马]] «Roma».</p>
<p>La formula è sempre la stessa: paese + [[人]] dà la nazionalità. E quando ti presentano qualcuno, [[认识 你 很 高兴]] è il «piacere» di rito.</p>`,
    },
  },

  {
    n: 4,
    zh: "你 今年 多 大？",
    it: "Quanti anni hai?",
    sub: "I numeri fino a 99, l'età",
    goals: ["Contare da 0 a 99", "Dire e chiedere l'età", "Capire perché qui il verbo essere sparisce"],
    dialoghi: [
      {
        titolo: "Quanti anni hai?",
        scena: "In pausa, davanti alla macchinetta del tè.",
        righe: [
          ["小雪", "马可，你 今年 多 大？", "Marco, quanti anni hai?"],
          ["马可", "我 今年 二十五 岁。你 呢？", "Ho venticinque anni. E tu?"],
          ["小雪", "我 二十三 岁。安娜 呢？", "Io ventitré. E Anna?"],
          ["马可", "她 也 二十五 岁。", "Anche lei ne ha venticinque."],
        ],
      },
      {
        titolo: "E tu, piccola?",
        scena: "Anna incontra la figlia di una vicina.",
        righe: [
          ["安娜", "你好！你 几 岁？", "Ciao! Quanti anni hai?"],
          ["Bambina", "我 五 岁。", "Ho cinque anni."],
          ["安娜", "他 是 谁？", "E lui chi è?"],
          ["Bambina", "他 是 我 的 朋友，他 六 岁。", "È il mio amico, ha sei anni."],
        ],
      },
    ],
    grammatica: [
      {
        t: "I numeri: basta arrivare a dieci",
        h: `<p>Impara le cifre da [[一]] a [[十]] e hai già tutti i numeri fino a 99, perché il cinese li costruisce come una moltiplicazione detta ad alta voce.</p>
<table class="mini"><tr><td>11</td><td>[[十一]]</td><td>dieci-uno</td></tr>
<tr><td>20</td><td>[[二十]]</td><td>due-dieci</td></tr>
<tr><td>25</td><td>[[二十五]]</td><td>due-dieci-cinque</td></tr>
<tr><td>99</td><td>[[九十九]]</td><td>nove-dieci-nove</td></tr></table>
<p>Niente «undici, dodici, venti, trenta» da imparare a memoria. Prova con il compositore qui sotto.</p>
<div data-w="numeri"></div>`,
        es: [["零", "zero"], ["十一", "undici"], ["四十七", "quarantasette"], ["六十八", "sessantotto"], ["九十九", "novantanove"]],
      },
      {
        t: "L'età senza il verbo essere",
        h: `<div class="schema">soggetto + numero + 岁</div>
<p>In italiano «ho 25 anni», in cinese alla lettera «io 25 anni»: né avere né essere. Quando il predicato è un numero (età, date, ore, prezzi) [[是]] non serve.</p>
<p class="occhio">Nella frase negativa invece [[是]] torna: [[他 不 是 二十 岁]].</p>`,
        es: [["我 二十五 岁。", "Ho venticinque anni."], ["她 今年 三十 岁。", "Lei quest'anno compie trent'anni."], ["他 不 是 二十 岁。", "Lui non ha vent'anni."]],
      },
      {
        t: "几岁 o 多大?",
        h: `<p>[[几]] chiede un numero piccolo, sotto la decina: [[你 几 岁？]] si dice quindi ai bambini. Agli adulti si chiede [[你 多 大？]], alla lettera «quanto grande?».</p>
<p>[[今年]] è «quest'anno». Le parole di tempo vanno prima del verbo, subito dopo il soggetto: [[我 今年]]… Abituati a quest'ordine, lo ritroverai sempre.</p>`,
        es: [["你 几 岁？", "Quanti anni hai? (a un bambino)"], ["你 今年 多 大？", "Quanti anni hai?"], ["你 的 朋友 多 大？", "Quanti anni ha il tuo amico?"]],
      },
    ],
    frasi: [
      ["你 今年 多 大？", "Quanti anni hai?"],
      ["我 今年 二十五 岁。", "Quest'anno ho venticinque anni."],
      ["他 的 朋友 三十 岁。", "Il suo amico ha trent'anni."],
      ["你 几 岁？", "Quanti anni hai? (a un bambino)"],
      ["我们 都 二十 岁。", "Abbiamo tutti vent'anni."],
      ["老师 今年 四十八 岁。", "L'insegnante ha quarantotto anni."],
    ],
    cloze: [
      ["我 今年 二十 [岁]。", "Ho vent'anni.", ["大", "几", "多"]],
      ["你 今年 [多] 大？", "Quanti anni hai?", ["几", "很", "哪"]],
      ["你 [几] 岁？", "Quanti anni hai? (a un bambino)", ["多", "哪", "什么"]],
      ["她 [也] 二十五 岁。", "Anche lei ha venticinque anni.", ["的", "吗", "呢"]],
      ["他 不 [是] 三十 岁。", "Lui non ha trent'anni.", ["很", "也", "的"]],
    ],
    nota: {
      t: "Numeri fortunati e sfortunati",
      h: `<p>[[四]] suona quasi come [[死{sǐ}]], «morire»: per questo molti palazzi saltano il quarto piano e nessuno vuole un numero di telefono pieno di quattro. [[八]] invece richiama [[发{fā}]], «arricchirsi», ed è il numero più ricercato: le Olimpiadi di Pechino sono cominciate l'8 agosto 2008 alle 8 e 8 di sera.</p>
<p>I cinesi contano fino a dieci con una mano sola: da uno a cinque come noi, da sei a dieci con gesti dedicati. Al mercato li vedrai usare di continuo.</p>`,
    },
  },

  {
    n: 5,
    zh: "我 家 有 四 口 人",
    it: "In famiglia siamo in quattro",
    sub: "La famiglia, avere, i classificatori",
    goals: ["Parlare della tua famiglia", "Usare 有 e 没有", "Contare le cose con i classificatori 个 e 口"],
    dialoghi: [
      {
        titolo: "Quanti siete in famiglia?",
        scena: "Xiaoxue vuole sapere tutto di Marco.",
        righe: [
          ["小雪", "马可，你 家 有 几 口 人？", "Marco, quanti siete in famiglia?"],
          ["马可", "我 家 有 四 口 人：爸爸、妈妈、姐姐 和 我。", "Siamo in quattro: papà, mamma, mia sorella maggiore e io."],
          ["小雪", "你 没有 哥哥 吗？", "Non hai un fratello maggiore?"],
          ["马可", "没有。你 呢？你 有 哥哥 吗？", "No. E tu? Hai un fratello maggiore?"],
          ["小雪", "我 没有 哥哥，我 有 两 个 弟弟 和 一 个 妹妹。", "Fratelli maggiori no: ho due fratelli minori e una sorella minore."],
          ["马可", "你 家 有 六 口 人！你 的 家人 都 好 吗？", "Siete in sei! I tuoi stanno tutti bene?"],
          ["小雪", "他们 都 很 好，谢谢！", "Stanno tutti bene, grazie!"],
        ],
      },
    ],
    grammatica: [
      {
        t: "有 e 没有: avere e non avere",
        h: `<div class="schema">soggetto + 有 / 没有 + cosa</div>
<p>[[有]] è «avere». È l'unico verbo che non si nega con [[不]]: il suo contrario è [[没有]], e basta. Per rispondere a una domanda ripeti il verbo: [[有]] oppure [[没有]].</p>
<p class="occhio">不有 non esiste. Nel parlato [[没有]] si accorcia spesso in [[没]].</p>`,
        es: [["我 有 一 个 姐姐。", "Ho una sorella maggiore."], ["他 没有 弟弟。", "Lui non ha fratelli minori."], ["你 有 妹妹 吗？", "Hai una sorella minore?"], ["我 没 弟弟，也 没 妹妹。", "Non ho né fratelli né sorelle minori."]],
      },
      {
        t: "I classificatori: 个 e 口",
        h: `<div class="schema">numero + classificatore + nome</div>
<p>In italiano diciamo «un bicchiere d'acqua», «due paia di scarpe», «tre fette di torta». In cinese una parolina così ci vuole <b>sempre</b>, tra il numero e il nome: si chiama classificatore. Non si può dire «due fratelli»: si dice «due [[个]] fratelli».</p>
<p>[[个]] è il classificatore tuttofare e va bene per le persone. [[口]], «bocca», conta i membri di una famiglia: quante bocche ci sono in casa.</p>`,
        es: [["一 个 朋友", "un amico"], ["三 个 学生", "tre studenti"], ["五 口 人", "cinque persone (di famiglia)"], ["你 有 几 个 哥哥？", "Quanti fratelli maggiori hai?"]],
      },
      {
        t: "Due: 二 oppure 两?",
        h: `<p>Il due ha due forme. [[二]] è la cifra: si usa per contare e dentro i numeri ([[十二]], [[二十]]). [[两]] si usa quando «due» è una quantità, cioè davanti a un classificatore: [[两 个 弟弟]].</p>
<p class="occhio">Mai 二个. Però [[十二 个]] e [[二十 个]] restano con [[二]].</p>`,
        es: [["两 个 妹妹", "due sorelle minori"], ["十二 个 学生", "dodici studenti"], ["我 家 有 两 口 人。", "In famiglia siamo in due."]],
      },
      {
        t: "和 unisce solo nomi, e 的 a volte sparisce",
        h: `<p>[[和]] è «e», ma lega soltanto nomi e pronomi: [[爸爸 和 妈妈]]. Non unisce mai due frasi o due verbi. In un elenco, tra un elemento e l'altro si usa la virgola a goccia 、 e [[和]] arriva solo prima dell'ultimo.</p>
<p>Con i familiari e le persone vicine, [[的]] di solito cade: [[我 妈妈]], [[你 家]], [[她 哥哥]].</p>`,
        es: [["爸爸 和 妈妈 都 很 好。", "Papà e mamma stanno bene."], ["我 妈妈 是 老师。", "Mia mamma è insegnante."], ["她 哥哥 三十 岁。", "Suo fratello maggiore ha trent'anni."]],
      },
    ],
    frasi: [
      ["你 家 有 几 口 人？", "Quanti siete in famiglia?"],
      ["我 有 两 个 弟弟。", "Ho due fratelli minori."],
      ["她 没有 姐姐。", "Lei non ha sorelle maggiori."],
      ["我 爸爸 和 妈妈 都 是 老师。", "Mio papà e mia mamma sono tutti e due insegnanti."],
      ["我 家 有 五 口 人。", "Nella mia famiglia siamo in cinque."],
      ["他 哥哥 今年 三十 岁。", "Suo fratello maggiore ha trent'anni."],
      ["你 有 几 个 妹妹？", "Quante sorelle minori hai?"],
    ],
    cloze: [
      ["我 [没有] 哥哥。", "Non ho fratelli maggiori.", ["不", "很", "都"]],
      ["我 有 [两] 个 弟弟。", "Ho due fratelli minori.", ["二", "口", "岁"]],
      ["你 家 有 几 [口] 人？", "Quanti siete in famiglia?", ["岁", "的", "和"]],
      ["爸爸 [和] 妈妈 都 很 好。", "Papà e mamma stanno bene.", ["也", "有", "是"]],
      ["她 有 一 [个] 姐姐。", "Ha una sorella maggiore.", ["口", "岁", "两"]],
    ],
    nota: {
      t: "Fratello non basta",
      h: `<p>In cinese non esiste una parola generica per «fratello» o «sorella»: devi sempre dire se è più grande o più piccolo di te. [[哥哥]] e [[姐姐]] sono i maggiori, [[弟弟]] e [[妹妹]] i minori. L'ordine di nascita conta, e in famiglia ci si chiama spesso così invece che per nome.</p>
<p>Avrai notato che queste parole raddoppiano la sillaba: [[爸爸]], [[妈妈]], [[哥哥]]. La seconda sillaba si pronuncia leggera, senza tono.</p>`,
    },
  },

  {
    n: 6,
    zh: "他 是 谁？",
    it: "Lui chi è?",
    sub: "Persone, figli, signore e signori",
    goals: ["Indicare qualcuno con 这个, 那个, 哪个", "Parlare di figli, fidanzati, signore e signori", "Fare domande del tipo 是不是 e 有没有"],
    dialoghi: [
      {
        titolo: "Una foto di famiglia",
        scena: "Xiaoxue mostra a Marco una foto sul telefono.",
        righe: [
          ["马可", "这 是 你 的 家人 吗？", "Questa è la tua famiglia?"],
          ["小雪", "是。这 是 我 姐姐，那 是 她 先生。", "Sì. Questa è mia sorella maggiore, quello è suo marito."],
          ["马可", "他们 有 孩子 吗？", "Hanno figli?"],
          ["小雪", "有，他们 有 两 个 孩子：一 个 儿子 和 一 个 女儿。", "Sì, ne hanno due: un maschio e una femmina."],
          ["马可", "这个 男 孩子 几 岁？", "Quanti anni ha questo bambino?"],
          ["小雪", "他 八 岁，他 妹妹 五 岁。", "Ha otto anni, la sorellina cinque."],
        ],
      },
      {
        titolo: "E quella signora?",
        scena: "Scorrono altre foto.",
        righe: [
          ["马可", "那个 女士 是 谁？", "Chi è quella signora?"],
          ["小雪", "她 是 我 妈妈 的 朋友，李 女士。", "È un'amica di mia mamma, la signora Li."],
          ["马可", "这个 人 呢？他 是 不{bu} 是 你 男朋友？", "E questo? È il tuo ragazzo?"],
          ["小雪", "不 是！他 是 我 弟弟。我 没有 男朋友。你 有 女朋友 吗？", "No! È mio fratello minore. Io non ho il ragazzo. Tu hai la ragazza?"],
          ["马可", "我 也 没有。", "Nemmeno io."],
        ],
      },
    ],
    grammatica: [
      {
        t: "这个, 那个, 哪个 + nome",
        h: `<div class="schema">这 / 那 / 哪 + 个 + nome</div>
<p>Da soli, [[这]] e [[那]] stanno bene davanti a [[是]]: [[这 是]]… Ma quando «questo» accompagna un nome serve il classificatore in mezzo: [[这个 人]], [[那个 孩子]], [[哪个 老师]].</p>
<p>Nel parlato sentirai spesso «zhèige», «nèige», «něige»: è la stessa parola, detta più in fretta.</p>`,
        es: [["这个 孩子 是 谁？", "Chi è questo bambino?"], ["那个 女士 是 我 的 老师。", "Quella signora è la mia insegnante."], ["哪个 是 你 哥哥？", "Qual è tuo fratello maggiore?"]],
      },
      {
        t: "La domanda «sì o no»: verbo + 不 + verbo",
        h: `<div class="schema">verbo + 不 + verbo</div>
<p>C'è un secondo modo di fare una domanda sì/no: offrire le due alternative. [[是 不{bu} 是]] è «è o non è?». Con [[有]] diventa [[有 没有]]. In questo tipo di domanda [[吗]] non si mette.</p>
<p>Nel mezzo, [[不]] si pronuncia leggero, quasi senza tono.</p>`,
        es: [["他 是 不{bu} 是 你 男朋友？", "È il tuo ragazzo?"], ["你 有 没有 女朋友？", "Hai la ragazza?"], ["你们 是 不{bu} 是 同学？", "Siete compagni di classe?"]],
      },
      {
        t: "男 e 女",
        h: `<p>[[男]] e [[女]] si attaccano davanti a un nome per dire il sesso: [[男 朋友]], [[女 老师]], [[男 孩子]], [[女 学生]]. Da soli non reggono: per dire «è una donna» si aggiunge [[的]], che qui sta per «una persona»: [[她 是 女 的]].</p>
<p class="occhio">[[男朋友]] e [[女朋友]] sono il fidanzato e la fidanzata. Un amico qualsiasi è solo [[朋友]].</p>`,
        es: [["我们 的 老师 是 女 的。", "La nostra insegnante è una donna."], ["她 有 两 个 男 孩子。", "Ha due figli maschi."], ["那个 男 的 是 谁？", "Chi è quell'uomo?"]],
      },
      {
        t: "先生, 女士, 小朋友",
        h: `<p>Come [[老师]], anche [[先生]] («signore») e [[女士]] («signora») seguono il cognome: [[王 先生]], [[李 女士]]. [[先生]] è anche «marito»: [[她 先生]].</p>
<p>[[小朋友]], alla lettera «piccolo amico», è il modo affettuoso per parlare di un bambino o per rivolgersi a lui.</p>`,
        es: [["王 先生，您 好！", "Buongiorno, signor Wang!"], ["李 女士 是 我们 的 老师。", "La signora Li è la nostra insegnante."], ["小朋友，你 几 岁？", "Piccolo, quanti anni hai?"]],
      },
    ],
    frasi: [
      ["那个 女士 是 谁？", "Chi è quella signora?"],
      ["他们 有 两 个 孩子。", "Loro hanno due figli."],
      ["她 是 不{bu} 是 你 女朋友？", "Lei è la tua ragazza?"],
      ["这个 男 孩子 是 我 儿子。", "Questo bambino è mio figlio."],
      ["我 女儿 今年 六 岁。", "Mia figlia ha sei anni."],
      ["小朋友，你 叫 什么 名字？", "Piccolo, come ti chiami?"],
      ["王 先生 有 没有 孩子？", "Il signor Wang ha figli?"],
    ],
    cloze: [
      ["他 是 我 [男朋友]。", "Lui è il mio ragazzo.", ["女朋友", "女儿", "女士"]],
      ["[那个] 人 是 谁？", "Chi è quella persona?", ["哪", "几", "们"]],
      ["你 有 [没有] 孩子？", "Hai figli?", ["不", "吗", "很"]],
      ["李 [女士]，您 好！", "Buongiorno, signora Li!", ["女儿", "女", "孩子"]],
      ["他们 有 一 个 儿子 和 一 个 [女儿]。", "Hanno un figlio e una figlia.", ["女士", "女朋友", "先生"]],
      ["这个 [小朋友] 五 岁。", "Questo bambino ha cinque anni.", ["先生", "女士", "老师"]],
    ],
    nota: {
      t: "小王 e 老张: i soprannomi di tutti i giorni",
      h: `<p>Tra colleghi e amici ci si chiama spesso con [[小{xiǎo}]] «piccolo» più il cognome: [[小王]] è «il giovane Wang». Con chi è più anziano o più esperto si usa [[老{lǎo}]] «vecchio»: [[老张{Lǎo_Zhāng}]]. Nessuno dei due è scortese: [[老{lǎo}]] è un segno di rispetto, lo stesso che trovi in [[老师]].</p>
<p>Per rivolgerti a uno sconosciuto vanno bene [[先生]] e [[女士]]. E con i bambini, sempre [[小朋友]].</p>`,
    },
  },
];
