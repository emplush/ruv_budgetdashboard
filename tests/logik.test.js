/* Tests der Regeln in app/js/daten.js: node --test tests/logik.test.js */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const D = require("../app/js/daten.js");
const DEMO = require("../app/js/demo-daten.js").BDDemo;

function daten() {
  const d = D.leereDaten();
  const b = (k, v, n, r) => Object.assign(D.neuerBenutzer(k, { vorname: v, nachname: n, rolle: r }), { mussPasswortAendern: false });
  d.benutzer.push(b("xv00000", "Admin", "Budget", "admin"), b("xv10001", "Sabine", "Hofmann", "al"), b("xv10002", "Thomas", "Becker", "gl"), b("xv10004", "Daniel", "Schulz", "kam"));
  return d;
}

test("Passwortregeln nach aktuellen Kriterien", () => {
  assert.deepStrictEqual(D.passwortMaengel("RuV-Plan#2026!"), []);
  assert.ok(D.passwortMaengel("Kurz#1a").includes("mindestens 12 Zeichen"));
  assert.ok(D.passwortMaengel("ohnegrossbuchstaben#1").includes("einen Großbuchstaben"));
  assert.ok(D.passwortMaengel("OhneSonderzeichen12").includes("ein Sonderzeichen"));
  assert.ok(D.passwortMaengel("Mein#Passwort2026").includes("keine gängigen Wörter oder Zahlenfolgen"));
  assert.ok(D.passwortMaengel("Xaaaa#Bcdef12").includes("kein Zeichen viermal hintereinander"));
  const person = { kennung: "xv12345", vorname: "Sabine", nachname: "Hofmann" };
  assert.ok(D.passwortMaengel("Sabine#Garten77", person).includes("nicht Deine XV-Nummer oder Deinen Namen"));
  assert.ok(D.passwortMaengel("Xv12345#Garten", person).includes("nicht Deine XV-Nummer oder Deinen Namen"));
  assert.deepStrictEqual(D.passwortMaengel("Garten#Laube77", person), []);
});

test("Einmalpasswörter erfüllen die Regeln", () => {
  for (let i = 0; i < 200; i++) assert.deepStrictEqual(D.passwortMaengel(D.einmalpasswort()), []);
});

test("XV-Nummer", () => {
  assert.ok(D.istGueltigeKennung("XV12345"));
  assert.ok(!D.istGueltigeKennung("xv1234"));
  assert.ok(!D.istGueltigeKennung("ab12345"));
});

test("Beträge lesen", () => {
  assert.strictEqual(D.leseBetrag("1.234,56"), 1234.56);
  assert.strictEqual(D.leseBetrag("1234,5"), 1234.5);
  assert.strictEqual(D.leseBetrag("1234.5"), 1234.5);
  assert.strictEqual(D.leseBetrag("12.500 €"), 12500);
  assert.strictEqual(D.betragText(100), "100\u00a0EUR");
  assert.strictEqual(D.betragText(1000), "1.000\u00a0EUR");
  assert.strictEqual(D.betragText(1000000.99), "1.000.000\u00a0EUR");
  assert.strictEqual(D.betragText(-12345.678), "-12.345\u00a0EUR");
  assert.strictEqual(D.betragText(0.29), "0\u00a0EUR");
  assert.strictEqual(D.betragText(1.005), "1\u00a0EUR");
  assert.strictEqual(D.zahlText(10000, 0), "10.000");
  assert.strictEqual(D.leseBetrag("1.000.000,00\u00a0EUR"), 1000000);
  assert.strictEqual(D.leseBetrag(""), 0);
  assert.strictEqual(D.leseBetrag(9800), 9800);
  assert.strictEqual(D.leseBetrag("-3"), null);
  assert.strictEqual(D.leseBetrag("abc"), null);
  assert.strictEqual(D.leseBetrag("1,234"), null);
  assert.strictEqual(D.leseBetrag("1000000000"), null);
});

test("Kostenstellen und Projektnummern: Format, Zuweisung nur zur passenden Rolle", () => {
  const d = daten();
  assert.match(D.speichereNummer(d, "ks", "", "4100", []), /genau 3 Ziffern/);
  assert.match(D.speichereNummer(d, "pn", "", "123", []), /genau 8 Ziffern/);
  assert.strictEqual(D.speichereNummer(d, "ks", "", "411", ["xv10002", "xv10004", "xv00000", "xv10001"]), "");
  assert.deepStrictEqual(D.findeNummer(d, "ks", "411").benutzer, ["xv10001", "xv10002"]);
  assert.strictEqual(D.speichereNummer(d, "ks", "", "410", []), "");
  assert.deepStrictEqual(d.kostenstellen.map((n) => n.nummer), ["410", "411"]);
  assert.match(D.speichereNummer(d, "ks", "", "410", []), /gibt es schon/);
  assert.strictEqual(D.speichereNummer(d, "pn", "", "41000101", ["xv10004", "xv10002"]), "");
  assert.deepStrictEqual(D.findeNummer(d, "pn", "41000101").benutzer, ["xv10004"]);
  assert.deepStrictEqual(D.nummernVon(d, "xv10002", "ks"), ["411"]);
});

test("Kostenstelle beim Anlegen einer übergreifenden zuordnen (oben)", () => {
  const d = daten();
  ["410", "411", "420"].forEach((n) => D.speichereNummer(d, "ks", "", n, []));
  D.speichereNummer(d, "ks", "410", "410", [], ["411"]);
  assert.strictEqual(D.speichereNummer(d, "ks", "", "412", [], undefined, "410"), "");
  assert.deepStrictEqual(D.findeNummer(d, "ks", "410").unter, ["411", "412"]);
  /* Wechsel zu einer anderen übergreifenden, dann keine */
  assert.strictEqual(D.speichereNummer(d, "ks", "412", "412", [], [], "420"), "");
  assert.deepStrictEqual([D.findeNummer(d, "ks", "410").unter, D.findeNummer(d, "ks", "420").unter], [["411"], ["412"]]);
  assert.strictEqual(D.speichereNummer(d, "ks", "412", "412", [], [], ""), "");
  assert.deepStrictEqual(D.findeNummer(d, "ks", "420").unter, []);
  /* ohne oben bleibt die Zuordnung */
  D.speichereNummer(d, "ks", "411", "411", ["xv10002"]);
  assert.strictEqual(D.uebergeordnete(d, "411"), "410");
  /* nur eine Ebene */
  assert.match(D.speichereNummer(d, "ks", "", "413", [], undefined, "411"), /selbst Unterkostenstelle von 410/);
  assert.match(D.speichereNummer(d, "ks", "410", "410", [], undefined, "420"), /hat selbst Unterkostenstellen/);
  assert.match(D.speichereNummer(d, "ks", "", "413", [], ["420"], "410"), /keine Unterkostenstellen haben/);
  assert.match(D.speichereNummer(d, "ks", "420", "420", [], undefined, "420"), /nicht zu sich selbst/);
  assert.match(D.speichereNummer(d, "ks", "", "413", [], undefined, "999"), /gibt es nicht/);
  assert.strictEqual(D.findeNummer(d, "ks", "413"), null);
});

