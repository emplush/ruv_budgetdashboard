# Änderungen

## 0.14.0 (17.12.2026)
- Ab dem Kalenderjahr 2027 gibt es für die Sachkosten nur noch ein Planbudget ohne Aufteilung. Im Dialog „Planbudget“ steht dafür ein Feld „Planbudget Sachkosten“, die Übersicht der Planbudgets hat eine Spalte Sachkosten.
- Das IST bleibt aufgeteilt in Werbung, Reise/KfZ/Schulung und Sonstiges. Statt eines eigenen Verbrauchs zeigt das Tool bei diesen Kostenarten ihren Anteil am Sachkostenplan, für IST und Hochrechnung. Zusammen ergeben die Anteile den Verbrauch der Sachkosten. Restbudget und Ampel gibt es nur für die Sachkosten insgesamt.
- Die Übernahme aus 2026 nach 2027 fasst Werbung, Reise/KfZ/Schulung und Sonstiges zu einem Sachkostenbetrag zusammen. Schon eingetragene Planbudgets für 2027 mit Aufteilung zählt das Tool als Summe.
- Bis 2026 bleibt alles wie bisher.

## 0.13.6 (12.11.2026)
- Die drei Prozentzahlen unter dem EWA-Wert stehen jetzt jeweils in einer Zeile, die Texte sind kürzer: „vom Sachkostenplan“, „durch IST ausgeschöpft“ und „durch Hochrechnung ausgeschöpft“.

## 0.13.5 (12.11.2026)
- Unter dem EWA-Wert stehen jetzt drei Prozentzahlen: der Anteil am Gesamtplan der Sachkosten, wie viel Prozent des EWA durch das IST der Sachkosten schon ausgeschöpft sind und wie viel die Hochrechnung der Sachkosten zum Jahresende ausschöpfen wird. Das gilt auf der Startseite, unter IST-Werte, auf der Detailseite der Gesamtkostenstelle und in den Einzelbudgets.

## 0.13.4 (12.11.2026)
- EWA-Import noch robuster: In der Kopfzeile mit den Jahren reicht ein Kopf, der mit „EWA“ beginnt. Zahl und Zusatz in Klammern dürfen sich ändern.

## 0.13.3 (12.11.2026)
- Korrektur EWA-Import: Im KST-Bericht heißt die Spalte „EWA (200000)“. Das Tool erkennt den EWA jetzt auch mit diesem Zusatz. Es sucht nur in der Kopfzeile mit den Jahren, Vergleichsspalten wie „EWA Mon (kum) 2026 zu“ zählen nicht.

## 0.13.2 (12.11.2026)
- Diagramm „Plan und IST nach Kostenarten“ luftiger: mehr Abstand zum Rand, zwischen den Balken und zwischen den Kostenarten. Der hervorgehobene Block der Sachkosten hat jetzt einen Innenabstand.
- Detailseiten der Unterkostenstellen zeigen keine EWA-Kachel mehr. Den EWA-Wert gibt es nur bei der Gesamtkostenstelle.

## 0.13.1 (12.11.2026)
- EWA-Wert nur für die Gesamtkostenstelle: Er gilt für ihr Gesamt mit allen Unterkostenstellen, das Tool rechnet nichts zusammen. Der Anteil bezieht sich auf den Gesamtplan der Sachkosten, auch in der Ansicht „Nur … selbst“. Unterkostenstellen zeigen keinen EWA-Wert, die Kachel verweist auf die Gesamtkostenstelle.

