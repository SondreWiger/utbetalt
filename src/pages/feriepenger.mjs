export default {
  slug: "feriepenger",
  navOrder: 2,
  nav: "Feriepenger",
  cardText: "Regn ut feriepengene av fjorårets lønn — og hva du faktisk sitter igjen med.",
  title: "Feriepengekalkulator 2026 – regn ut feriepengene dine",
  h1: "Hvor mye får du i feriepenger?",
  description: "Regn ut feriepenger med 10,2 %, 12 %, 12,5 % eller 14,3 %. Se hva du får utbetalt — og hvorfor beløpet ikke er like mye ekstra som det ser ut.",
  lede: "Feriepengene regnes av det du tjente i fjor. Legg inn grunnlaget, velg satsen som gjelder deg, så får du beløpet — og forklaringen på hvorfor det ikke er ren bonus.",

  calc: `<div class="calc" data-calc="feriepenger">
        <div class="field">
          <label for="grunnlag">Feriepengegrunnlag <span class="hint">— alt du tjente i fjor</span></label>
          <div class="input-shell">
            <input type="text" id="grunnlag" class="has-suffix" inputmode="numeric"
                   value="600 000" autocomplete="off" aria-label="Feriepengegrunnlag">
            <span class="suffix">kr</span>
          </div>
        </div>
        <div class="field">
          <span class="lbl">Sats</span>
          <div class="seg" id="sats">
            <button type="button" data-value="0.102" aria-pressed="false">10,2 %</button>
            <button type="button" data-value="0.12" aria-pressed="true">12 %</button>
            <button type="button" data-value="0.125" aria-pressed="false">12,5 %</button>
            <button type="button" data-value="0.143" aria-pressed="false">14,3 %</button>
          </div>
        </div>
        <div class="result" id="resultat"></div>
      </div>`,

  content: `
      <h2>Hvilken sats gjelder for deg?</h2>
      <table class="data">
        <thead><tr><th>Sats</th><th>Gjelder</th><th>Ferie</th></tr></thead>
        <tbody>
          <tr><td>10,2 %</td><td>Kun ferieloven</td><td>4 uker + 1 dag</td></tr>
          <tr><td>12 %</td><td>Tariffavtale eller arbeidsavtale</td><td>5 uker</td></tr>
          <tr><td>12,5 %</td><td>Over 60 år, kun ferieloven</td><td>5 uker + 1 dag</td></tr>
          <tr><td>14,3 %</td><td>Over 60 år, med femte ferieuke</td><td>6 uker</td></tr>
        </tbody>
      </table>
      <p>De fleste norske arbeidstakere har <strong>12 %</strong>. Den femte ferieuken er ikke lovfestet,
      men følger av tariffavtale eller den individuelle arbeidsavtalen — og med den følger den høyere satsen.
      Er du usikker, står satsen i arbeidsavtalen din eller på lønnsslippen.</p>
      <p>Fyller du 60 år i løpet av ferieåret, får du en ekstra ferieuke og et tillegg på 2,3 prosentpoeng.
      Tillegget gjelder bare for den delen av grunnlaget som ligger under seks ganger folketrygdens
      grunnbeløp (6 G).</p>

      <h2>Feriepenger er ikke ekstra penger</h2>
      <p>Dette er den største misforståelsen om feriepenger, og den koster folk dyrt hver sommer.</p>
      <p>Feriepengene <strong>erstatter lønn i ferien</strong> — de kommer ikke i tillegg til den.
      Når du tar ut ferie, trekker arbeidsgiveren deg i lønn for feriedagene. I utbetalingsmåneden
      får du feriepengene i stedet for vanlig lønn, ikke sammen med den.</p>
      <div class="callout">
        <p><strong>Regnestykket:</strong> med 12 % sats tilsvarer feriepengene omtrent 1,44 månedslønner.
        Tar du ut fem uker ferie, mister du omtrent 1,15 månedslønner i trekk. Differansen — det som
        faktisk er «ekstra» — er altså rundt en fjerdedels månedslønn, ikke halvannen.</p>
      </div>
      <p>Har du hatt lønnsvekst siden i fjor, blir det enda strammere: grunnlaget er fjorårets lønn,
      mens trekket skjer på årets, høyere lønn. Det er den vanligste grunnen til at juni-lønnen
      føles mindre enn ventet.</p>

      <h2>Trekkfritt, men ikke skattefritt</h2>
      <p>Det trekkes normalt ingen skatt når feriepengene utbetales. Det betyr <em>ikke</em> at de er
      skattefrie. Feriepenger er helt vanlig skattepliktig inntekt.</p>
      <p>Løsningen ligger i skattekortet: tabelltrekket fordeler årsskatten din over cirka
      10,5 måneder i stedet for 12. Trekket er litt høyere alle de andre månedene, nettopp for å
      dekke skatten på feriepengene. Du har med andre ord allerede betalt skatten — litt om gangen,
      gjennom hele året.</p>

      <h2>Hva teller med i feriepengegrunnlaget?</h2>
      <p>Grunnlaget er «arbeidsvederlag» utbetalt i opptjeningsåret — altså året før du tar ferien.</p>
      <ul>
        <li><strong>Teller med:</strong> vanlig lønn, overtidsbetaling, bonus og provisjon som er
        vederlag for arbeidet ditt, samt de fleste faste tillegg.</li>
        <li><strong>Teller ikke med:</strong> feriepengene du fikk i fjor, utgiftsrefusjoner som
        bilgodtgjørelse og diett, og verdien av naturalytelser som ikke er arbeidsvederlag.</li>
      </ul>
      <p>Grunnlaget skal stå på lønnsslippen din, og arbeidsgiver plikter å oppgi det.</p>

      <h2>Når kommer pengene?</h2>
      <p>Ferieloven sier at feriepengene skal utbetales siste vanlige lønningsdag før ferien.
      I praksis velger de aller fleste norske arbeidsgivere å betale alt samlet i juni,
      uavhengig av når du faktisk tar ferie.</p>
      <p>Slutter du i jobben, skal opptjente feriepenger utbetales med den siste lønnsutbetalingen din —
      både for i fjor og for det du har tjent opp i år.</p>`,

  faq: [
    { q: "Hvor mye feriepenger får jeg av 500 000 kroner?",
      a: "<p>Med 12 % sats blir feriepengene 60 000 kroner. Med 10,2 % blir de 51 000 kroner. Grunnlaget er det du tjente i fjor, ikke det du tjener nå.</p>" },
    { q: "Er feriepenger skattefrie?",
      a: "<p>Nei. Det trekkes ingen skatt i utbetalingsmåneden, men feriepenger er fullt skattepliktig inntekt. Skatten er allerede fordelt utover året gjennom et høyere trekk i de andre månedene.</p>" },
    { q: "Får jeg både lønn og feriepenger i juni?",
      a: "<p>Normalt ikke. Feriepengene erstatter lønn for feriedagene du tar ut. De fleste arbeidsgivere trekker deg i lønn for ferien samme måned som feriepengene utbetales.</p>" },
    { q: "Har jeg krav på feriepenger som nyansatt?",
      a: "<p>Du tjener opp feriepenger fra første arbeidsdag, men de utbetales året etter. Startet du i år, får du feriepengene dine neste sommer. Du har rett til å ta ferie uansett — den blir da ubetalt.</p>" },
    { q: "Hva skjer med feriepengene hvis jeg slutter?",
      a: "<p>Alle opptjente feriepenger skal utbetales sammen med sluttoppgjøret ditt, både fra i fjor og det du har tjent opp inneværende år.</p>" },
    { q: "Får jeg feriepenger av sykepenger og foreldrepenger?",
      a: "<p>Delvis. NAV betaler feriepenger av sykepenger for et begrenset antall uker, og av foreldrepenger for et begrenset antall uker. Beløpet er lavere enn ved vanlig lønn, og reglene endres jevnlig — sjekk hos NAV for din situasjon.</p>" }
  ],

  related: ["", "timelonn", "laneevne"]
};
