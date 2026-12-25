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
	kurz: 'CoSystems baut KI für Immobilienmakler und Sachverständige in Deutschland. Sie übernimmt Routinearbeit am Telefon, im Postfach und in der Verwaltung.',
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
		teaser: 'Nimmt jeden Anruf in zwei bis drei Sekunden an, beantwortet Fragen zum Objekt und schreibt alles Wichtige in Ihr CRM.',
		h1: ['KI-Telefonassistent', 'für Immobilienmakler'],
		seoTitel: 'KI-Telefonassistent für Immobilienmakler',
		seoText: 'Der KI-Telefonassistent von CoSystems nimmt jeden Anruf in 2 bis 3 Sekunden an, gibt Auskunft zum Objekt und trägt alles in Ihr Makler-CRM ein.',
		was: 'Ein KI-Telefonassistent für Immobilienmakler nimmt eingehende Anrufe automatisch an, führt ein natürliches Gespräch und gibt das Ergebnis an die Software des Büros weiter. Er arbeitet rund um die Uhr, auch während Besichtigungen und am Wochenende.',
		kann: [
			['Objekt erkennen', 'Über Objektnummer, Ort oder Kaufpreis findet er heraus, um welche Immobilie es geht.'],
			['Exposé verschicken', 'Er nimmt Name und E-Mail-Adresse auf und schickt die Unterlagen direkt zu.'],
			['Richtig weiterleiten', 'Eigentümer, Bewerber oder Neubau-Interessenten landen bei der zuständigen Person.'],
			['Rückrufe notieren', 'Außerhalb der Bürozeiten entsteht aus dem Anruf eine Aufgabe in Ihrem CRM.'],
		],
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
		teaser: 'Meldet sich sofort bei neuen Anfragen, fragt ältere Kontakte, ob sie noch suchen, und erinnert an Termine.',
		h1: ['KI-Rückrufassistent', 'für Immobilienmakler'],
		seoTitel: 'KI-Rückrufassistent für Immobilienmakler',
		seoText: 'Der KI-Rückrufassistent von CoSystems ruft neue Interessenten sofort an, qualifiziert Anfragen und erinnert Kunden an Termine. Für Immobilienmakler gebaut.',
		was: 'Ein KI-Rückrufassistent für Immobilienmakler ruft Interessenten selbstständig an, sobald eine Anfrage eingeht. Er klärt, was gesucht wird, hält die Antworten fest und übergibt vorbereitete Kontakte an das Büro.',
		kann: [
			['Sofort zurückrufen', 'Eine Anfrage auf Ihrer Webseite löst den Anruf automatisch aus.'],
			['Vorab klären', 'Budget, Lage und Zeitplan stehen fest, bevor Sie selbst sprechen.'],
			['Alte Kontakte wecken', 'Er fragt bei früheren Interessenten nach, ob sie noch suchen.'],
			['An Termine erinnern', 'Bestandskunden bekommen vor dem Termin einen kurzen Anruf.'],
		],
		nicht: 'Er macht keine Kaltakquise. Angerufen werden Menschen, die bei Ihnen angefragt haben oder dem Anruf zugestimmt haben.',
		fragen: [
			{ f: 'Wie schnell ruft der Assistent nach einer Anfrage an?', a: 'Der Anruf startet automatisch, sobald die Anfrage in Ihrem System ankommt. Uhrzeiten, zu denen nicht angerufen werden soll, legen wir vorher fest.' },
			{ f: 'Ist es erlaubt, Interessenten automatisch anzurufen?', a: 'Entscheidend ist, dass die Person angefragt oder dem Anruf zugestimmt hat. Welche Einwilligung Ihr Fall braucht, sollte Ihre Rechtsberatung prüfen. Wir bauen den Ablauf danach.' },
			{ f: 'Woher kennt der Assistent die Kontakte?', a: 'Aus Ihrem CRM, Ihrem Webformular oder einer Liste, die Sie freigeben. Die Ergebnisse schreibt er an dieselbe Stelle zurück.' },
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
		teaser: 'Sortiert neue Mails, leitet Irrläufer weiter und legt fertige Antwortentwürfe bereit. Abgeschickt wird erst, wenn Sie es sagen.',
		h1: ['KI-E-Mail-Assistent', 'für Immobilienmakler'],
		seoTitel: 'KI-E-Mail-Assistent für Immobilienmakler',
		seoText: 'Der KI-E-Mail-Assistent von CoSystems sortiert Ihr Postfach, leitet Mails weiter und schreibt Antwortentwürfe. Gebaut für Immobilienmakler.',
		was: 'Ein KI-E-Mail-Assistent für Immobilienmakler liest eingehende Nachrichten, erkennt das Anliegen und bereitet den nächsten Schritt vor. Er sortiert, leitet weiter, entwirft Antworten und trägt wichtige Angaben ins CRM ein.',
		kann: [
			['Postfach sortieren', 'Jede Mail bekommt das passende Label, sobald sie eintrifft.'],
			['Antworten entwerfen', 'Der Entwurf liegt im Postfach. Sie lesen, ändern und senden.'],
			['Irrläufer weiterleiten', 'Rechnungen gehen an die Buchhaltung, Mängel an den Dienstleister.'],
			['Team benachrichtigen', 'Wer zuständig ist, erfährt sofort, dass etwas ansteht.'],
		],
		nicht: 'Er verschickt normalerweise keine Antworten von allein. Entwürfe bleiben Entwürfe, bis ein Mensch sie freigibt.',
		fragen: [
			{ f: 'Verschickt die KI E-Mails in meinem Namen?', a: 'Nicht ohne Sie. Der Assistent legt Entwürfe in Ihr Postfach. Sie prüfen und senden. Einzelne Standardmails lassen sich auf Wunsch automatisieren.' },
			{ f: 'Funktioniert das mit Outlook und Gmail?', a: 'Der Assistent arbeitet in Ihrem vorhandenen Postfach, zum Beispiel in Outlook oder Gmail. Sie brauchen kein neues Mailprogramm.' },
			{ f: 'Was macht der Assistent bei unklaren E-Mails?', a: 'Er rät nicht. Mails, die er nicht sicher zuordnen kann, bleiben sichtbar für Ihr Team liegen.' },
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
		teaser: 'Sie schauen zuerst selbst, was sich in Ihrem Unternehmen automatisieren lässt. Dann sprechen wir Ihre Liste durch und bauen daraus Ihren eigenen Assistenten.',
		h1: ['Individueller KI-Assistent', 'für Ihr Maklerbüro'],
		seoTitel: 'Individueller KI-Assistent für Immobilienmakler',
		seoText: 'CoSystems baut individuelle KI-Assistenten für Maklerbüros. Sie sammeln, was automatisiert werden soll, wir prüfen die Liste und bauen die Lösung.',
		was: 'Ein individueller KI-Assistent übernimmt Aufgaben, für die es keine fertige Lösung gibt. Er wird für ein einzelnes Unternehmen gebaut, nach dessen Abläufen, Regeln und Software. Den Anfang macht das Büro selbst: Es sammelt, was im Alltag Zeit kostet. Danach prüfen wir gemeinsam, was sich lohnt.',
		check: [
			['Was wiederholt sich jede Woche?', 'Aufgaben, die immer gleich ablaufen, eignen sich am besten.'],
			['Was tippen Sie doppelt ab?', 'Daten, die von einem Programm ins nächste wandern, kann ein Assistent übertragen.'],
			['Was bleibt oft liegen?', 'Alles, was wichtig ist und trotzdem ständig nach hinten rutscht, gehört auf die Liste.'],
			['Was hält Ihr Team auf?', 'Fragen Sie herum. Wer die Arbeit macht, kennt die besten Beispiele.'],
		],
		kann: [
			['Texte vorbereiten', 'Zum Beispiel Exposétexte aus vorhandenen Objektdaten, die Sie vor der Veröffentlichung prüfen.'],
			['Unterlagen einsammeln', 'Zum Beispiel fehlende Dokumente bei Eigentümern anfragen und daran erinnern.'],
			['Daten übertragen', 'Zum Beispiel Angaben aus Formularen, PDFs oder Mails in Ihr CRM eintragen.'],
			['Übersichten erstellen', 'Zum Beispiel jeden Morgen zusammenfassen, welche Anfragen noch offen sind.'],
		],
		nicht: 'Nicht jede Idee lohnt sich. Braucht eine Aufgabe Fingerspitzengefühl oder fällt sie nur selten an, raten wir davon ab. Das sagen wir im Gespräch, bevor Kosten entstehen.',
		fragen: [
			{ f: 'Wie bereite ich mich auf das Gespräch vor?', a: 'Notieren Sie eine Woche lang, was sich wiederholt und wie viel Zeit es kostet. Stichworte reichen. Ob etwas technisch machbar ist, müssen Sie nicht wissen, das prüfen wir.' },
			{ f: 'Was ist, wenn mir nichts einfällt?', a: 'Dann gehen wir im Erstgespräch gemeinsam eine typische Woche durch. Meist zeigen sich dabei schnell die ersten Aufgaben.' },
			{ f: 'Welche Aufgaben lassen sich automatisieren?', a: 'Aufgaben, die regelmäßig vorkommen, klaren Regeln folgen und mit digitalen Daten arbeiten. Entscheidungen, Verhandlungen und persönliche Beratung bleiben bei Ihnen.' },
		] as Frage[],
	},
] as const;