## 0.13.0 (12.11.2026)
- Letzte Einspielungen: Auf der Startseite der Abteilungsleitung steht oben je Kostenstelle, wann ihr KST-Bericht zuletzt importiert wurde, bis wann gebucht ist und der Datenstand. Ältere Stände sind rot markiert. Die Tabelle „Einzelbudgets der Kostenstellen“ hat dazu die Spalte „Letzter Import“.
- Sachkosten im Fokus: Die Personalkosten ID und AD sind weitgehend festgeschrieben. Deshalb stehen die Sachkosten in Tabellen jetzt oben und sind farbig hinterlegt, die Personalkosten stehen darunter und sind blasser. Das Abteilungsbudget beginnt mit dem Band „Sachkosten im Fokus“ (Plan, IST, Verbrauch, Hochrechnung, EWA-Wert). Die Einzelbudgets zeigen je Kostenstelle die Sachkosten mit Plan, IST, Verbrauch, Verbrauch der Hochrechnung und EWA-Wert. Im Diagramm kommen die Sachkosten zuerst.
- Aktueller EWA-Wert (Sachkosten): Der Import liest aus dem KST-Bericht die Spalte „EWA“ in der Zeile Sachkosten. Auf der Detailseite ersetzt eine hervorgehobene Kachel mit EWA-Wert und Anteil am Plan der Sachkosten die Kachel „Je Monat“. Der EWA-Wert steht auch auf der Startseite, unter IST-Werte, bei der Gruppenleitung und im Excel-Export. Bisherige Importe haben noch keinen EWA-Wert: Importiere den aktuellen KST-Bericht noch einmal.
- „Reise/KfZ“ heißt jetzt „Reise/KfZ/Schulung“.
- Beträge ohne Nachkommastellen: Das Tool zeigt ganze Euro und schneidet die Cent ab (es rundet nicht). Gerechnet wird weiter mit Cent, Eingabe und Excel-Export bleiben centgenau.
- Detailseite einer Kostenstelle: Die Tabelle „Plan und IST je Position“ hat die Spalten Plan, Plan bis (Monat), IST, Verbrauch, Restbudget, Hochrechnung zum Jahresende und Verbrauch der Hochrechnung, mit zweizeiligen Spaltenköpfen. „Vom Plan“ und „ausgegeben“ heißen jetzt überall „Verbrauch“, „zeitanteilig“ heißt „Verbrauch der Hochrechnung“.

## 0.12.0 (30.10.2026)
- Korrektur IST übergreifender Kostenstellen: Der KST-Bericht einer übergreifenden Kostenstelle enthält nur ihre eigenen Kosten. Das Gesamt-IST ist jetzt ihr eigener Bericht plus die Berichte der Unterkostenstellen. Die eingerückte Zeile zeigt nur die eigenen Werte (ohne die Projektkosten ihrer Projektnummern, passend zum Einzelbudget). Abteilungs-IST, Kostenarten, Vorjahr und Hochrechnung rechnen damit.
- IST-Verlauf: Jeder importierte KST-Bericht hinterlässt einen Monatsstand. Die Detailseite einer Kostenstelle zeigt, wie viel Monat für Monat dazukam. Bestehende Importe zählen schon mit.
- Genauere Hochrechnung: Gibt es den Verlauf des Vorjahres, schreibt das Tool das IST je Position so fort, wie das Vorjahr verlief. Ohne Vorjahresverlauf bleibt es bei der gleichmäßigen Fortschreibung.

## 0.11.1 (30.10.2026)
- Auch der Administrator importiert jetzt KST-Berichte (Verwaltung → KST-Berichte). Er sieht, welcher Stand je Kostenstelle importiert ist, aber keine Beträge. Seine Startseite hat dafür eine eigene Kachel.

