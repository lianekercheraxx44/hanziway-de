// German graded readings: Chinese text kept, notes & comprehension in German.
import { writeFileSync } from 'node:fs';

const items = [
  {
    slug: 'my-family', title: 'Meine Familie', level: 'HSK 1', summary: 'Eine kurze Vorstellung der Familienmitglieder — einfache Sätze, die du für deine eigene Familie wiederverwenden kannst.',
    wordCount: 85, readTime: '2 Min. Lesezeit',
    body: `这是我家。我家有四个人：爸爸、妈妈、妹妹和我。\n\n我爸爸很高，他喜欢看报纸。我妈妈很忙，她在工作。我妹妹很小，她喜欢玩。我不忙，我喜欢看书。\n\n我们住在一个小房子里。我们有两只猫。猫很可爱。\n\n我很爱我的家。周末我们一起吃饭，聊天。我很开心。\n\n---\n\n**Vokabeln (Anmerkungen)**\n\n- 家人 (jiā rén) — Familienmitglied\n- 爸爸 / 妈妈 (bà ba / mā ma) — Papa / Mama\n- 妹妹 (mèi mei) — jüngere Schwester\n- 忙 (máng) — beschäftigt\n- 可爱 (kě ài) — niedlich, lieb\n- 一起 (yì qǐ) — zusammen\n\n**Verständnisfragen**\n1. Wie viele Personen sind in der Familie?\n2. Was macht der Papa gern?\n3. Wie viele Katzen haben sie?`,
  },
  {
    slug: 'a-day-at-school', title: 'Ein Tag in der Schule', level: 'HSK 1', summary: 'Ein Student durchlebt einen typischen Tag — Zeiten, Fächer und Pläne nach der Schule.',
    wordCount: 95, readTime: '2 Min. Lesezeit',
    body: `我每天早上七点起床。七点半吃早饭，然后去学校。\n\n学校八点上课。我喜欢的课是中文和音乐。中文老师很好，她说话很慢。中午我和朋友一起吃饭。\n\n下午四点下课。我有时候去图书馆看书，有时候和朋友打球。五点半我回家。\n\n晚上我写作业，然后看电视。我十点睡觉。\n\n---\n\n**Vokabeln (Anmerkungen)**\n\n- 起床 (qǐ chuáng) — aufstehen\n- 上课 / 下课 (shàng kè / xià kè) — Unterricht beginnen / enden\n- 然后 (rán hòu) — danach\n- 有时候 (yǒu shí hou) — manchmal\n- 图书馆 (tú shū guǎn) — Bibliothek\n- 作业 (zuò yè) — Hausaufgaben\n\n**Verständnisfragen**\n1. Um wie viel Uhr steht der Erzähler auf?\n2. Welche Fächer mag er?\n3. Was macht er nach den Hausaufgaben?`,
  },
  {
    slug: 'morning-market', title: 'Ein Morgen auf dem Markt', level: 'HSK 2', summary: 'Eine kleine Geschichte über den Frühstückseinkauf — alltägliches Chinesisch, das du wiederverwenden kannst.',
    wordCount: 120, readTime: '3 Min. Lesezeit',
    body: `今天是星期六。早上八点，我和朋友去市场。市场里有很多人，很热闹。\n\n我想买水果。我看见苹果，问："多少钱？" 卖东西的人说："十块。" 我买了两个苹果。\n\n朋友想买茶。他问："有茶吗？" 人说："有。" 朋友买了一杯茶，八块。\n\n我们吃面包，喝茶，聊了很多。我很开心。下次还来。\n\n---\n\n**Vokabeln (Anmerkungen)**\n\n- 市场 (shì chǎng) — Markt\n- 热闹 (rè nao) — lebhaft, geschäftig\n- 多少钱？ (duō shao qián?) — Wie viel kostet das?\n- 块 (kuài) — umgangssprachliche Einheit für Yuan\n- 下次还来 (xià cì hái lái) — „beim nächsten Mal wieder kommen“\n\n**Verständnisfragen**\n1. Welcher Wochentag ist es?\n2. Was hat der Erzähler gekauft?\n3. Wie viel kostete der Tee?`,
  },
  {
    slug: 'shopping-for-clothes', title: 'Kleidung einkaufen', level: 'HSK 2', summary: 'Ein praktischer Dialog im Kleidungsgeschäft mit Preisen, Größen und Anprobieren.',
    wordCount: 140, readTime: '3 Min. Lesezeit',
    body: `星期六我和朋友去商店买衣服。商店里有很多衣服，颜色很好看。\n\n我看上一件蓝色的上衣，问店员："这件多少钱？" 店员说："一百二十块。" 我觉得有点贵，问："有便宜一点的吗？"\n\n店员给我看一件白色的，八十块。我试了一下，很合适。我买了这件白上衣。\n\n朋友买了一条裤子，花了九十块。我们还买了一双袜子。\n\n我们买完东西，去旁边的咖啡店喝咖啡。今天很开心。\n\n---\n\n**Vokabeln (Anmerkungen)**\n\n- 商店 (shāng diàn) — Laden, Geschäft\n- 店员 (diàn yuán) — Verkäufer(in)\n- 试 (shì) — anprobieren\n- 合适 (hé shì) — passen, geeignet\n- 便宜 (pián yi) — günstig\n- 花 (huā) — ausgeben (Geld)\n\n**Verständnisfragen**\n1. Wie viel kostete das erste Oberteil?\n2. Was hat der Erzähler schließlich gekauft?\n3. Was haben sie nach dem Einkaufen gemacht?`,
  },
  {
    slug: 'at-the-restaurant', title: 'Im Restaurant', level: 'HSK 2', summary: 'Essen bestellen, Empfehlungen erfragen und die Rechnung bezahlen im chinesischen Restaurant.',
    wordCount: 150, readTime: '3 Min. Lesezeit',
    body: `晚上我和同学去饭馆吃饭。饭馆不大，但是人很多，很热闹。\n\n服务员给我们菜单。我想吃米饭和炒菜，同学想吃面条。我问服务员："有什么推荐？" 服务员说："我们的饺子很好吃。"\n\n我们点了饺子、一个炒菜和两碗米饭。菜来得很快，味道很好。饺子特别好吃。\n\n吃完以后，我要买单。服务员说一共八十五块。我付了钱，我们离开饭馆。\n\n下次我还想来这里。\n\n---\n\n**Vokabeln (Anmerkungen)**\n\n- 饭馆 (fàn guǎn) — Restaurant\n- 服务员 (fú wù yuán) — Kellner(in)\n- 菜单 (cài dān) — Speisekarte\n- 推荐 (tuī jiàn) — empfehlen\n- 点菜 (diǎn cài) — bestellen\n- 买单 (mǎi dān) — die Rechnung bezahlen\n\n**Verständnisfragen**\n1. Was empfahl der Kellner?\n2. Wie hoch war die Rechnung?\n3. Will der Erzähler wiederkommen?`,
  },
  {
    slug: 'taking-a-taxi', title: 'Ein Taxi nehmen', level: 'HSK 2', summary: 'Eine kurze Geschichte über das Unterwegssein in der Stadt mit nützlichen Redewendungen für Reisende.',
    wordCount: 130, readTime: '3 Min. Lesezeit',
    body: `今天早上我起晚了。我住的地方离公司很远，坐地铁要四十分钟。我怕迟到，所以决定打车。\n\n我站在路边招手，一辆出租车停下来了。司机问："您去哪儿？" 我说："去中央大街，麻烦快一点。"\n\n路上有点堵车，但是司机开车很稳。二十分钟后我们到了。一共三十五块。\n\n我给了司机四十块，说："不用找了。" 司机笑着说谢谢。\n\n我没有迟到。以后出门我要早点出发。\n\n---\n\n**Vokabeln (Anmerkungen)**\n\n- 打车 (dǎ chē) — ein Taxi nehmen\n- 司机 (sī jī) — Fahrer(in)\n- 堵车 (dǔ chē) — Verkehrsstau\n- 麻烦 (má fan) — „könnten Sie …“, Umstände\n- 找钱 (zhǎo qián) — Wechselgeld geben\n- 出发 (chū fā) — losfahren, aufbrechen\n\n**Verständnisfragen**\n1. Warum hat der Erzähler ein Taxi genommen?\n2. Wie lange dauerte die Fahrt?\n3. Wie viel hat er bezahlt?`,
  },
  {
    slug: 'the-four-seasons', title: 'Die vier Jahreszeiten', level: 'HSK 3', summary: 'Eine beschreibende Betrachtung der Jahreszeiten in Nordchina mit reichem, aber zugänglichem Wortschatz.',
    wordCount: 220, readTime: '4 Min. Lesezeit',
    body: `中国北方有四个明显的季节。每个季节都有自己的颜色、味道和声音。\n\n春天来的时候，天气慢慢变暖。树长出绿叶，花也开了。三月的风还有一点凉，但是人们已经脱下厚衣服。孩子们喜欢放风筝。\n\n夏天很热，有时候下雨。下雨以后，空气很清新。人们吃西瓜，喝冷饮。晚上大家在树下乘凉，聊到很晚。\n\n秋天是最舒服的季节。天气凉爽，天空很蓝。树叶变成黄色和红色，非常漂亮。这个季节水果很多，苹果、梨、葡萄都成熟了。\n\n冬天很冷，常常下雪。雪覆盖了这个城市，到处都是白色。人们穿羽绒服、戴帽子和手套。孩子们堆雪人、打雪仗，虽然手很冷，但是很开心。\n\n我最喜欢秋天，因为它不冷也不热。你呢？\n\n---\n\n**Vokabeln (Anmerkungen)**\n\n- 季节 (jì jié) — Jahreszeit\n- 变暖 (biàn nuǎn) — wärmer werden\n- 风筝 (fēng zheng) — Drachen\n- 清新 (qīng xīn) — frisch (Luft)\n- 乘凉 (chéng liáng) — im Sommer die Kühle genießen\n- 覆盖 (fù gài) — bedecken\n- 羽绒服 (yǔ róng fú) — Daunenjacke\n- 堆雪人 (duī xuě rén) — einen Schneemann bauen\n\n**Verständnisfragen**\n1. Welche Jahreszeit mag der Erzähler am liebsten, und warum?\n2. Was machen die Leute im Sommer abends?\n3. Welche Wörter beschreiben den Herbst in diesem Text?`,
  },
  {
    slug: 'a-trip-to-beijing', title: 'Eine Reise nach Peking', level: 'HSK 3', summary: 'Ein Reisetagebuch: die Große Mauer, die Verbotene Stadt und Essen in einer alten Hutong-Gasse.',
    wordCount: 240, readTime: '4 Min. Lesezeit',
    body: `上个星期我去北京旅游，住了五天。这是我第一次去北京，所以很兴奋。\n\n第一天我去了故宫。故宫很大，有很多房子和院子。我跟着导游听故事，学到了很多历史知识。下午我去了天安门广场，拍了很多照片。\n\n第二天我们去爬长城。长城比我想象的还要壮观。爬到高处的时候，我有点累，但是风景非常美。我们在那里待了三个小时。\n\n第三天我坐地铁去了一个老胡同。胡同很窄，两边是老房子。我在一家小店吃了炸酱面，味道很好。还买了一把折扇作纪念。\n\n最后两天我参观了博物馆，喝了茶，还在公园里散步。北京既古老又现代，我很喜欢。下次我想带家人一起来。\n\n---\n\n**Vokabeln (Anmerkungen)**\n\n- 旅游 (lǚ yóu) — reisen\n- 导游 (dǎo yóu) — Reiseführer(in)\n- 壮观 (zhuàng guān) — beeindruckend, prächtig\n- 胡同 (hú tòng) — schmale alte Gasse\n- 炸酱面 (zhá jiàng miàn) — Nudeln mit Bohnensauce\n- 纪念 (jì niàn) — Andenken, Erinnerung\n- 古老 (gǔ lǎo) — uralt\n\n**Verständnisfragen**\n1. Wie lange blieb der Erzähler in Peking?\n2. Was hat er am zweiten Tag gemacht?\n3. Was hat er als Andenken gekauft?`,
  },
  {
    slug: 'making-dumplings', title: 'Jiaozi herstellen', level: 'HSK 3', summary: 'Eine Familie trifft sich zum Jiaozi-Machen — eine warme Geschichte mit Wortschatz zu Essen und Abläufen.',
    wordCount: 210, readTime: '4 Min. Lesezeit',
    body: `冬至那天，我们全家一起包饺子。奶奶负责和面，爸爸做馅儿，妈妈擀皮，我负责包。\n\n一开始我包得很难看，饺子总是站不住。奶奶教我把边捏紧，放的时候不要太满。练了几个以后，我包的饺子慢慢像样了。\n\n馅儿是猪肉白菜的。妈妈还在几个饺子里放了硬币，说谁吃到就代表有新运气。大家都笑。\n\n水开了，饺子下锅。它们浮上来以后，又煮了一会儿。我们蘸着醋和酱油吃，热乎乎的，特别香。\n\n一家人围在一起吃饭，聊天，很热闹。我觉得包饺子不只是做饭，更重要的是在一起。\n\n---\n\n**Vokabeln (Anmerkungen)**\n\n- 包饺子 (bāo jiǎo zi) — Jiaozi herstellen\n- 和面 (huó miàn) — Teig kneten\n- 馅儿 (xiànr) — Füllung\n- 擀皮 (gǎn pí) — Teigblätter ausrollen\n- 捏 (niē) — kneifen, drücken\n- 浮 (fú) — schwimmen, aufsteigen\n- 蘸 (zhàn) — eintauchen (in Sauce)\n\n**Verständnisfragen**\n1. Welche Füllung hat die Familie verwendet?\n2. Was hat die Mutter in einige Jiaozi gegeben?\n3. Was hat der Erzähler von der Großmutter gelernt?`,
  },
  {
    slug: 'a-busy-weekend', title: 'Ein volles Wochenende', level: 'HSK 4', summary: 'Ein längerer Text mit Bindewörtern — wie sich ein Wochenende von Freitagabend bis Montag entwickelt.',
    wordCount: 320, readTime: '5 Min. Lesezeit',
    body: `上周末我过得很忙，但是很有意思。\n\n星期五晚上，我本来打算早点睡，结果朋友打电话来，邀我去看电影。电影十点才结束，回家已经十一点半了。第二天早上我起得很晚。\n\n星期六上午，我先把上周没洗的衣服洗了，又打扫了房间。中午随便吃了点东西。下午约了牙医，检查了一下牙齿。医生说我刷牙的方法不对，还教我怎么用牙线。\n\n星期天更忙。早上我去超市买东西，人很多，排队排了很久。回家以后，我花了两个小时准备周一的报告。中午朋友来找我，我们一起做饭，边做边聊。虽然有点累，但是心情很好。\n\n晚上我早早睡了。星期一早上，我顺利地交了报告，还得到了领导的表扬。忙了两天，我觉得很值得。\n\n---\n\n**Vokabeln (Anmerkungen)**\n\n- 本来 (běn lái) — ursprünglich\n- 结果 (jié guǒ) — als Ergebnis\n- 随便 (suí biàn) — einfach, beliebig\n- 约 (yuē) — einen Termin vereinbaren\n- 牙线 (yá xiàn) — Zahnseide\n- 排队 (pái duì) — anstehen, Schlange stehen\n- 表扬 (biǎo yáng) — loben\n- 值得 (zhí de) — lohnenswert\n\n**Verständnisfragen**\n1. Warum steht der Erzähler am Samstag spät auf?\n2. Was sagte der Zahnarzt?\n3. Was machte das anstrengende Wochenende lohnenswert?`,
  },
  {
    slug: 'letter-from-a-friend', title: 'Ein Brief von einem Freund', level: 'HSK 2', summary: 'Ein freundlicher Brief auf Chinesisch — eine natürliche Möglichkeit, Alltagsvokabeln zu sehen.',
    wordCount: 130, readTime: '3 Min. Lesezeit',
    body: `你好！\n\n好久不见。你最近怎么样？我很好，就是有点忙。\n\n我现在在北京学习中文。学校很大，老师很好。我每天上午上课，下午自己看书或者和朋友聊天。我的中文进步了，但是听力还不太好。\n\n下个月我打算去上海旅游。你有时间的话，我们可以一起见面。\n\n请回信，告诉我你的消息。\n\n你的朋友\n李明\n\n---\n\n**Vokabeln (Anmerkungen)**\n\n- 好久不见 (hǎo jiǔ bú jiàn) — lange nicht gesehen\n- 最近 (zuì jìn) — kürzlich, in letzter Zeit\n- 进步 (jìn bù) — Fortschritt machen\n- 听力 (tīng lì) — Hörverständnis\n- 打算 (dǎ suàn) — vorhaben, planen\n- 回信 (huí xìn) — antworten (auf einen Brief)\n\n**Verständnisfragen**\n1. Wo lernt der Freund Chinesisch?\n2. Was findet er schwer?\n3. Wohin plant er im nächsten Monat zu reisen?`,
  },
  {
    slug: 'learning-chinese', title: 'Chinesisch lernen', level: 'HSK 1', summary: 'Ein sehr einfacher Text darüber, warum und wie man Chinesisch lernt — ideal für den Einstieg.',
    wordCount: 90, readTime: '2 Min. Lesezeit',
    body: `我叫李明。我是学生。我学中文。\n\n中文很难，但是很有意思。我每天学习一个小时。我写代码，也看中文书。\n\n我的老师是中国人。她很好。我喜欢听她说话。\n\n我想去中国。我想说很好的中文。\n\n---\n\n**Vokabeln (Anmerkungen)**\n\n- 学生 (xué sheng) — Student(in)\n- 难 (nán) — schwierig\n- 有意思 (yǒu yì si) — interessant\n- 每天 (měi tiān) — jeden Tag\n- 小时 (xiǎo shí) — Stunde\n- 中国 (Zhōng guó) — China\n\n**Verständnisfragen**\n1. Wer ist der Erzähler?\n2. Wie lange lernt er jeden Tag?\n3. Wohin möchte er reisen?`,
  },
];

function q(s) { return JSON.stringify(s); }
let n = 0;
for (const r of items) {
  const md = `---\ntitle: ${q(r.title)}\nlevel: ${q(r.level)}\nsummary: ${q(r.summary)}\nwordCount: ${r.wordCount}\nreadTime: ${q(r.readTime)}\npublishedAt: "2026-12-18"\n---\n\n${r.body.trim()}\n`;
  writeFileSync(`src/content/reading/${r.slug}.md`, md, 'utf8');
  n++;
}
console.log(`Generated ${n} German reading entries.`);
