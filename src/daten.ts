import { loesungenSv } from './sachverstaendige';

/** Alle Texte, die an mehreren Stellen gebraucht werden: Seiten, JSON-LD und llms.txt. */
export const firma = {
	name: 'CoSystems',
	mail: 'landgraf@pivot-pilot.com',
	/** Öffentliche Nummer, z. B. '+49 34633 000000'. Leer: Kontakt-Seite zeigt „Nummer folgt“. */
	telefon: '',
	termin: 'https://cal.com/milo-landgraf-ukae2u/discovery-call-pivot-pilot',
	strasse: 'Karl-Marx-Platz 9',
	plz: '06242',
	ort: 'Braunsbedra OT Roßbach',
	kurz: 'CoSystems baut KI-Agenten für Immobilienmakler, Sachverständige und Gutachter in Deutschland. Sie erledigen Anrufe, Rückrufe, Mails und Verwaltung, damit mehr Zeit für Kunden bleibt.',
};

export type Frage = { f: string; a: string };

export const loesungen = [
	{
		slug: 'immobilienmakler/ki-telefonassistent',
		demo: 'anruf',
		farbe: 'blau',
		kurz: 'Telefonassistent',
		zum: 'Telefonassistenten',
		ein: 'KI-Telefonassistent',
		titel: 'Geht ran, wenn Sie nicht können',
		teaser: 'Sie zeigen eine Wohnung, und Ihre Anrufer bekommen trotzdem sofort Auskunft. Nach dem Termin sehen Sie im CRM, wer etwas wollte.',
		h1: ['KI-Telefonassistent', 'für Immobilienmakler'],
		seoTitel: 'KI-Telefonassistent für Immobilienmakler',
		seoText: 'Auskunft auch während der Besichtigung: Der KI-Telefonassistent für Immobilienmakler beantwortet Anrufe, schickt Exposés und notiert Rückrufe.',
		was: 'Ein KI-Telefonassistent für Immobilienmakler ist ein KI-Agent, der Anrufe entgegennimmt, wenn im Büro niemand rangehen kann. Er beantwortet Fragen zur Immobilie, verschickt das Exposé und notiert den Rückruf im CRM. Interessenten bekommen so auch abends, am Wochenende und während einer Besichtigung eine Antwort.',
		nicht: 'Er hält niemanden hin. Wer einen Menschen sprechen möchte, wird weitergeleitet oder bekommt einen Rückruf. Verhandlungen und verbindliche Zusagen bleiben bei Ihnen.',
		fragen: [
			{ f: 'Merken Anrufer, dass sie mit einer KI sprechen?', a: 'Ja, und das ist Absicht. Zu Beginn jedes Anrufs sagt der Assistent, dass eine KI das Gespräch führt und dass es transkribiert wird. Danach spricht er in natürlichem Ton weiter.' },
			{ f: 'Was passiert, wenn der Assistent eine Frage nicht beantworten kann?', a: 'Dann leitet er an Ihr Büro weiter. Ist dort niemand erreichbar, nimmt er Name, Nummer und Anliegen auf und legt einen Rückrufwunsch an.' },
			{ f: 'Kann ich meine bestehende Telefonnummer behalten?', a: 'Ja. Der Assistent wird an Ihre vorhandene Nummer angebunden. Wann er rangeht, legen wir gemeinsam fest: immer, nur bei besetzt oder nur außerhalb der Bürozeiten.' },
			{ f: 'Welche Fragen zur Immobilie kann der Assistent beantworten?', a: 'Alle, zu denen in Ihren Objektdaten etwas steht, zum Beispiel Zimmerzahl, Fläche, Lage oder Ausstattung. Fehlt eine Angabe, rät er nicht. Er notiert die Frage, und Ihr Büro meldet sich.' },
			{ f: 'Was macht der Assistent, wenn ein Eigentümer verkaufen möchte?', a: 'Er behandelt den Anruf nach Ihren Regeln, zum Beispiel mit direkter Weiterleitung an Sie. Sind Sie gerade nicht erreichbar, nimmt er Name, Nummer und Angaben zur Immobilie auf und legt einen Rückruf an.' },
			{ f: 'Worin unterscheidet er sich von einem Anrufbeantworter?', a: 'Ein Anrufbeantworter nimmt nur auf. Der Assistent führt ein Gespräch, beantwortet Fragen, verschickt das Exposé und legt die Aufgabe im CRM an.' },
		] as Frage[],
	},
	{
		slug: 'immobilienmakler/ki-rueckruf-assistent',
		demo: 'rueckruf',
		farbe: 'gelb',
		kurz: 'Rückrufassistent',
		zum: 'Rückrufassistenten',
		ein: 'KI-Rückrufassistent',
		titel: 'Ruft zurück, bevor es andere tun',
		teaser: 'Wer bei Ihnen anfragt, bekommt gleich einen Anruf. Sie übernehmen, wenn Wunsch, Budget und Zeitplan schon geklärt sind.',
		h1: ['KI-Rückrufassistent', 'für Immobilienmakler'],
		seoTitel: 'KI-Rückrufassistent für Immobilienmakler',
		seoText: 'Neue Interessenten bekommen sofort einen Rückruf: Der KI-Rückrufassistent für Immobilienmakler klärt Budget, Lage und Zeitplan, bevor Sie übernehmen.',
		was: 'Ein KI-Rückrufassistent für Immobilienmakler ist ein KI-Agent, der Interessenten anruft, sobald ihre Anfrage eingeht. Er fragt, was gesucht wird, und hält Budget, Lage und Zeitplan fest. Sie sprechen danach mit vorbereiteten Kontakten und müssen keine Liste mehr abtelefonieren.',
		nicht: 'Er macht keine Kaltakquise. Angerufen werden Menschen, die bei Ihnen angefragt haben oder dem Anruf zugestimmt haben.',
		fragen: [
			{ f: 'Wie schnell ruft der Assistent nach einer Anfrage an?', a: 'Der Anruf startet automatisch, sobald die Anfrage in Ihrem System ankommt. Uhrzeiten, zu denen nicht angerufen werden soll, legen wir vorher fest.' },
			{ f: 'Ist es erlaubt, Interessenten automatisch anzurufen?', a: 'Entscheidend ist, dass die Person angefragt oder dem Anruf zugestimmt hat. Welche Einwilligung Ihr Fall braucht, sollte Ihre Rechtsberatung prüfen. Wir bauen den Ablauf danach.' },
			{ f: 'Woher kennt der Assistent die Kontakte?', a: 'Aus Ihrem CRM, Ihrem Webformular oder einer Liste, die Sie freigeben. Die Ergebnisse schreibt er an dieselbe Stelle zurück.' },
			{ f: 'Was passiert, wenn niemand ans Telefon geht?', a: 'Dann versucht er es später noch einmal. Wie oft und in welchem Abstand, legen Sie fest. Bleibt es dabei, sehen Sie im CRM, dass der Kontakt nicht erreicht wurde.' },
			{ f: 'Sagt der Assistent, dass er eine KI ist?', a: 'Ja, gleich zu Beginn. Er nennt den Namen Ihres Büros, sagt, dass eine KI spricht und dass das Gespräch transkribiert wird. Wer lieber mit einem Menschen reden möchte, bekommt einen Rückruf von Ihnen.' },
		] as Frage[],
	},
	{
		slug: 'immobilienmakler/ki-email-assistent',
		demo: 'post',
		farbe: 'gruen',
		kurz: 'E-Mail-Assistent',
		zum: 'E-Mail-Assistenten',
		ein: 'KI-E-Mail-Assistent',
		titel: 'Räumt auf, bevor Sie den Laptop öffnen',
		teaser: 'Sie öffnen morgens ein aufgeräumtes Postfach. Wichtiges steht oben, und für die üblichen Fragen liegt schon eine Antwort bereit.',
		h1: ['KI-E-Mail-Assistent', 'für Immobilienmakler'],
		seoTitel: 'KI-E-Mail-Assistent für Immobilienmakler',
		seoText: 'Morgens ein aufgeräumtes Postfach: Der KI-E-Mail-Assistent für Immobilienmakler sortiert Mails, leitet sie weiter und bereitet Antworten vor.',
		was: 'Ein KI-E-Mail-Assistent für Immobilienmakler ist ein KI-Agent, der neue Mails liest, sortiert und Antworten vorbereitet. Rechnungen und Mängelmeldungen gibt er an die zuständige Person weiter. Sie kümmern sich um die Mails, die wirklich Sie brauchen, und senden die übrigen Entwürfe nach einem kurzen Blick ab.',
		nicht: 'Er verschickt normalerweise keine Antworten von allein. Entwürfe bleiben Entwürfe, bis ein Mensch sie freigibt.',
		fragen: [
			{ f: 'Verschickt die KI E-Mails in meinem Namen?', a: 'Nicht ohne Sie. Der Assistent legt Entwürfe in Ihr Postfach. Sie prüfen und senden. Einzelne Standardmails lassen sich auf Wunsch automatisieren.' },
			{ f: 'Funktioniert das mit Outlook und Gmail?', a: 'Der Assistent arbeitet in Ihrem vorhandenen Postfach, zum Beispiel in Outlook oder Gmail. Sie brauchen kein neues Mailprogramm.' },
			{ f: 'Was macht der Assistent bei unklaren E-Mails?', a: 'Er rät nicht. Mails, die er nicht sicher zuordnen kann, bleiben sichtbar für Ihr Team liegen.' },
			{ f: 'Klingen die Antworten nach unserem Büro?', a: 'Das ist das Ziel. Wir richten die Entwürfe an Ihren eigenen Mails aus: Anrede, Ton, übliche Formulierungen und Signatur. In der Testphase korrigieren wir, was noch nicht passt.' },
			{ f: 'Kann der Assistent mit mehreren Postfächern arbeiten?', a: 'Ja, wenn Sie ihm den Zugriff geben. Häufig sind das ein gemeinsames Postfach wie info@ und einzelne persönliche. Welche dazugehören, bestimmen Sie.' },
		] as Frage[],
	},
	{
		slug: 'immobilienmakler/individueller-ki-assistent',
		demo: 'eigen',
		farbe: 'rot',
		kurz: 'Individueller Assistent',
		zum: 'individuellen Assistenten',
		ein: 'individueller KI-Assistent',
		titel: 'Übernimmt, was nur bei Ihnen anfällt',
		teaser: 'Exposétexte, Unterlagen, Übersichten: Sagen Sie uns, was in Ihrem Büro ständig liegen bleibt. Wir bauen den KI-Agenten, der es erledigt.',
		h1: ['Individueller KI-Assistent', 'für Ihr Maklerbüro'],
		seoTitel: 'Individueller KI-Assistent für Immobilienmakler',
		seoText: 'Exposétexte, Unterlagen, Dateneingabe: Wir bauen einen individuellen KI-Agenten für Ihr Maklerbüro, der erledigt, was bei Ihnen ständig liegen bleibt.',
		was: 'Ein individueller KI-Assistent ist ein KI-Agent, der eine Aufgabe übernimmt, für die es keine fertige Lösung gibt. Er wird für ein einzelnes Maklerbüro gebaut und richtet sich nach dessen Abläufen. Den Anfang machen Sie: Sie sammeln, was im Alltag Zeit kostet. Danach prüfen wir gemeinsam, was sich lohnt.',
		check: [
			['Was wiederholt sich jede Woche?', 'Aufgaben, die immer gleich ablaufen, eignen sich am besten.'],
			['Was tippen Sie doppelt ab?', 'Daten, die von einem Programm ins nächste wandern, kann ein Assistent übertragen.'],
			['Was bleibt oft liegen?', 'Alles, was wichtig ist und trotzdem ständig nach hinten rutscht, gehört auf die Liste.'],
			['Was hält Ihr Team auf?', 'Fragen Sie herum. Wer die Arbeit macht, kennt die besten Beispiele.'],
		],
		nicht: 'Nicht jede Idee lohnt sich. Braucht eine Aufgabe Fingerspitzengefühl oder fällt sie nur selten an, raten wir davon ab. Das sagen wir im Gespräch, bevor Kosten entstehen.',
		fragen: [
			{ f: 'Wie bereite ich mich auf das Gespräch vor?', a: 'Notieren Sie eine Woche lang, was sich wiederholt und wie viel Zeit es kostet. Stichworte reichen. Ob etwas technisch machbar ist, müssen Sie nicht wissen, das prüfen wir.' },
			{ f: 'Was ist, wenn mir nichts einfällt?', a: 'Dann gehen wir im Erstgespräch gemeinsam eine typische Woche durch. Meist zeigen sich dabei schnell die ersten Aufgaben.' },
			{ f: 'Welche Aufgaben lassen sich automatisieren?', a: 'Aufgaben, die regelmäßig vorkommen, klaren Regeln folgen und mit digitalen Daten arbeiten. Entscheidungen, Verhandlungen und persönliche Beratung bleiben bei Ihnen.' },
			{ f: 'Was unterscheidet ihn von ChatGPT?', a: 'ChatGPT wartet, bis jemand eine Frage eintippt. Ein individueller Assistent ist mit Ihren Programmen verbunden und startet von selbst, zum Beispiel wenn eine neue Immobilie angelegt wird.' },
			{ f: 'Können wir später etwas ändern?', a: 'Ja. Abläufe ändern sich, und der Assistent lässt sich anpassen. Das können Sie mit der Anleitung selbst machen oder an uns abgeben.' },
		] as Frage[],
	},
] as const;