## 0.11.0 (30.10.2026)
- Planbudgets aus dem Vorjahr übernehmen: Unter Planbudgets steht für die Abteilungsleitung der Knopf „Planbudgets aus … übernehmen“. Vorhandene Planbudgets bleiben, außer Du setzt den Haken bei „Vorhandene Planbudgets überschreiben“.
- Änderungsprotokoll: Unter den Planbudgets steht, wer wann welches Planbudget eingetragen oder geändert hat, mit den Beträgen vorher und nachher. Das Tool hebt die letzten 1.000 Einträge auf, sehen kann sie nur die Abteilungsleitung.
- Excel-Export: „Als Excel herunterladen“ neben der Jahreswahl speichert Planbudgets, IST-Werte und Projektkosten des Kalenderjahres als Excel-Datei mit drei Blättern. Jede Rolle bekommt nur, was sie im Tool sieht. Das geht auch im Artefakt.
- Ampel einstellen: Die Abteilungsleitung legt unter Verwaltung → Einstellungen fest, bis wie viel Prozent die Ampel grün und gelb zeigt (Standard 95 % und 100 %). Die Grenzen gelten für alle.
- Datensicherung für Administratoren: Unter Verwaltung → Einstellungen lädst Du den vollständigen Datenstand herunter und spielst ihn bei Bedarf wieder ein. Im Serverbetrieb stehen dort auch die automatischen Sicherungen zum Wiederherstellen. Eine Sicherung ohne Dein eigenes Administratorkonto spielt das Tool nicht ein.
- Handbuch: neue Kapitel „Ampel einstellen“ und „Excel-Export“, Abschnitte zu Übernahme, Änderungsprotokoll und Datensicherung.

## 0.10.1 (30.10.2026)
- Detailseite einer Kostenstelle ohne IST-Werte zeigt jetzt trotzdem ihr Planbudget je Kostenart, zum Beispiel beim Planen für das nächste Jahr.
- Gruppenleitung und Key Account Manager ohne Zuweisung sehen keine leere Jahreswahl und keinen PDF-Knopf mehr.
- Auf dem Handy steht die Fußzeile am Ende der Seite statt fest am unteren Rand. So bleibt mehr Platz für Tabellen.
- Projektkosten: Liegt das Datum in einem anderen Jahr als dem gewählten, sagt das Tool nach dem Speichern, wo der Eintrag zu finden ist. Das vorgeschlagene Datum ist jetzt immer der heutige Tag, auch kurz nach Mitternacht.

## 0.10.0 (29.10.2026)
- Neues Handbuch für alle Funktionen: im Menü oben rechts unter „Handbuch“. Es erklärt Rollen, Anmeldung, Begriffe und Rechnungen, alle Seiten und die Verwaltung Schritt für Schritt, mit Bildern aus den Beispieldaten.
- „Handbuch als PDF herunterladen“ speichert dasselbe Handbuch als PDF (A4 hoch, mit Deckblatt, Inhalt und Seitenzahlen). Auf dem Server liegt es in `handbuch/Handbuch.pdf`.

## 0.9.2 (29.10.2026)
- Nur für die Betaversion: „Anmelden als“. Administratoren melden sich in der Benutzerverwaltung über das Anmelde-Symbol als andere Person an, ohne deren Passwort, auch wenn noch ein Einmalpasswort aktiv ist. Eine orange Leiste oben zeigt das an, „Zurück zum Administrator“ beendet es. Passwort und Einmalpasswort der Person bleiben unverändert, das Passwort ändern geht in diesem Modus nicht.
- Die Funktion wird vor dem Echtbetrieb vollständig entfernt (alle Stellen sind mit BETA-ANMELDEN-ALS markiert).

## 0.9.1 (29.10.2026)
- Alle Seiten nutzen die ganze Breite, auch Verwaltung, Einstellungen, Profil und die Startseite des Administrators.
- Projektkosten: Mehr Abstand unter „Kosten erfassen“. Im Dialog stehen Datum und Betrag nebeneinander, das Datumsfeld sieht aus wie die übrigen Felder.
- Durchsicht aller Ansichten für Administrator, Abteilungsleitung, Gruppenleitung und Key Account Manager, breit, schmal, hell und dunkel: Das Prognose-Diagramm wird auf großen Bildschirmen nicht mehr übergroß, die Reiter der Verwaltung lassen sich auf dem Handy wischen, die Dateiauswahl beim KST-Bericht hat einen richtigen Knopf, und der Import von KST-Berichten passt jetzt auch auf schmale Bildschirme.

