export default {
  slug: "timelonn",
  navOrder: 3,
  nav: "Timelønn",
  cardText: "Gjør om mellom timelønn, månedslønn og årslønn — begge veier.",
  title: "Timelønn til årslønn – kalkulator for omregning",
  h1: "Timelønn, månedslønn og årslønn",
  description: "Regn om mellom timelønn, månedslønn og årslønn. Justér for stillingsprosent og arbeidstid, og se hva det blir etter skatt.",
  lede: "Regn begge veier mellom time, måned og år — og se hva lønnen blir etter skatt.",

  calc: `<div class="calc" data-calc="timelonn">
        <div class="field">
          <span class="lbl">Jeg vet lønnen min per</span>
          <div class="seg" id="fra">
            <button type="button" data-value="time" aria-pressed="true">Time</button>
            <button type="button" data-value="mnd" aria-pressed="false">Måned</button>
            <button type="button" data-value="aar" aria-pressed="false">År</button>
          </div>
        </div>
        <div class="field">
          <label for="belop">Beløp</label>
          <div class="input-shell">
            <input type="text" id="belop" class="has-suffix" inputmode="numeric"
                   value="300" autocomplete="off" aria-label="Beløp">
            <span class="suffix">kr</span>
          </div>
        </div>
        <div class="row">
          <div class="field">
            <label for="timer">Timer per uke</label>
            <div class="input-shell">
              <input type="number" id="timer" value="37.5" step="0.5" min="1" max="80" autocomplete="off">
            </div>
          </div>
          <div class="field">
            <label for="stilling">Stillingsprosent</label>
            <div class="input-shell">
              <input type="number" id="stilling" class="has-suffix" value="100" step="5" min="1" max="100" autocomplete="off">
              <span class="suffix">%</span>
            </div>
          </div>
        </div>
        <div class="result" id="resultat"></div>
      </div>`,

  content: `
      <h2>Hvor mange timer er et årsverk?</h2>
      <p>Svaret avhenger av hvilken arbeidstid du har, og det er her de fleste omregninger går galt.</p>
      <table class="data">
        <thead><tr><th>Arbeidstid</th><th>Timer i året</th><th>Typisk for</th></tr></thead>
        <tbody>
          <tr><td>37,5 t/uke</td><td>1 950</td><td>De fleste tariffavtaler</td></tr>
          <tr><td>40 t/uke</td><td>2 080</td><td>Arbeidsmiljølovens grense</td></tr>
          <tr><td>35,5 t/uke</td><td>1 846</td><td>Skiftarbeid</td></tr>
          <tr><td>33,6 t/uke</td><td>1 747</td><td>Helkontinuerlig skift</td></tr>
        </tbody>
      </table>
      <p>Merk at 1 950 timer er <strong>brutto</strong> — tallet inkluderer ferieuker og helligdager.
      Regner du i stedet på faktisk arbeidede timer, lander et årsverk nærmere 1 700 timer.
      For å gjøre om mellom time- og årslønn er det bruttotallet som skal brukes, siden månedslønnen
      din utbetales også i ferien.</p>

      <h2>Timelønn og månedslønn er ikke likestilte</h2>
      <p>To personer med samme «lønn» på papiret kan ha svært ulik reell inntekt, avhengig av
      om de er time- eller månedslønnet.</p>
      <ul>
        <li><strong>Månedslønnet:</strong> du får samme beløp hver måned uavhengig av hvor mange
        virkedager måneden har, og du får lønn i ferien.</li>
        <li><strong>Timelønnet:</strong> du får betalt for timene du faktisk jobber. Feriepengene
        kommer i tillegg som en prosentsats, og i ferien har du ingen inntekt utover dem.</li>
      </ul>
      <p>Sammenligner du et timelønnet og et månedslønnet tilbud, bør du derfor legge feriepengesatsen
      på toppen av timelønnen for å få et rettferdig bilde — og huske at timelønnet arbeid sjelden
      gir samme forutsigbarhet.</p>

      <h2>Vanlige omregninger</h2>
      <table class="data">
        <thead><tr><th>Timelønn</th><th>Månedslønn</th><th>Årslønn</th></tr></thead>
        <tbody>
          <tr><td>200 kr</td><td>32 500 kr</td><td>390 000 kr</td></tr>
          <tr><td>250 kr</td><td>40 625 kr</td><td>487 500 kr</td></tr>
          <tr><td>300 kr</td><td>48 750 kr</td><td>585 000 kr</td></tr>
          <tr><td>400 kr</td><td>65 000 kr</td><td>780 000 kr</td></tr>
          <tr><td>500 kr</td><td>81 250 kr</td><td>975 000 kr</td></tr>
        </tbody>
      </table>
      <p>Tabellen forutsetter 37,5 timer i uken og full stilling — altså 1 950 timer i året.</p>

      <h2>Overtid</h2>
      <p>Arbeidsmiljøloven krever minst <strong>40 % overtidstillegg</strong>. Mange tariffavtaler
      gir mer — ofte 50 % på hverdager og 100 % på søndager og helligdager.</p>
      <p>Overtidsbetaling er vanlig lønnsinntekt og skattlegges som alt annet. Det finnes ingen egen
      «overtidsskatt». Grunnen til at overtid likevel <em>føles</em> hardt beskattet, er
      marginalskatten: tillegget legges på toppen av lønnen din, og treffes derfor av den høyeste
      satsen du har — typisk 33,6 % eller 43,3 %. Overtidsbetalingen inngår i feriepengegrunnlaget.</p>`,

  faq: [
    { q: "Hvordan regner jeg timelønn om til årslønn?",
      a: "<p>Multipliser timelønnen med antall timer i året. Ved 37,5 timers uke er det 1 950 timer, altså timelønn × 1 950. Med 40 timers uke bruker du 2 080 timer.</p>" },
    { q: "Hva er 1 950 timer?",
      a: "<p>Det er et normalt årsverk ved 37,5 timers arbeidsuke: 37,5 timer × 52 uker. Tallet inkluderer ferie og helligdager, siden månedslønnen utbetales også da.</p>" },
    { q: "Hvor mye er 300 kroner i timen i månedslønn?",
      a: "<p>Ved full stilling og 37,5 timers uke tilsvarer 300 kroner i timen 48 750 kroner i måneden, eller 585 000 kroner i året.</p>" },
    { q: "Får timelønnede feriepenger?",
      a: "<p>Ja. Alle arbeidstakere tjener opp feriepenger, uansett om de er time- eller månedslønnet. For timelønnede kommer feriepengene som et prosenttillegg av det som er utbetalt i opptjeningsåret.</p>" },
    { q: "Skattlegges overtid hardere enn vanlig lønn?",
      a: "<p>Nei. Overtid er vanlig lønnsinntekt. Men fordi overtidsbetalingen legges på toppen av inntekten din, treffes den av marginalskatten — den høyeste satsen du har — og det oppleves som en hardere beskatning.</p>" }
  ],

  related: ["", "feriepenger", "mva"]
};