test("Zuweisungen über den Benutzer setzen, Rollenwechsel nimmt unpassende Nummern", () => {
  const d = daten();
  D.speichereNummer(d, "ks", "", "411", []);
  D.speichereNummer(d, "ks", "", "412", []);
  D.setzeNummernFuer(d, "xv10002", { ks: ["411", "412"], pn: [] });
  assert.deepStrictEqual(D.nummernVon(d, "xv10002", "ks"), ["411", "412"]);
  D.findeBenutzer(d, "xv10002").rolle = "kam";
  D.setzeNummernFuer(d, "xv10002", { ks: ["411"], pn: [] });
  assert.deepStrictEqual(D.nummernVon(d, "xv10002", "ks"), []);
});

test("Planbudget: Sachkosten und Gesamt, Umbenennen und Löschen", () => {
  const d = daten();
  D.speichereNummer(d, "ks", "", "411", []);
  assert.match(D.setzeBudget(d, "2026", "ks", "999", {}), /gibt es nicht/);
  assert.match(D.setzeBudget(d, "2026", "ks", "411", { reise: "x" }), /Reise\/KfZ/);
  assert.strictEqual(D.setzeBudget(d, 2026, "ks", "411", { pkId: "100.000", pkAd: 50000, werbung: "1.000,50", reise: "2000", sonstiges: "" }), "");
  const w = D.budgetVon(d, 2026, "ks", "411");
  assert.deepStrictEqual([w.sachkosten, w.personalkosten, w.gesamt, w.vorhanden], [3000.5, 150000, 153000.5, true]);
  assert.strictEqual(D.budgetVon(d, 2025, "ks", "411").vorhanden, false);
  D.speichereNummer(d, "ks", "411", "420", []);
  assert.strictEqual(D.budgetVon(d, 2026, "ks", "420").gesamt, 153000.5);
  D.loescheNummer(d, "ks", "420");
  assert.deepStrictEqual(d.budgets, {});
});

test("Übergreifende Kostenstelle: Regeln, Summe, Sicht", () => {
  const d = daten();
  ["410", "411", "412", "413"].forEach((n) => D.speichereNummer(d, "ks", "", n, []));
  D.speichereNummer(d, "ks", "410", "410", ["xv10002"], ["412", "411", "411"]);
  assert.deepStrictEqual(D.findeNummer(d, "ks", "410").unter, ["411", "412"]);
  assert.strictEqual(D.uebergeordnete(d, "411"), "410");
  assert.match(D.speichereNummer(d, "ks", "413", "413", [], ["410"]), /selbst übergreifend/);
  assert.match(D.speichereNummer(d, "ks", "411", "411", [], ["413"]), /keine Unterkostenstellen haben/);
  assert.match(D.speichereNummer(d, "ks", "413", "413", [], ["412"]), /übergreifenden Kostenstelle 410/);
  assert.match(D.speichereNummer(d, "ks", "413", "413", [], ["413"]), /nicht selbst/);
  D.speichereNummer(d, "ks", "410", "410", ["xv10002"]);
  assert.deepStrictEqual(D.findeNummer(d, "ks", "410").unter, ["411", "412"]);
  D.setzeBudget(d, "2026", "ks", "411", { pkId: 1000, reise: 50 });
  /* Ohne eigenen Eintrag: Summe der zugeordneten */
  let g = D.gesamtBudgetVon(d, "2026", "ks", "410");
  assert.deepStrictEqual([g.gesamt.ohneEigenenEintrag, g.gesamt.gesamt, g.eigen.vorhanden], [true, 1050, false]);
  /* Eingetragen wird das Einzelbudget, das Gesamtbudget zählt die Unterkostenstellen dazu */
  D.setzeBudget(d, "2026", "ks", "410", { pkId: 100, reise: 5 });
  g = D.gesamtBudgetVon(d, "2026", "ks", "410");
  assert.deepStrictEqual([g.uebergreifend, g.eigen.gesamt, g.eigen.pkId, g.eigen.reise, g.gesamt.gesamt, g.gesamt.widerspruch, g.unter.length, g.unter[1].budget.vorhanden], [true, 105, 100, 5, 1155, false, 2, false]);
  const gl = D.sicht(d, "xv10002");
  assert.deepStrictEqual(gl.kostenstellen.map((n) => n.nummer + ":" + n.benutzer.join(",")), ["410:xv10002", "411:", "412:"]);
  assert.deepStrictEqual(Object.keys(gl.budgets["2026"]).sort(), ["ks-410", "ks-411"]);
  assert.deepStrictEqual(D.nummernVon(gl, "xv10002", "ks"), ["410"]);
  D.speichereNummer(d, "ks", "411", "421", []);
  assert.deepStrictEqual(D.findeNummer(d, "ks", "410").unter, ["412", "421"]);
  D.loescheNummer(d, "ks", "412");
  assert.deepStrictEqual(D.findeNummer(d, "ks", "410").unter, ["421"]);
  D.speichereNummer(d, "ks", "410", "410", [], []);
  assert.strictEqual(D.gesamtBudgetVon(d, "2026", "ks", "410").uebergreifend, false);
});

