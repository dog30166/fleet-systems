# Weight and balance, and Performance: where the numbers came from

Empty weights are in `dev/limits/data.js` (`wb`), each from that aircraft's own weight sheet. The sheets have names and signatures, so they stay out of this repository. Everything else is in `dev/limits/plan-data.js` with its handbook page.

| Entry | Aircraft | Handbook | How it was read |
|---|---|---|---|
| `c172s` | N484ER | 172S handbook | printed tables |
| `c172n` | N3421E, N9002E | 1979 172N handbook | printed tables |
| `c152` | the five 152s | July 1978 152 handbook | printed tables |
| `warrior`, `warrior2f` | N2159Q, N80968; N8323A (wheel fairings) | VB-1180, limits from VB-880 | charts |
| `archer2`, `archer2b` | the four Archer IIs | VB-790, ramp weight and taxi fuel from VB-1120 | charts |
| `archer3` | N4142Q | VB-1611 | charts |
| `arrow` | N82821 | VB-930 | charts |
| `arrow2` | N300KR | VB-549 (loading), 761 578 section 9 (charts) | charts |
| `dakota` | N2853Z | VB-910, https://www.blueskyaa.com/wp-content/uploads/2023/05/Dakota-POH.pdf | charts |
| `seneca` | N8076H, N6878C | VB-850 | charts |
| `sr20`, `sr20v` | N168SR; N78RC | 11934-003 | printed tables |
| `sr22` | N708ES | 13772-001 revision A10 | printed tables |

N924JT has no entry because its weight sheet hasn't been seen.

## Charts
Each line was traced on a scan at 200 dots an inch or more, drawn back over the scan to check it, and read at round numbers. Distances are rounded to 5 ft. The pages say the readings are by eye and good to a few percent. `dev/test/plan.js` works every example the handbooks print. Most agree within 3%, and the looser ones say why.

Wind on a chart is stored as pairs, no wind and then at that many knots, and read between.

## Things that looked wrong in the handbooks
- **SR20, 5-28:** the landing table prints 1,067 ft of ground roll at 1,000 ft and 30°C, the same as at sea level. The site uses 1,106, halfway between its neighbors.
- **Arrow IV, 5-19:** the climb example prints 9.2 minutes and 15 miles, but the arrows drawn on the chart land nearer 8.5 and 14. The site follows the drawn line.
- **Dakota, 5-18:** the climb example says 12°C, but its arrow goes up from 8°C, and that gives the printed answers. The site follows the lines.

## Per type
- **Arrow II:** the takeoff and landing charts (9-2, 9-9) are for 2,650 lb, no wind, by density altitude, and aren't good above 7,000 ft. So the page ignores a headwind, gives nothing for a tailwind, and says both. There's no chart for time, fuel or distance to climb. The climb line (9-3) runs straight from 900 ft a minute at sea level to nothing at about 17,000 ft. Fuel burn (9-5) is best economy. The sample loading (5-8) adds 15 lb of oil at 24.5 in to the empty weight.
- **Dakota:** takeoff 5-13 and 5-14 (flaps up), landing 5-29 and 5-30 (standard brakes; 5-31 and 5-32 are for the heavy duty set), climb 5-17 and 5-18, speeds 5-22 with wheel fairings on. The rate of climb line has a kink at 8,000 ft, where the handbook has you lean the mixture.
- **SR22:** page 2-9 has a landing limitation: a thin triangle from 3,210 lb at 141.4 in to 3,400 lb between 142.3 and 142.7. It's `landFwd` in `plan-data.js`, and the page warns about it. Cruise rows above 85% power aren't recommended (5-21), so the slider stops there.
- **Seneca:** two people up front with full fuel is too far forward, so the page opens with 100 lb in the back and 100 gallons.
