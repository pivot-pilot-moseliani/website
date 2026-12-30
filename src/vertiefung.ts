import Haus from '@phosphor-icons/core/bold/house-line-bold.svg';
import Frage from '@phosphor-icons/core/bold/chat-circle-text-bold.svg';
import Senden from '@phosphor-icons/core/bold/paper-plane-tilt-bold.svg';
import Weiche from '@phosphor-icons/core/bold/arrows-split-bold.svg';
import Kalender from '@phosphor-icons/core/bold/calendar-check-bold.svg';
import Notiz from '@phosphor-icons/core/bold/note-pencil-bold.svg';
import Telefon from '@phosphor-icons/core/bold/phone-outgoing-bold.svg';
import Liste from '@phosphor-icons/core/bold/list-checks-bold.svg';
import Uhr from '@phosphor-icons/core/bold/clock-counter-clockwise-bold.svg';
import Ordner from '@phosphor-icons/core/bold/folder-open-bold.svg';
import Etikett from '@phosphor-icons/core/bold/tag-bold.svg';
import Glocke from '@phosphor-icons/core/bold/bell-bold.svg';
import Stift from '@phosphor-icons/core/bold/pencil-line-bold.svg';
import Daten from '@phosphor-icons/core/bold/database-bold.svg';
import Uebersicht from '@phosphor-icons/core/bold/chart-bar-bold.svg';
import Suche from '@phosphor-icons/core/bold/magnifying-glass-bold.svg';
import Beleg from '@phosphor-icons/core/bold/receipt-bold.svg';

type Farbe = 'blau' | 'gelb' | 'gruen' | 'rot';
/** Das Herzstück ist je KI-Agent anders aufgebaut. */
type Kern =
	| { art: 'gespraech'; schritte: { titel: string; text: string; saetze: ['ki' | 'du', string][] }[] }
	| { art: 'zeitstrahl'; schritte: [zeit: string, titel: string, text: string][] }
	| { art: 'postfach'; mails: [absender: string, betreff: string, label: string, farbe: Farbe, text: string][] }
	| { art: 'baukasten'; beispiele: [titel: string, ausloeser: string, assistent: string, sie: string][] };

export interface Vertiefung {
	/** Leichte und fette Hälfte der Überschrift, darunter die Einleitung */
	kern: Kern & { h2: [string, string]; text: string; /** Eigene Zeile unter der Einleitung, fett */ schluss?: string };
	/** Weiße Karte unter dem Herzstück: entweder Zeilen oder ein Beispielbrief */
	ergebnis: { titel: string; text: string; link: [pfad: string, titel: string]; zeilen?: [string, string][]; brief?: string[] };
	wechsel?: [wann: string, bisher: string, danach: string][];
	kannTitel: [string, string];
	/** Immer sechs, damit das Raster aufgeht */
	kann: [icon: typeof Haus, titel: string, text: string][];
	regeln: { h2: [string, string]; text: string; /** Dritter Wert: Bild auf der Karte. Uhr = Text in der Mitte und die markierten halben Stunden (0 bis 47) */ punkte: [titel: string, text: string, bild: [mitte: string, an: number[]] | 'kontakte' | 'versuche' | 'sortiert' | 'entwurf' | 'gesendet' | 'auswahl' | 'test' | 'bausteine'][] };
	passt: string[];
	passtNicht: string[];
	tipp?: string;
}

const stunden = (von: number, bis: number) => Array.from({ length: bis - von }, (_, i) => von + i);