export type Loesung = (typeof loesungen)[number] | (typeof loesungenSv)[number];

/** Zielgruppen mit ihren Lösungsseiten: Menü, Footer, Übersicht und llms.txt. */
export const nischen = [
	{ name: 'Immobilienmakler', pfad: 'immobilienmakler', text: 'Welche Aufgaben KI im Maklerbüro übernimmt und was beim Menschen bleibt', kosten: 'Was kostet ein KI-Assistent für Makler?', liste: loesungen },
	{ name: 'Sachverständige', pfad: 'sachverstaendige', text: 'Welche Aufgaben KI im Sachverständigenbüro übernimmt und was beim Menschen bleibt', kosten: 'Was kostet ein KI-Assistent für Sachverständige?', liste: loesungenSv },
] as const;

/** Projektphasen: Titel, Text, Kartenfarbe. */
export const schritte = [
	['Bedarfsanalyse', 'Im gemeinsamen Gespräch schauen wir auf wiederkehrende Aufgaben, Anliegen und Systeme. Wir finden heraus, wo Automatisierung am meisten bringt und wann Ihr Team übernimmt.', 'blau'],
	['Workflow-Design', 'Wir planen den ganzen Ablauf, nicht nur die KI. Regeln, Zuständigkeiten und Eskalationen werden so festgelegt, wie Ihr Büro wirklich arbeitet.', 'gelb'],
	['Prototyp und Feedback', 'Sie bekommen früh eine lauffähige Version und testen sie mit echten Anfragen. Wir passen sie an, bis sie sich für Ihr Team natürlich und zuverlässig anfühlt.', 'gruen'],
	['Integration', 'Wir verbinden die KI mit Ihren Systemen: E-Mail, Telefonanlage, CRM, ERP oder Ticketsystem. Per API, Webhook oder vorhandener Schnittstelle.', 'rot'],
	['Tests und Inbetriebnahme', 'Gemeinsam spielen wir realistische Fälle durch: Sonderfälle, Übergaben an Ihr Team, viele Anfragen zugleich. Live geht es erst, wenn alles stabil läuft.', 'blau'],
	['Laufende Betreuung', 'Auf Wunsch überwachen wir die Abläufe, werten Anfragen aus und setzen neue Ideen um. Eigenes IT-Personal brauchen Sie dafür nicht.', 'gelb'],
] as const;