test("IST: KST-Bericht lesen, importieren, sichern, wiederherstellen", async () => {
  const X = require("../app/js/excel.js");
  const blaetter = await X.arbeitsmappeLesen(require("fs").readFileSync(require("path").join(__dirname, "daten", "kst-bericht-beispiel.xlsx")));
  const e = D.istAuslesen(blaetter[0].zeilen);
  assert.strictEqual(e.fehler, undefined);
  assert.deepStrictEqual([e.kst, e.stand, e.monat, e.aktuell.jahr, e.vorjahr.jahr, e.vorjahrZeitraum.jahr], ["413", "2026-10-22", "2026-09", 2026, 2025, 2025]);
  assert.deepStrictEqual(e.aktuell.werte, { pkId: 160000.25, pkAd: 310000.5, werbung: 30000.1, reise: 55000, sonstiges: 11370 });
  assert.strictEqual(e.vorjahr.werte.sonstiges, 16100);
  assert.deepStrictEqual(e.warnungen, []);
  assert.strictEqual(e.ewa, 128450.75);
  const ohneEwa = blaetter[0].zeilen.map((z) => z && z.slice());
  const kopf = blaetter[0].zeilen.map((z) => z && z.slice());
  kopf[17][7] = "EWA";
  assert.strictEqual(D.istAuslesen(kopf).ewa, 128450.75);
  kopf[17][7] = "EWA (350000 vt)";
  assert.strictEqual(D.istAuslesen(kopf).ewa, 128450.75);
  kopf[17][7] = "EWAX";
  assert.strictEqual(D.istAuslesen(kopf).ewa, null);
  ohneEwa[21][7] = null;
  assert.strictEqual(D.istAuslesen(ohneEwa).ewa, null);
  ohneEwa[21][7] = "viel";
  assert.deepStrictEqual([D.istAuslesen(ohneEwa).ewa, D.istAuslesen(ohneEwa).warnungen.length], [null, 1]);
  const kaputt = blaetter[0].zeilen.map((z) => z && z.slice());
  kaputt[21][3] = "1";
  assert.strictEqual(D.istAuslesen(kaputt).warnungen.length, 2);
  assert.match(D.istAuslesen([["Text", "ohne Kostenstelle"]]).fehler, /keine Kostenstelle/);

  const d = daten();
  ["410", "413"].forEach((n) => D.speichereNummer(d, "ks", "", n, []));
  D.speichereNummer(d, "ks", "410", "410", ["xv10002"], ["413"]);
  assert.match(D.setzeIst(d, "999", e, "xv10001"), /gibt es nicht/);
  assert.match(D.setzeIst(d, "413", Object.assign({}, e, { monat: "2025-09" }), "xv10001"), /passen nicht/);
  assert.match(D.setzeIst(d, "413", Object.assign({}, e, { ewa: "viel" }), "xv10001"), /EWA/);
  assert.strictEqual(D.setzeIst(d, "413", e, "xv10001"), "");
  assert.strictEqual(d.ist["ks-413"].ewa, 128450.75);
  /* EWA nur für die Gesamtkostenstelle (410), nicht für die Unterkostenstelle 413, nichts wird zusammengerechnet */
  assert.deepStrictEqual([D.ewaVon(d, 2026, "413").vorhanden, D.ewaVon(d, 2026, "413").unter], [false, true]);
  assert.strictEqual(D.setzeIst(d, "410", Object.assign({}, e, { kst: "410", ewa: 200000 }), "xv10001"), "");
  assert.deepStrictEqual([D.ewaVon(d, 2026, "410").vorhanden, D.ewaVon(d, 2026, "410").wert, D.ewaVon(d, 2025, "410").vorhanden], [true, 200000, false]);
  delete d.ist["ks-410"]; d.istSicherungen.shift(); delete d.istVerlauf["ks-410"];
  assert.deepStrictEqual([d.istSicherungen.length, d.istSicherungen[0].vorher], [1, null]);
  const ist = D.istVon(d, 2026, "413");
  assert.deepStrictEqual([ist.vorhanden, ist.bisMonat, ist.gesamt, ist.sachkosten], [true, 9, 566370.85, 96370.1]);
  assert.deepStrictEqual([D.istVon(d, 2025, "413").bisMonat, D.istVon(d, 2025, "413").gesamt, D.istVon(d, 2024, "413").vorhanden], [12, 746100, false]);
  D.setzeBudget(d, "2026", "ks", "413", { pkId: 800000 });
  const k = D.kennzahlen(D.gesamtBudgetVon(d, 2026, "ks", "410").gesamt, D.gesamtIstVon(d, 2026, "ks", "410").gesamt);
  assert.deepStrictEqual([Math.round(k.quote * 1000), k.rest, k.hochrechnung, k.ampel, k.vorjahr], [708, 233629.15, 761121.39, "gelb", 557750]);
  assert.strictEqual(D.prozentText(k.quote), "70,8\u00a0%");
  assert.strictEqual(D.standText("2026-10-22", "2026-09"), "Stand 22.10.2026 · gebucht bis September 2026");
  const gl = D.sicht(d, "xv10002");
  assert.deepStrictEqual([Object.keys(gl.ist), gl.istSicherungen], [["ks-413"], []]);
  const admin = D.sicht(d, "xv00000");
  assert.deepStrictEqual([Object.keys(admin.ist), "aktuell" in admin.ist["ks-413"] || "ewa" in admin.ist["ks-413"], admin.istSicherungen.length, "vorher" in admin.istSicherungen[0]], [["ks-413"], false, 1, false]);
  D.setzeIst(d, "413", Object.assign({}, e, { stand: "2026-11-05" }), "xv10001");
  assert.strictEqual(d.istSicherungen[0].vorher.stand, "2026-10-22");
  assert.strictEqual(D.stelleIstWiederHer(d, d.istSicherungen[0].id, "xv00000"), "");
  assert.strictEqual(d.ist["ks-413"].stand, "2026-10-22");
  assert.strictEqual(D.stelleIstWiederHer(d, d.istSicherungen[d.istSicherungen.length - 1].id, "xv00000"), "");
  assert.strictEqual(d.ist["ks-413"], undefined);
  D.setzeIst(d, "413", e, "xv10001");
  D.speichereNummer(d, "ks", "413", "414", []);
  assert.ok(d.ist["ks-414"] && d.istSicherungen.every((x) => x.nummer === "414"));
  D.loescheNummer(d, "ks", "414");
  assert.deepStrictEqual([d.ist, d.istSicherungen], [{}, []]);
});