export type Loesung = (typeof loesungen)[number] | (typeof loesungenSv)[number];

/** Zielgruppen mit ihren Lösungsseiten: Menü, Footer, Übersicht und llms.txt. */
export const nischen = [
	{ name: 'Immobilienmakler', pfad: 'immobilienmakler', text: 'Welche Arbeit KI-Agenten im Maklerbüro erledigen und was beim Menschen bleibt', kosten: 'Was kostet ein KI-Agent für Makler?', liste: loesungen },
	{ name: 'Sachverständige', pfad: 'sachverstaendige', text: 'Welche Arbeit KI-Agenten für Sachverständige und Gutachter erledigen und was beim Menschen bleibt', kosten: 'Was kostet ein KI-Agent für Sachverständige?', liste: loesungenSv },
] as const;

/** Projektphasen: Titel, Text, Kartenfarbe. */
export const schritte = [
	['Aufgaben finden', 'Wir gehen mit Ihnen durch, was jede Woche Zeit kostet. Danach steht fest, welche Arbeit Sie zuerst abgeben und wo Ihr Team weiter selbst übernimmt.', 'blau'],
	['Ablauf festlegen', 'Was soll der KI-Agent sagen, wen darf er weiterleiten, wann holt er einen Menschen dazu? Das legen wir so fest, wie Ihr Büro wirklich arbeitet.', 'gelb'],
	['Früh ausprobieren', 'Sie bekommen bald eine erste Version und testen sie mit echten Anfragen. Wir passen sie an, bis sie für Ihr Team passt.', 'gruen'],
	['Mit Ihren Programmen verbinden', 'Ergebnisse landen dort, wo Sie ohnehin nachsehen: im CRM, im Postfach oder im Kalender. Um die Technik dahinter kümmern wir uns.', 'rot'],
	['Gemeinsam testen', 'Wir spielen schwierige Fälle durch, vom verärgerten Anrufer bis zur unklaren Anfrage. Live geht es erst, wenn Sie den KI-Agenten freigeben.', 'blau'],
	['Im Alltag begleiten', 'Auf Wunsch behalten wir im Blick, wie es läuft, und bessern nach, wenn sich bei Ihnen etwas ändert. Eigenes IT-Personal brauchen Sie dafür nicht.', 'gelb'],
] as const;

