// Café EisBar – Seitenlogik (alle Seiten)

// Menü (mobil)
const knopf = document.getElementById("menue-knopf"), nav = document.getElementById("nav");
knopf.addEventListener("click", () => {
  const offen = nav.classList.toggle("offen");
  knopf.setAttribute("aria-expanded", offen);
  knopf.textContent = offen ? "Schließen" : "Menü";
});
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("offen"); knopf.setAttribute("aria-expanded", false); knopf.textContent = "Menü"; } });

// Sorten-Filter (nur Seite Sorten)
const sortenListe = document.getElementById("sorten-liste");
document.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", () => {
  document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === chip));
  const f = chip.dataset.filter;
  sortenListe.querySelectorAll(".sorte").forEach(s => { s.hidden = f !== "alle" && !s.dataset.art.split(" ").includes(f); });
}));

// Öffnungsstatus: Saison 10.02.–15.11., sonst Winterpause
(function () {
  const zeiten = { 0: [9, 21], 1: [9, 21], 2: [9, 21], 3: [9, 21], 4: [9, 21], 5: [9, 21.5], 6: [9, 21.5] };
  const saison = { von: "02-10", bis: "11-15" };
  const jetzt = new Date();
  const md = String(jetzt.getMonth() + 1).padStart(2, "0") + "-" + String(jetzt.getDate()).padStart(2, "0");
  const fmt = h => (h % 1 ? Math.floor(h) + ":30" : h) + " Uhr";
  const tag = jetzt.getDay(), [auf, zu] = zeiten[tag], stunde = jetzt.getHours() + jetzt.getMinutes() / 60;
  const $ = id => document.getElementById(id);
  const status = $("status"), titel = $("status-titel"), text = $("status-text"), leiste = $("leiste"), pause = $("pause-hinweis");
  const setze = (el, html) => { if (el) el.innerHTML = html; };
  if ($("jahr")) $("jahr").textContent = jetzt.getFullYear();
  const zeile = document.querySelector('#zeiten tr[data-tag="' + tag + '"]');

  if (md < saison.von || md > saison.bis) {
    const jahr = md > saison.bis ? jetzt.getFullYear() + 1 : jetzt.getFullYear();
    if (status) status.dataset.zustand = "pause";
    setze(titel, "Winterpause bis 9. Februar");
    setze(text, "Ab 10.02." + jahr + " wieder täglich ab 9 Uhr geöffnet. So–Do 9–21 Uhr, Fr &amp; Sa 9–21:30 Uhr.");
    setze(leiste, "<strong>Winterpause:</strong> Ab dem 10. Februar " + jahr + " sind wir wieder an der Ruhr für euch da.");
    setze(pause, "<strong>Winterpause:</strong> Ab dem 10. Februar " + jahr + " sind wir wieder da.");
    return;
  }
  if (pause) pause.hidden = true;
  if (zeile) zeile.classList.add("heute");
  if (stunde >= auf && stunde < zu) {
    if (status) status.dataset.zustand = "offen";
    setze(titel, "Jetzt geöffnet");
    setze(text, "Heute bis " + fmt(zu) + ". Komm vorbei, die Theke ist voll.");
    setze(leiste, "<strong>Heute geöffnet</strong> bis " + fmt(zu) + " · Ruhrpromenade, Mülheim");
  } else {
    if (status) status.dataset.zustand = "zu";
    setze(titel, stunde < auf ? "Heute ab " + fmt(auf) : "Für heute geschlossen");
    setze(text, stunde < auf ? "Heute geöffnet von " + fmt(auf) + " bis " + fmt(zu) + "." : "Morgen wieder ab " + fmt(zeiten[(tag + 1) % 7][0]) + ".");
    setze(leiste, stunde < auf ? "<strong>Heute geöffnet</strong> " + fmt(auf).replace(" Uhr", "") + "–" + fmt(zu) : "<strong>Morgen</strong> wieder ab " + fmt(zeiten[(tag + 1) % 7][0]));
  }
})();

// Sanft einblenden
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("da"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".auf").forEach(el => io.observe(el));
} else {
  document.querySelectorAll(".auf").forEach(el => el.classList.add("da"));
}