test("Projektkosten: erfassen, im IST der Kostenstelle enthalten, Sicht", () => {
  const d = daten();
  D.speichereNummer(d, "ks", "", "410", []);
  D.speichereNummer(d, "ks", "", "411", ["xv10002"]);
  D.speichereNummer(d, "ks", "410", "410", [], ["411"]);
  assert.match(D.speichereNummer(d, "pn", "", "41000101", ["xv10004"], "999"), /999/);
  assert.strictEqual(D.speichereNummer(d, "pn", "", "41000101", ["xv10004"], "411"), "");
  D.speichereNummer(d, "pn", "", "41000102", [], "");
  const k = (pn, datum, betrag) => D.speichereKosten(d, "", { pn, datum, betrag, text: "Test" }, "xv10001");
  assert.match(k("41000101", "2025-02-30", "10"), /Datum/);
  assert.match(k("41000101", "2025-03-01", "0"), /größer als 0/);
  assert.match(k("41000101", "2025-03-01", "-5"), /größer als 0/);
  assert.match(k("41009999", "2025-03-01", "10"), /gibt es nicht/);
  assert.strictEqual(k("41000101", "2025-03-01", "1.000,50"), "");
  assert.strictEqual(k("41000101", "2025-07-10", "200"), "");
  assert.strictEqual(k("41000102", "2025-07-10", "999"), "");
  assert.deepStrictEqual(d.kosten.map((x) => x.datum), ["2025-07-10", "2025-07-10", "2025-03-01"]);
  assert.ok(d.kosten.every((x) => !("kostenart" in x)));
  /* Projektnummern haben keine Kostenarten: alles in „projekt“ */
  const p = D.projektIstVon(d, 2025, "41000101");
  assert.deepStrictEqual([p.gesamt, p.projekt, p.sachkosten, p.anzahl, p.bisMonat], [1200.5, 1200.5, 0, 2, 12]);
  /* Rechte: Abteilungsleitung alle, Key Account Manager nur eigene, Gruppenleitung keine */
  const [uAdmin, uAl, uGl, uKam] = d.benutzer;
  assert.deepStrictEqual([D.Rechte.kosten(uAl, d, "41000102"), D.Rechte.kosten(uKam, d, "41000101"), D.Rechte.kosten(uKam, d, "41000102"), D.Rechte.kosten(uGl, d, "41000101"), D.Rechte.kosten(uAdmin, d, "41000101")],
    [true, true, false, false, false]);
  /* Planbudget einer Projektnummer: nur ein Betrag */
  assert.match(D.setzeBudget(d, "2025", "pn", "41000101", { betrag: "x" }), /Betrag/);
  assert.strictEqual(D.setzeBudget(d, "2025", "pn", "41000101", { betrag: "5.000" }), "");
  assert.deepStrictEqual(d.budgets["2025"]["pn-41000101"], { betrag: 5000 });
  const b = D.budgetVon(d, 2025, "pn", "41000101");
  assert.deepStrictEqual([b.gesamt, b.projekt, b.pkId, b.vorhanden], [5000, 5000, 0, true]);
  /* ältere Einträge mit Positionen zählen als Summe */
  d.budgets["2024"] = { "pn-41000101": { pkId: 100, werbung: 50 } };
  assert.strictEqual(D.budgetVon(d, 2024, "pn", "41000101").gesamt, 150);
  /* Projektkosten stecken schon im KST-Bericht: ohne Bericht kein IST, sie werden nur aufgeschlüsselt */
  const i = D.istVon(d, 2025, "411");
  assert.deepStrictEqual([i.vorhanden, i.gesamt, i.projekte.gesamt], [false, 0, 1200.5]);
  assert.strictEqual(D.gesamtIstVon(d, 2025, "ks", "410").gesamt.vorhanden, false);
  assert.strictEqual(D.gesamtIstVon(d, 2025, "pn", "41000102").gesamt.gesamt, 999);
  /* Sicht: Gruppenleitung sieht die Projektnummer ihrer Kostenstelle ohne Zuweisung, Admin keine Kosten */
  const gl = D.sicht(d, "xv10002");
  assert.deepStrictEqual(gl.projekte, [{ nummer: "41000101", benutzer: [], ks: "411" }]);
  assert.strictEqual(gl.kosten.length, 2);
  assert.strictEqual(D.sicht(d, "xv10004").kosten.length, 2);
  assert.strictEqual(D.sicht(d, "xv10001").kosten.length, 3);
  assert.deepStrictEqual(D.sicht(d, "xv00000").kosten, []);
  /* ändern, umbenennen, löschen */
  const id = d.kosten.find((x) => x.pn === "41000101" && x.betrag === 200).id;
  assert.strictEqual(D.speichereKosten(d, id, { pn: "41000101", datum: "2025-08-01", betrag: 50 }, "xv10001"), "");
  assert.strictEqual(D.projektIstVon(d, 2025, "41000101").gesamt, 1050.5);
  D.speichereNummer(d, "pn", "41000101", "41000109", ["xv10004"], "411");
  assert.strictEqual(d.kosten.filter((x) => x.pn === "41000109").length, 2);
  D.speichereNummer(d, "ks", "411", "419", ["xv10002"]);
  assert.strictEqual(D.findeNummer(d, "pn", "41000109").ks, "419");
  assert.strictEqual(D.loescheKosten(d, id), "");
  assert.match(D.loescheKosten(d, id), /nicht mehr/);
  D.loescheNummer(d, "ks", "419");
  assert.strictEqual(D.findeNummer(d, "pn", "41000109").ks, "");
  D.loescheNummer(d, "pn", "41000109");
  assert.deepStrictEqual(d.kosten.map((x) => x.pn), ["41000102"]);
});

