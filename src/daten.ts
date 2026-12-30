import { loesungenSv } from './sachverstaendige';

/** Alle Texte, die an mehreren Stellen gebraucht werden: Seiten, JSON-LD und llms.txt. */
export const firma = {
	name: 'CoSystems',
	mail: 'landgraf@pivot-pilot.com',
	/** Öffentliche Nummer: Kontakt, Impressum und JSON-LD */
	telefon: '+49 1516 1858793',
	termin: 'https://cal.com/milo-landgraf-ukae2u/discovery-call-pivot-pilot',
	strasse: 'Karl-Marx-Platz 9',
	plz: '06242',
	ort: 'Braunsbedra OT Roßbach',
	kurz: 'CoSystems baut KI-Agenten für Immobilienmakler und Immobiliengutachter in Deutschland. Sie erledigen Anrufe, Rückrufe, Mails und Verwaltung, damit mehr Zeit für Kunden bleibt.',
};

/** Founding Partner: Stand von Hand pflegen, muss immer stimmen. Gilt für das Banner ganz oben und die Kostenseite. */
export const plaetze = { belegt: 2, gesamt: 10 };

/** `link` und `fuer` nutzt die FAQ-Seite: weiterführende Seite und Zielgruppen für den Filter. */
export type Frage = { f: string; a: string; link?: readonly [pfad: string, text: string]; fuer?: string };