export const fragen: Frage[] = [
	{ f: 'Was macht CoSystems?', a: 'CoSystems baut KI-Lösungen für Immobilienmakler und Sachverständige, die Routinearbeit im Büro übernehmen. Dazu gehören fertige Bausteine für Telefon, Rückrufe und E-Mail sowie individuelle Lösungen für Aufgaben, die nur in Ihrem Unternehmen anfallen.' },
	{ f: 'Für wen baut CoSystems KI-Lösungen?', a: 'Für Immobilienmakler und für Sachverständige, die Immobilien bewerten. Bei Maklern geht es meist um Interessenten, Exposés und Besichtigungen. Bei Sachverständigen geht es um Gutachtenanfragen, Ortstermine und Unterlagen. Beratung und Bewertung bleiben in beiden Fällen beim Menschen.' },
	{ f: 'Ersetzt die KI meine Mitarbeiter?', a: 'Nein. Sie übernimmt Routine: immer gleiche Fragen, Weiterleitungen, Notizen. Beratung, Verhandlung und Zusagen bleiben bei Ihrem Team, das dafür mehr Zeit hat.' },
	{ f: 'Mit welcher Software funktioniert das?', a: 'Wir binden die KI an Ihre bestehende Software an, zum Beispiel onOffice, Outlook oder Gmail. Voraussetzung ist eine Schnittstelle. Ob Ihre Software eine hat, klären wir im Erstgespräch.' },
	{ f: 'Was kostet eine KI-Lösung?', a: 'Sie zahlen einmalig für Aufbau und Anbindung. Der Preis richtet sich nach dem Umfang und steht vor Projektstart fest. Fällig wird er erst, wenn alles fertig vor Ihnen steht. Laufende Kosten der genutzten Dienste zahlen Sie direkt an die Anbieter, Wartung durch uns ist freiwillig.' },
	{ f: 'Wie wird der Datenschutz geregelt?', a: 'Vor dem Start schließen wir einen Vertrag zur Auftragsverarbeitung. Sie legen fest, welche Daten die KI sehen darf. Telefoniert sie für Sie, werden die Transkripte in Datenbanken in der EU gespeichert, und Anrufer erfahren zu Beginn, dass eine KI spricht und das Gespräch transkribiert wird.' },
	{ f: 'Brauche ich technisches Vorwissen?', a: 'Nein. Aufbau und Anbindung übernehmen wir. Zur Übergabe bekommen Sie alle Zugänge und eine Anleitung, wie Sie Ihre KI bedienen und pflegen.' },
];

export const faqSchema = (liste: readonly Frage[]) => ({
	'@type': 'FAQPage',
	mainEntity: liste.map((x) => ({ '@type': 'Question', name: x.f, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

/** Unterseiten für llms.txt: Pfad, Linktext, ein Satz zum Inhalt. */
export const seiten = [
	['loesungen', 'Alle Lösungen', 'Telefon-, Rückruf-, E-Mail- und individueller Assistent im Vergleich'],
	['ablauf', 'Ablauf', 'Sechs Phasen von der Bedarfsanalyse bis zur laufenden Betreuung'],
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
	{ zahl: 365, von: 0, nach: ' Tage', text: 'im Jahr arbeitet Ihre KI, auch am Wochenende' },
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
