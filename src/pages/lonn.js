export default {
  slug: "",
  navOrder: 1,
  nav: "Lønn etter skatt",
  cardText: "Se hva som står igjen av bruttolønnen når skatten er trukket.",
  title: "Lønnskalkulator 2026 – hva sitter du igjen med etter skatt?",
  h1: "Hva sitter du igjen med etter skatt?",
  description: "Regn ut nettolønn med 2026-satsene. Se trygdeavgift, trinnskatt og 22 %-skatten hver for seg — og hva du beholder av neste krone.",
  lede: "Skriv inn bruttolønnen din, så viser kalkulatoren hva som faktisk står på konto — og nøyaktig hvor hver krone i skatt blir av.",

  calc: `<div class="calc" data-calc="lonn">
        <div class="field">
          <label for="lonn">Bruttolønn <span class="hint">— før skatt</span></label>
          <div class="seg" id="periode" style="margin-bottom:10px">
            <button type="button" data-value="aar" aria-pressed="true">Per år</button>
            <button type="button" data-value="mnd" aria-pressed="false">Per måned</button>
          </div>
          <div class="input-shell">
            <input type="text" id="lonn" class="has-suffix" inputmode="numeric"
                   value="650 000" autocomplete="off" aria-label="Bruttolønn">
            <span class="suffix">kr</span>
          </div>
        </div>

        <details class="more">
          <summary>Legg til fradrag</summary>
          <div class="row" style="margin-top:14px">
            <div class="field">
              <label for="renter">Gjeldsrenter i året</label>
              <div class="input-shell">
                <input type="text" id="renter" class="has-suffix" inputmode="numeric"
                       placeholder="0" autocomplete="off">
                <span class="suffix">kr</span>
              </div>
            </div>
            <div class="field">
              <label for="fradrag">Andre fradrag</label>
              <div class="input-shell">
                <input type="text" id="fradrag" class="has-suffix" inputmode="numeric"
                       placeholder="0" autocomplete="off">
                <span class="suffix">kr</span>
              </div>
            </div>
          </div>
        </details>

        <div class="result" id="resultat"></div>
      </div>`,

  content: `
      <h2>De tre skattene på lønn</h2>
      <p>Folk snakker gjerne om «skatteprosenten» som ett tall. I praksis blir lønnen din truffet
      av tre forskjellige skatter som regnes ut på hvert sitt grunnlag. Det er derfor to personer
      med samme lønn kan ende opp med ulikt beløp på konto.</p>

      <h3>1. Trygdeavgift — 7,6 % rett av brutto</h3>
      <p>Trygdeavgiften beregnes av hele bruttolønnen, uten noen fradrag i det hele tatt.
      Tjener du under <strong>99 650 kroner</strong>, betaler du ingen trygdeavgift.
      Rett over grensen slår en opptrappingsregel inn: du betaler 25 % av beløpet som overstiger
      grensen, helt til den vanlige satsen på 7,6 % av hele lønnen blir det laveste av de to.</p>

      <h3>2. Skatt på alminnelig inntekt — 22 %</h3>
      <p>Dette er den eneste av de tre der fradrag hjelper. Fra bruttolønnen trekkes først
      <strong>minstefradraget</strong> — 46 % av lønnen, men aldri mer enn 95 700 kroner i 2026.
      Taket nås ved en lønn på rundt 208 000 kroner, og over det nivået vokser ikke minstefradraget
      lenger. Deretter trekkes eventuelle gjeldsrenter og andre fradrag, og til slutt
      <strong>personfradraget på 114 540 kroner</strong>. Det som står igjen skattlegges med 22 %.</p>

      <h3>3. Trinnskatt — fra 1,7 % til 17,8 %</h3>
      <p>Trinnskatten er den progressive delen av skattesystemet, og den regnes av
      <strong>bruttolønnen</strong> — ikke av alminnelig inntekt. Det betyr at fradrag ikke
      reduserer trinnskatten din i det hele tatt. Satsen gjelder bare den delen av lønnen som
      ligger inne i hvert trinn, ikke hele lønnen.</p>

      <table class="data">
        <thead><tr><th>Trinn</th><th>Lønn i intervallet</th><th>Sats</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>226 100 – 318 300 kr</td><td>1,7 %</td></tr>
          <tr><td>2</td><td>318 300 – 725 050 kr</td><td>4,0 %</td></tr>
          <tr><td>3</td><td>725 050 – 980 100 kr</td><td>13,7 %</td></tr>
          <tr><td>4</td><td>980 100 – 1 467 200 kr</td><td>16,8 %</td></tr>
          <tr><td>5</td><td>over 1 467 200 kr</td><td>17,8 %</td></tr>
        </tbody>
      </table>

      <div class="callout">
        <p><strong>Et vanlig misforstått punkt:</strong> når du «går opp i et nytt trinn», blir ikke
        hele lønnen skattlagt hardere. Bare kronene over grensen treffes av den nye satsen.
        Det er aldri ulønnsomt å tjene mer i Norge.</p>
      </div>

      <h2>Marginalskatt — tallet som faktisk avgjør</h2>
      <p>Effektiv skatt forteller hva du betaler i snitt. <strong>Marginalskatt</strong> forteller hva
      du betaler av den <em>neste</em> kronen. Det er marginalskatten som avgjør om det lønner seg å
      ta en ekstra vakt, be om lønnsøkning eller si ja til overtid — og de to tallene kan ligge
      svært langt fra hverandre.</p>

      <table class="data">
        <thead><tr><th>Lønnsnivå</th><th>Marginalskatt</th><th>Du beholder</th></tr></thead>
        <tbody>
          <tr><td>226 100 – 318 300 kr</td><td>31,3 %</td><td>68,7 %</td></tr>
          <tr><td>318 300 – 725 050 kr</td><td>33,6 %</td><td>66,4 %</td></tr>
          <tr><td>725 050 – 980 100 kr</td><td>43,3 %</td><td>56,7 %</td></tr>
          <tr><td>980 100 – 1 467 200 kr</td><td>46,4 %</td><td>53,6 %</td></tr>
          <tr><td>over 1 467 200 kr</td><td>47,4 %</td><td>52,6 %</td></tr>
        </tbody>
      </table>

      <p>Satsene over gjelder når minstefradraget allerede har nådd taket. Tjener du under
      rundt 208 000 kroner, vokser minstefradraget fortsatt med lønnen, og den reelle
      marginalskatten er derfor lavere enn tabellen viser. Kalkulatoren over regner ut
      marginalskatten din numerisk, så den treffer riktig også i overgangene.</p>

      <h2>Fradragene som flytter mest</h2>
      <p>Fordi fradrag bare virker mot 22 %-skatten, er verdien av et fradrag alltid
      <strong>22 % av beløpet</strong>. Et fradrag på 10 000 kroner er verdt 2 200 kroner i lavere skatt
      — ikke 10 000.</p>
      <ul>
        <li><strong>Gjeldsrenter.</strong> Det største fradraget for de fleste med boliglån.
        Alt du betaler i renter gir 22 % tilbake. Rentene rapporteres automatisk fra banken.</li>
        <li><strong>Fagforeningskontingent.</strong> Fradragsberettiget opp til et årlig makstak.</li>
        <li><strong>Reise- og pendlerfradrag.</strong> Krever at reisen din overstiger en bunnfradragsgrense,
        og må ofte føres opp manuelt.</li>
        <li><strong>Foreldrefradrag.</strong> Dokumenterte utgifter til barnehage og SFO.</li>
        <li><strong>IPS — individuell pensjonssparing.</strong> Gir fradrag nå, men beskattes ved uttak.</li>
      </ul>
      <p>BSU er verdt å nevne separat: det er et <em>skattefradrag</em>, ikke et inntektsfradrag.
      Det trekkes krone for krone fra selve skatten, og er derfor langt mer verdt per krone enn
      fradragene over. Beløpsgrensene endres jevnlig — sjekk gjeldende satser hos Skatteetaten.</p>

      <h2>Hvorfor stemmer ikke lønnsslippen helt?</h2>
      <p>Kalkulatoren regner ut den endelige skatten for et helt år. Arbeidsgiveren din trekker
      derimot etter skattekortet ditt, og de to er sjelden helt like:</p>
      <ul>
        <li><strong>Tabelltrekk fordeler skatten på ca. 10,5 måneder.</strong> Juni er normalt trekkfri
        på grunn av feriepenger, og i desember trekkes det bare halv skatt. De øvrige månedene
        betaler du tilsvarende mer.</li>
        <li><strong>Skattekortet bygger på et anslag.</strong> Endrer lønnen seg i løpet av året, blir
        trekket for høyt eller for lavt — og differansen kommer som skatteoppgjør eller restskatt.</li>
        <li><strong>Fradrag du ikke har meldt fra om</strong> ligger ikke inne i trekkprosenten,
        men dukker opp i skattemeldingen.</li>
      </ul>`,

  faq: [
    { q: "Hvor mye skatt betaler jeg av 600 000 kroner?",
      a: "<p>Med 2026-satsene og ingen ekstra fradrag blir samlet skatt omtrent 144 200 kroner, altså rundt 24 % effektiv skatt. Det gir en nettolønn på cirka 455 800 kroner i året, eller omtrent 38 000 kroner i måneden. Marginalskatten på dette nivået er 33,6 %.</p>" },
    { q: "Hva er forskjellen på effektiv skatt og marginalskatt?",
      a: "<p>Effektiv skatt er samlet skatt delt på bruttolønn — altså gjennomsnittet. Marginalskatt er hva du betaler av den neste kronen du tjener. Fordi trinnskatten er progressiv, er marginalskatten alltid høyere enn den effektive skatten.</p>" },
    { q: "Lønner det seg å tjene mer når man havner i et nytt trinn?",
      a: "<p>Ja. Trinnskatten gjelder bare den delen av lønnen som ligger over grensen, ikke hele lønnen. Å krysse en trinngrense gir aldri lavere nettolønn.</p>" },
    { q: "Hvorfor er skattetrekket lavere i juni og desember?",
      a: "<p>Tabelltrekket fordeler årsskatten over cirka 10,5 måneder i stedet for 12. Juni er normalt trekkfri fordi feriepengene utbetales da, og i desember trekkes halv skatt. Til gjengjeld er trekket høyere de andre månedene — du betaler like mye totalt.</p>" },
    { q: "Hvor mye er et fradrag verdt?",
      a: "<p>Et vanlig inntektsfradrag er verdt 22 % av beløpet, fordi det bare reduserer grunnlaget for skatten på alminnelig inntekt. Fradrag reduserer verken trinnskatt eller trygdeavgift.</p>" },
    { q: "Tar kalkulatoren hensyn til formuesskatt?",
      a: "<p>Nei. Kalkulatoren regner kun skatt på lønnsinntekt. Formuesskatt beregnes av nettoformuen din og kommer i tillegg dersom du er over bunnfradraget.</p>" }
  ],

  related: ["feriepenger", "timelonn", "boliglan", "laneevne"]
};
