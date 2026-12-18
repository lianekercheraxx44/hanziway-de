// German grammar guides. Frontmatter values are JSON-escaped (valid YAML).
import { writeFileSync } from 'node:fs';

const items = [
  {
    slug: 'word-order', title: 'Die grundlegende Wortstellung: Subjekt, Verb, Objekt', level: 'HSK 1',
    pattern: 'Subjekt + Verb + Objekt',
    summary: 'Chinesisch verwendet meist dieselbe Subjekt-Verb-Objekt-Stellung wie das Deutsche.',
    body: `Chinesisch folgt der **SVO-Stellung** (Subjekt–Verb–Objekt), wie es auch das Deutsche meist tut:\n\n- 我喝茶。— Ich trinke Tee.\n- 他学中文。— Er lernt Chinesisch.\n- 她买苹果。— Sie kauft Äpfel.\n\n## Zeit und Ort stehen vor dem Verb\n\nAnders als im Deutschen stehen Zeit und Ort **vor** der Handlung, nicht am Ende:\n\n- 我明天在学校见他。— Ich sehe ihn morgen in der Schule.\n- 我们在家吃饭。— Wir essen zu Hause.\n\nDie allgemeine Reihenfolge lautet: **wann + wo + wer + tut was**.\n\n## Keine Flexion, keine Zeitformen\n\nVerben verändern sich nie. 我喝茶, 他喝茶 und 我昨天喝茶 verwenden alle 喝. Zeit wird durch Wörter wie 昨天 (gestern) oder 明天 (morgen) angezeigt, nicht durch eine Formänderung des Verbs.`,
  },
  {
    slug: 'ma-question', title: 'Ja/Nein-Fragen mit 吗 (ma)', level: 'HSK 1',
    pattern: 'Aussage + 吗？',
    summary: 'Hänge ein einziges Partikel an eine Aussage, um eine Ja/Nein-Frage zu bilden.',
    body: `Wenn du **吗 (ma)** an das Ende einer Aussage hängst, wird daraus eine Ja/Nein-Frage. Das ist die einfachste Frageform im Chinesischen.\n\n- 你好吗？— Wie geht es dir?\n- 你是学生吗？— Bist du Student?\n- 你喜欢咖啡吗？— Magst du Kaffee?\n\nDie Wortstellung bleibt unverändert — anders als im Deutschen gibt es keine Inversion von Subjekt und Verb.\n\n## Wie man antwortet\n\nÜblicherweise wiederholt man das Verb:\n\n- 你是学生吗？— 是的，我是。/ 不是。\n- 你喜欢吗？— 喜欢。/ 不喜欢。\n\nEin isoliertes 是 (ja) oder 不 (nein) kann zu abrupt klingen; das Verb zu wiederholen klingt natürlicher.\n\n## Andere Frageformen\n\nFür „was / wo / wer“ benutze **kein** 吗, sondern ein Fragewort:\n\n- 你叫什么名字？— Wie heißt du?\n- 你去哪儿？— Wohin gehst du?\n\nFragewort und 吗 gleichzeitig zu verwenden ist ein häufiger Anfängerfehler.`,
  },
  {
    slug: 'question-words', title: 'Fragewörter: 什么, 谁, 哪儿', level: 'HSK 1',
    pattern: 'Fragewort an der Stelle der gesuchten Information',
    summary: 'Ersetze die gesuchte Information durch 什么, 谁 oder 哪儿 — die Wortstellung bleibt gleich.',
    body: `Chinesische Fragewörter bleiben an der Position der Information, die du wissen willst. Du stellst sie **nicht** wie im Deutschen an den Anfang.\n\n- 你叫什么名字？— Wie heißt du? (wörtlich: du heißt was Name)\n- 这是谁？— Wer ist das?\n- 你去哪儿？— Wohin gehst du?\n\n## Häufige Fragewörter\n\n| Wort | Bedeutung |\n| --- | --- |\n| 什么 (shén me) | was |\n| 谁 (shéi) | wer |\n| 哪儿 (nǎr) / 哪里 | wo |\n| 怎么 (zěn me) | wie |\n| 几 (jǐ) | wie viele (kleine Zahlen) |\n\n## Kein 吗 hinzufügen\n\nWenn ein Fragewort vorhanden ist, darfst du kein 吗 am Ende anhängen. 你叫什么名字吗？ist falsch. Verwende entweder ein Fragewort **oder** 吗, nie beides.`,
  },
  {
    slug: 'hen-adjective', title: '很 + Adjektiv: mehr als nur „sehr“', level: 'HSK 1',
    pattern: 'Subjekt + 很 + Adjektiv',
    summary: 'Warum Chinesisch 很好 sagt, auch wenn einfach „gut“ gemeint ist.',
    body: `Chinesische Adjektive funktionieren nicht wie deutsche. Du kannst nicht einfach 她漂亮 als vollständigen Satz sagen — du brauchst 很:\n\n- 她很漂亮。— Sie ist hübsch.\n- 今天很冷。— Es ist kalt heute.\n- 我很忙。— Ich bin beschäftigt.\n\nDas 很 (hěn) bedeutet hier oft **nicht** „sehr“. Es macht das Adjektiv lediglich zu einem Prädikat. Die Bedeutung „sehr“ ist schwach und kann in der Übersetzung wegfallen.\n\n## Wenn es wirklich „sehr“ heißen soll\n\nZur Betonung verwende 非常 (fēi cháng) oder 真的 (wirklich):\n\n- 她非常漂亮。— Sie ist sehr hübsch.\n- 今天真冷！— Es ist wirklich kalt heute!\n\n## Die Verneinung\n\nVerneine ein Adjektiv mit 不; 很 entfällt dann meist:\n\n- 我不忙。— Ich bin nicht beschäftigt.\n- 今天不冷。— Es ist nicht kalt heute.`,
  },
  {
    slug: 'zai-location', title: '在 + Ort: wo etwas passiert', level: 'HSK 1',
    pattern: 'Subjekt + 在 + Ort + Verb',
    summary: 'Setze den Ort mit 在 vor das Verb, nicht wie im Deutschen dahinter.',
    body: `Die Präposition 在 (zài) bedeutet „in / an / bei“ und steht **vor** dem Verb:\n\n- 我在家工作。— Ich arbeite zu Hause.\n- 他在学校学习。— Er lernt in der Schule.\n- 我们在饭馆吃饭。— Wir essen in einem Restaurant.\n\nDeutsch sagt „Ich arbeite zu Hause“; Chinesisch sagt 我在家工作 — wörtlich „ich zu Hause arbeite“.\n\n## 在 und 是 nicht verwechseln\n\n- 我在家。— Ich bin zu Hause. (Ort)\n- 我是学生。— Ich bin Student. (Identität)\n\n## Nach dem Ort fragen\n\nMit 在哪儿？:\n\n- 你在哪儿？— Wo bist du?\n- 洗手间在哪儿？— Wo ist die Toilette?`,
  },
  {
    slug: 'you-possession', title: '有 für Besitz und Existenz', level: 'HSK 1',
    pattern: 'Subjekt + 有 + Substantiv',
    summary: 'Ein Verb deckt sowohl „haben“ als auch „es gibt“ ab.',
    body: `Das Verb 有 (yǒu) bedeutet „haben“ und funktioniert für Personen und Dinge:\n\n- 我有一本书。— Ich habe ein Buch.\n- 他有一辆自行车。— Er hat ein Fahrrad.\n- 你有时间吗？— Hast du Zeit?\n\n## „Es gibt / es sind“\n\nOrt + 有 bedeutet auch „es gibt“:\n\n- 桌上有一杯茶。— Auf dem Tisch steht eine Tasse Tee.\n- 学校里有很多学生。— In der Schule gibt es viele Studenten.\n\n## Die Verneinung ist 没, nicht 不\n\nUm „nicht haben“ zu sagen, verwende 没 (méi) statt 不:\n\n- 我没有钱。— Ich habe kein Geld.\n- 我没时间。— Ich habe keine Zeit.\n\nMan sagt nicht 不有 — 没 ersetzt 有.`,
  },
  {
    slug: 'bu-mei', title: '不 und 没: zwei Arten von Verneinung', level: 'HSK 1',
    pattern: '不 + Verb (allgemein) / 没 + Verb (Vergangenheit)',
    summary: 'Wann man 不 verwendet und wann 没 — eine der ersten wichtigen Unterscheidungen.',
    body: `Chinesisch hat zwei Hauptwörter für „nicht“: 不 (bù) und 没 (méi).\n\n## 不 — allgemeine Verneinung\n\nVerwende 不 für Gewohnheiten, Absichten und Zustände:\n\n- 我不喝咖啡。— Ich trinke keinen Kaffee.\n- 他不去。— Er geht nicht.\n- 我不忙。— Ich bin nicht beschäftigt.\n\n## 没 — etwas ist nicht passiert\n\nVerwende 没 für vergangene Handlungen, die nicht stattfanden:\n\n- 我昨天没去。— Ich bin gestern nicht gegangen.\n- 我没买书。— Ich habe das Buch nicht gekauft.\n\nWichtig: Bei 没 entfällt 了 — 我没买了 ist falsch.\n\n## Besonderheit bei 有\n\n„Nicht haben“ ist immer 没(有), nie 不有:\n\n- 我没有时间。— Ich habe keine Zeit.`,
  },
  {
    slug: 'measure-words', title: 'Zählwörter (量词)', level: 'HSK 2',
    pattern: 'Zahl + Zählwort + Substantiv',
    summary: 'Zwischen Zahl und Substantiv steht im Chinesischen ein Zählwort.',
    body: `Man kann nicht direkt „drei Buch“ sagen. Zwischen Zahl und Substantiv steht ein **Zählwort** (量词, liàng cí):\n\n- 一本书 — ein Buch\n- 三个人 — drei Personen\n- 一只猫 — eine Katze\n\n## Die häufigsten Zählwörter\n\n| Zählwort | Verwendung | Beispiel |\n| --- | --- | --- |\n| 个 (gè) | allgemein, Personen | 一个人 |\n| 只 (zhī) | Tiere | 一只狗 |\n| 本 (běn) | Bücher | 两本书 |\n| 条 (tiáo) | Fische, lange Dinge | 一条鱼 |\n| 杯 (bēi) | Tassen, Gläser | 一杯茶 |\n\n## Mit 这 und 那\n\nAuch nach „dieser / jener“ steht das Zählwort: 这本书 (dieses Buch), 那个人 (jener Mensch).`,
  },
  {
    slug: 'le-completed', title: '了 für abgeschlossene Handlungen', level: 'HSK 2',
    pattern: 'Verb + 了',
    summary: 'Das Partikel 了 nach dem Verb zeigt an, dass eine Handlung abgeschlossen ist.',
    body: `Das Partikel 了 (le) nach einem Verb signalisiert, dass eine Handlung **abgeschlossen** ist:\n\n- 我买了一本书。— Ich habe ein Buch gekauft.\n- 他吃了晚饭。— Er hat zu Abend gegessen.\n- 我看了这个电影。— Ich habe diesen Film gesehen.\n\nEs ist nicht genau ein Past-Tense-Marker — es markiert Vollendung und erscheint oft bei vergangenen Ereignissen.\n\n## 了 mit einem konkreten Objekt\n\nBei einem konkreten Objekt steht oft noch ein Zählwort oder eine ähnliche Angabe:\n\n- 我买了一本书。— Ich habe ein Buch gekauft.\n- 我买了书。— Ich habe Bücher gekauft. (weniger konkret)\n\n## Die Verneinung\n\nBei einer abgeschlossenen Handlung, die nicht stattfand, verwendet man 没 (nicht 不) und **lässt 了 weg**:\n\n- 我没买书。— Ich habe das Buch nicht gekauft.\n- 他没来。— Er ist nicht gekommen.\n\n我没买了 ist ein häufiger Fehler — 没 und 了 passen hier nicht zusammen.`,
  },
  {
    slug: 'bi-comparison', title: 'Vergleiche mit 比: „mehr als“', level: 'HSK 2',
    pattern: 'A + 比 + B + Adjektiv',
    summary: 'Vergleiche zwei Dinge mit 比 — das Adjektiv steht nach dem verglichenen Nomen.',
    body: `Um zu sagen „A ist … als B“, verwendet man **A + 比 + B + Adjektiv**:\n\n- 他比我高。— Er ist größer als ich.\n- 今天比昨天冷。— Heute ist es kälter als gestern.\n- 中文比英文难。— Chinesisch ist schwieriger als Englisch.\n\nDas Adjektiv steht **nach** B, nicht vor 比.\n\n## Den Unterschied genannt machen\n\nHänge ein Maß nach dem Adjektiv an:\n\n- 他比我高一点。— Er ist etwas größer als ich.\n- 这个比那个贵很多。— Das hier ist viel teurer als das da.\n\n## Vergleichen mit 没\n\nUm zu sagen „A ist nicht so … wie B“, verwende 没 (oder 没有) statt 比:\n\n- 我没他高。— Ich bin nicht so groß wie er.\n- 今天没昨天冷。— Heute ist es nicht so kalt wie gestern.\n\nDafür verwendet man nicht 不比 — 没 ist die Standardform.`,
  },
  {
    slug: 'modal-verbs', title: '会, 能, 可以: drei Wege für „können“', level: 'HSK 2',
    pattern: 'Subjekt + Modalverb + Verb',
    summary: 'Lerne, wann man 会 (können), 能 (in der Lage sein) und 可以 (dürfen) verwendet.',
    body: `Das Deutsche verwendet „können“ für mehrere Bedeutungen; Chinesisch unterscheidet drei Wörter.\n\n## 会 — etwas können (gelerntes Können)\n\n- 我会说中文。— Ich kann Chinesisch sprechen.\n- 他会游泳。— Er kann schwimmen.\n\n## 能 — in der Lage sein (Fähigkeit oder Möglichkeit)\n\n- 我今天不能来。— Ich kann heute nicht kommen.\n- 这个杯子能装很多水。— Diese Tasse kann viel Wasser fassen.\n\n## 可以 — dürfen (Erlaubnis)\n\n- 我可以进来吗？— Darf ich hereinkommen?\n- 你可以在这里抽烟。— Du darfst hier rauchen.\n\nIm Alltag überschneiden sich 能 und 可以 oft bei Fähigkeiten. 会 bedeutet immer ein gelerntes Können und wird bei Sprachkenntnissen zuerst verwendet.`,
  },
  {
    slug: 'zhengzai-progressive', title: '正在 + Verb: gerade jetzt', level: 'HSK 2',
    pattern: 'Subjekt + 正在 + Verb',
    summary: 'Drücke aus, dass eine Handlung genau jetzt im Gange ist.',
    body: `Steht 正在 (zhèng zài) vor dem Verb, ist die Handlung gerade jetzt im Gange:\n\n- 我正在吃饭。— Ich esse gerade.\n- 他在睡觉。— Er schläft gerade.\n- 我们正在学习中文。— Wir lernen gerade Chinesisch.\n\nDas kürzere 在 hat dieselbe Funktion:\n\n- 我在看书。— Ich lese gerade ein Buch.\n\n## Verneinung\n\nVerneint wird mit 没(有), nicht mit 不:\n\n- 我没在吃饭。— Ich esse gerade nicht.\n\n## Keine Zeitform nötig\n\nObwohl es wie das deutsche „ichesse gerade“ klingt, verändert sich das Verb nicht. Die Zeit wird durch Wörter wie 现在 (jetzt) oder 正在 angegeben.`,
  },
  {
    slug: 'guo-experience', title: '过 für Erfahrungen in der Vergangenheit', level: 'HSK 3',
    pattern: 'Verb + 过',
    summary: 'Sprich über Dinge, die du mindestens einmal getan hast, ohne Fokus auf den Zeitpunkt.',
    body: `Setze 过 (guo) nach ein Verb, um auszudrücken, dass du die Erfahrung gemacht hast:\n\n- 我去过北京。— Ich war schon einmal in Peking.\n- 他吃过饺子吗？— Hast du schon einmal Jiaozi gegessen?\n- 我没看过这个电影。— Ich habe diesen Film nie gesehen.\n\nDer Fokus liegt darauf, **ob** etwas passiert ist, nicht auf dem genauen Zeitpunkt.\n\n## 过 versus 了\n\n- 我去了北京。— Ich bin nach Peking gereist. (eine bestimmte Reise, abgeschlossen)\n- 我去过北京。— Ich war in Peking. (Erfahrung, irgendwann)\n\nWenn du eine genaue Zeit nennst, ist 了 natürlicher: 我去年去了北京。\n\n## Die Verneinung\n\nVerwende 没(有) + Verb + 过:\n\n- 我没去过上海。— Ich war noch nie in Schanghai.`,
  },
  {
    slug: 'zhe-state', title: '着 für einen andauernden Zustand', level: 'HSK 3',
    pattern: 'Verb + 着',
    summary: 'Beschreibe einen Zustand, der andauert — etwa „tragen“, „sitzen“, „halten“.',
    body: `Das Partikel 着 (zhe) folgt einem Verb und beschreibt einen Zustand, der nach der Handlung weiterbesteht:\n\n- 他穿着一件红衣服。— Er trägt ein rotes Kleidungsstück.\n- 门开着。— Die Tür ist offen.\n- 她坐着看书。— Sie sitzt und liest.\n\nEs ähnelt dem deutschen „-end“, beschreibt aber einen **Zustand**, keine laufende Tätigkeit.\n\n## 着 plus eine zweite Handlung\n\nEin häufiges Muster ist „V着 + V“, wobei die erste Handlung die Szene setzt:\n\n- 他笑着说话。— Er sprach mit einem Lächeln.\n- 我躺着听音乐。— Ich höre Musik, während ich liege.\n\n## Nicht mit 在 verwechseln\n\n在 + Verb betont eine laufende Handlung (我正在吃饭 — ich esse gerade). 着 beschreibt den resultierenden Zustand (门开着 — die Tür ist offen).`,
  },
  {
    slug: 'ba-construction', title: 'Die 把-Konstruktion', level: 'HSK 4',
    pattern: 'Subjekt + 把 + Objekt + Verb + Ergebnis',
    summary: 'Stelle ein bestimmtes Objekt in den Vordergrund und betone, was damit passiert.',
    body: `Mit 把 (bǎ) stellst du das Objekt nach vorne und betonst, was damit geschieht:\n\n- 我把门打开了。— Ich habe die Tür geöffnet.\n- 他把杯子打破了。— Er hat die Tasse zerbrochen.\n- 请把作业交给我。— Bitte gib mir die Hausaufgaben ab.\n\nStruktur: **Subjekt + 把 + Objekt + Verb + Ergebnis/sonstige Angabe**.\n\n## Das Verb darf nicht allein stehen\n\nNach 把 braucht das Verb meist ein Komplement, ein 了 oder eine Richtung:\n\n- 我把书放在桌上。— Ich habe das Buch auf den Tisch gelegt. (Ergebnis/Ort)\n- 把灯关了。— Mach das Licht aus. (了)\n- 他把门推开了。— Er hat die Tür aufgeschoben. (Ergebnis)\n\n„我把书看“ ist unvollständig — ergänze ein Ergebnis: 我把书看完了 (ich habe das Buch zu Ende gelesen).\n\n## Das Objekt muss bestimmt sein\n\n把 führt ein konkretes, bekanntes Objekt ein: 把**那本**书 (dieses Buch), nicht 把一本书 (ein Buch).`,
  },
  {
    slug: 'bei-passive', title: 'Das Passiv mit 被', level: 'HSK 4',
    pattern: 'Objekt + 被 + Täter + Verb',
    summary: 'Sag, was mit etwas passiert ist — und von wem — mit 被.',
    body: `被 (bèi) markiert das Passiv. Das betroffene Ding steht zuerst, gefolgt von 被 und dem Verursacher:\n\n- 我的钱包被偷了。— Meine Geldbörse wurde gestohlen.\n- 这本书被他借走了。— Dieses Buch wurde von ihm ausgeliehen.\n- 窗户被风吹开了。— Das Fenster wurde vom Wind aufgedrückt.\n\n## Wenn der Verursacher unbekannt oder unwichtig ist\n\nDer Täter kann weggelassen werden:\n\n- 我的自行车被偷了。— Mein Fahrrad wurde gestohlen. (von jemandem Unbekannten)\n\n## 被 ist nicht immer negativ\n\nFrüher wurde 被 für unangenehme Ereignisse verwendet; im heutigen Chinesisch kommt es auch neutral oder positiv vor:\n\n- 他被选为班长。— Er wurde zum Klassensprecher gewählt.\n\n## Im Vergleich zum Deutschen\n\nDeutsche Passivsätze nutzen „werden + Partizip II“; Chinesisch verwendet 被 + Täter + Verb, ohne dass sich das Verb verändert.`,
  },
];

function q(s) { return JSON.stringify(s); }
let n = 0;
for (const g of items) {
  const md = `---\ntitle: ${q(g.title)}\nlevel: ${q(g.level)}\npattern: ${q(g.pattern)}\nsummary: ${q(g.summary)}\npublishedAt: "2026-12-18"\n---\n\n${g.body.trim()}\n`;
  writeFileSync(`src/content/grammar/${g.slug}.md`, md, 'utf8');
  n++;
}
console.log(`Generated ${n} German grammar entries.`);