test("IST der übergreifenden Kostenstelle: eigener KST-Bericht plus Unterkostenstellen (Michael, 30.10.2026)", () => {
  const d = daten();
  ["001", "101", "102"].forEach((n) => D.speichereNummer(d, "ks", "", n, []));
  D.speichereNummer(d, "ks", "001", "001", [], ["101", "102"]);
  D.speichereNummer(d, "pn", "", "20100000", [], "001");
  D.speichereKosten(d, "", { pn: "20100000", datum: "2026-02-01", betrag: 5000 }, "xv10001");
  const bericht = (gesamt, monat) => ({ stand: "2026-10-22", monat: monat || "2026-09", aktuell: { jahr: 2026, werte: { pkId: gesamt, pkAd: 0, werbung: 0, reise: 0, sonstiges: 0 } },
    vorjahrZeitraum: { jahr: 2025, werte: { pkId: gesamt / 2, pkAd: 0, werbung: 0, reise: 0, sonstiges: 0 } }, vorjahr: null });
  D.setzeIst(d, "101", bericht(30000), "xv10001");
  /* Ohne eigenen Bericht: nur die Summe der Unterkostenstellen */
  let g = D.gesamtIstVon(d, 2026, "ks", "001");
  assert.deepStrictEqual([g.gesamt.vorhanden, g.gesamt.ohneEigenImport, g.gesamt.gesamt, g.fehlend], [true, true, 30000, 2]);
  D.setzeIst(d, "001", bericht(50000), "xv10001");
  g = D.gesamtIstVon(d, 2026, "ks", "001");
  /* eigener Bericht 50.000 (enthält 5.000 Projektkosten), 101 mit 30.000: gesamt 80.000, Einzel-IST von 001 ohne Projektnummer 45.000 */
  assert.deepStrictEqual([g.gesamt.gesamt, g.unter[0].ist.gesamt, g.projekte.gesamt, g.eigen.gesamt], [80000, 30000, 5000, 45000]);
  assert.deepStrictEqual([g.gesamt.projekte.gesamt, g.eigen.vergleich.gesamt, g.gesamt.vergleich.gesamt, g.fehlend, g.gesamt.widerspruch, g.gesamt.unterschiedlich], [5000, 25000, 40000, 1, false, false]);
  /* Plan: 500.000 eingetragen (enthält 200.000 Projektnummer), 1.500.000 Unterkostenstelle, 2.000.000 gesamt, 300.000 Einzelbudget */
  D.setzeBudget(d, "2026", "ks", "001", { pkId: 500000 });
  D.setzeBudget(d, "2026", "ks", "101", { pkId: 1500000 });
  D.setzeBudget(d, "2026", "pn", "20100000", { betrag: 200000 });
  const p = D.gesamtBudgetVon(d, 2026, "ks", "001");
  assert.deepStrictEqual([p.gesamt.gesamt, p.projekte.gesamt, p.eigen.gesamt], [2000000, 200000, 300000]);
  /* Einzelbudget: Positionen ohne Unterkostenstellen, Projektnummern als eigener negativer Teil */
  assert.deepStrictEqual([p.eigen.pkId, p.eigen.projekt], [500000, -200000]);
  assert.strictEqual(D.abteilungsPlan(d, 2026).gesamt.gesamt, 2000000);
  D.setzeIst(d, "102", bericht(25000, "2026-08"), "xv10001");
  g = D.gesamtIstVon(d, 2026, "ks", "001");
  assert.deepStrictEqual([g.gesamt.gesamt, g.eigen.gesamt, g.gesamt.widerspruch, g.gesamt.unterschiedlich, g.gesamt.bisMonat], [105000, 45000, false, true, 8]);
  /* Projektkosten höher als der eigene Bericht */
  D.speichereKosten(d, "", { pn: "20100000", datum: "2026-03-01", betrag: 50000 }, "xv10001");
  g = D.gesamtIstVon(d, 2026, "ks", "001");
  assert.deepStrictEqual([g.eigen.gesamt, g.gesamt.widerspruch], [-5000, true]);
});

test("Rechte der Rollen", () => {
  const d = daten();
  const [admin, al, gl, kam] = d.benutzer;
  assert.ok(D.Rechte.einstellungen(admin) && !D.Rechte.einstellungen(al));
  assert.ok(D.Rechte.budgets(al) && !D.Rechte.budgets(admin) && !D.Rechte.budgets(gl));
  assert.ok(D.Rechte.benutzer(admin) && D.Rechte.benutzer(al) && !D.Rechte.benutzer(gl) && !D.Rechte.benutzer(kam));
  assert.match(D.pruefeBenutzer(d, al, null, { kennung: "xv20000", vorname: "A", nachname: "B", rolle: "admin" }), /nur ein Administrator/);
  assert.match(D.pruefeBenutzer(d, al, admin, { vorname: "A", nachname: "B", rolle: "admin" }), /nur ein Administrator/);
  assert.strictEqual(D.pruefeBenutzer(d, al, null, { kennung: "xv20000", vorname: "A", nachname: "B", rolle: "gl" }), "");
  assert.match(D.pruefeBenutzer(d, admin, admin, { vorname: "A", nachname: "B", rolle: "al" }), /nicht selbst/);
  assert.match(D.pruefeLoeschen(d, al, al), /eigenes Konto/);
  assert.match(D.pruefeLoeschen(d, al, admin), /nur ein Administrator/);
  assert.deepStrictEqual(D.erlaubteRollen(al).map((r) => r.id), ["al", "gl", "kam"]);
});

test("Sicht je Rolle wie im Server", () => {
  const d = daten();
  d.benutzer[2].einmalpasswort = "Geheim#2026xy";
  d.benutzer[2].hash = "h"; d.benutzer[2].salz = "s";
  D.speichereNummer(d, "ks", "", "411", ["xv10002", "xv10001"]);
  D.speichereNummer(d, "ks", "", "412", ["xv10001"]);
  D.speichereNummer(d, "pn", "", "41000101", ["xv10004"]);
  D.setzeBudget(d, "2026", "ks", "411", { pkId: 1 });
  D.setzeBudget(d, "2026", "ks", "412", { pkId: 2 });
  D.setzeBudget(d, "2026", "pn", "41000101", { betrag: 3 });
  const gl = D.sicht(d, "xv10002");
  assert.deepStrictEqual(gl.benutzer.map((b) => b.kennung), ["xv10002"]);
  assert.strictEqual(gl.benutzer[0].einmalpasswort, "");
  assert.ok(!("hash" in gl.benutzer[0]));
  assert.deepStrictEqual(gl.kostenstellen, [{ nummer: "411", benutzer: ["xv10002"], unter: [] }]);
  assert.deepStrictEqual(Object.keys(gl.budgets["2026"]), ["ks-411"]);
  const kam = D.sicht(d, "xv10004");
  assert.deepStrictEqual(Object.keys(kam.budgets["2026"]), ["pn-41000101"]);
  const admin = D.sicht(d, "xv00000");
  assert.deepStrictEqual(admin.budgets, {});
  assert.strictEqual(admin.benutzer.length, 4);
  assert.strictEqual(admin.benutzer[2].einmalpasswort, "Geheim#2026xy");
  const al = D.sicht(d, "xv10001");
  assert.strictEqual(Object.keys(al.budgets["2026"]).length, 3);
  /* IST: Administrator nur Stand ohne Werte */
  d.ist["ks-411"] = { stand: "2026-10-22", monat: "2026-09", aktuell: { jahr: 2026, werte: { pkId: 5 } }, vorjahrZeitraum: null, vorjahr: null, datei: "x.xlsx", importiert: "2026-10-23T08:00:00Z", von: "xv00000" };
  assert.deepStrictEqual(D.sicht(d, "xv00000").ist, { "ks-411": { stand: "2026-10-22", monat: "2026-09", datei: "x.xlsx", importiert: "2026-10-23T08:00:00Z", von: "xv00000" } });
  assert.strictEqual(D.sicht(d, "xv10001").ist["ks-411"].aktuell.werte.pkId, 5);
  assert.ok(D.Rechte.ist(D.findeBenutzer(d, "xv00000")) && D.Rechte.ist(D.findeBenutzer(d, "xv10001")) && !D.Rechte.ist(D.findeBenutzer(d, "xv10002")));
});

