import type { Locale } from '@/lib/site';
import type { TopicFaq } from './types';

type FaqPairs = [question: string, answer: string][];

const extra: Record<string, Record<Locale, FaqPairs>> = {
  'nearby/saranda-promenade': {
    en: [['Can I fit this walk between ferries?', 'Yes. From the terminal, stay near the port end and turn back in time for boarding.'], ['Where can I take a break in the shade?', 'Use the town-side cafés around the central seafront and return to the open path for the view.']],
    sq: [['A e bëj shëtitjen mes dy trageteve?', 'Po. Nga terminali qëndroni pranë skajit të portit dhe kthehuni në kohë për imbarkim.'], ['Ku të pushoj në hije?', 'Zgjidhni një kafene nga ana e qytetit pranë qendrës dhe kthehuni në shëtitore për pamjen.']],
    zh: [['两班渡轮之间能顺路走一段吗？','可以。从码头出发，在港口一侧走一小段，按登船时间提前折返。'], ['哪里适合找阴凉休息？','在市中心滨水区靠街的一侧找咖啡馆，休息后再回到步道看海。']],
    it: [['Posso passeggiare tra due traghetti?', 'Sì. Rimani sul lato del porto e torna al terminal con anticipo per l’imbarco.'], ['Dove posso riposarmi all’ombra?', 'Fermati in un caffè sul lato città del lungomare centrale, poi torna sul percorso per la vista.']],
    fr: [['Puis-je me promener entre deux ferries ?', 'Oui. Reste du côté du port et garde assez de temps pour revenir embarquer.'], ['Où faire une pause à l’ombre ?', 'Arrête-toi dans un café côté ville, au centre du front de mer, puis retourne sur la promenade.']],
  },
  'nearby/monastery-of-forty-saints': {
    en: [['What happens if I come on a Monday?', 'The site is closed on Mondays in the off-season. In summer the published schedule is daily.'], ['How do I avoid booking a ride to the wrong hill?', 'Show the driver the monastery pin and say Manastiri i 40 Shenjtorëve. Use a separate booking for the castle.']],
    sq: [['Çfarë ndodh nëse vij të hënën?', 'Jashtë sezonit siti mbyllet të hënën. Në verë orari i publikuar është i përditshëm.'], ['Si të shmang kodrën e gabuar kur marr taksi?', 'Tregojini shoferit pikën në hartë dhe thoni Manastiri i 40 Shenjtorëve. Për kalanë caktoni udhëtim tjetër.']],
    zh: [['周一可以参观吗？','淡季周一关闭，夏季按公告每天开放。'], ['打车怎么避免走错山头？','给司机看修道院地图，报阿语名 Manastiri i 40 Shenjtorëve。去城堡另外叫车。']],
    it: [['Che succede se arrivo di lunedì?', 'In bassa stagione il sito è chiuso il lunedì. In estate l’orario pubblicato vale tutti i giorni.'], ['Come evito di farmi portare sulla collina sbagliata?', 'Mostra al conducente la mappa e indica Manastiri i 40 Shenjtorëve. Prenota un viaggio separato per il castello.']],
    fr: [['Et si je viens un lundi ?', 'Le site ferme le lundi hors saison. En été, les horaires publiés s’appliquent tous les jours.'], ['Comment éviter de me faire déposer sur la mauvaise colline ?', 'Montre le repère au chauffeur et indique Manastiri i 40 Shenjtorëve. Prévois un trajet séparé pour le château.']],
  },
  'nearby/ksamil': {
    en: [['Are sunbeds and boat trips part of one beach price?', 'No. Read the posted price for each service before agreeing to it.'], ['What if the shoreline path ends at a jetty?', 'Go back to the village street and rejoin the shore at the next signed public access.']],
    sq: [['A përfshihen shezlongët dhe varkat në një çmim?', 'Jo. Lexoni çmimin e afishuar për secilin shërbim para se ta pranoni.'], ['Çfarë të bëj nëse shtegu mbaron te një mol?', 'Kthehuni në rrugën e fshatit dhe dilni sërish në breg te hyrja tjetër publike e shënuar.']],
    zh: [['躺椅和坐船是同一笔费用吗？','两项服务分别收费，先看报价再选择。'], ['步道走到码头断开怎么办？','回到村道，从下一处标示的公共入口重返海边。']],
    it: [['Lettini e barche sono inclusi nella stessa tariffa?', 'No. Controlla il prezzo esposto per ogni servizio prima di accettarlo.'], ['E se il sentiero termina a un pontile?', 'Torna alla strada del paese e raggiungi il mare dal successivo accesso pubblico segnalato.']],
    fr: [['Les transats et les bateaux sont-ils compris dans le même prix ?', 'Non. Vérifie le prix affiché de chaque service avant de l’accepter.'], ['Que faire si le chemin s’arrête à un ponton ?', 'Reviens à la rue du village et retrouve le rivage au prochain accès public balisé.']],
  },
  'nearby/butrint-national-park': {
    en: [['What is the last entry in winter?', 'From 1 November through 31 March, last entry is 15:00 even though the site closes at 17:30.'], ['Does the entrance fee change in 2027?', 'Yes. The foundation announced 1,200 ALL for an individual and 1,000 ALL per person for groups starting 1 January 2027.']],
    sq: [['Kur është hyrja e fundit në dimër?', 'Nga 1 nëntori deri më 31 mars, hyrja e fundit është në 15:00 dhe siti mbyllet në 17:30.'], ['A ndryshon bileta në 2027?', 'Po. Fondacioni njoftoi nga 1 janari 2027 tarifën 1 200 lekë individuale dhe 1 000 lekë për person në grup.']],
    zh: [['冬季最晚几点进场？','11 月 1 日至次年 3 月 31 日，15:00 停止入场，17:30 闭园。'], ['2027 年门票会调整吗？','会。基金会公告自 2027 年 1 月 1 日起，散客票 1,200 列克，团体每人 1,000 列克。']],
    it: [['Qual è l’ultimo ingresso in inverno?', 'Dal 1º novembre al 31 marzo è alle 15:00, con chiusura alle 17:30.'], ['Il prezzo cambia nel 2027?', 'Sì. La fondazione ha annunciato dal 1º gennaio 2027 1.200 ALL per il biglietto individuale e 1.000 ALL a persona in gruppo.']],
    fr: [['Quelle est la dernière entrée en hiver ?', 'Du 1er novembre au 31 mars, l’entrée s’arrête à 15 h et le site ferme à 17 h 30.'], ['Le tarif change-t-il en 2027 ?', 'Oui. La fondation annonce, dès le 1er janvier 2027, 1 200 ALL en individuel et 1 000 ALL par personne en groupe.']],
  },
};

export function nearbyFaq(slug: string, locale: Locale): TopicFaq[] {
  return extra[slug]?.[locale].map(([q, a]) => ({ q, a })) ?? [];
}
