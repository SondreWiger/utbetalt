/* NB: package.json har bevisst ingen "type": "module".
   src/assets/app.js er en nettleser-IIFE som eksponerer seg via module.exports,
   og må derfor tolkes som CommonJS her. Sidemodulene er .mjs nettopp for at
   ESM skal være eksplisitt uten at det påvirker denne filen. */
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { SATSER, beregnSkatt, marginalSats, annuitet, serie } = require("./src/assets/app.js");

let pass = 0, fail = 0;
const nf = n => new Intl.NumberFormat("nb-NO", { maximumFractionDigits: 2 }).format(n);

function eq(name, got, want, tol = 1) {
  const ok = Math.abs(got - want) <= tol;
  ok ? pass++ : fail++;
  console.log(`${ok ? "✓" : "✗"} ${name}\n   got ${nf(got)}  want ${nf(want)}`);
}

console.log("=== SATSER 2026 ===");
eq("personfradrag", SATSER.personfradrag, 114540, 0);
eq("minstefradrag maks", SATSER.minstefradrag.maks, 95700, 0);
eq("trygdeavgift sats", SATSER.trygdeavgift.sats, 0.076, 0);
eq("alminnelig sats", SATSER.alminneligSats, 0.22, 0);

console.log("\n=== 600 000 kr (håndregnet) ===");
const a = beregnSkatt({ brutto: 600000 });
eq("minstefradrag (kappet)", a.minstefradrag, 95700);
eq("grunnlag alminnelig", a.grunnlagAlm, 600000 - 95700 - 114540);
eq("skatt alminnelig 22%", a.skattAlm, (600000 - 95700 - 114540) * 0.22);
eq("trygdeavgift 7,6%", a.trygdeavgift, 600000 * 0.076);
eq("trinnskatt", a.trinnskatt, (318300-226100)*0.017 + (600000-318300)*0.040);
eq("sum skatt", a.sumSkatt, 144182.6);
eq("netto", a.netto, 455817.4);

console.log("\n=== 1 000 000 kr (håndregnet) ===");
const b = beregnSkatt({ brutto: 1000000 });
eq("trinnskatt", b.trinnskatt,
   (318300-226100)*0.017 + (725050-318300)*0.040 + (980100-725050)*0.137 + (1000000-980100)*0.168);
eq("sum skatt", b.sumSkatt, 305869.65);
eq("effektiv sats", b.effektivSats, 0.30587, 0.0001);

console.log("\n=== Grensetilfeller ===");
eq("0 kr → 0 skatt", beregnSkatt({ brutto: 0 }).sumSkatt, 0);
eq("under nedre grense trygdeavgift", beregnSkatt({ brutto: 99000 }).trygdeavgift, 0);
// I opptrappingssonen skal trygdeavgift = 25 % av det som overstiger grensen
const opp = beregnSkatt({ brutto: 110000 });
eq("opptrappingssone: 25 % av overskytende", opp.trygdeavgift, (110000 - 99650) * 0.25);
eq("under personfradrag → ingen 22%-skatt", beregnSkatt({ brutto: 150000 }).skattAlm, 0);
eq("under trinn 1 → ingen trinnskatt", beregnSkatt({ brutto: 200000 }).trinnskatt, 0);

console.log("\n=== Rentefradrag ===");
const r0 = beregnSkatt({ brutto: 700000 });
const r1 = beregnSkatt({ brutto: 700000, renter: 100000 });
eq("100 000 i renter sparer 22 000 i skatt", r0.sumSkatt - r1.sumSkatt, 22000);

console.log("\n=== Marginalskatt ===");
// Over minstefradragstaket, i trinn 2: 22 % + 7,6 % + 4,0 % = 33,6 %
eq("marginal @600k", marginalSats({ brutto: 600000 }), 0.336, 0.002);
// I trinn 3: 22 + 7,6 + 13,7 = 43,3 %
eq("marginal @800k", marginalSats({ brutto: 800000 }), 0.433, 0.002);
// Toppen: 22 + 7,6 + 17,8 = 47,4 %
eq("marginal @2M", marginalSats({ brutto: 2000000 }), 0.474, 0.002);

console.log("\n=== Lån ===");
// 4 000 000 over 25 år til 5 % → kjent annuitetsformel
const A = annuitet(4000000, 0.05, 25);
eq("annuitet termin", A.termin, 4000000 * (0.05/12) / (1 - Math.pow(1+0.05/12, -300)));
eq("annuitet termin ≈ 23 384", A.termin, 23384, 5);
const S = serie(4000000, 0.05, 25);
eq("serielån første termin", S.forste, 4000000/300 + 4000000*(0.05/12));
eq("serielån sparer renter vs annuitet", A.renter > S.renter ? 1 : 0, 1, 0);
eq("nullrente: termin = P/n", annuitet(1200000, 0, 10).termin, 10000);

console.log(`\n${fail === 0 ? "ALLE TESTER PASSERTE" : "FEIL"} — ${pass} passert, ${fail} feilet`);
process.exit(fail === 0 ? 0 : 1);