test("Kalenderjahre und Begrüßung", () => {
  const d = daten();
  d.budgets["2019"] = {};
  assert.deepStrictEqual(D.jahre(d, new Date(2026, 5, 1)), [2028, 2027, 2026, 2025, 2019]);
  assert.strictEqual(D.begruessung(new Date(2026, 0, 1, 7)), "Guten Morgen");
  assert.strictEqual(D.begruessung(new Date(2026, 0, 1, 13)), "Guten Tag");
  assert.strictEqual(D.begruessung(new Date(2026, 0, 1, 20)), "Guten Abend");
  assert.strictEqual(D.begruessung(new Date(2026, 0, 1, 2)), "Hallo");
});

test("Beispieldaten: Testzugänge erfüllen die Passwortregeln", async () => {
  const d = await D.startDaten(DEMO.fuelle);
  assert.strictEqual(d.benutzer[0].kennung, D.STANDARD_ADMIN);
  assert.deepStrictEqual(D.passwortMaengel(D.STANDARD_PASSWORT), []);
  assert.strictEqual(d.benutzer.filter((b) => b.mussPasswortAendern).length, 1);
  assert.ok(d.benutzer.every((b) => b.hash && !b._startPasswort));
});

test("Gleiche Konstanten in JavaScript und api.ashx", () => {
  const fs = require("fs"), path = require("path");
  const cs = fs.readFileSync(path.join(__dirname, "..", "app", "api.ashx"), "utf8");
  const js = fs.readFileSync(path.join(__dirname, "..", "app", "js", "design.js"), "utf8");
  assert.ok(cs.includes('StandardPasswort = "' + D.STANDARD_PASSWORT + '"'));
  assert.ok(cs.includes("SachGesamtAb = " + D.SACH_GESAMT_AB + ";"));
  const farben = [...js.matchAll(/id: "([a-z]+)", name:/g)].map((m) => m[1]);
  assert.strictEqual(farben.length, 10);
  farben.forEach((f) => assert.ok(cs.includes('"' + f + '"'), f));
  const app = fs.readFileSync(path.join(__dirname, "..", "app", "js", "app.js"), "utf8");
  const version = fs.readFileSync(path.join(__dirname, "..", "VERSION"), "utf8").trim();
  assert.ok(app.includes('var VERSION = "' + version + '"'));
  assert.ok(cs.includes('Version = "' + version + '"'));
});

test("Handbuch: Bilder und PDF vorhanden, Kapitel vollständig", () => {
  const fs = require("fs");
  const path = require("path");
  const wurzel = path.join(__dirname, "..", "app");
  require(path.join(wurzel, "js", "handbuch.js"));
  const kapitel = globalThis.BDHandbuch.kapitel;
  assert.ok(kapitel.length >= 15);
  const ids = kapitel.map((k) => k.id);
  assert.strictEqual(new Set(ids).size, ids.length);
  kapitel.forEach((k) => {
    assert.ok(k.titel && k.fuer && k.html, k.id);
    (k.html.match(/handbuch\/bilder\/[\w-]+\.png/g) || []).forEach((b) => assert.ok(fs.existsSync(path.join(wurzel, b)), b));
  });
  assert.ok(fs.statSync(path.join(wurzel, "handbuch", "Handbuch.pdf")).size > 100000);
});

test("Änderungsprotokoll der Planbudgets", () => {
  const d = daten();
  D.speichereNummer(d, "ks", "", "410", []);
  D.speichereNummer(d, "pn", "", "41000101", []);
  assert.strictEqual(D.setzeBudget(d, 2026, "ks", "410", { pkId: "100", pkAd: 0, werbung: 0, reise: 0, sonstiges: 0 }, "xv10001", "2026-01-02T10:00:00Z"), "");
  assert.strictEqual(d.budgetProtokoll.length, 1);
  assert.strictEqual(d.budgetProtokoll[0].vorher, null);
  assert.strictEqual(d.budgetProtokoll[0].von, "xv10001");
  /* gleiche Werte: kein neuer Eintrag */
  D.setzeBudget(d, 2026, "ks", "410", { pkId: "100,00", pkAd: 0, werbung: 0, reise: 0, sonstiges: 0 }, "xv10001");
  assert.strictEqual(d.budgetProtokoll.length, 1);
  D.setzeBudget(d, 2026, "ks", "410", { pkId: 100, pkAd: 0, werbung: 50, reise: 0, sonstiges: 0 }, "xv10001");
  assert.strictEqual(d.budgetProtokoll.length, 2);
  assert.strictEqual(d.budgetProtokoll[0].vorher.werbung, 0);
  assert.strictEqual(d.budgetProtokoll[0].nachher.werbung, 50);
  /* Umbenennen nimmt das Protokoll mit */
  D.speichereNummer(d, "ks", "410", "420", []);
  assert.ok(d.budgetProtokoll.every((e) => e.nummer === "420"));
  /* Sicht: nur die Abteilungsleitung */
  assert.strictEqual(D.sicht(d, "xv10001").budgetProtokoll.length, 2);
  assert.deepStrictEqual(D.sicht(d, "xv10002").budgetProtokoll, []);
  /* Obergrenze */
  for (let i = 0; i < D.MAX_PROTOKOLL + 5; i++) D.setzeBudget(d, 2026, "pn", "41000101", { betrag: i + 1 }, "xv10001");
  assert.strictEqual(d.budgetProtokoll.length, D.MAX_PROTOKOLL);
});