export const fragen: Frage[] = [
	{ f: 'Was macht CoSystems?', a: 'CoSystems baut KI-Agenten für Immobilienmakler, Sachverständige und Gutachter in Deutschland. Sie nehmen Anrufe an, rufen Interessenten und Auftraggeber zurück, bereiten Mails vor und erinnern an fehlende Unterlagen. So bleibt mehr Zeit für Kunden, Besichtigungen und Gutachten.' },
	{ f: 'Was ist ein KI-Agent?', a: 'Ein KI-Agent ist ein Programm, das eine Aufgabe selbstständig erledigt. Im Maklerbüro nimmt er zum Beispiel einen Anruf an, verschickt das Exposé und legt den Rückruf im CRM an. Was er darf, legen Sie vorher fest. Unsere Telefon-, Rückruf- und E-Mail-Assistenten sind solche KI-Agenten.' },
	{ f: 'Welche Arbeit nehmen KI-Agenten Maklern und Sachverständigen ab?', a: 'Bei Maklern geht es meist um Interessenten, Exposés und Besichtigungen. Bei Sachverständigen und Gutachtern geht es um Anfragen, Ortstermine und Unterlagen. Beratung und Bewertung bleiben in beiden Fällen beim Menschen.' },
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
	['loesungen', 'Alle Lösungen', 'Telefon-, Rückruf-, E-Mail- und individueller Assistent im Vergleich'],
	['ablauf', 'Ablauf', 'Sechs Phasen vom ersten Gespräch bis zur Betreuung im Alltag'],
	['betreuung', 'Betreuung', 'Auswertung, Änderungen, Hilfe bei Störungen und freiwillige Wartung'],
	['kosten', 'Kosten', 'Woraus sich der Preis zusammensetzt und wann bezahlt wird'],
	['integrationen', 'Integrationen', 'Anbindung an onOffice, Outlook, Gmail und weitere Software'],
	['sicherheit', 'KI und Datenschutz', 'Auftragsverarbeitung, Speicherort, KI-Hinweis im Gespräch'],
	['ueber-uns', 'Über uns', 'CoSystems auf einen Blick'],
	['team', 'Team', 'Milo Landgraf und Alexander Moseliani, die Gründer von CoSystems'],
	['geschichte', 'Geschichte', 'Wie CoSystems entstanden ist'],
	['philosophie', 'Philosophie', 'Wofür wir KI einsetzen, wofür nicht, und sechs Grundsätze'],
	['referenzen', 'Referenzen', 'Projekte mit Maklern'],
	['kontakt', 'Kontakt', 'E-Mail, Telefon und Anschrift'],
	['fragen', 'Fragen', 'Antworten auf alle häufigen Fragen'],
] as const;

