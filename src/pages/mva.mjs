export default {
  slug: "mva",
  navOrder: 6,
  nav: "MVA",
  cardText: "Legg til eller trekk fra merverdiavgift — 25 %, 15 % eller 12 %.",
  title: "MVA-kalkulator – legg til eller trekk fra merverdiavgift",
  h1: "Regn ut merverdiavgift",
  description: "Legg til eller trekk fra mva med 25 %, 15 % eller 12 %. Se beløp med og uten avgift, og hvilken sats som gjelder for hva.",
  lede: "Legg mva på et beløp, eller finn ut hvor mye avgift som ligger inne i en pris du allerede har.",

  calc: `<div class="calc" data-calc="mva">
        <div class="field">
          <span class="lbl">Hva vil du gjøre?</span>
          <div class="seg" id="retning">
            <button type="button" data-value="legg-til" aria-pressed="true">Legg til mva</button>
            <button type="button" data-value="trekk-fra" aria-pressed="false">Trekk fra mva</button>
          </div>
        </div>
        <div class="field">
          <label for="belop">Beløp</label>
          <div class="input-shell">
            <input type="text" id="belop" class="has-suffix" inputmode="numeric"
                   value="10 000" autocomplete="off" aria-label="Beløp">
            <span class="suffix">kr</span>
          </div>
        </div>
        <div class="field">
          <span class="lbl">Sats</span>
          <div class="seg" id="mvasats">
            <button type="button" data-value="0.25" aria-pressed="true">25 %</button>
            <button type="button" data-value="0.15" aria-pressed="false">15 %</button>
            <button type="button" data-value="0.12" aria-pressed="false">12 %</button>
          </div>
        </div>
        <div class="result" id="resultat"></div>
      </div>`,

  content: `
      <h2>Satsene</h2>
      <table class="data">
        <thead><tr><th>Sats</th><th>Gjelder</th></tr></thead>
        <tbody>
          <tr><td>25 %</td><td>Alminnelig sats — de aller fleste varer og tjenester</td></tr>
          <tr><td>15 %</td><td>Næringsmidler — mat og drikke, unntatt alkohol</td></tr>
          <tr><td>12 %</td><td>Persontransport, overnatting, kino, museer, fornøyelsesparker, idrettsarrangementer</td></tr>
          <tr><td>0 %</td><td>Eksport, aviser, bøker, elbiler innenfor beløpsgrensen</td></tr>
        </tbody>
      </table>
      <p>Merk forskjellen mellom <strong>nullsats</strong> og <strong>unntak</strong>. Nullsatsede varer
      er inne i mva-systemet med 0 % — selgeren får fradrag for inngående mva. Unntatte tjenester,
      som helsetjenester, undervisning og finansielle tjenester, er utenfor systemet helt, og
      selgeren får derfor ikke fradrag for mva på egne innkjøp.</p>

      <h2>Å trekke fra mva er ikke å trekke fra 25 %</h2>
      <p>Dette er den vanligste regnefeilen med merverdiavgift.</p>
      <p>Har du en pris på 1 250 kroner inkludert 25 % mva, er beløpet uten mva
      <strong>1 000 kroner</strong> — ikke 937,50. Avgiften legges på nettoprisen, så for å gå
      motsatt vei må du dele på 1,25, ikke trekke fra 25 %.</p>
      <div class="callout">
        <p><strong>Snarveiene:</strong> mva-andelen av en pris inkludert 25 % er nøyaktig
        <strong>20 %</strong> av totalen. Ved 15 % sats er andelen 13,04 %, og ved 12 % er den 10,71 %.</p>
      </div>

      <h2>Når må du registrere deg?</h2>
      <p>Registrering i Merverdiavgiftsregisteret er påkrevd når avgiftspliktig omsetning passerer
      <strong>50 000 kroner</strong> i løpet av en periode på tolv måneder. Grensen er 140 000 kroner
      for veldedige og allmennyttige organisasjoner.</p>
      <p>Grensen løper ikke etter kalenderåret, men rullerende. Du må registrere deg fra og med den
      fakturaen som bringer deg over grensen — og den fakturaen skal ha mva på seg.</p>
      <p>Etter registrering skal du legge mva på salgene dine, og du får til gjengjeld fradrag for
      inngående mva på det du kjøper inn til virksomheten. For mange med høye innkjøp er registrering
      lønnsom også før grensen er nådd, forutsatt at kundene dine selv er avgiftspliktige.</p>

      <h2>Terminer og frister</h2>
      <p>Mva-meldingen leveres normalt annenhver måned, med seks terminer i året. Virksomheter med
      omsetning under en million kroner kan søke om årlig oppgave i stedet.</p>
      <p>Fristen er som hovedregel én måned og ti dager etter terminens utløp. Betalingsfristen er
      den samme som leveringsfristen — det holder altså ikke å levere i tide hvis pengene kommer senere.</p>`,

  faq: [
    { q: "Hvordan trekker jeg fra mva fra en pris?",
      a: "<p>Del prisen på 1,25 ved 25 % mva. En pris på 1 250 kroner inkludert mva blir 1 000 kroner uten. Du skal ikke trekke fra 25 % av totalen — det gir feil svar.</p>" },
    { q: "Hvor mye mva er det i en pris på 1 000 kroner?",
      a: "<p>Er de 1 000 kronene inkludert 25 % mva, utgjør avgiften 200 kroner og nettoprisen 800 kroner. Er beløpet eksklusive mva, kommer 250 kroner i avgift på toppen.</p>" },
    { q: "Når må jeg registrere meg i mva-registeret?",
      a: "<p>Når avgiftspliktig omsetning overstiger 50 000 kroner i løpet av tolv måneder. Grensen er rullerende, ikke knyttet til kalenderåret.</p>" },
    { q: "Hva er mva på mat?",
      a: "<p>15 % på næringsmidler. Alkohol følger den alminnelige satsen på 25 %. Servering på restaurant er også 25 %, selv om det er mat — takeaway er derimot 15 %.</p>" },
    { q: "Hva er forskjellen på nullsats og unntak?",
      a: "<p>Nullsatsede varer er inne i mva-systemet med sats 0 %, og selgeren får fradrag for inngående mva. Unntatte tjenester er helt utenfor systemet, og selgeren får ikke fradrag.</p>" }
  ],

  related: ["timelonn", "", "boliglan"]
};
