export default {
  slug: "laneevne",
  navOrder: 5,
  nav: "Hvor mye kan du låne",
  cardText: "Maks lån og kjøpesum etter utlånsforskriftens regler.",
  title: "Hvor mye kan jeg låne? – lånekalkulator etter utlånsforskriften",
  h1: "Hvor mye kan du låne?",
  description: "Regn ut maks boliglån og kjøpesum etter utlånsforskriften: 5 ganger inntekt, 10 % egenkapital og bankens stresstest.",
  lede: "Bankene er bundet av utlånsforskriften. Legg inn inntekt, gjeld og egenkapital, så ser du hvor grensen din går — og hvilken av reglene som stopper deg.",

  calc: `<div class="calc" data-calc="laneevne">
        <div class="field">
          <label for="inntekt">Samlet bruttoinntekt i husstanden <span class="hint">— per år, før skatt</span></label>
          <div class="input-shell">
            <input type="text" id="inntekt" class="has-suffix" inputmode="numeric"
                   value="750 000" autocomplete="off" aria-label="Bruttoinntekt">
            <span class="suffix">kr</span>
          </div>
        </div>
        <div class="row">
          <div class="field">
            <label for="annengjeld">Annen gjeld</label>
            <div class="input-shell">
              <input type="text" id="annengjeld" class="has-suffix" inputmode="numeric"
                     value="300 000" autocomplete="off">
              <span class="suffix">kr</span>
            </div>
          </div>
          <div class="field">
            <label for="egenkapital">Egenkapital</label>
            <div class="input-shell">
              <input type="text" id="egenkapital" class="has-suffix" inputmode="numeric"
                     value="600 000" autocomplete="off">
              <span class="suffix">kr</span>
            </div>
          </div>
        </div>
        <div class="result" id="resultat"></div>
      </div>`,

  content: `
      <h2>De tre grensene</h2>
      <p>Utlånsforskriften setter tre krav som banken må forholde seg til. Det er alltid den
      strengeste av dem som avgjør hvor mye du får låne.</p>

      <h3>1. Gjeldsgrad — maks 5 ganger inntekt</h3>
      <p>Samlet gjeld kan normalt ikke overstige fem ganger brutto årsinntekt. Og «samlet» betyr
      samlet: studielån, billån, forbrukslån og kredittkortrammer teller med — også rammer du ikke bruker.</p>
      <p>Med 750 000 kroner i inntekt er taket 3 750 000 kroner i total gjeld. Har du 300 000 i studielån,
      står det igjen 3 450 000 til boliglån.</p>

      <h3>2. Egenkapital — minst 10 %</h3>
      <p>Du må stille minst 10 % av kjøpesummen selv. Kravet ble senket fra 15 % med virkning fra
      1. januar 2025, og har senket terskelen merkbart for førstegangskjøpere.</p>
      <p>Egenkapitalen kan være oppspart, gave fra familie, eller sikkerhet i foreldrenes bolig
      — såkalt realkausjon. Husk at omkostninger kommer i tillegg: dokumentavgiften alene er 2,5 %
      av kjøpesummen for selveierboliger.</p>

      <h3>3. Betjeningsevne — du må tåle 3 prosentpoeng høyere rente</h3>
      <p>Banken beregner om du har nok igjen å leve for dersom renten stiger tre prosentpoeng,
      og minst opp til 7 %. Her brukes standardiserte satser for livsopphold, og et eventuelt
      underskudd stopper lånet uansett hvor godt du ligger an på de to andre kravene.</p>

      <div class="callout">
        <p><strong>Fleksibilitetskvoten:</strong> bankene kan avvike fra kravene for en begrenset andel
        av utlånene sine hvert kvartal. Får du nei ett sted, kan svaret bli et annet i en annen bank
        — eller i et annet kvartal.</p>
      </div>

      <h2>Regn med omkostningene</h2>
      <p>Kjøpesummen er ikke hele regningen. På en selveierbolig til fire millioner kommer det typisk i tillegg:</p>
      <table class="data">
        <thead><tr><th>Post</th><th>Beløp</th></tr></thead>
        <tbody>
          <tr><td>Dokumentavgift (2,5 % av kjøpesum)</td><td>100 000 kr</td></tr>
          <tr><td>Tinglysing av skjøte</td><td>ca. 600 kr</td></tr>
          <tr><td>Tinglysing av pantedokument</td><td>ca. 600 kr</td></tr>
          <tr><td>Etableringsgebyr på lånet</td><td>ca. 5 000 kr</td></tr>
        </tbody>
      </table>
      <p>Kjøper du borettslagsleilighet, slipper du dokumentavgiften — men du overtar til gjengjeld
      en andel av borettslagets fellesgjeld, som teller med i gjeldsgraden din.</p>

      <h2>Slik kan du øke lånerammen</h2>
      <ul>
        <li><strong>Kutt kredittrammer du ikke bruker.</strong> Et ubrukt kredittkort med 100 000 i ramme
        spiser 100 000 av lånerammen din. Å si opp kortet er ofte den raskeste forbedringen som finnes.</li>
        <li><strong>Nedbetal forbruksgjeld først.</strong> Den er dyr, og den teller fullt ut i gjeldsgraden.</li>
        <li><strong>Kjøp sammen med noen.</strong> To inntekter gir to ganger fem i gjeldsgrad.</li>
        <li><strong>Realkausjon.</strong> Foreldre som stiller sikkerhet i egen bolig kan dekke
        egenkapitalkravet uten å måtte flytte penger.</li>
        <li><strong>Be om finansieringsbevis i flere banker.</strong> Det er gratis, det påvirker ikke
        kredittscoren din negativt, og bankene vurderer ulikt.</li>
      </ul>`,

  offer: `
      <div class="offer">
        <p class="eyebrow">Annonse</p>
        <h3>Få finansieringsbevis fra flere banker</h3>
        <p>Bankene vurderer betjeningsevne ulikt, og fleksibilitetskvoten gjør at svaret kan
        variere mellom dem. Det koster ingenting å spørre flere.</p>
        <a class="btn" href="#" rel="sponsored nofollow" data-offer="finansieringsbevis">Sammenlign banker</a>
      </div>`,

  faq: [
    { q: "Hvor mye kan jeg låne med 600 000 i inntekt?",
      a: "<p>Utgangspunktet er fem ganger inntekten, altså 3 000 000 kroner i samlet gjeld. Har du studielån eller annen gjeld, trekkes det fra. I tillegg må du ha minst 10 % egenkapital av kjøpesummen.</p>" },
    { q: "Hvor mye egenkapital trenger jeg?",
      a: "<p>Minst 10 % av kjøpesummen. På en bolig til 4 millioner er det 400 000 kroner. Omkostninger som dokumentavgift kommer i tillegg og må også dekkes.</p>" },
    { q: "Teller studielån mot lånerammen?",
      a: "<p>Ja. Alle typer gjeld teller med i gjeldsgraden, inkludert studielån, billån, forbrukslån og ubrukte kredittkortrammer.</p>" },
    { q: "Kan jeg låne mer enn fem ganger inntekten?",
      a: "<p>Unntaksvis. Bankene har en fleksibilitetskvote som lar dem avvike fra kravene for en begrenset andel av utlånene. Det krever normalt at du er sterk på de andre kriteriene.</p>" },
    { q: "Hva er realkausjon?",
      a: "<p>At noen — typisk foreldre — stiller sikkerhet i sin egen bolig for lånet ditt. Det dekker egenkapitalkravet uten at pengene må flyttes, men kausjonisten hefter for beløpet.</p>" }
  ],

  related: ["boliglan", "", "feriepenger"]
};