/* PLATZHALTER: echtes Zitat, Name und Unternehmen eintragen, sobald der Kunde zugestimmt hat.
   Etwa 20 bis 35 Wörter. Foto: src/assets/bilder/kundenstimme.jpg */
export const stimme = {
	text: 'Hier steht das Zitat des Kunden. Am besten zwei bis drei kurze Sätze: was vorher Zeit gekostet hat, was die KI jetzt übernimmt und was sich im Büro geändert hat.',
	name: 'Vorname Nachname',
	firma: 'Name des Unternehmens',
};

/* PLATZHALTER: durch echte Kundennamen ersetzen, sobald die Freigaben da sind.
   Optional mit Logo: Datei in public/kunden/ ablegen und als `logo` eintragen. */
export const kunden: { name: string; logo?: string }[] = [
	{ name: 'Kunde Eins' },
	{ name: 'Kunde Zwei' },
	{ name: 'Kunde Drei' },
	{ name: 'Kunde Vier' },
	{ name: 'Kunde Fünf' },
];

/** Kennzahlen auf der Startseite. `von` ist der Startwert der Zählanimation. */
export const zahlen = [
	{ zahl: 24, von: 72, nach: ' Std.', text: 'höchstens, bis Sie bei Problemen eine Antwort haben' },
	{ zahl: 365, von: 0, nach: ' Tage', text: 'im Jahr arbeiten Ihre KI-Agenten, auch am Wochenende' },
	{ zahl: 0, von: 500, nach: ' €', text: 'fällig, bevor alles fertig ist' },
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
					['immobilienmakler/ki-telefonassistent', 'Telefonassistent', 'Nimmt Anrufe an'],
					['immobilienmakler/ki-rueckruf-assistent', 'Rückrufassistent', 'Meldet sich bei Interessenten'],
					['immobilienmakler/ki-email-assistent', 'E-Mail-Assistent', 'Sortiert Ihr Postfach'],
					['immobilienmakler/individueller-ki-assistent', 'Individueller Assistent', 'Gebaut für Ihre Abläufe'],
				],
			},
			{
				titel: 'Für Sachverständige',
				pfad: 'sachverstaendige',
				links: [
					['sachverstaendige/ki-telefonassistent', 'Telefonassistent', 'Nimmt Gutachtenanfragen auf'],
					['sachverstaendige/ki-rueckruf-assistent', 'Rückrufassistent', 'Bestätigt Ortstermine'],
					['sachverstaendige/ki-email-assistent', 'E-Mail-Assistent', 'Ordnet Mails und Unterlagen'],
					['sachverstaendige/individueller-ki-assistent', 'Individueller Assistent', 'Für alles rund ums Gutachten'],
				],
			},
		],
		karte: { pfad: 'loesungen', farbe: 'blau', titel: 'Welcher Assistent passt zu Ihnen?', link: 'Alle Lösungen' },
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
			['geschichte', 'Geschichte', 'Woher wir kommen'],
			['philosophie', 'Philosophie', 'Woran wir uns halten'],
			// Wieder aufnehmen, sobald die erste echte Fallstudie steht:
			// ['referenzen', 'Referenzen', 'Projekte mit Maklern'],
		] }],
		karte: { pfad: 'fragen', farbe: 'gruen', titel: 'Was Sie vor dem Start wissen sollten', link: 'FAQ' },
	},
	{ titel: 'FAQ', pfad: 'fragen' },
	/** `grau`: im Header als graue Pille hervorgehoben, am Handy als Knopf unter den Gruppen */
	{ titel: 'Kontakt', pfad: 'kontakt', grau: true },
] as const;
