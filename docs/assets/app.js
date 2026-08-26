/* Utbetalt — kalkulatorer. Ingen avhengigheter. */
(function () {
  "use strict";

  /* ============================ SATSER 2026 ============================
     Kilder: Skatteetaten (forskuddsutskrivingen 2026), Finansdepartementet.
     Oppdater kun dette objektet ved nytt skatteår.
  ===================================================================== */
  var SATSER = {
    aar: 2026,
    alminneligSats: 0.22,
    personfradrag: 114540,
    minstefradrag: { sats: 0.46, maks: 95700 },
    trygdeavgift: { sats: 0.076, nedreGrense: 99650, opptrapping: 0.25 },
    trinnskatt: [
      { fra: 226100,  sats: 0.017 },
      { fra: 318300,  sats: 0.040 },
      { fra: 725050,  sats: 0.137 },
      { fra: 980100,  sats: 0.168 },
      { fra: 1467200, sats: 0.178 }
    ]
  };

  /* ============================ FORMAT ============================ */
  var nf0 = new Intl.NumberFormat("nb-NO", { maximumFractionDigits: 0 });
  var nf2 = new Intl.NumberFormat("nb-NO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function kr(n)   { return nf0.format(Math.round(n || 0)) + " kr"; }
  function kr2(n)  { return nf2.format(n || 0) + " kr"; }
  function pct(n, d) { return nf2.format((n || 0) * 100).replace(/,00$/, "") + " %"; }
  function num(n)  { return nf0.format(Math.round(n || 0)); }

  function parseNum(str) {
    if (typeof str === "number") return str;
    if (!str) return 0;
    var s = String(str).replace(/\s| |kr/gi, "").replace(/,/g, ".");
    var v = parseFloat(s);
    return isFinite(v) ? v : 0;
  }

  /* ============================ SKATTEMOTOR ============================ */
  function beregnSkatt(o) {
    var brutto = Math.max(0, o.brutto || 0);
    var ekstra = Math.max(0, o.fradrag || 0);
    var renter = Math.max(0, o.renter || 0);

    var minstefradrag = Math.min(brutto * SATSER.minstefradrag.sats, SATSER.minstefradrag.maks);
    var minstefradragCapped = minstefradrag >= SATSER.minstefradrag.maks - 0.01;

    var alminneligInntekt = Math.max(0, brutto - minstefradrag - ekstra - renter);
    var grunnlagAlm = Math.max(0, alminneligInntekt - SATSER.personfradrag);
    var skattAlm = grunnlagAlm * SATSER.alminneligSats;

    var trygdeavgift = 0;
    if (brutto > SATSER.trygdeavgift.nedreGrense) {
      trygdeavgift = Math.min(
        brutto * SATSER.trygdeavgift.sats,
        (brutto - SATSER.trygdeavgift.nedreGrense) * SATSER.trygdeavgift.opptrapping
      );
    }

    var trinn = [], trinnskatt = 0;
    for (var i = 0; i < SATSER.trinnskatt.length; i++) {
      var fra = SATSER.trinnskatt[i].fra;
      var til = (i + 1 < SATSER.trinnskatt.length) ? SATSER.trinnskatt[i + 1].fra : Infinity;
      var del = Math.max(0, Math.min(brutto, til) - fra);
      if (del <= 0) continue;
      var belop = del * SATSER.trinnskatt[i].sats;
      trinnskatt += belop;
      trinn.push({ nr: i + 1, fra: fra, til: til, sats: SATSER.trinnskatt[i].sats, grunnlag: del, belop: belop });
    }

    var sumSkatt = skattAlm + trygdeavgift + trinnskatt;

    return {
      brutto: brutto,
      minstefradrag: minstefradrag,
      minstefradragCapped: minstefradragCapped,
      ekstraFradrag: ekstra,
      renter: renter,
      rentefradragVerdi: renter * SATSER.alminneligSats,
      alminneligInntekt: alminneligInntekt,
      grunnlagAlm: grunnlagAlm,
      skattAlm: skattAlm,
      trygdeavgift: trygdeavgift,
      trinn: trinn,
      trinnskatt: trinnskatt,
      sumSkatt: sumSkatt,
      netto: brutto - sumSkatt,
      effektivSats: brutto > 0 ? sumSkatt / brutto : 0
    };
  }

  /* Marginalskatt regnes numerisk — alltid korrekt, også i opptrappings-
     sonen for trygdeavgift og på terskelen der minstefradraget treffer taket. */
  function marginalSats(o) {
    var step = 1000;
    var a = beregnSkatt(o);
    var b = beregnSkatt(Object.assign({}, o, { brutto: (o.brutto || 0) + step }));
    return (b.sumSkatt - a.sumSkatt) / step;
  }

  /* ============================ DOM-HJELPERE ============================ */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function row(k, v, cls, sub) {
    return '<div class="breakdown-row ' + (cls || '') + '">' +
      '<span class="k">' + k + (sub ? '<small>' + sub + '</small>' : '') + '</span>' +
      '<span class="v">' + v + '</span></div>';
  }

  /* Formaterer tallfelt med mellomrom mens brukeren skriver. */
  function bindNumberInput(el, onChange) {
    function fmt() {
      var raw = parseNum(el.value);
      if (el.value.trim() === "") { onChange(); return; }
      var caretEnd = el.selectionStart === el.value.length;
      el.value = num(raw);
      if (caretEnd) { try { el.setSelectionRange(el.value.length, el.value.length); } catch (e) {} }
      onChange();
    }
    el.addEventListener("input", fmt);
    el.addEventListener("blur", function () {
      if (el.value.trim() !== "") el.value = num(parseNum(el.value));
    });
  }

  function bindSeg(container, onChange) {
    $$("button", container).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("button", container).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        onChange();
      });
    });
  }
  function segValue(container) {
    var b = $('button[aria-pressed="true"]', container);
    return b ? b.getAttribute("data-value") : null;
  }

  /* ============================ 1. LØNN (brutto → netto) ============================ */
  function initLonn(root) {
    var inpLonn   = $("#lonn", root);
    var segPeriode= $("#periode", root);
    var inpRenter = $("#renter", root);
    var inpFradrag= $("#fradrag", root);
    var out       = $("#resultat", root);

    function calc() {
      var v = parseNum(inpLonn.value);
      var periode = segValue(segPeriode);
      var aarslonn = periode === "mnd" ? v * 12 : v;

      var r = beregnSkatt({
        brutto: aarslonn,
        renter: parseNum(inpRenter.value),
        fradrag: parseNum(inpFradrag.value)
      });
      var marg = marginalSats({
        brutto: aarslonn,
        renter: parseNum(inpRenter.value),
        fradrag: parseNum(inpFradrag.value)
      });

      if (aarslonn <= 0) { out.innerHTML = ""; return; }

      var trinnHtml = r.trinn.map(function (t) {
        var range = t.til === Infinity
          ? "over " + num(t.fra) + " kr"
          : num(t.fra) + "–" + num(t.til) + " kr";
        return row("Trinn " + t.nr + " <span class=\"hint\">(" + pct(t.sats) + ")</span>",
                   kr(t.belop), "sub", range);
      }).join("");

      out.innerHTML =
        '<p class="result-label">Utbetalt per måned</p>' +
        '<div class="result-big">' + kr(r.netto / 12) + '</div>' +
        '<p class="result-sub">' + kr(r.netto) + ' i året &middot; ' +
          'effektiv skatt ' + pct(r.effektivSats) + ' &middot; ' +
          'marginalskatt ' + pct(marg) + '</p>' +

        '<div class="breakdown">' +
          row("Bruttolønn", kr(r.brutto)) +
          row("Trygdeavgift", "−" + kr(r.trygdeavgift), "neg", pct(SATSER.trygdeavgift.sats) + " av bruttolønn") +
          row("Skatt på alminnelig inntekt", "−" + kr(r.skattAlm), "neg",
              pct(SATSER.alminneligSats) + " av " + kr(r.grunnlagAlm)) +
          row("Trinnskatt", "−" + kr(r.trinnskatt), "neg") +
          trinnHtml +
          row("Sum skatt", "−" + kr(r.sumSkatt), "neg") +
          row("Netto i året", kr(r.netto), "total") +
        '</div>' +

        '<details class="more"><summary>Vis hvordan grunnlaget er regnet ut</summary>' +
        '<div class="breakdown">' +
          row("Bruttolønn", kr(r.brutto)) +
          row("Minstefradrag", "−" + kr(r.minstefradrag), "neg",
              r.minstefradragCapped
                ? "Maksbeløpet for " + SATSER.aar + " (" + num(SATSER.minstefradrag.maks) + " kr)"
                : pct(SATSER.minstefradrag.sats) + " av lønn") +
          (r.renter > 0 ? row("Gjeldsrenter", "−" + kr(r.renter), "neg",
              "Sparer deg " + kr(r.rentefradragVerdi) + " i skatt") : "") +
          (r.ekstraFradrag > 0 ? row("Andre fradrag", "−" + kr(r.ekstraFradrag), "neg") : "") +
          row("Personfradrag", "−" + kr(SATSER.personfradrag), "neg") +
          row("Grunnlag for 22 %-skatten", kr(r.grunnlagAlm), "total") +
        '</div></details>';

      syncUrl({ lonn: Math.round(aarslonn) });
    }

    bindNumberInput(inpLonn, calc);
    bindNumberInput(inpRenter, calc);
    bindNumberInput(inpFradrag, calc);
    bindSeg(segPeriode, calc);

    var pre = new URLSearchParams(location.search).get("lonn");
    if (pre) inpLonn.value = num(parseNum(pre));
    calc();
  }

  function syncUrl(params) {
    if (!history.replaceState) return;
    var u = new URL(location.href);
    Object.keys(params).forEach(function (k) {
      if (params[k]) u.searchParams.set(k, params[k]); else u.searchParams.delete(k);
    });
    history.replaceState(null, "", u.toString());
  }

  /* ============================ 2. FERIEPENGER ============================ */
  function initFeriepenger(root) {
    var inpGrunnlag = $("#grunnlag", root);
    var segSats     = $("#sats", root);
    var out         = $("#resultat", root);

    function calc() {
      var g = parseNum(inpGrunnlag.value);
      var sats = parseFloat(segValue(segSats));
      if (g <= 0) { out.innerHTML = ""; return; }

      var fp = g * sats;
      var mnd = g / 12;

      out.innerHTML =
        '<p class="result-label">Feriepenger til utbetaling</p>' +
        '<div class="result-big">' + kr(fp) + '</div>' +
        '<p class="result-sub">' + pct(sats) + ' av et feriepengegrunnlag på ' + kr(g) + '</p>' +
        '<div class="breakdown">' +
          row("Feriepengegrunnlag " + (SATSER.aar - 1), kr(g), "", "Alt du tjente i fjor") +
          row("Sats", pct(sats)) +
          row("Feriepenger", kr(fp), "total") +
        '</div>' +
        '<div class="callout"><p><strong>Husk:</strong> feriepengene erstatter lønn i ferien — ' +
        'de kommer ikke i tillegg. Med månedslønn på ca. ' + kr(mnd) + ' vil arbeidsgiver ' +
        'normalt trekke deg for feriedagene du tar ut. Netto effekt på årsbasis er derfor ' +
        'mindre enn beløpet over.</p></div>';
    }

    bindNumberInput(inpGrunnlag, calc);
    bindSeg(segSats, calc);
    calc();
  }

  /* ============================ 3. TIMELØNN ============================ */
  function initTimelonn(root) {
    var inpBelop  = $("#belop", root);
    var segFra    = $("#fra", root);
    var inpTimer  = $("#timer", root);
    var inpStilling = $("#stilling", root);
    var out       = $("#resultat", root);

    function calc() {
      var belop = parseNum(inpBelop.value);
      var fra = segValue(segFra);
      var timerUke = parseNum(inpTimer.value) || 37.5;
      var stilling = (parseNum(inpStilling.value) || 100) / 100;
      var timerAar = timerUke * 52 * stilling;

      if (belop <= 0 || timerAar <= 0) { out.innerHTML = ""; return; }

      var aar, time, mnd;
      if (fra === "time")      { time = belop; aar = belop * timerAar; }
      else if (fra === "mnd")  { mnd = belop; aar = belop * 12; time = aar / timerAar; }
      else                     { aar = belop; time = aar / timerAar; }
      mnd = aar / 12;

      var skatt = beregnSkatt({ brutto: aar });

      out.innerHTML =
        '<p class="result-label">' + (fra === "time" ? "Årslønn" : "Timelønn") + '</p>' +
        '<div class="result-big">' + (fra === "time" ? kr(aar) : kr2(time)) + '</div>' +
        '<p class="result-sub">Basert på ' + nf2.format(timerAar).replace(/,00$/, "") + ' timer i året</p>' +
        '<div class="breakdown">' +
          row("Timelønn", kr2(time)) +
          row("Månedslønn", kr(mnd)) +
          row("Årslønn", kr(aar)) +
          row("Timer per år", nf2.format(timerAar).replace(/,00$/, ""), "",
              nf2.format(timerUke).replace(/,00$/, "") + " t/uke × 52 uker" +
              (stilling !== 1 ? " × " + num(stilling * 100) + " % stilling" : "")) +
          row("Utbetalt etter skatt", kr(skatt.netto / 12) + " /mnd", "total",
              "Estimert, " + pct(skatt.effektivSats) + " effektiv skatt") +
        '</div>';
    }

    bindNumberInput(inpBelop, calc);
    inpTimer.addEventListener("input", calc);
    inpStilling.addEventListener("input", calc);
    bindSeg(segFra, calc);
    calc();
  }

  /* ============================ 4. MVA ============================ */
  function initMva(root) {
    var inpBelop = $("#belop", root);
    var segSats  = $("#mvasats", root);
    var segRetning = $("#retning", root);
    var out      = $("#resultat", root);

    function calc() {
      var b = parseNum(inpBelop.value);
      var s = parseFloat(segValue(segSats));
      var retning = segValue(segRetning);
      if (b <= 0) { out.innerHTML = ""; return; }

      var netto, mva, brutto;
      if (retning === "legg-til") { netto = b; mva = b * s; brutto = b + mva; }
      else { brutto = b; netto = b / (1 + s); mva = brutto - netto; }

      out.innerHTML =
        '<p class="result-label">' + (retning === "legg-til" ? "Pris inkl. mva" : "Pris eks. mva") + '</p>' +
        '<div class="result-big">' + kr2(retning === "legg-til" ? brutto : netto) + '</div>' +
        '<p class="result-sub">' + pct(s) + ' merverdiavgift</p>' +
        '<div class="breakdown">' +
          row("Beløp eks. mva", kr2(netto)) +
          row("Merverdiavgift", kr2(mva), "", pct(s)) +
          row("Beløp inkl. mva", kr2(brutto), "total") +
        '</div>';
    }

    bindNumberInput(inpBelop, calc);
    bindSeg(segSats, calc);
    bindSeg(segRetning, calc);
    calc();
  }

  /* ============================ 5. BOLIGLÅN ============================ */
  function annuitet(P, rAar, aar) {
    var n = aar * 12, r = rAar / 12;
    if (P <= 0 || n <= 0) return { termin: 0, total: 0, renter: 0 };
    var termin = (r === 0) ? P / n : P * r / (1 - Math.pow(1 + r, -n));
    return { termin: termin, total: termin * n, renter: termin * n - P };
  }

  function serie(P, rAar, aar) {
    var n = aar * 12, r = rAar / 12;
    if (P <= 0 || n <= 0) return { forste: 0, siste: 0, total: 0, renter: 0 };
    var avdrag = P / n;
    var forste = avdrag + P * r;
    var siste = avdrag + avdrag * r;
    var renter = 0, rest = P;
    for (var i = 0; i < n; i++) { renter += rest * r; rest -= avdrag; }
    return { forste: forste, siste: siste, total: P + renter, renter: renter, avdrag: avdrag };
  }

  function initBoliglan(root) {
    var inpLan   = $("#lanebelop", root);
    var inpRente = $("#rente", root);
    var inpAar   = $("#lopetid", root);
    var segType  = $("#lantype", root);
    var out      = $("#resultat", root);

    function calc() {
      var P = parseNum(inpLan.value);
      var r = parseNum(inpRente.value) / 100;
      var aar = parseNum(inpAar.value);
      var type = segValue(segType);
      if (P <= 0 || aar <= 0) { out.innerHTML = ""; return; }

      var a = annuitet(P, r, aar);
      var s = serie(P, r, aar);
      var valgt = type === "serie" ? s : a;

      // Rentefradrag: 22 % av renter, størst det første året.
      var forsteAarsRenter = type === "serie"
        ? (function () { var rest = P, sum = 0, av = P / (aar * 12);
            for (var i = 0; i < 12; i++) { sum += rest * (r / 12); rest -= av; } return sum; })()
        : (function () { var rest = P, sum = 0;
            for (var i = 0; i < 12; i++) { var rn = rest * (r / 12); sum += rn; rest -= (a.termin - rn); } return sum; })();

      var stressRente = Math.max(r + 0.03, 0.07);
      var stress = annuitet(P, stressRente, aar);

      var hovedTall = type === "serie" ? s.forste : a.termin;

      out.innerHTML =
        '<p class="result-label">' + (type === "serie" ? "Første termin" : "Månedlig termin") + '</p>' +
        '<div class="result-big">' + kr(hovedTall) + '</div>' +
        '<p class="result-sub">' +
          (type === "serie"
            ? "Synker til " + kr(s.siste) + " ved siste termin"
            : "Samme beløp hele løpetiden") +
        '</p>' +
        '<div class="breakdown">' +
          row("Lånebeløp", kr(P)) +
          row("Sum renter over " + num(aar) + " år", kr(valgt.renter), "neg") +
          row("Totalt tilbakebetalt", kr(valgt.total), "total") +
        '</div>' +

        '<div class="breakdown" style="margin-top:26px">' +
          row("Rentefradrag år 1", "+" + kr(forsteAarsRenter * SATSER.alminneligSats), "",
              pct(SATSER.alminneligSats) + " av " + kr(forsteAarsRenter) + " i renter") +
          row("Reell kostnad måned 1", kr(hovedTall - (forsteAarsRenter * SATSER.alminneligSats) / 12), "",
              "Termin minus verdien av rentefradraget") +
        '</div>' +

        '<div class="disclaimer" style="margin-top:22px">' +
          '<strong>Stresstest:</strong> banken må sjekke at du tåler ' +
          pct(stressRente) + ' rente. Da blir terminbeløpet ' + kr(stress.termin) +
          ' — ' + kr(stress.termin - a.termin) + ' mer i måneden enn i dag.' +
        '</div>' +

        '<details class="more"><summary>Sammenlign annuitetslån og serielån</summary>' +
        '<div class="breakdown">' +
          row("Annuitetslån — fast termin", kr(a.termin) + " /mnd") +
          row("Annuitetslån — sum renter", kr(a.renter), "sub") +
          row("Serielån — første termin", kr(s.forste) + " /mnd") +
          row("Serielån — siste termin", kr(s.siste) + " /mnd", "sub") +
          row("Serielån — sum renter", kr(s.renter), "sub") +
          row("Du sparer med serielån", kr(a.renter - s.renter), "total",
              "Til gjengjeld betaler du " + kr(s.forste - a.termin) + " mer i måneden i starten") +
        '</div></details>';
    }

    bindNumberInput(inpLan, calc);
    inpRente.addEventListener("input", calc);
    inpAar.addEventListener("input", calc);
    bindSeg(segType, calc);
    calc();
  }

  /* ============================ 6. HVOR MYE KAN JEG LÅNE ============================ */
  function initLaneevne(root) {
    var inpInntekt = $("#inntekt", root);
    var inpGjeld   = $("#annengjeld", root);
    var inpEk      = $("#egenkapital", root);
    var out        = $("#resultat", root);

    var GJELDSGRAD = 5;      // utlånsforskriften: maks 5 × brutto årsinntekt
    var EK_KRAV    = 0.10;   // minst 10 % egenkapital

    function calc() {
      var inntekt = parseNum(inpInntekt.value);
      var gjeld   = parseNum(inpGjeld.value);
      var ek      = parseNum(inpEk.value);
      if (inntekt <= 0) { out.innerHTML = ""; return; }

      var maxGjeld = Math.max(0, inntekt * GJELDSGRAD - gjeld);
      var makspris_ek = ek / EK_KRAV;                 // begrenset av egenkapitalkravet
      var makspris_gjeld = maxGjeld + ek;             // begrenset av gjeldsgraden
      var makspris = Math.min(makspris_ek, makspris_gjeld);
      var lan = Math.max(0, makspris - ek);
      var bundet = makspris_ek < makspris_gjeld ? "egenkapitalen" : "inntekten";

      out.innerHTML =
        '<p class="result-label">Du kan trolig kjøpe bolig for</p>' +
        '<div class="result-big">' + kr(makspris) + '</div>' +
        '<p class="result-sub">Lånebehov ' + kr(lan) + ' &middot; begrenset av ' + bundet + '</p>' +
        '<div class="breakdown">' +
          row("Maks samlet gjeld", kr(inntekt * GJELDSGRAD), "", GJELDSGRAD + " × bruttoinntekt") +
          (gjeld > 0 ? row("Annen gjeld", "−" + kr(gjeld), "neg", "Studielån, billån, forbrukslån") : "") +
          row("Maks boliglån etter gjeldsgrad", kr(maxGjeld)) +
          row("Egenkapital", kr(ek), "", "Må dekke minst " + pct(EK_KRAV) + " av kjøpesummen") +
          row("Maks kjøpesum", kr(makspris), "total") +
        '</div>' +
        '<div class="disclaimer">Bankene kan avvike fra reglene for en liten del av utlånene sine, ' +
        'og de gjør alltid en egen vurdering av betjeningsevnen din. Regn dette som et utgangspunkt, ' +
        'ikke et tilsagn.</div>';
    }

    [inpInntekt, inpGjeld, inpEk].forEach(function (el) { bindNumberInput(el, calc); });
    calc();
  }

  /* ============================ BOOTSTRAP ============================ */
  var INIT = {
    lonn: initLonn,
    feriepenger: initFeriepenger,
    timelonn: initTimelonn,
    mva: initMva,
    boliglan: initBoliglan,
    laneevne: initLaneevne
  };

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", function () {
      $$("[data-calc]").forEach(function (el) {
        var fn = INIT[el.getAttribute("data-calc")];
        if (fn) { try { fn(el); } catch (e) { console.error("Kalkulator feilet:", e); } }
      });
    });
  }

  /* Eksponeres for testing i Node. Ingen effekt i nettleseren. */
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { SATSER: SATSER, beregnSkatt: beregnSkatt, marginalSats: marginalSats,
                       annuitet: annuitet, serie: serie, parseNum: parseNum };
  }
})();