test("Planbudgets aus dem Vorjahr übernehmen", () => {
  const d = daten();
  D.speichereNummer(d, "ks", "", "410", []);
  D.speichereNummer(d, "ks", "", "411", []);
  D.speichereNummer(d, "pn", "", "41000101", []);
  D.setzeBudget(d, 2025, "ks", "410", { pkId: 1, pkAd: 2, werbung: 3, reise: 4, sonstiges: 5 }, "xv10001");
  D.setzeBudget(d, 2025, "ks", "411", { pkId: 9, pkAd: 0, werbung: 0, reise: 0, sonstiges: 0 }, "xv10001");
  D.setzeBudget(d, 2025, "pn", "41000101", { betrag: 700 }, "xv10001");
  D.setzeBudget(d, 2026, "ks", "411", { pkId: 50, pkAd: 0, werbung: 0, reise: 0, sonstiges: 0 }, "xv10001");
  assert.deepStrictEqual(D.uebernahmeListe(d, 2025, 2026, false), ["ks-410", "pn-41000101"]);
  assert.deepStrictEqual(D.uebernahmeListe(d, 2025, 2026, true), ["ks-410", "ks-411", "pn-41000101"]);
  assert.match(D.uebernehmeBudgets(d, 2026, 2026, false, "xv10001"), /zwei verschiedene/);
  const vorher = d.budgetProtokoll.length;
  assert.strictEqual(D.uebernehmeBudgets(d, 2025, 2026, false, "xv10001"), "");
  assert.strictEqual(D.budgetVon(d, 2026, "ks", "410").gesamt, 15);
  assert.strictEqual(D.budgetVon(d, 2026, "ks", "411").gesamt, 50);
  assert.strictEqual(D.budgetVon(d, 2026, "pn", "41000101").gesamt, 700);
  assert.strictEqual(d.budgetProtokoll.length, vorher + 2);
  assert.strictEqual(d.budgetProtokoll[0].anlass, "Übernahme aus 2025");
  assert.match(D.uebernehmeBudgets(d, 2025, 2026, false, "xv10001"), /nichts zu übernehmen/);
  assert.strictEqual(D.uebernehmeBudgets(d, 2025, 2026, true, "xv10001"), "");
  assert.strictEqual(D.budgetVon(d, 2026, "ks", "411").gesamt, 9);
  /* gelöschte Nummern werden nicht übernommen */
  D.speichereNummer(d, "ks", "", "412", []);
  D.setzeBudget(d, 2025, "ks", "412", { pkId: 1, pkAd: 0, werbung: 0, reise: 0, sonstiges: 0 }, "xv10001");
  D.loescheNummer(d, "ks", "412");
  assert.deepStrictEqual(D.uebernahmeListe(d, 2025, 2027, false), ["ks-410", "ks-411", "pn-41000101"]);
});

test("Planbudget ab 2027: Sachkosten ohne Aufteilung, IST weiter aufgeteilt (Michael, 17.12.2026)", () => {
  const d = daten();
  D.speichereNummer(d, "ks", "", "410", []);
  D.speichereNummer(d, "ks", "", "411", []);
  assert.strictEqual(D.sachGesamt(2026), false);
  assert.strictEqual(D.sachGesamt("2027"), true);
  assert.deepStrictEqual(D.positionenFuer(2027).map((p) => p.id), ["pkId", "pkAd", "sachkosten"]);
  /* 2027: ein Betrag für die Sachkosten, Aufteilung wird nicht gespeichert */
  assert.strictEqual(D.setzeBudget(d, 2027, "ks", "410", { pkId: "100,00", pkAd: 0, sachkosten: "60,50", werbung: 5 }, "xv10001"), "");
  assert.deepStrictEqual(d.budgets["2027"]["ks-410"], { pkId: 100, pkAd: 0, sachkosten: 60.5 });
  assert.match(D.setzeBudget(d, 2027, "ks", "411", { pkId: 1, pkAd: 0, sachkosten: "x" }, "xv10001"), /Sachkosten/);
  const w = D.budgetVon(d, 2027, "ks", "410");
  assert.strictEqual(w.sachkosten, 60.5);
  assert.strictEqual(w.gesamt, 160.5);
  assert.strictEqual(w.aufgeteilt, false);
  assert.strictEqual(w.werbung, 0);
  /* Einträge für 2027 aus der Zeit vor 0.14.0 mit Aufteilung zählen als Summe */
  d.budgets["2027"]["ks-411"] = { pkId: 0, pkAd: 0, werbung: 1, reise: 2, sonstiges: 3 };
  assert.strictEqual(D.budgetVon(d, 2027, "ks", "411").sachkosten, 6);
  assert.strictEqual(D.budgetVon(d, 2027, "ks", "411").werbung, 0);
  assert.strictEqual(D.summe([w, D.budgetVon(d, 2027, "ks", "411")]).aufgeteilt, false);
  /* bis 2026 bleibt die Aufteilung */
  assert.strictEqual(D.setzeBudget(d, 2026, "ks", "410", { pkId: 0, pkAd: 0, werbung: 10, reise: 20, sonstiges: 30 }, "xv10001"), "");
  assert.strictEqual(D.budgetVon(d, 2026, "ks", "410").aufgeteilt, undefined);
  assert.strictEqual(D.budgetVon(d, 2026, "ks", "410").werbung, 10);
  /* Übernahme 2026 → 2027 fasst die Sachkosten zusammen */
  assert.deepStrictEqual(D.uebernahmeListe(d, 2026, 2027, true), ["ks-410"]);
  assert.strictEqual(D.uebernehmeBudgets(d, 2026, 2027, true, "xv10001"), "");
  assert.deepStrictEqual(d.budgets["2027"]["ks-410"], { pkId: 0, pkAd: 0, sachkosten: 60 });
  assert.deepStrictEqual(D.uebernahmeListe(d, 2026, 2027, true), []);
  /* rückwärts landet der Betrag unter Sonstiges */
  assert.deepStrictEqual(D.werteFuerJahr({ pkId: 1, pkAd: 2, sachkosten: 3 }, "ks", 2026), { pkId: 1, pkAd: 2, werbung: 0, reise: 0, sonstiges: 3 });
  assert.deepStrictEqual(D.werteFuerJahr({ betrag: 5 }, "pn", 2027), { betrag: 5 });
});

test("Ampelgrenzen", () => {
  const d = daten();
  D.vervollstaendige(d);
  assert.deepStrictEqual(D.ampelGrenzen(), { imPlanBis: 95, knappBis: 100 });
  assert.strictEqual(D.ampelVon(0.95), "gruen");
  assert.strictEqual(D.ampelVon(0.99), "gelb");
  assert.strictEqual(D.ampelVon(1.01), "rot");
  assert.match(D.setzeAmpel(d, 90.5, 100), /ganze/);
  assert.match(D.setzeAmpel(d, 40, 100), /zwischen 50/);
  assert.match(D.setzeAmpel(d, 100, 100), /über/);
  assert.match(D.setzeAmpel(d, 100, 201), /200/);
  assert.strictEqual(D.setzeAmpel(d, 100, 110), "");
  assert.strictEqual(D.ampelVon(0.99), "gruen");
  assert.strictEqual(D.ampelVon(1.05), "gelb");
  assert.strictEqual(D.ampelVon(1.11), "rot");
  assert.match(D.ampelText(), /100 %.*110 %/);
  /* ungültige gespeicherte Werte fallen auf den Standard zurück */
  d.einstellungen.ampel = { imPlanBis: 300, knappBis: 10 };
  D.vervollstaendige(d);
  assert.deepStrictEqual(D.ampelGrenzen(), { imPlanBis: 95, knappBis: 100 });
  /* Sicht: alle sehen die Grenzen */
  D.setzeAmpel(d, 90, 100);
  assert.deepStrictEqual(D.sicht(d, "xv10004").einstellungen.ampel, { imPlanBis: 90, knappBis: 100 });
  D.setzeAmpel(d, 95, 100);
});