## 0.9.0 (29.10.2026)
- Auswertungen als PDF: Auf Startseite, Planbudgets, IST-Werten, Detailseiten, Bericht und Projektkosten gibt es „Als PDF speichern“. Der Knopf öffnet den Druckdialog, dort wählst Du „Als PDF speichern“.
- Eigenes Drucklayout auf A4 quer: immer hell, ohne Kopf- und Fußleiste und ohne Knöpfe, mit Logo, Titel, Datum und Name oben. Tabellen passen in die Breite, Kacheln, Diagramme und Tabellenzeilen werden nicht zerschnitten, jede Kostenstelle beginnt auf einer neuen Seite.
- Im Artefakt gibt es keinen Druckdialog, dort fehlt der Knopf.

## 0.8.3 (29.10.2026)
- Prognose in Prozent: Wie viel vom Planbudget bis Dezember ausgeschöpft wird, steht jetzt je Kostenart in der Spalte „Prognose in %“, im Prognose-Diagramm und in der Kachel „Hochrechnung Jahresende“.

## 0.8.2 (29.10.2026)
- Planbudgets, IST-Werte, Berichte und Detailseiten nutzen die ganze Breite des Fensters. Die Planbudget-Tabelle ist etwas kompakter und passt so auch auf kleinere Bildschirme.
- Zahlen in den Kacheln stehen immer in einer Zeile; die Schrift passt sich der Kachelbreite an. Betrag und EUR werden nie getrennt.
- Detailseite einer übergreifenden Kostenstelle mit Umschalter „Gesamt mit Unterkostenstellen“ und „Nur … selbst“: Einzelbudget und eigenes IST ohne Unterkostenstellen und Projektnummern.
- Detailseiten von Kostenstellen und Projektnummern sowie der Bericht haben „Zurück zur Übersicht“.

## 0.8.1 (29.10.2026)
- Übergreifende Kostenstelle: Du trägst jetzt ihr Einzelbudget ein. Das Gesamtbudget rechnet das Tool aus: Einzelbudget plus die Planbudgets der Unterkostenstellen. Die Unterkostenstellen zählen nur einmal, im Gesamtbudget der übergreifenden.
- In der Planbudget-Tabelle sitzt der Stift deshalb in der eingerückten Zeile mit dem Einzelbudget. Projektnummern einer Kostenstelle bleiben in ihrem Budget enthalten.
- Wichtig beim Update: Bisher eingetragene Gesamtbudgets übergreifender Kostenstellen bitte auf das Einzelbudget ändern.

## 0.8.0 (29.10.2026)
- Neue Ansicht für die Gruppenleitung je Kostenstelle: Kennzahlen (Planbudget, IST, Restbudget mit Betrag je Restmonat, Hochrechnung zum Jahresende, Vorjahr), großer Verbrauchsbalken mit gebuchtem Anteil des Jahres und „Auf einen Blick“ mit Auffälligkeiten (überschritten, Monat, in dem das Budget aufgebraucht ist, IST ohne Plan, Kostenarten über dem zeitanteiligen Plan, starke Veränderung zum Vorjahr).
- Prognose bis Dezember als Diagramm: IST bis zum gebuchten Monat, danach gleichmäßig fortgeschrieben, dazu zeitanteiliger Plan und Vorjahr.
- IST je Kostenart mit Restbudget in EUR und Prozent, Hochrechnung und „Prognose Rest“ (Plan minus Hochrechnung).
- Darstellung über die ganze Breite. Wird es schmal, steht erst das IST, dann der Plan.
- Zahlen überall mit Tausenderpunkt und zwei Nachkommastellen, Einheit EUR (zum Beispiel 1.000.000,00 EUR). Auch Eingabefelder setzen die Tausenderpunkte schon beim Tippen.
- Farbdesigns moderner: helle Seiten mit dezenter Abtönung statt kräftiger Flächen, Kopfleiste mit Farbverlauf, neutrale Fußleiste, rundere Karten mit weicheren Schatten.

