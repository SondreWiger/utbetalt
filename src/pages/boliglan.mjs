export default {
  slug: "boliglan",
  navOrder: 4,
  nav: "Boliglån",
  cardText: "Terminbeløp, totale renter og verdien av rentefradraget.",
  title: "Boliglånskalkulator – terminbeløp, renter og rentefradrag",
  h1: "Hva koster boliglånet i måneden?",
  description: "Regn ut terminbeløp på boliglån. Sammenlign annuitetslån og serielån, se totale renter, verdien av rentefradraget og hva bankens stresstest gjør med økonomien din.",
  lede: "Se hva lånet koster hver måned, hva det koster totalt — og hva du sitter igjen med når rentefradraget er trukket fra.",

  calc: `<div class="calc" data-calc="boliglan">
        <div class="field">
          <label for="lanebelop">Lånebeløp</label>
          <div class="input-shell">
            <input type="text" id="lanebelop" class="has-suffix" inputmode="numeric"
                   value="4 000 000" autocomplete="off" aria-label="Lånebeløp">
            <span class="suffix">kr</span>
          </div>
        </div>
        <div class="row">
          <div class="field">
            <label for="rente">Nominell rente</label>
            <div class="input-shell">
              <input type="number" id="rente" class="has-suffix" value="5.2" step="0.05" min="0" max="25" autocomplete="off">
              <span class="suffix">%</span>
            </div>
          </div>
          <div class="field">
            <label for="lopetid">Løpetid</label>
            <div class="input-shell">
              <input type="number" id="lopetid" class="has-suffix" value="25" step="1" min="1" max="40" autocomplete="off">
              <span class="suffix">år</span>
            </div>
          </div>
        </div>
        <div class="field">
          <span class="lbl">Lånetype</span>
          <div class="seg" id="lantype">
            <button type="button" data-value="annuitet" aria-pressed="true">Annuitetslån</button>
            <button type="button" data-value="serie" aria-pressed="false">Serielån</button>
          </div>
        </div>
        <div class="result" id="resultat"></div>
      </div>`,

  content: `
      <h2>Annuitetslån eller serielån?</h2>
      <p>Nesten alle norske boliglån er annuitetslån, men serielån er nesten alltid billigere totalt.
      Forskjellen ligger i <em>når</em> du betaler ned.</p>
      <ul>
        <li><strong>Annuitetslån</strong> har samme terminbeløp hele veien. I starten går det meste til
        renter og lite til avdrag. Forutsigbart, og lavere belastning de første årene.</li>
        <li><strong>Serielån</strong> har fast avdrag og synkende terminbeløp. Du betaler mer i starten,
        men gjelden faller raskere — og derfor betaler du mindre renter totalt.</li>
      </ul>
      <p>På et lån på fire millioner over 25 år er forskjellen i samlede renter ofte flere hundre tusen
      kroner. Kalkulatoren over viser begge deler, så du ser hva den lavere startbelastningen faktisk koster.</p>
      <div class="callout">
        <p><strong>Verdt å vite:</strong> forskjellen forsvinner nesten helt hvis du velger annuitetslån
        og betaler inn ekstra tilsvarende differansen. Det gir deg fleksibiliteten til serielån uten
        å binde deg til den høyere terminen.</p>
      </div>

      <h2>Rentefradraget</h2>
      <p>Du får trekke fra <strong>22 % av alt du betaler i renter</strong>. Betaler du 200 000 kroner
      i renter et år, reduseres skatten din med 44 000 kroner — rundt 3 700 kroner i måneden.</p>
      <p>Fradraget er størst i starten av låneperioden, når rentedelen av terminen er høyest, og synker
      etter hvert som gjelden faller. Banken rapporterer rentene automatisk til Skatteetaten, så
      fradraget er normalt ferdig utfylt i skattemeldingen.</p>
      <p>Har du lånet sammen med noen andre, fordeles fradraget etter hvordan gjelden er fordelt mellom dere.
      Det er verdt å sjekke at fordelingen faktisk stemmer med hvem som betaler.</p>

      <h2>Nominell rente, effektiv rente og gebyrer</h2>
      <p>Den <strong>nominelle renten</strong> er den banken markedsfører. Den <strong>effektive renten</strong>
      inkluderer i tillegg etableringsgebyr, termingebyr og depotgebyr, og er derfor det eneste tallet
      som er egnet til å sammenligne tilbud med.</p>
      <p>Et termingebyr på 50 kroner i måneden høres lite ut, men over 25 år er det 15 000 kroner.
      Be alltid om effektiv rente når du henter inn tilbud.</p>

      <h2>Bankens stresstest</h2>
      <p>Utlånsforskriften pålegger banken å sjekke at du tåler en renteøkning på
      <strong>3 prosentpoeng</strong>, og at det testes mot en rente på minst 7 %. Kalkulatoren over
      viser hva terminbeløpet ditt blir i det scenarioet.</p>
      <p>Dette er ikke bare et byråkratisk krav. Norske boliglån har flytende rente, og renten har
      historisk beveget seg langt mer enn tre prosentpoeng i løpet av en låneperiode på 25 år.
      Klarer du ikke stresstesten komfortabelt, er lånet for stort.</p>

      <h2>Slik senker du renten uten å bytte bank</h2>
      <ul>
        <li><strong>Be om lavere rente.</strong> Det høres nesten for enkelt ut, men banker priser
        eksisterende kunder høyere enn nye. En e-post med et konkurrerende tilbud vedlagt er
        den mest lønnsomme halvtimen mange har i året.</li>
        <li><strong>Sjekk belåningsgraden.</strong> Har boligen steget i verdi eller gjelden falt,
        kan du ha krysset en grense som gir bedre betingelser. Banken justerer sjelden dette av seg selv.</li>
        <li><strong>Se etter medlemsfordeler.</strong> Fagforeninger og enkelte organisasjoner har
        framforhandlede boliglånsrenter som ofte slår listeprisen.</li>
        <li><strong>Vurder å samle engasjementet.</strong> Mange banker gir bedre pris når lønnskonto,
        sparing og forsikring ligger samme sted — men regn på totalen, ikke bare renten.</li>
      </ul>`,

  offer: `
      <div class="offer">
        <p class="eyebrow">Annonse</p>
        <h3>Sjekk hva du kan få i rente hos andre banker</h3>
        <p>Det tar noen minutter, og forskjellen mellom beste og dårligste tilbud på et lån
        på fire millioner er ofte over 100 000 kroner over løpetiden.</p>
        <a class="btn" href="#" rel="sponsored nofollow" data-offer="boliglan">Sammenlign boliglånsrenter</a>
      </div>`,

  faq: [
    { q: "Hva blir terminbeløpet på et lån på 4 millioner?",
      a: "<p>Med 5,2 % nominell rente over 25 år blir terminbeløpet på et annuitetslån omtrent 23 800 kroner i måneden. Etter rentefradrag er den reelle kostnaden de første årene rundt 20 000 kroner.</p>" },
    { q: "Er serielån bedre enn annuitetslån?",
      a: "<p>Serielån gir lavere samlede renter fordi gjelden nedbetales raskere. Til gjengjeld er terminbeløpet høyere i starten. Har du økonomi til den høyere starten, sparer du penger på serielån.</p>" },
    { q: "Hvor mye er rentefradraget verdt?",
      a: "<p>22 % av rentene du betaler. Betaler du 200 000 kroner i renter i året, får du 44 000 kroner tilbake i redusert skatt.</p>" },
    { q: "Hva er forskjellen på nominell og effektiv rente?",
      a: "<p>Nominell rente er renten alene. Effektiv rente inkluderer gebyrer og er derfor det riktige tallet å bruke når du sammenligner lånetilbud.</p>" },
    { q: "Hvor lang løpetid bør jeg velge?",
      a: "<p>Utlånsforskriften tillater normalt inntil 30 år. Lengre løpetid gir lavere termin, men langt høyere samlede renter. Velg den korteste løpetiden du komfortabelt klarer — du kan uansett betale ekstra ved behov.</p>" }
  ],

  related: ["laneevne", "", "feriepenger"]
};