test("Gesamtsicherung prüfen", () => {
  const d = daten();
  d.benutzer.forEach((b) => { b.hash = "h"; b.salz = "s"; });
  assert.match(D.pruefeSicherung({ a: 1 }, "xv00000").fehler, /keine Sicherung/);
  assert.ok(D.pruefeSicherung({ art: "budgetdashboard-sicherung", daten: d }, "xv00000").daten);
  assert.ok(D.pruefeSicherung(d, "XV00000").daten);
  assert.match(D.pruefeSicherung(d, "xv10001").fehler, /aussperren/);
  assert.match(D.pruefeSicherung(d, "xv99999").fehler, /aussperren/);
  const ohne = JSON.parse(JSON.stringify(d));
  ohne.benutzer[1].hash = "";
  assert.match(D.pruefeSicherung(ohne, "xv00000").fehler, /Passwörter/);
  /* Prüfen ändert die geltende Ampel nicht */
  D.vervollstaendige(daten());
  const mitAmpel = JSON.parse(JSON.stringify(d));
  mitAmpel.einstellungen.ampel = { imPlanBis: 80, knappBis: 90 };
  D.pruefeSicherung(mitAmpel, "xv00000");
  assert.deepStrictEqual(D.ampelGrenzen(), { imPlanBis: 95, knappBis: 100 });
});

test("Excel-Datei schreiben und wieder lesen", async () => {
  const X = require("../app/js/excel.js");
  const bytes = X.arbeitsmappeSchreiben([
    { name: "Planbudgets 2026", kopfzeilen: 1, breiten: [12, 16], zeilen: [[{ wert: "Nummer", stil: "kopf" }, { wert: "Betrag", stil: "kopf" }], ["410", { wert: 1234.5, stil: "eur" }], ["Ä & <ö>", { wert: 0.5, stil: "prozent" }]] },
    { name: "Leer/mit:Zeichen", zeilen: [] }
  ]);
  const blaetter = await X.arbeitsmappeLesen(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
  assert.strictEqual(blaetter.length, 2);
  assert.strictEqual(blaetter[0].name, "Planbudgets 2026");
  const text = JSON.stringify(blaetter[0].zeilen);
  assert.ok(text.includes("Nummer") && text.includes("1234.5") && text.includes("Ä & <ö>"), text);
});

test("IST-Verlauf über mehrere Importe und Prognose nach dem Vorjahr", () => {
  const d = D.vervollstaendige(daten());
  D.speichereNummer(d, "ks", "", "411", ["xv10002"]);
  const w = (pkId, werbung) => ({ pkId, pkAd: 0, werbung, reise: 0, sonstiges: 0 });
  /* Vorjahr: Werbung fällt vor allem im vierten Quartal an (bis Juni 100, gesamt 400) */
  const juni = { stand: "2026-07-10", monat: "2026-06", aktuell: { jahr: 2026, werte: w(600, 120) }, vorjahrZeitraum: { jahr: 2025, werte: w(600, 100) }, vorjahr: { jahr: 2025, werte: w(1200, 400) }, datei: "a.xlsx" };
  assert.strictEqual(D.setzeIst(d, "411", juni, "xv10001", "2026-07-11T08:00:00Z"), "");
  assert.deepStrictEqual(Object.keys(d.istVerlauf["ks-411"]).sort(), ["2025-06", "2025-12", "2026-06"]);
  let ist = D.istVon(d, 2026, "411");
  assert.deepStrictEqual(ist.saison, { pkId: 2, pkAd: null, werbung: 4, reise: null, sonstiges: null });
  const h = D.hochrechnungen(ist);
  assert.strictEqual(h.saisonal, true);
  assert.strictEqual(h.werbung, 480);
  assert.strictEqual(h.pkId, 1200);
  assert.strictEqual(D.kennzahlen({ gesamt: 2000 }, ist).hochrechnung, 1680);
  /* zweiter Import im September: Verlauf mit zwei Ständen, dazugekommen = Differenz */
  const sept = Object.assign({}, juni, { stand: "2026-10-12", monat: "2026-09", aktuell: { jahr: 2026, werte: w(900, 200) }, vorjahrZeitraum: { jahr: 2025, werte: w(900, 150) } });
  D.setzeIst(d, "411", sept, "xv10001", "2026-10-13T08:00:00Z");
  const v = D.verlaufVon(d, "411", 2026);
  assert.deepStrictEqual(v.map((x) => [x.monat, x.ist.gesamt, x.imMonat.gesamt, x.seit]), [[6, 720, 720, 0], [9, 1100, 380, 6]]);
  /* neuerer Datenstand gewinnt, älterer überschreibt nicht */
  D.setzeIst(d, "411", Object.assign({}, juni, { stand: "2026-07-01", aktuell: { jahr: 2026, werte: w(1, 1) } }), "xv10001");
  assert.strictEqual(d.istVerlauf["ks-411"]["2026-06"].werte.pkId, 600);
  /* ohne Vorjahresverlauf gleichmäßig */
  delete d.istVerlauf["ks-411"]["2025-12"];
  ist = D.istVon(d, 2026, "411");
  assert.strictEqual(D.hochrechnungen(ist).saisonal, false);
  /* der letzte Import (Juni, Werbung 1) wird gleichmäßig auf 12 Monate hochgerechnet */
  assert.strictEqual(D.hochrechnungen(ist).werbung, 2);
  /* Sicht: Gruppenleitung sieht ihren Verlauf, Administrator keinen */
  assert.deepStrictEqual(Object.keys(D.sicht(d, "xv10002").istVerlauf), ["ks-411"]);
  assert.deepStrictEqual(D.sicht(d, "xv00000").istVerlauf, {});
  /* Umbenennen und Löschen */
  D.speichereNummer(d, "ks", "411", "419", ["xv10002"]);
  assert.ok(d.istVerlauf["ks-419"] && !d.istVerlauf["ks-411"]);
  D.loescheNummer(d, "ks", "419");
  assert.ok(!d.istVerlauf["ks-419"]);
  /* alte Daten ohne Verlauf: wird aus den Importen angelegt */
  const alt = D.vervollstaendige(daten());
  alt.ist["ks-411"] = juni;
  delete alt.istVerlauf;
  D.vervollstaendige(alt);
  assert.deepStrictEqual(Object.keys(alt.istVerlauf["ks-411"]).sort(), ["2025-06", "2025-12", "2026-06"]);
});