## 0.7.0 (29.10.2026)
- Detailseite je Kostenstelle für die Abteilungsleitung (Klick auf die Nummer bei IST-Werten oder Einzelbudgets): Plan und IST je Position mit zeitanteiligem Plan und Abweichung, Hochrechnung und Vorjahr je Position, IST je Monat und verfügbares Budget je Restmonat, Diagramm, Zusammensetzung aus Einzelbudget, Unterkostenstellen und Projektnummern.
- Planbudget-Tabelle mit mehr Luft: Spalten gruppiert nach Personalkosten und Sachkosten, Verantwortliche unter der Nummer. Eine Kostenstelle mit Unterkostenstellen oder Projektnummern steht oben mit dem Gesamtbudget und eingerückt mit ihrem Einzelbudget.
- Die Unterteilung zeigen Baumlinien statt der Texte „übergreifend“ und „Gesamtbudget“, in allen Tabellen gleich.
- Projektnummern haben nur noch ein Budget als Summe, ohne Kostenarten. Projektkosten bestehen aus Datum, Betrag und Beschreibung. Bestehende Einträge mit Kostenarten zählen als Summe weiter.
- Projektkosten erfassen die Abteilungsleitung und die Key Account Manager für ihre eigenen Projektnummern. Gruppenleitungen sehen sie nur.

## 0.6.3 (29.10.2026)
- Diagramm: Die Vorjahresreihe heißt jetzt so wie der Zeitraum, z. B. „IST 2025 bis September“. Die Werte kommen aus der Spalte „Ist Vorjahr bis Abrechnungsmonat“ des KST-Berichts.

## 0.6.2 (29.10.2026)
- Tabellen ohne Zusätze „übergreifend“ und „eigenes Budget“: Die übergreifende Kostenstelle steht hervorgehoben über ihren Unterkostenstellen, die eingerückte Zeile mit gleicher Nummer zeigt ihren eigenen Teil.

## 0.6.1 (29.10.2026)
- Neue Kostenstelle direkt einer übergreifenden zuordnen: Im Dialog gibt es das Feld „Gehört zu“. Bisher ging das nur über die übergreifende Kostenstelle.
- Eine Kostenstelle ist entweder Unterkostenstelle oder hat selbst Unterkostenstellen; der Dialog sperrt jeweils die andere Auswahl.
- Im Dialog heißt „Zugewiesen an“ jetzt „Verantwortlich“.

## 0.6.0 (29.10.2026)
- Texte in der ganzen App geprüft und gekürzt. Einheitlich „Unterkostenstelle“ statt „zugeordnete Kostenstelle“, „Verantwortlich“ statt „Zugewiesen“, „IST-Werte“ statt „IST-Daten“. Der Verwaltungsbereich heißt „KST-Berichte“.
- Eine übergreifende Kostenstelle kann mehrere Unterkostenstellen haben; die Verwaltung zeigt sie als Liste, gesperrte Kostenstellen mit „Unterkostenstelle von …“.
- „IST zum zeitanteiligen Plan“ (wie „IST / Plan ZZV“ der bisherigen Excel-Liste) steht jetzt sichtbar in Grün, Gelb oder Rot: im Plan bis 95 %, knapp bis 100 %, darüber über Plan. Die Spalte „Prognose“ heißt „zeitanteilig“.
- Diagramm „Plan und IST nach Kostenarten“ im Abteilungsbudget: Plan, IST und Vorjahr im gleichen Zeitraum je Personalkosten AD, Personalkosten ID und Sachkosten.
- IST-Positionen einer Kostenstelle mit Spalte „Vorjahr gesamt“, wenn der KST-Bericht das ganze Vorjahr enthält.