export const loesungen = [
	{
		slug: 'immobilienmakler/ki-telefonassistent',
		demo: 'anruf',
		farbe: 'blau',
		kurz: 'KI-Telefonagent',
		zum: 'KI-Telefonagenten',
		ein: 'KI-Telefonagent',
		titel: 'Geht ran, wenn Sie nicht können',
		teaser: 'Sie zeigen eine Wohnung, und Ihre Anrufer bekommen trotzdem sofort Auskunft. Nach dem Termin sehen Sie im CRM, wer etwas wollte.',
		h1: ['KI-Telefonagent', 'für Immobilienmakler'],
		seoTitel: 'KI-Telefonagent für Immobilienmakler',
		seoText: 'Auskunft auch während der Besichtigung: Der KI-Telefonagent für Immobilienmakler beantwortet Anrufe, schickt Exposés und notiert Rückrufe.',
		was: 'Ein KI-Telefonagent für Immobilienmakler, oft auch KI-Telefonassistent genannt, ist ein KI-Agent, der Anrufe entgegennimmt, wenn im Büro niemand rangehen kann. Er beantwortet Fragen zur Immobilie, verschickt das Exposé und notiert den Rückruf im CRM. Interessenten bekommen so auch abends, am Wochenende und während einer Besichtigung eine Antwort, ohne dass Sie am Telefon sitzen müssen.',
		nicht: 'Er hält niemanden hin. Wer einen Menschen sprechen möchte, wird weitergeleitet oder bekommt einen Rückruf. Verhandlungen und verbindliche Zusagen bleiben bei Ihnen.',
		fragen: [
			{ f: 'Merken Anrufer, dass sie mit einer KI sprechen?', a: 'Ja, und das ist Absicht. Zu Beginn jedes Anrufs sagt der KI-Agent, dass eine KI das Gespräch führt und dass es transkribiert wird. Danach spricht er in natürlichem Ton weiter.' },
			{ f: 'Was passiert, wenn der KI-Agent eine Frage nicht beantworten kann?', a: 'Dann leitet er an Ihr Büro weiter. Ist dort niemand erreichbar, nimmt er Name, Nummer und Anliegen auf und legt einen Rückrufwunsch an.' },
			{ f: 'Kann ich meine bestehende Telefonnummer behalten?', a: 'Ja. Der KI-Agent wird an Ihre vorhandene Nummer angebunden. Wann er rangeht, legen wir gemeinsam fest: immer, nur bei besetzt oder nur außerhalb der Bürozeiten.' },
			{ f: 'Welche Fragen zur Immobilie kann der KI-Agent beantworten?', a: 'Alle, zu denen in Ihren Objektdaten etwas steht, zum Beispiel Zimmerzahl, Fläche, Lage oder Ausstattung. Fehlt eine Angabe, rät er nicht. Er notiert die Frage, und Ihr Büro meldet sich.' },
			{ f: 'Was macht der KI-Agent, wenn ein Eigentümer verkaufen möchte?', a: 'Er behandelt den Anruf nach Ihren Regeln, zum Beispiel mit direkter Weiterleitung an Sie. Sind Sie gerade nicht erreichbar, nimmt er Name, Nummer und Angaben zur Immobilie auf und legt einen Rückruf an.' },
			{ f: 'Worin unterscheidet er sich von einem Anrufbeantworter?', a: 'Ein Anrufbeantworter nimmt nur auf. Der KI-Agent führt ein Gespräch, beantwortet Fragen, verschickt das Exposé und legt die Aufgabe im CRM an.' },
		] as Frage[],
	},
	{
		slug: 'immobilienmakler/ki-rueckruf-assistent',
		demo: 'rueckruf',
		farbe: 'gelb',
		kurz: 'KI-Rückrufagent',
		zum: 'KI-Rückrufagenten',
		ein: 'KI-Rückrufagent',
		titel: 'Ruft zurück, bevor es andere tun',
		teaser: 'Wer bei Ihnen anfragt, bekommt gleich einen Anruf. Sie übernehmen, wenn Wunsch, Budget und Zeitplan schon geklärt sind.',
		h1: ['KI-Rückrufagent', 'für Immobilienmakler'],
		seoTitel: 'KI-Rückrufagent für Immobilienmakler',
		seoText: 'Neue Interessenten bekommen sofort einen Rückruf: Der KI-Rückrufagent für Immobilienmakler klärt Budget, Lage und Zeitplan, bevor Sie übernehmen.',
		was: 'Ein KI-Rückrufagent für Immobilienmakler ist ein KI-Agent, der Interessenten anruft, sobald ihre Anfrage eingeht. Er fragt, was gesucht wird, und hält Budget, Lage und Zeitplan fest. Wer direkt nach der Anfrage angerufen wird, ist noch mitten im Thema. Solche Leads sind heißer und werden statistisch eher zu Kunden.',
		nicht: 'Er macht keine Kaltakquise. Angerufen werden Menschen, die bei Ihnen angefragt haben oder dem Anruf zugestimmt haben.',
		fragen: [
			{ f: 'Wie schnell ruft der KI-Agent nach einer Anfrage an?', a: 'Der Anruf startet automatisch, sobald die Anfrage in Ihrem System ankommt. Uhrzeiten, zu denen nicht angerufen werden soll, legen wir vorher fest.' },
			{ f: 'Ist es erlaubt, Interessenten automatisch anzurufen?', a: 'Entscheidend ist, dass die Person angefragt oder dem Anruf zugestimmt hat. Welche Einwilligung Ihr Fall braucht, sollte Ihre Rechtsberatung prüfen. Wir bauen den Ablauf danach.' },
			{ f: 'Woher kennt der KI-Agent die Kontakte?', a: 'Aus Ihrem CRM, Ihrem Webformular oder einer Liste, die Sie freigeben. Die Ergebnisse schreibt er an dieselbe Stelle zurück.' },
			{ f: 'Was passiert, wenn niemand ans Telefon geht?', a: 'Dann versucht er es später noch einmal. Wie oft und in welchem Abstand, legen Sie fest. Bleibt es dabei, sehen Sie im CRM, dass der Kontakt nicht erreicht wurde.' },
			{ f: 'Sagt der KI-Agent, dass er eine KI ist?', a: 'Ja, gleich zu Beginn. Er nennt den Namen Ihres Büros, sagt, dass eine KI spricht und dass das Gespräch transkribiert wird. Wer lieber mit einem Menschen reden möchte, bekommt einen Rückruf von Ihnen.' },
		] as Frage[],
	},
	{
		slug: 'immobilienmakler/ki-email-assistent',
		demo: 'post',
		farbe: 'gruen',
		kurz: 'KI-E-Mail-Agent',
		zum: 'KI-E-Mail-Agenten',
		ein: 'KI-E-Mail-Agent',
		titel: 'Räumt auf, bevor Sie den Laptop öffnen',
		teaser: 'Sie öffnen morgens ein aufgeräumtes Postfach. Wichtiges steht oben, und für die üblichen Fragen liegt schon eine Antwort bereit.',
		h1: ['KI-E-Mail-Agent', 'für Immobilienmakler'],
		seoTitel: 'KI-E-Mail-Agent für Immobilienmakler',
		seoText: 'Morgens ein aufgeräumtes Postfach: Der KI-E-Mail-Agent für Immobilienmakler sortiert Mails, leitet sie weiter und bereitet Antworten vor.',
		was: 'Ein KI-E-Mail-Agent für Immobilienmakler ist ein KI-Agent, mit dem Sie nicht mehr in Ihrem Postfach versinken. Er liest und sortiert neue Mails und bereitet Ihnen direkt Antworten vor. Rechnungen und Mängelmeldungen gibt er an die zuständige Person weiter.',
		nicht: 'Er verschickt keine Antworten von allein. Entwürfe bleiben Entwürfe, bis ein Mensch sie freigibt.',
		fragen: [
			{ f: 'Verschickt die KI E-Mails in meinem Namen?', a: 'Nicht ohne Sie. Der KI-Agent legt Entwürfe in Ihr Postfach. Sie prüfen und senden. Einzelne Standardmails lassen sich auf Wunsch automatisieren.' },
			{ f: 'Funktioniert das mit Outlook und Gmail?', a: 'Der KI-Agent arbeitet in Ihrem vorhandenen Postfach, zum Beispiel in Outlook oder Gmail. Sie brauchen kein neues Mailprogramm.' },
			{ f: 'Was macht der KI-Agent bei unklaren E-Mails?', a: 'Er rät nicht. Mails, die er nicht sicher zuordnen kann, bleiben sichtbar für Ihr Team liegen.' },
			{ f: 'Klingen die Antworten nach unserem Büro?', a: 'Das ist das Ziel. Wir richten die Entwürfe an Ihren eigenen Mails aus: Anrede, Ton, übliche Formulierungen und Signatur. In der Testphase korrigieren wir, was noch nicht passt.' },
			{ f: 'Kann der KI-Agent mit mehreren Postfächern arbeiten?', a: 'Ja, wenn Sie ihm den Zugriff geben. Häufig sind das ein gemeinsames Postfach wie info@ und einzelne persönliche. Welche dazugehören, bestimmen Sie.' },
		] as Frage[],
	},
	{
		slug: 'immobilienmakler/individueller-ki-assistent',
		demo: 'eigen',
		farbe: 'rot',
		kurz: 'Individueller KI-Agent',
		zum: 'individuellen KI-Agenten',
		ein: 'individueller KI-Agent',
		titel: 'Übernimmt, was nur bei Ihnen anfällt',
		teaser: 'Exposés abtippen, Unterlagen sortieren, Übersichten pflegen: Sagen Sie uns, was in Ihrem Büro ständig liegen bleibt. Wir bauen den KI-Agenten, der es erledigt.',
		h1: ['Individueller KI-Agent', 'für Ihr Maklerbüro'],
		seoTitel: 'Individueller KI-Agent für Immobilienmakler',
		seoText: 'Exposétexte, Unterlagen, Dateneingabe: Wir bauen einen individuellen KI-Agenten für Ihr Maklerbüro, der erledigt, was bei Ihnen ständig liegen bleibt.',
		was: 'Ein individueller KI-Agent übernimmt eine Aufgabe, für die es keine fertige Lösung gibt. Wie alle unsere KI-Agenten bauen wir ihn passend zu Ihren Abläufen. Das Besondere: Hier bestimmen Sie auch die Aufgabe. Den Anfang machen Sie. Sie sammeln, was im Alltag Zeit kostet. Danach prüfen wir gemeinsam, was sich lohnt.',
		check: [
			['Was wiederholt sich jede Woche?', 'Aufgaben, die immer gleich ablaufen, eignen sich am besten.'],
			['Was tippen Sie doppelt ab?', 'Daten, die von einem Programm ins nächste wandern, kann ein KI-Agent übertragen.'],
			['Was bleibt oft liegen?', 'Alles, was wichtig ist und trotzdem ständig nach hinten rutscht, gehört auf die Liste.'],
			['Was hält Ihr Team auf?', 'Fragen Sie herum. Wer die Arbeit macht, kennt die besten Beispiele.'],
		],
		nicht: 'Nicht jede Idee lohnt sich. Braucht eine Aufgabe Fingerspitzengefühl oder fällt sie nur selten an, raten wir davon ab. Das sagen wir im Gespräch, bevor Kosten entstehen.',
		fragen: [
			{ f: 'Wie bereite ich mich auf das Gespräch vor?', a: 'Notieren Sie eine Woche lang, was sich wiederholt und wie viel Zeit es kostet. Stichworte reichen. Ob etwas technisch machbar ist, müssen Sie nicht wissen, das prüfen wir.' },
			{ f: 'Was ist, wenn mir nichts einfällt?', a: 'Dann gehen wir im Erstgespräch gemeinsam eine typische Woche durch. Meist zeigen sich dabei schnell die ersten Aufgaben.' },
			{ f: 'Welche Aufgaben lassen sich automatisieren?', a: 'Aufgaben, die regelmäßig vorkommen, klaren Regeln folgen und mit digitalen Daten arbeiten. Entscheidungen, Verhandlungen und persönliche Beratung bleiben bei Ihnen.' },
			{ f: 'Was unterscheidet ihn von ChatGPT?', a: 'ChatGPT wartet, bis jemand eine Frage eintippt. Ein individueller KI-Agent ist mit Ihren Programmen verbunden und startet von selbst, zum Beispiel wenn eine neue Immobilie angelegt wird.' },
			{ f: 'Können wir später etwas ändern?', a: 'Ja. Abläufe ändern sich, und der KI-Agent lässt sich anpassen. Das können Sie mit der Anleitung selbst machen oder an uns abgeben.' },
		] as Frage[],
	},
] as const;