/** Ausführliche Inhalte der Lösungsseiten, Schlüssel ist der `slug`. Alle Namen und Beispiele sind erfunden. */
export const vertiefungen: Record<string, Vertiefung> = {
	'immobilienmakler/ki-telefonassistent': {
		kern: {
			art: 'gespraech',
			h2: ['Ein Anruf', 'von Anfang bis Ende'],
			text: 'Samstagvormittag, Ihr Büro ist geschlossen. Eine Interessentin hat gerade Ihre Anzeige gelesen und ruft an.',
			schluss: 'So könnte das Gespräch laufen:',
			schritte: [
				{ titel: 'Er meldet sich mit Ihrem Namen', text: 'Nach zwei bis drei Sekunden ist jemand dran. Der KI-Agent stellt sich als virtuelle Assistentin vor und fragt, ob er das Gespräch aufzeichnen darf.', saetze: [['ki', 'Guten Tag, hier ist Anna, die virtuelle Assistentin von Hoffmann Immobilien! Damit ich Ihr Anliegen bearbeiten kann, wird dieses Gespräch aufgezeichnet! Sind Sie damit einverstanden?'], ['du', 'Ja, das ist in Ordnung.']] },
				{ titel: 'Er findet die Immobilie', text: 'Kaum jemand hat die Objektnummer zur Hand. Ort, Größe oder Kaufpreis genügen. Passen mehrere Objekte, fragt er nach.', saetze: [['du', 'Ich habe online eine Dreizimmerwohnung in der Südvorstadt gesehen.'], ['ki', 'Meinen Sie die Wohnung mit Balkon im zweiten Stock?'], ['du', 'Genau die.']] },
				{ titel: 'Er beantwortet Fragen zum Objekt', text: 'Die Auskunft kommt aus Ihren Objektdaten. Steht etwas dort nicht, rät er nicht, sondern notiert die Frage für Sie.', saetze: [['du', 'Gibt es einen Aufzug?'], ['ki', 'Ja, das Haus hat einen Aufzug. Möchten Sie das Exposé per E-Mail bekommen?']] },
				{ titel: 'Er nimmt auf, was Sie brauchen', text: 'Name, E-Mail-Adresse und Wunsch hält er fest. Das Exposé geht direkt raus, den Termin bestätigen Sie.', saetze: [['du', 'Ja, bitte. Und ich würde sie mir gern ansehen, am besten nachmittags.'], ['ki', 'Das notiere ich. Wie heißen Sie, und wie lautet Ihre E-Mail-Adresse?'], ['du', 'Lena Vogt. Die Adresse buchstabiere ich Ihnen.'], ['ki', 'Danke, Frau Vogt. Das Exposé ist unterwegs. Das Büro meldet sich bei Ihnen mit einem Termin.']] },
			],
		},
		ergebnis: {
			titel: 'Und das steht danach in Ihrem CRM',
			text: 'Sie müssen sich nicht um Ihre Mailbox sorgen. Der Eintrag landet dort, wo Ihr Team arbeitet (onOffice, HubSpot etc.).',
			link: ['integrationen', 'Welche Programme passen'],
			zeilen: [['Name', 'Lena Vogt'], ['Immobilie', 'Dreizimmerwohnung, Südvorstadt'], ['Anliegen', 'Interesse am Kauf, Frage nach dem Aufzug beantwortet'], ['Erledigt', 'Exposé verschickt'], ['Nächster Schritt', 'Besichtigung anbieten, am besten nachmittags']],
		},
		wechsel: [
			['Während der Besichtigung', 'Das Telefon klingelt in der Tasche. Sie gehen nicht ran oder unterbrechen das Gespräch.', 'Der Anruf ist angenommen. Nach dem Termin lesen Sie, wer etwas wollte.'],
			['Am Abend und am Wochenende', 'Der Anrufbeantworter läuft. Viele legen auf, ohne etwas zu sagen.', 'Interessenten bekommen sofort Auskunft, auf Wunsch auch das Exposé.'],
			['Am Montagmorgen', 'Sie hören Nachrichten ab und rufen Nummern zurück, ohne zu wissen, worum es geht.', 'Die Rückrufe liegen als Aufgaben im CRM, mit Name, Objekt und Anliegen.'],
		],
		kannTitel: ['Was er am Telefon', 'übernimmt'],
		kann: [
			[Haus, 'Objekt erkennen', 'Über Objektnummer, Ort oder Kaufpreis findet er heraus, um welche Immobilie es geht.'],
			[Frage, 'Auskunft geben', 'Zimmer, Fläche, Lage oder Ausstattung nennt er so, wie sie in Ihren Objektdaten stehen.'],
			[Senden, 'Exposé verschicken', 'Er nimmt Name und E-Mail-Adresse auf und schickt die Unterlagen automatisch zu.'],
			[Weiche, 'Richtig weiterleiten', 'Eigentümer, Bewerber oder Neubau-Interessenten landen bei der zuständigen Person.'],
			[Kalender, 'Besichtigung vormerken', 'Er fragt, wann es passt, und gibt den Wunsch an Ihr Büro weiter.'],
			[Notiz, 'Rückrufe notieren', 'Außerhalb der Bürozeiten entsteht aus dem Anruf eine Aufgabe in Ihrem CRM.'],
		],
		regeln: {
			h2: ['Sie bestimmen,', 'wann er rangeht'],
			text: 'Ihre Telefonnummer bleibt dieselbe. Wann der KI-Agent übernimmt, legen wir vor dem Start gemeinsam fest. Ändern lässt es sich auch später noch.',
			punkte: [
				['Immer', 'Er nimmt jeden Anruf rund um die Uhr an und verbindet weiter, wenn ein Mensch gebraucht wird.', ['24 Stunden', stunden(0, 48)]],
				['Nach Feierabend', 'Tagsüber bleibt alles wie gewohnt. Abends und am Wochenende übernimmt er.', ['18 bis 8 Uhr', [...stunden(36, 48), ...stunden(0, 16)]]],
				['Nur bei besetzt', 'Ihr Team geht zuerst ran. Er springt ein, wenn alle sprechen oder niemand abhebt.', ['Bei Bedarf', [18, 19, 22, 26, 27, 28, 33]]],
			],
		},
		passt: ['Anrufe verloren gehen, weil Sie bei Terminen sind', 'viele Anrufer dieselben Fragen zum Objekt stellen', 'Interessenten auch abends und am Wochenende anrufen', 'Ihre Objektdaten gepflegt an einer Stelle liegen'],
		passtNicht: ['nur wenige Anrufe am Tag kommen und immer jemand rangeht', 'fast jedes Gespräch eine persönliche Beratung ist', 'Objektdaten nur auf Papier oder im Kopf vorhanden sind'],
		tipp: 'Unsicher? Im Audit schauen wir uns an, wie viele Anrufe bei Ihnen liegen bleiben.',
	},

	'immobilienmakler/ki-rueckruf-assistent': {
		kern: {
			art: 'zeitstrahl',
			h2: ['Von der Anfrage', 'zum vorbereiteten Gespräch'],
			text: 'Dienstagabend, im Büro ist niemand mehr. Auf Ihrer Webseite füllt jemand das Kontaktformular aus.',
			schluss: 'So könnte es weitergehen:',
			schritte: [
				['18:42 Uhr', 'Die Anfrage kommt an', 'Familie Brandt sucht ein Haus und hat eine Telefonnummer hinterlassen. Dem Rückruf hat sie im Formular zugestimmt.'],
				['18:43 Uhr', 'Der KI-Agent ruft an', 'Er meldet sich mit dem Namen Ihres Büros und sagt, dass er eine KI ist. Die Anfrage ist noch frisch, die Familie weiß sofort, worum es geht.'],
				['18:46 Uhr', 'Die wichtigsten Fragen sind geklärt', 'Was wird gesucht, in welcher Lage, mit welchem Budget und bis wann? Er stellt nur die Fragen, die Sie vorher festgelegt haben.'],
				['18:47 Uhr', 'Alles steht im CRM', 'Die Antworten liegen beim Kontakt. Ihr Team sieht am nächsten Morgen, wer angefragt hat und was als Nächstes zu tun ist.'],
				['Am nächsten Tag', 'Sie rufen vorbereitet an', 'Sie kennen Wunsch und Rahmen schon. Das Gespräch beginnt gleich bei der passenden Immobilie.'],
			],
		},
		ergebnis: {
			titel: 'Das wissen Sie, bevor Sie selbst anrufen',
			text: 'Statt einer Telefonnummer ohne Zusammenhang haben Sie einen Kontakt, den Sie einschätzen können.',
			link: ['integrationen', 'Welche Programme passen'],
			zeilen: [['Name', 'Familie Brandt'], ['Sucht', 'Einfamilienhaus mit Garten'], ['Lage', 'Leipziger Süden oder Umland'], ['Budget', 'Genannt und notiert'], ['Zeitplan', 'Umzug bis zum nächsten Sommer'], ['Nächster Schritt', 'Zwei passende Häuser vorschlagen']],
		},
		wechsel: [
			['Bei neuen Anfragen', 'Die Anfrage kommt am Abend, der Rückruf am nächsten Mittag. Bis dahin haben sich andere gemeldet.', 'Der Anruf startet, sobald die Anfrage im System ist. Sie übernehmen mit allen Angaben.'],
			['Bei alten Kontakten', 'Im CRM liegen viele frühere Interessenten. Niemand hat Zeit, sie durchzutelefonieren.', 'Der KI-Agent fragt nach, ob sie noch suchen. Sie sprechen mit denen, die ja sagen.'],
			['Vor Terminen', 'Sie fahren zur Besichtigung und stehen allein vor der Tür.', 'Ein kurzer Anruf vorher klärt, ob es beim Termin bleibt.'],
		],
		kannTitel: ['Wofür er', 'zum Hörer greift'],
		kann: [
			[Telefon, 'Sofort zurückrufen', 'Eine Anfrage auf Ihrer Webseite löst den Anruf automatisch aus.'],
			[Liste, 'Vorab klären', 'Budget, Lage und Zeitplan stehen fest, bevor Sie selbst sprechen.'],
			[Uhr, 'Alte Kontakte wecken', 'Er fragt bei früheren Interessenten nach, ob sie noch suchen.'],
			[Kalender, 'An Termine erinnern', 'Bestandskunden bekommen vor dem Termin einen kurzen Anruf.'],
			[Frage, 'Nach der Besichtigung fragen', 'Er erkundigt sich, ob noch Interesse besteht, und hält die Rückmeldung fest.'],
			[Notiz, 'Ergebnisse eintragen', 'Jede Antwort landet beim passenden Kontakt in Ihrem CRM.'],
		],
		regeln: {
			h2: ['Sie bestimmen,', 'wen er anruft'],
			text: 'Der KI-Agent telefoniert nur nach Ihren Vorgaben. Diese drei Punkte legen wir vor dem Start gemeinsam fest.',
			punkte: [
				['Wen', 'Nur Kontakte aus Quellen, die Sie freigeben.', 'kontakte'],
				['Wann', 'Sie geben die Uhrzeiten vor. Außerhalb davon wartet er bis zum nächsten passenden Zeitpunkt.', ['8 bis 20 Uhr', stunden(16, 40)]],
				['Wie oft', 'Geht niemand ran, versucht er es so oft erneut, wie Sie es möchten. Danach lässt er es gut sein.', 'versuche'],
			],
		},
		passt: ['regelmäßig Anfragen über Webseite oder Portale kommen', 'viele alte Kontakte ungenutzt im CRM liegen', 'Termine immer wieder ohne Absage platzen'],
		passtNicht: ['Sie nur wenige Anfragen im Monat bekommen', 'Sie jeden Interessenten von Anfang an selbst sprechen möchten', 'für Ihre Kontakte keine Zustimmung zum Anruf vorliegt'],
		tipp: 'Unsicher? Im Audit schauen wir uns an, wie lange Anfragen bei Ihnen heute warten.',
	},

	'immobilienmakler/ki-email-assistent': {
		kern: {
			art: 'postfach',
			h2: ['Ein Morgen', 'im sortierten Postfach'],
			text: 'Über Nacht sind fünf Mails gekommen. Bevor Sie den ersten Kaffee trinken, hat der KI-Agent sie gelesen und vorbereitet.',
			mails: [
				['Lena Vogt', 'Exposé zu Objekt 2041?', 'Entwurf fertig', 'blau', 'Er erkennt das Objekt und schreibt eine Antwort mit Exposé. Sie lesen kurz drüber und senden.'],
				['Glanz & Partner', 'Rechnung Reinigung', 'Buchhaltung', 'gelb', 'Eine Rechnung braucht keine Antwort von Ihnen. Er leitet sie an die Buchhaltung weiter.'],
				['Mieter Albers', 'Heizung kalt, 2. OG', 'Hausmeister', 'rot', 'Der Mangel geht an den Dienstleister. Die zuständige Person im Team bekommt Bescheid.'],
				['Herr Seidel', 'Verkauf meiner Wohnung', 'Wichtig', 'gruen', 'Ein Eigentümer möchte verkaufen. Die Mail steht ganz oben, damit Sie sich persönlich melden.'],
				['Unbekannt', 'Re: Unser Gespräch', 'Bitte prüfen', 'gelb', 'Hier fehlt der Zusammenhang. Der KI-Agent rät nicht und lässt die Mail sichtbar liegen.'],
			],
		},
		ergebnis: {
			titel: 'So sieht ein Entwurf aus',
			text: 'Er liegt fertig in Ihrem Postfach und klingt nach Ihrem Büro, weil wir ihn an Ihren eigenen Mails ausrichten. Abgeschickt wird er erst von Ihnen.',
			link: ['integrationen', 'Funktioniert mit Outlook und Gmail'],
			brief: ['Guten Tag Frau Vogt,', 'vielen Dank für Ihr Interesse an der Wohnung. Das Exposé finden Sie im Anhang.', 'Möchten Sie die Wohnung besichtigen? Dann nennen Sie mir gern zwei oder drei Zeiten, die Ihnen passen.', 'Freundliche Grüße\nHoffmann Immobilien'],
		},
		wechsel: [
			['Morgens', 'Sie lesen alles einmal durch, um zu sehen, was wichtig ist.', 'Wichtiges steht oben, der Rest ist einsortiert.'],
			['Bei Standardfragen', 'Sie schreiben zum zehnten Mal dieselbe Antwort oder suchen die alte Mail zum Kopieren.', 'Der Entwurf liegt bereit. Sie passen ihn an, wenn nötig.'],
			['Bei Mails für andere', 'Rechnungen und Mängelmeldungen bleiben liegen, weil sie eigentlich woanders hingehören.', 'Sie sind schon bei der richtigen Person, bevor Sie davon wissen müssen.'],
		],
		kannTitel: ['Was er im Postfach', 'übernimmt'],
		kann: [
			[Etikett, 'Postfach sortieren', 'Jede Mail bekommt das passende Label, sobald sie eintrifft.'],
			[Stift, 'Antworten entwerfen', 'Der Entwurf liegt im Postfach. Sie lesen, ändern und senden.'],
			[Weiche, 'Mails weiterleiten', 'Rechnungen gehen an die Buchhaltung, Mängel an den Dienstleister.'],
			[Glocke, 'Team benachrichtigen', 'Wer zuständig ist, erfährt sofort, dass etwas ansteht.'],
			[Haus, 'Objekt zuordnen', 'Er erkennt, zu welcher Immobilie eine Anfrage gehört, und nutzt die passenden Daten.'],
			[Daten, 'Angaben ins CRM eintragen', 'Name, Nummer und Anliegen aus der Mail stehen danach beim Kontakt.'],
		],
		regeln: {
			h2: ['Sie bestimmen,', 'wie weit er geht'],
			text: 'Viele Büros fangen mit dem Sortieren an und geben dem KI-Agenten nach und nach mehr. Alle drei Stufen sind möglich.',
			punkte: [
				['Nur sortieren', 'Er vergibt Labels und leitet weiter. Antworten schreiben Sie wie bisher selbst.', 'sortiert'],
				['Entwürfe schreiben', 'Zusätzlich bereitet er Antworten vor. Sie prüfen und senden jede einzelne.', 'entwurf'],
				['Einzelnes senden', 'Einfache Standardmails gehen auf Wunsch automatisch raus, zum Beispiel eine Eingangsbestätigung.', 'gesendet'],
			],
		},
		passt: ['täglich viele Mails mit ähnlichen Fragen kommen', 'mehrere Personen in ein Postfach schauen', 'oft unklar ist, wer sich um eine Mail kümmert', 'Antworten manchmal mehrere Tage brauchen'],
		passtNicht: ['Sie Ihr Postfach ohne Mühe jeden Tag leer bekommen', 'fast jede Mail eine ganz eigene Antwort braucht', 'Anfragen bei Ihnen vor allem per Telefon kommen'],
		tipp: 'Ihre Anfragen kommen eher per Telefon? Dann passt der KI-Telefonagent vermutlich besser.',
	},

	'immobilienmakler/individueller-ki-assistent': {
		kern: {
			art: 'baukasten',
			h2: ['Drei Beispiele,', 'wie so etwas aussehen kann'],
			text: 'Jeder KI-Agent besteht aus denselben drei Teilen: Etwas passiert, der KI-Agent bereitet vor, Sie entscheiden. Was darin steckt, hängt von Ihrem Büro ab.',
			beispiele: [
				['Exposétexte', 'Eine neue Immobilie ist im CRM angelegt.', 'Er schreibt aus Objektdaten und Notizen einen ersten Text in Ihrem Stil.', 'Sie prüfen die Angaben, feilen am Text und veröffentlichen.'],
				['Unterlagen vom Eigentümer', 'Für den Verkauf fehlen noch Dokumente.', 'Er schreibt den Eigentümer an, erinnert freundlich und hakt ab, was angekommen ist.', 'Sie melden sich nur, wenn etwas stockt.'],
				['Der Überblick am Morgen', 'Ein neuer Arbeitstag beginnt.', 'Er fasst zusammen, welche Anfragen offen sind und welche Termine anstehen.', 'Sie entscheiden, womit das Team anfängt.'],
			],
		},
		ergebnis: {
			titel: 'So wird aus Ihrer Liste ein KI-Agent',
			text: 'Sie müssen nichts Technisches wissen. Ihre Aufgabe ist es, den Ablauf zu kennen. Unsere ist es, ihn zu bauen.',
			link: ['ablauf', 'Der Ablauf im Einzelnen'],
			zeilen: [['Prüfung', 'Wir gehen Ihre Liste durch und sagen, was sich lohnt'], ['Angebot', 'Sie wissen vorher, was gebaut wird und was es kostet'], ['Test', 'Sie probieren aus und geben frei'], ['Zahlung', 'Erst, wenn alles fertig ist'], ['Übergabe', 'Alle Zugänge und eine Anleitung']],
		},
		kannTitel: ['Was sich oft', 'abgeben lässt'],
		kann: [
			[Stift, 'Texte vorbereiten', 'Zum Beispiel Exposétexte aus vorhandenen Objektdaten, die Sie vor der Veröffentlichung prüfen.'],
			[Ordner, 'Unterlagen einsammeln', 'Zum Beispiel fehlende Dokumente bei Eigentümern anfragen und daran erinnern.'],
			[Daten, 'Daten übertragen', 'Zum Beispiel Angaben aus Formularen, PDFs oder Mails in Ihr CRM eintragen.'],
			[Uebersicht, 'Übersichten erstellen', 'Zum Beispiel jeden Morgen zusammenfassen, welche Anfragen noch offen sind.'],
			[Suche, 'Interessenten abgleichen', 'Zum Beispiel bei einer neuen Immobilie zeigen, welche Kontakte dazu passen könnten.'],
			[Notiz, 'Gespräche zusammenfassen', 'Zum Beispiel aus Ihren Stichpunkten nach einem Termin eine saubere Notiz machen.'],
		],
		regeln: {
			h2: ['Klein anfangen,', 'dann ausbauen'],
			text: 'Ein KI-Agent, der eine Sache gut macht, hilft mehr als einer, der vieles halb kann. Deshalb beginnen wir mit einem Ablauf.',
			punkte: [
				['Auswählen', 'Wir suchen die Aufgabe, die häufig vorkommt und klaren Regeln folgt.', 'auswahl'],
				['Ausprobieren', 'Sie testen mit echten Fällen aus Ihrem Büro, bevor etwas live geht.', 'test'],
				['Erweitern', 'Läuft der erste Ablauf, kann der nächste dazukommen. Muss er aber nicht.', 'bausteine'],
			],
		},
		passt: ['eine Aufgabe jede Woche mehrmals vorkommt', 'sie fast immer gleich abläuft', 'die nötigen Daten digital vorliegen', 'fertige Programme an Ihrem Ablauf vorbeigehen'],
		passtNicht: ['die Aufgabe nur ein paar Mal im Jahr anfällt', 'jeder Fall eine eigene Entscheidung braucht', 'Ihre vorhandene Software das schon kann'],
	},

	'immobiliengutachter/ki-telefonassistent': {
		kern: {
			art: 'gespraech',
			h2: ['Eine Anfrage', 'von Anfang bis Ende'],
			text: 'Sie messen gerade ein Haus aus, das Telefon liegt im Auto. Eine Frau hat geerbt und braucht ein Gutachten.',
			schluss: 'So könnte das Gespräch laufen:',
			schritte: [
				{ titel: 'Er meldet sich für Ihr Büro', text: 'Nach zwei bis drei Sekunden ist jemand dran. Der KI-Agent stellt sich als virtuelle Assistentin vor und fragt, ob er das Gespräch aufzeichnen darf.', saetze: [['ki', 'Guten Tag, hier ist Anna, die virtuelle Assistentin vom Gutachterbüro Hoffmann! Damit ich Ihr Anliegen bearbeiten kann, wird dieses Gespräch aufgezeichnet! Sind Sie damit einverstanden?'], ['du', 'Ja, das ist in Ordnung.']] },
				{ titel: 'Er klärt Objekt und Anlass', text: 'Erbschaft, Scheidung, Verkauf oder Finanzierung: Vom Anlass hängt ab, welches Gutachten gebraucht wird. Deshalb fragt er früh danach.', saetze: [['du', 'Ich brauche ein Gutachten für ein geerbtes Haus.'], ['ki', 'Gern. Wo liegt das Haus, und wofür wird der Wert gebraucht?'], ['du', 'In Halle. Meine Schwester und ich wollen das Erbe aufteilen.']] },
				{ titel: 'Er nennt keinen Wert', text: 'Viele fragen trotzdem nach einer Zahl. Der KI-Agent bleibt freundlich und lässt sich auf keine Schätzung ein.', saetze: [['du', 'Können Sie ungefähr sagen, was es wert ist?'], ['ki', 'Das kann ich nicht. Dafür ist eine Bewertung durch die Immobiliengutachter nötig. Bis wann brauchen Sie das Gutachten?']] },
				{ titel: 'Er nimmt auf, was Sie brauchen', text: 'Kontakt, Frist und vorhandene Unterlagen hält er fest. Ob Sie den Auftrag annehmen und zu welchem Honorar, entscheiden Sie.', saetze: [['du', 'In etwa zwei Monaten. Den Grundbuchauszug habe ich schon.'], ['ki', 'Danke, das notiere ich. Auf welchen Namen darf ich die Anfrage anlegen?'], ['du', 'Petra Lorenz.'], ['ki', 'Vielen Dank, Frau Lorenz. Das Büro meldet sich bei Ihnen.']] },
			],
		},
		ergebnis: {
			titel: 'Und das liegt danach für Sie bereit',
			text: 'Nach dem Ortstermin lesen Sie eine vollständige Anfrage statt einer verpassten Nummer. Sie sehen sofort, ob der Auftrag zu Ihnen passt.',
			link: ['integrationen', 'Welche Programme passen'],
			zeilen: [['Name', 'Petra Lorenz'], ['Objekt', 'Einfamilienhaus in Halle'], ['Anlass', 'Aufteilung einer Erbschaft'], ['Frist', 'In etwa zwei Monaten'], ['Unterlagen', 'Grundbuchauszug vorhanden'], ['Nächster Schritt', 'Zurückrufen und Angebot klären']],
		},
		wechsel: [
			['Beim Ortstermin', 'Sie sehen später drei verpasste Anrufe und wissen nicht, von wem.', 'Drei Anfragen mit Objekt, Anlass und Frist liegen bereit.'],
			['Beim Schreiben am Gutachten', 'Jeder Anruf reißt Sie aus der Berechnung.', 'Sie arbeiten in Ruhe weiter. Durchgestellt wird nur, was nach Ihren Regeln dringend ist.'],
			['Bei unpassenden Anfragen', 'Nach zehn Minuten stellt sich heraus, dass Region oder Objektart nicht passt.', 'Region und Objektart sind schon geklärt, bevor Sie zurückrufen.'],
		],
		kannTitel: ['Was er am Telefon', 'übernimmt'],
		kann: [
			[Haus, 'Anfragen aufnehmen', 'Er fragt, um welche Immobilie es geht, wofür der Wert gebraucht wird und bis wann.'],
			[Frage, 'Erste Fragen beantworten', 'Welche Unterlagen nötig sind, wie ein Auftrag abläuft oder welche Region Sie abdecken, erklärt er nach Ihren Vorgaben.'],
			[Kalender, 'Ortstermine vorbereiten', 'Er nimmt Terminwünsche auf und notiert, wer vor Ort die Tür öffnet.'],
			[Weiche, 'Richtig weitergeben', 'Banken, Gerichte, Anwälte und Privatpersonen landen bei der zuständigen Person.'],
			[Suche, 'Vorab prüfen', 'Er klärt, ob Region, Objektart und Frist zu Ihrem Büro passen.'],
			[Notiz, 'Rückrufe anlegen', 'Aus jedem Anruf entsteht eine Notiz, mit der Sie weiterarbeiten können.'],
		],
		regeln: {
			h2: ['Sie bestimmen,', 'wann er rangeht'],
			text: 'Ihre Telefonnummer bleibt dieselbe. Wann der KI-Agent übernimmt, legen wir vor dem Start gemeinsam fest. Ändern lässt es sich auch später noch.',
			punkte: [['Immer', 'Er nimmt jeden Anruf an und stellt durch, was nach Ihren Regeln dringend ist.', ['24 Stunden', stunden(0, 48)]], ['Bei Ortsterminen', 'Sind Sie unterwegs, übernimmt er. Im Büro gehen Sie selbst ran.', ['Unterwegs', [...stunden(18, 23), ...stunden(28, 33)]]], ['Nach Feierabend', 'Tagsüber bleibt alles wie gewohnt. Abends und am Wochenende übernimmt er.', ['18 bis 8 Uhr', [...stunden(36, 48), ...stunden(0, 16)]]]],
		},
		passt: ['Sie viel unterwegs sind und niemand im Büro sitzt', 'Anrufe Sie beim Schreiben unterbrechen', 'viele Anfragen von Privatpersonen kommen', 'oft dieselben Fragen zu Ablauf und Unterlagen gestellt werden'],
		passtNicht: ['Ihre Aufträge fast nur schriftlich vom Gericht kommen', 'eine Bürokraft jeden Anruf annehmen kann', 'nur selten jemand bei Ihnen anruft'],
		tipp: 'Kommen Ihre Aufträge meist schriftlich? Dann passt der KI-E-Mail-Agent vermutlich besser.',
	},

	'immobiliengutachter/ki-rueckruf-assistent': {
		kern: {
			art: 'zeitstrahl',
			h2: ['Ein Auftrag', 'mit weniger Telefonaten'],
			text: 'Zwischen Anfrage und Ortstermin stehen oft mehrere kurze Telefonate.',
			schluss: 'So könnte der KI-Agent sie bei einem privaten Auftrag übernehmen:',
			schritte: [
				['Montag', 'Die Anfrage kommt an', 'Petra Lorenz füllt Ihr Webformular aus. Der KI-Agent ruft an, sagt, dass er eine KI ist, und klärt Objekt, Anlass und Frist.'],
				['Dienstag', 'Sie nehmen den Auftrag an', 'Alle Angaben liegen vor. Sie entscheiden, ob es passt, und schicken Ihr Angebot. Das Honorar bespricht der KI-Agent nicht.'],
				['Donnerstag', 'Eine Unterlage fehlt', 'Die Wohnflächenberechnung ist noch nicht da. Der KI-Agent ruft an und erklärt, was gebraucht wird und wohin es geschickt werden soll.'],
				['Einen Tag vorher', 'Der Ortstermin wird bestätigt', 'Er fragt, ob jemand vor Ort ist und ob alle Räume zugänglich sind, auch Keller und Dachboden.'],
				['Am Termin', 'Sie fahren nur einmal', 'Die Tür ist offen, die Unterlagen sind da. Sie können sofort anfangen.'],
			],
		},
		ergebnis: {
			titel: 'Das wissen Sie vor dem Ortstermin',
			text: 'Jeder Anruf wird festgehalten. Auch Wochen später können Sie nachlesen, was wann besprochen wurde.',
			link: ['integrationen', 'Welche Programme passen'],
			zeilen: [['Auftrag', 'Einfamilienhaus in Halle'], ['Termin', 'Bestätigt, 9 Uhr'], ['Vor Ort', 'Petra Lorenz öffnet'], ['Zugang', 'Alle Räume, auch Keller und Dachboden'], ['Unterlagen', 'Vollständig, Wohnflächenberechnung nachgereicht']],
		},
		wechsel: [
			['Bei fehlenden Unterlagen', 'Sie rufen an, sprechen auf die Mailbox und vergessen das Thema bis zur Abgabefrist.', 'Der KI-Agent fragt nach und notiert, wann die Unterlage kommt.'],
			['Vor dem Ortstermin', 'Sie fahren eine Stunde und kommen nicht in den Keller.', 'Zugang und Ansprechpartner sind am Tag vorher geklärt.'],
			['Nach dem Angebot', 'Sie hören nichts und wissen nicht, ob Sie nachfragen sollen.', 'Ein kurzer Anruf klärt, ob noch Interesse besteht oder etwas unklar ist.'],
		],
		kannTitel: ['Wofür er', 'zum Hörer greift'],
		kann: [
			[Telefon, 'Anfragen zurückrufen', 'Kommt über Ihre Webseite eine Anfrage herein, ruft er an und klärt Objekt, Anlass und Frist.'],
			[Ordner, 'An Unterlagen erinnern', 'Fehlt der Grundbuchauszug oder die Wohnflächenberechnung, fragt er beim Auftraggeber nach.'],
			[Kalender, 'Ortstermine bestätigen', 'Vor dem Termin klärt er, ob jemand vor Ort ist und alle Räume zugänglich sind.'],
			[Beleg, 'Angebote nachfassen', 'Hat sich jemand auf Ihr Angebot nicht gemeldet, fragt er nach, ob noch Interesse besteht.'],
			[Uhr, 'Termine verschieben', 'Bei einer Absage fragt er nach Ausweichterminen. Den neuen Termin bestätigen Sie.'],
			[Notiz, 'Ergebnisse festhalten', 'Jede Antwort steht schriftlich beim passenden Auftrag.'],
		],
		regeln: {
			h2: ['Sie bestimmen,', 'wen er anruft'],
			text: 'Gerade bei Gutachten ist wichtig, wer mit wem spricht. Diese drei Punkte legen wir vor dem Start gemeinsam fest.',
			punkte: [['Wen', 'Nur Auftraggeber und Kontakte, die Sie freigeben. Gerichtsaufträge bleiben außen vor.', 'kontakte'], ['Wann', 'Sie geben die Uhrzeiten vor. Außerhalb davon wartet er bis zum nächsten passenden Zeitpunkt.', ['8 bis 20 Uhr', stunden(16, 40)]], ['Wie oft', 'Geht niemand ran, versucht er es so oft erneut, wie Sie es möchten. Danach bekommen Sie Bescheid.', 'versuche']],
		},
		passt: ['Unterlagen regelmäßig zu spät oder unvollständig kommen', 'Sie viele Ortstermine im Monat haben', 'Ihre Auftraggeber meist Privatpersonen sind', 'Angebote oft ohne Antwort bleiben'],
		passtNicht: ['Sie überwiegend für Gerichte arbeiten', 'Ihre Auftraggeber alles vollständig mitschicken', 'nur wenige Aufträge gleichzeitig laufen'],
		tipp: 'Unsicher? Im Erstgespräch gehen wir einen typischen Auftrag durch und zählen die Telefonate.',
	},

	'immobiliengutachter/ki-email-assistent': {
		kern: {
			art: 'postfach',
			h2: ['Ein Morgen', 'im sortierten Postfach'],
			text: 'Fünf Mails zu verschiedenen Aufträgen. Bevor Sie anfangen, hat der KI-Agent alles gelesen und richtig zugeordnet.',
			mails: [
				['Petra Lorenz', 'Bewertung Elternhaus', 'Entwurf fertig', 'blau', 'Eine neue Anfrage. Die Antwort fragt nach Anlass, Frist und vorhandenen Unterlagen.'],
				['Hausverwaltung Nord', 'Mietverträge im Anhang', 'Zugeordnet', 'gruen', 'Die Verträge liegen beim richtigen Auftrag und sind auf Ihrer Unterlagenliste abgehakt.'],
				['Familie Yilmaz', 'Grundbuchauszug', 'Unterlage fehlt', 'rot', 'Der Auszug ist da, die Flurkarte nicht. Eine freundliche Nachfrage liegt als Entwurf bereit.'],
				['Sparkasse', 'Stand des Gutachtens?', 'Entwurf fertig', 'blau', 'Die Antwort zum Stand entsteht aus Ihren Angaben. Sie prüfen sie, bevor sie rausgeht.'],
				['Amtsgericht', 'Beweisbeschluss', 'Für Sie', 'gelb', 'Post vom Gericht legt er Ihnen vor. Eine Antwort entwirft er dazu nicht.'],
			],
		},
		ergebnis: {
			titel: 'So sieht ein Entwurf aus',
			text: 'Der KI-Agent weiß aus Ihrer Liste, was für diesen Auftrag gebraucht wird. Sie lesen die Nachfrage kurz durch und senden sie ab.',
			link: ['integrationen', 'Funktioniert mit Outlook und Gmail'],
			brief: ['Guten Tag Familie Yilmaz,', 'vielen Dank für den Grundbuchauszug. Für das Gutachten fehlt uns noch die Flurkarte.', 'Sie bekommen sie beim zuständigen Katasteramt. Schicken Sie sie uns einfach als Antwort auf diese Mail.', 'Freundliche Grüße\nGutachterbüro Hoffmann'],
		},
		wechsel: [
			['Bei neuen Unterlagen', 'Anhänge kommen in mehreren Mails. Sie speichern sie einzeln ab und vergleichen mit Ihrer Liste.', 'Jeder Anhang liegt beim Auftrag. Sie sehen, was noch fehlt.'],
			['Bei Fragen zum Stand', 'Sie unterbrechen die Arbeit, suchen den Vorgang und schreiben zwei Sätze.', 'Der Entwurf ist fertig, Sie lesen und senden.'],
			['Bei neuen Anfragen', 'Es fehlt fast immer etwas. Bis alles geklärt ist, gehen mehrere Mails hin und her.', 'Die erste Antwort fragt gleich nach allem, was Sie für ein Angebot brauchen.'],
		],
		kannTitel: ['Was er im Postfach', 'übernimmt'],
		kann: [
			[Ordner, 'Mails dem Auftrag zuordnen', 'Adresse, Aktenzeichen oder Name genügen, und die Nachricht liegt beim richtigen Vorgang.'],
			[Liste, 'Unterlagen abgleichen', 'Er sieht, welche Dokumente angekommen sind, und entwirft die Mail, die nach dem Rest fragt.'],
			[Stift, 'Anfragen beantworten', 'Für neue Anfragen liegt ein Entwurf bereit, mit Ihren Rückfragen zu Objekt, Anlass und Frist.'],
			[Frage, 'Auskunft vorbereiten', 'Fragt eine Bank oder ein Eigentümer nach dem Stand, entwirft er eine Antwort aus Ihren Angaben.'],
			[Etikett, 'Dringendes markieren', 'Fristen und Post vom Gericht stehen oben, damit nichts untergeht.'],
			[Beleg, 'Rechnungen weitergeben', 'Belege gehen an die Buchhaltung und verstopfen nicht Ihr Postfach.'],
		],
		regeln: {
			h2: ['Sie bestimmen,', 'wie weit er geht'],
			text: 'Sie können mit dem Sortieren anfangen und dem KI-Agenten nach und nach mehr geben. Alle drei Stufen sind möglich.',
			punkte: [['Nur zuordnen', 'Er sortiert Mails und Anhänge. Antworten schreiben Sie wie bisher selbst.', 'sortiert'], ['Entwürfe schreiben', 'Zusätzlich bereitet er Antworten vor. Sie prüfen und senden jede einzelne.', 'entwurf'], ['Einzelnes senden', 'Einfache Standardmails gehen auf Wunsch automatisch raus, zum Beispiel eine Eingangsbestätigung.', 'gesendet']],
		},
		passt: ['mehrere Aufträge gleichzeitig laufen', 'Unterlagen in vielen einzelnen Mails ankommen', 'Banken und Eigentümer oft nach dem Stand fragen', 'Sie für jede Auftragsart eine feste Unterlagenliste haben'],
		passtNicht: ['Sie nur wenige Mails am Tag bekommen', 'Unterlagen fast immer per Post kommen', 'eine Bürokraft das Postfach schon gut im Griff hat'],
		tipp: 'Noch keine feste Unterlagenliste? Die können wir gemeinsam anlegen, bevor der KI-Agent startet.',
	},

	'immobiliengutachter/individueller-ki-assistent': {
		kern: {
			art: 'baukasten',
			h2: ['Drei Beispiele', 'aus dem Gutachteralltag'],
			text: 'Jeder KI-Agent besteht aus denselben drei Teilen: Etwas passiert, der KI-Agent bereitet vor, Sie prüfen. Die Bewertung selbst bleibt dabei immer bei Ihnen.',
			beispiele: [
				['Daten aus PDFs', 'Bauakte und Mietverträge sind da.', 'Er liest Flächen, Baujahr und Mieten aus und trägt sie in Ihre Vorlage ein.', 'Sie vergleichen die Werte mit dem Original, bevor Sie damit rechnen.'],
				['Ein neuer Auftrag', 'Sie haben einen Auftrag angenommen.', 'Er legt Ordner, Aktenzeichen und die passende Unterlagenliste an.', 'Sie ergänzen, was bei diesem Objekt besonders ist.'],
				['Fristen am Morgen', 'Ein neuer Arbeitstag beginnt.', 'Er zeigt, welche Abgaben anstehen und wo noch Unterlagen fehlen.', 'Sie entscheiden, welches Gutachten zuerst dran ist.'],
			],
		},
		ergebnis: {
			titel: 'So wird aus Ihrer Liste ein KI-Agent',
			text: 'Sie müssen nichts Technisches wissen. Ihre Aufgabe ist es, den Ablauf zu kennen. Unsere ist es, ihn zu bauen.',
			link: ['ablauf', 'Der Ablauf im Einzelnen'],
			zeilen: [['Prüfung', 'Wir gehen Ihre Liste durch und sagen, was sich lohnt'], ['Angebot', 'Sie wissen vorher, was gebaut wird und was es kostet'], ['Test', 'Sie probieren mit abgeschlossenen Aufträgen und geben frei'], ['Zahlung', 'Erst, wenn alles fertig ist'], ['Übergabe', 'Alle Zugänge und eine Anleitung']],
		},
		kannTitel: ['Was sich oft', 'abgeben lässt'],
		kann: [
			[Daten, 'Objektdaten übertragen', 'Zum Beispiel Flächen, Baujahr und Mieten aus PDFs in Ihre Vorlage eintragen.'],
			[Beleg, 'Angebote vorbereiten', 'Zum Beispiel aus Objektart, Anlass und Umfang ein Angebot nach Ihren Regeln entwerfen.'],
			[Ordner, 'Akten anlegen', 'Zum Beispiel Ordner, Aktenzeichen und Unterlagenliste für jeden neuen Auftrag erstellen.'],
			[Uhr, 'Fristen im Blick behalten', 'Zum Beispiel jeden Morgen zeigen, welche Abgaben anstehen und wo noch etwas fehlt.'],
			[Notiz, 'Notizen ordnen', 'Zum Beispiel aus Ihren Stichpunkten vom Ortstermin eine gegliederte Übersicht je Raum machen.'],
			[Suche, 'Frühere Aufträge finden', 'Zum Beispiel in Ihrem Archiv zeigen, wo Sie schon ein ähnliches Objekt bearbeitet haben.'],
		],
		regeln: {
			h2: ['Klein anfangen,', 'dann ausbauen'],
			text: 'Ein KI-Agent, der eine Sache zuverlässig macht, hilft mehr als einer, der vieles halb kann. Deshalb beginnen wir mit einem Ablauf.',
			punkte: [['Auswählen', 'Wir suchen die Aufgabe, die häufig vorkommt und klaren Regeln folgt.', 'auswahl'], ['Vergleichen', 'Sie testen mit abgeschlossenen Aufträgen, bei denen Sie das richtige Ergebnis schon kennen.', 'test'], ['Erweitern', 'Läuft der erste Ablauf, kann der nächste dazukommen. Muss er aber nicht.', 'bausteine']],
		},
		passt: ['Sie bei jedem Auftrag dieselben Daten abtippen', 'Unterlagen als PDF oder Mail vorliegen', 'Sie mit festen Vorlagen arbeiten', 'mehrere Fristen gleichzeitig laufen'],
		passtNicht: ['es um die fachliche Bewertung selbst geht', 'jedes Gutachten völlig anders aufgebaut ist', 'Ihre Bewertungssoftware das schon kann'],
		tipp: 'Kann Ihre Software es schon, sagen wir Ihnen das. Dann brauchen Sie uns dafür nicht.',
	},
};