## 0.5.0 (29.10.2026)
- Planbudget wie IST: Bei jeder Kostenstelle trägst Du das Gesamtplanbudget ein. Bei übergreifenden Kostenstellen enthält es die zugeordneten Kostenstellen, bei jeder Kostenstelle auch ihre Projektnummern. Das eigene Budget rechnet das Tool als Rest aus (Beispiel: 2.000.000 € gesamt, 1.500.000 € Unterkostenstelle, 200.000 € Projektnummer, 300.000 € eigenes Budget). Beim IST gilt dasselbe.
- Karten der Kostenstellen und Projektnummern mit zwei getrennten Bereichen: links Planbudget, rechts IST. Oben steht der Status: Prognose, ausgegeben in Prozent und Restbudget. IST je Position mit Anteil vom Plan, über 100 % in Rot.
- Wer mehrere Kostenstellen oder Projektnummern hat, sieht zuerst eine Tabelle „auf einen Blick“ mit Sprung zur jeweiligen Karte.
- Startseite der Abteilungsleitung: Abteilungsbudget mit Planbudget und IST in getrennten Bereichen, darunter die Einzelbudgets aller Kostenstellen und Projektnummern mit Balken und Prognose.
- Navigation der Abteilungsleitung: Start, Planbudgets, IST-Werte, Verwaltung. Planbudgets und IST-Werte sind eigene Seiten.
- Bericht der übergreifenden Kostenstelle mit eigener Spalte für die Projektnummern; Hinweise, wenn die Planbudgets nicht zusammenpassen.
- Am Handy keine waagerechte Verschiebung mehr durch Tabellen.

## 0.4.2 (29.10.2026)
- Jede Ansicht startet mit dem aktuellen Kalenderjahr, auch nach der Anmeldung. Ein anderes Jahr gilt nur in der Ansicht, in der Du es gewählt hast.

## 0.4.1 (29.10.2026)
- IST nach dem KST-Bericht: Der Bericht einer Kostenstelle enthält schon die Kosten ihrer Projektnummern, der Bericht einer übergreifenden Kostenstelle auch die zugeordneten Kostenstellen. Das Tool rechnet deshalb nichts mehr dazu.
- IST einer übergreifenden Kostenstelle = ihr eigener KST-Bericht. Was nach Abzug der zugeordneten Kostenstellen auf ihr selbst liegt, steht als eigener Rest in Übersicht und Bericht (Beispiel: 50.000 € gesamt, 30.000 € auf der zugeordneten, 5.000 € Projektkosten, 15.000 € auf der übergreifenden selbst).
- Projektkosten werden nur aufgeschlüsselt: „davon Projektkosten“ und „IST ohne Projektkosten“ im Bericht, einzeln je Projektnummer für die Key Account Manager.
- Hinweise im Bericht, wenn ein KST-Bericht fehlt, die Stände abweichen oder die zugeordneten zusammen mehr IST haben als die übergreifende. Die Gesamtsumme der Übersicht zählt nichts mehr doppelt.

## 0.4.0 (29.10.2026)
- Projektkosten: Für Projektnummern gibt es keinen KST-Bericht. Die Abteilungsleitung erfasst die Kosten je Projektnummer von Hand mit Datum, Kostenart (Personalkosten ID oder AD, Werbung, Reise/KfZ, Sonstiges), Betrag und Beschreibung und kann sie ändern oder löschen.
- Jede Projektnummer ist einer Kostenstelle zugeordnet (Verwaltung → Projektnummern). Ihre Kosten gehen dort ab: Sie zählen zum IST dieser Kostenstelle und damit auch zur übergreifenden Kostenstelle. Übersicht, Karten und Bericht weisen „davon Projektkosten“ aus.
- Eigene Seite je Projektnummer mit Planbudget, IST in % vom Plan, Restbudget, Veränderung zum Vorjahr und Plan gegen IST nach Kostenart; die Übersicht hat dafür die Tabelle „Projektnummern: IST gegen Plan“.
- Wer eine Kostenstelle sieht, sieht auch die Projektnummern, deren Kosten von ihr abgehen.