export type Loesung = (typeof loesungen)[number] | (typeof loesungenSv)[number];

/** Zielgruppen mit ihren Lösungsseiten: Menü, Footer, Übersicht und llms.txt. */
export const nischen = [
	{ name: 'Immobilienmakler', pfad: 'immobilienmakler', text: 'Welche Arbeit KI-Agenten im Maklerbüro erledigen und was beim Menschen bleibt', kosten: 'Was kostet ein KI-Agent für Makler?', liste: loesungen },
	{ name: 'Immobiliengutachter', pfad: 'immobiliengutachter', text: 'Welche Arbeit KI-Agenten für Immobiliengutachter erledigen und was beim Menschen bleibt', kosten: 'Was kostet ein KI-Agent für Immobiliengutachter?', liste: loesungenSv },
] as const;

/** Projektphasen: Titel, Text, Kartenfarbe. */
export const schritte = [
	['Bedarfsanalyse', 'In einem gemeinsamen Gespräch schauen wir, was Sie die meiste Zeit kostet: wiederkehrende Prozesse, Anliegen und Systeme. Wir identifizieren, wo KI-Agenten den größten Hebel haben, und definieren klare Übergabepunkte an Ihr Team.', 'blau'],
	['Workflow-Design', 'Wir modellieren Ihre Workflows, nicht nur einen KI-Agenten. Regeln, Verantwortlichkeiten und Eskalationen werden festgelegt. Sie bekommen keine One-size-fits-all-Lösung, sondern Infrastruktur, die zu Ihrem Unternehmen passt.', 'gelb'],
	['Prototyp und Feedback', 'Sie bekommen früh einen ersten lauffähigen Prototyp Ihrer Workflows. Sie testen ihn mit echten Anfragen und sehen sofort, wie der KI-Agent reagiert und dokumentiert. Wir passen die Abläufe so lange an, bis sie sich für Sie und Ihr Team natürlich und zuverlässig anfühlen.', 'gruen'],
	['Integration', 'Wir verbinden Ihre KI-Agenten mit den Systemen, die Sie bereits nutzen. Telefonanlage, E-Mail, CRM, ERP und Ticketsystem werden per API, Webhook oder nativer Schnittstelle angebunden.', 'rot'],
	['Finale Tests & Inbetriebnahme', 'Bevor wir live gehen, testen wir gemeinsam realitätsnahe Szenarien. Wir prüfen Edge Cases, Übergaben an Ihr Team und das Verhalten unter Last. Erst wenn alles stabil und nachvollziehbar ist, schalten wir den Live-Betrieb frei.', 'blau'],
	['Laufende Betreuung', 'Nach der Inbetriebnahme lassen wir Sie nicht allein. Auf Wunsch überwachen wir die Workflows, analysieren Anfragen und erkennen Verbesserungspotenziale. Neue Use Cases und angepasste Regeln setzen wir für Sie um, ohne dass Sie internes IT-Personal binden müssen.', 'gelb'],
] as const;