## 0.3.0 (29.10.2026)
- IST-Daten je Kostenstelle: Die Abteilungsleitung importiert den KST-Bericht des Konzern-Controllings (.xlsx). Das Tool liest Kostenstelle (KST1xxx00), Datenstand, Abrechnungsmonat und die Spalten „Ist“ (Vorjahr gesamt, Vorjahr bis Monat, aktuelles Jahr bis Monat) und zeigt vorher eine Vorschau mit Prüfsummen (Sachkosten, Primärkosten I).
- Zuordnung: Personalkosten AD und ID, Werbung, Reise/Kfz; alle übrigen Sachkosten-Zeilen ergeben „Sonstiges“.
- Die gewählte Kostenstelle muss zur Datei passen. Ein Import ersetzt die IST-Daten dieser Kostenstelle; vorher sichert das Tool den bisherigen Stand. Abteilungsleitung und Administrator können Sicherungen wiederherstellen.
- IST gegen Plan überall mit Stand-Datum: IST in % vom Plan, Restbudget, Hochrechnung zum Jahresende, Veränderung zum Vorjahr im gleichen Zeitraum, Ampel nach Hochrechnung, je Position Plan, IST und Prozent.
- Übergreifende Kostenstellen summieren auch das IST der zugeordneten Kostenstellen; der Bericht zeigt Plan, IST und den Vergleich und lässt sich komplett nach Excel kopieren.

## 0.2.0 (29.10.2026)
- Übergreifende Kostenstellen: Eine Kostenstelle fasst andere zusammen. Ihr Planbudget ergibt sich aus dem eigenen Budget plus den Planbudgets der zugeordneten Kostenstellen. Nur eine Ebene, jede Kostenstelle gehört zu höchstens einer übergreifenden.
- Zuordnung im Dialog der Kostenstelle, Anzeige in der Verwaltung, Zwischensumme in der Übersicht und Zusammensetzung auf der Karte.
- Bericht je übergreifender Kostenstelle mit allen Positionen je Teil und gesamt; „Tabelle kopieren“ für den Abgleich in Excel.
- Wer einer übergreifenden Kostenstelle zugewiesen ist, sieht auch die Planbudgets der zugeordneten Kostenstellen.

## 0.1.0 (29.10.2026)
Erste Version nach dem Neubeginn.
- Anmeldung mit XV-Nummer und Passwort, Begrüßung nach Tageszeit, keine Registrierung.
- Einmalpasswort für neue Konten, sichtbar in der Benutzerverwaltung bis zur ersten Anmeldung; danach eigenes Passwort nach aktuellen Regeln (12 Zeichen, Groß- und Kleinbuchstaben, Ziffer, Sonderzeichen, nicht Name oder XV-Nummer, keine gängigen Wörter).
- Vier Rollen: Administrator, Abteilungsleitung, Gruppenleitung, Key Account Manager.
- Kostenstellen (3 Ziffern) und Projektnummern (8 Ziffern), mehreren Personen zuweisbar.
- Planbudgets je Kalenderjahr: Personalkosten ID, Personalkosten AD, Sachkosten aus Werbung, Reise/KfZ und Sonstiges.
- Übersicht aller Planbudgets für die Abteilungsleitung, eigene Ansichten für Gruppenleitung und Key Account Manager.
- Profil mit Namen, Passwort, zehn Farbdesigns und Hell, Dunkel oder Automatisch.
- Titel der Anwendung durch den Administrator, auch im Tab des Browsers.
- Server für den IIS (api.ashx, ohne Datenbank, ohne HTTPS) und Browserbetrieb mit Beispieldaten.