export const fragen: Frage[] = [
	{ f: 'Was macht CoSystems?', a: 'CoSystems baut KI-Agenten für Immobilienmakler und Immobiliengutachter in Deutschland. Sie nehmen Anrufe an, rufen Interessenten und Auftraggeber zurück, bereiten Mails vor und erinnern an fehlende Unterlagen. So bleibt mehr Zeit für Kunden, Besichtigungen und Gutachten.' },
	{ f: 'Was ist ein KI-Agent?', a: 'Ein KI-Agent ist ein Programm, das eine Aufgabe selbstständig erledigt. Im Maklerbüro nimmt er zum Beispiel einen Anruf an, verschickt das Exposé und legt den Rückruf im CRM an. Was er darf, legen Sie vorher fest. Viele sagen dazu auch KI-Assistent.' },
	{ f: 'Welche Arbeit nehmen KI-Agenten Maklern und Immobiliengutachtern ab?', a: 'Bei Maklern geht es meist um Interessenten, Exposés und Besichtigungen. Bei Immobiliengutachtern geht es um Anfragen zur Immobilienbewertung, Ortstermine und Unterlagen. Beratung und Bewertung bleiben in beiden Fällen beim Menschen.' },
	{ f: 'Ersetzen KI-Agenten meine Mitarbeiter?', a: 'Nein. Sie übernehmen Aufgaben, die sich ständig wiederholen: gleiche Fragen beantworten, Anrufe weiterleiten, Notizen anlegen. Ihr Team hat dadurch mehr Zeit für Beratung und Verhandlung.' },
	{ f: 'Muss ich meine Software wechseln?', a: 'Nein. Die KI-Agenten arbeiten mit Ihren vorhandenen Programmen, zum Beispiel onOffice, Outlook oder Gmail. Voraussetzung ist eine Schnittstelle. Ob Ihre Software eine hat, klären wir im Erstgespräch.' },
	{ f: 'Was kostet ein KI-Agent?', a: 'Sie zahlen einmalig für Aufbau und Anbindung. Der Preis richtet sich nach dem Umfang und steht vor Projektstart fest. Fällig wird er erst, wenn alles fertig vor Ihnen steht. Laufende Kosten der genutzten Dienste zahlen Sie direkt an die Anbieter, Wartung durch uns ist freiwillig.' },
	{ f: 'Wie wird der Datenschutz geregelt?', a: 'Vor dem Start schließen wir einen Vertrag zur Auftragsverarbeitung. Sie legen fest, welche Daten die KI sehen darf. Telefoniert sie für Sie, werden die Transkripte in Datenbanken in der EU gespeichert, und Anrufer erfahren zu Beginn, dass eine KI spricht und das Gespräch transkribiert wird.' },
	{ f: 'Brauche ich technisches Vorwissen?', a: 'Nein. Sie erklären uns, wie Ihr Büro arbeitet, den Rest übernehmen wir. Zur Übergabe bekommen Sie alle Zugänge und eine verständliche Anleitung.' },
];

export const faqSchema = (liste: readonly Frage[]) => ({
	'@type': 'FAQPage',
	mainEntity: liste.map((x) => ({ '@type': 'Question', name: x.f, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

/** Unterseiten für llms.txt: Pfad, Linktext, ein Satz zum Inhalt. */
export const seiten = [
	['loesungen', 'Alle Lösungen', 'Für Anrufe, Rückrufe, E-Mails und eigene Abläufe'],
	['ablauf', 'Ablauf', 'Sechs Phasen von der Bedarfsanalyse bis zur laufenden Betreuung'],
	['betreuung', 'Betreuung', 'Auswertung, Änderungen, Hilfe bei Störungen und freiwillige Wartung'],
	['kosten', 'Kosten', 'Woraus sich der Preis zusammensetzt und wann bezahlt wird'],
	['integrationen', 'Integrationen', 'Anbindung an onOffice, Outlook, Gmail und weitere Software'],
	['sicherheit', 'KI und Datenschutz', 'Auftragsverarbeitung, Speicherort, KI-Hinweis im Gespräch'],
	['ueber-uns', 'Über uns', 'CoSystems auf einen Blick'],
	['team', 'Team', 'Milo Landgraf und Alexander Moseliani, die Gründer von CoSystems'],
	['referenzen', 'Referenzen', 'Projekte mit Maklern'],
	['kontakt', 'Kontakt', 'E-Mail, Telefon und Anschrift'],
	['fragen', 'Fragen', 'Antworten auf alle häufigen Fragen'],
] as const;

/* Zitat auf der Startseite, bis eine Kundenstimme freigegeben ist. Übersetzt aus dem Aktionärsbrief 2016 (veröffentlicht im April 2017):
   "Though less visible, much of the impact of machine learning will be of this type – quietly but meaningfully improving core operations."
   Foto: src/assets/bilder/jeff-bezos.jpg, zugeschnitten, gemeinfrei (DoD, Senior Master Sgt. Adrian Cadiz, 5. Mai 2016)
   https://commons.wikimedia.org/wiki/File:Secretary_of_Defense_Ash_Carter_meets_with_Jeff_Bezos,_May_5,_2016_(1)_(cropped).jpg */
export const zitat = {
	text: 'Auch wenn man es weniger sieht: Ein großer Teil der Wirkung von maschinellem Lernen wird darin liegen, zentrale Abläufe leise, aber spürbar zu verbessern.',
	name: 'Jeff Bezos',
	quelle: 'Gründer von Amazon, Aktionärsbrief 2016 (aus dem Englischen übersetzt)',
	link: 'https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders',
};

/* PLATZHALTER: durch echte Kundennamen ersetzen, sobald die Freigaben da sind.
   Optional mit Logo: Datei in public/kunden/ ablegen und als `logo` eintragen. */
export const kunden: { name: string; logo?: string }[] = [
	{ name: 'Kunde Eins' },
	{ name: 'Kunde Zwei' },
];

/** Kennzahlen auf der Startseite. `von` ist der Startwert der Zählanimation. */
export const zahlen = [
	{ zahl: 12, von: 72, nach: ' Stunden', text: 'bis Sie bei Problemen eine Antwort haben' },
	{ zahl: 365, von: 0, nach: ' Tage', text: 'im Jahr arbeiten Ihre KI-Agenten' },
	{ zahl: 0, von: 500, nach: ' €', text: 'fällig, bevor Ihr KI-Agent fertig ist' },
];

/** Menü: Gruppen klappen am Desktop auf (Links in Spalten je Zielgruppe, `pfad` führt zu deren Übersicht, oder einfach als Liste), Einträge mit `pfad` sind direkte Links. */
export const menue = [
	{
		titel: 'Lösungen',
		spalten: [
			{
				titel: 'Für Immobilienmakler',
				pfad: 'immobilienmakler',
				links: [
					['immobilienmakler/ki-telefonassistent', 'KI-Telefonagent', 'Nimmt Anrufe an'],
					['immobilienmakler/ki-rueckruf-assistent', 'KI-Rückrufagent', 'Meldet sich bei Interessenten'],
					['immobilienmakler/ki-email-assistent', 'KI-E-Mail-Agent', 'Sortiert Ihr Postfach'],
					['immobilienmakler/individueller-ki-assistent', 'Individueller KI-Agent', 'Gebaut für Ihre Abläufe'],
				],
			},
			{
				titel: 'Für Immobiliengutachter',
				pfad: 'immobiliengutachter',
				links: [
					['immobiliengutachter/ki-telefonassistent', 'KI-Telefonagent', 'Nimmt Gutachtenanfragen auf'],
					['immobiliengutachter/ki-rueckruf-assistent', 'KI-Rückrufagent', 'Bestätigt Ortstermine'],
					['immobiliengutachter/ki-email-assistent', 'KI-E-Mail-Agent', 'Ordnet Mails und Unterlagen'],
					['immobiliengutachter/individueller-ki-assistent', 'Individueller KI-Agent', 'Für alles rund ums Gutachten'],
				],
			},
		],
		karte: { pfad: 'loesungen', farbe: 'blau', titel: 'Welcher KI-Agent passt zu Ihnen?', link: 'Alle Lösungen' },
	},
	{
		titel: 'So arbeiten wir',
		spalten: [{ titel: '', links: [
			['ablauf', 'Ablauf', 'Vom Gespräch zum Livegang'],
			['integrationen', 'Integrationen', 'onOffice, Outlook, Gmail'],
			['sicherheit', 'KI und Datenschutz', 'Was mit den Daten passiert'],
			['betreuung', 'Betreuung', 'Was nach dem Start passiert'],
		] }],
		karte: { pfad: 'kosten', farbe: 'gelb', titel: 'Bezahlt wird, wenn er fertig ist.', link: 'Kosten' },
	},
	{ titel: 'Kosten', pfad: 'kosten' },
	{
		titel: 'Unternehmen',
		spalten: [{ titel: '', links: [
			['ueber-uns', 'Über uns', 'CoSystems auf einen Blick'],
			['team', 'Team', 'Mit wem Sie sprechen'],
			// Wieder aufnehmen, sobald die erste echte Fallstudie steht:
			// ['referenzen', 'Referenzen', 'Projekte mit Maklern'],
		] }],
		karte: { pfad: 'fragen', farbe: 'gruen', titel: 'Was Sie vor dem Start wissen sollten', link: 'FAQ' },
	},
	{ titel: 'FAQ', pfad: 'fragen' },
	/** `grau`: im Header als graue Pille hervorgehoben, am Handy als Knopf unter den Gruppen */
	{ titel: 'Kontakt', pfad: 'kontakt', grau: true },
] as const;
