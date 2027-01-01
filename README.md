# Fleet systems

3D guides to how twenty-seven training aircraft work. Pick a plane, turn it, take it apart, and break things to see what happens.

Website: https://dog30166.github.io/fleet-systems/

| Aircraft | Folder |
| --- | --- |
| Piper Seneca II, N8076H and N6878C | `seneca/` |
| Cessna 172S, N484ER | `c172s/` |
| Cessna 172N, N3421E and N9002E | `c172n/` |
| Cessna 152, N49288, N49439, N6146Q, N65561, N91HL, N94429 and N95787 | `c152/` |
| Piper Archer, N2380M, N229DM, N2885G, N8262S and N4142Q | `archer/` |
| Piper Warrior II, N2159Q, N80968 and N8323A | `warrior/` |
| Piper Arrow II, N300KR, and Arrow IV, N82821 | `arrow/` |
| Piper Dakota, N2853Z | `dakota/` |
| Cirrus SR20, N168SR, N78RC and N924JT (G6) | `sr20/` |
| Cirrus SR22, N708ES | `sr22/` |
| GPS trainer, GNS 430W and GNS 530W | `gps/` |
| Twenty-three lessons on how airplanes fly, weather and airspace, from chapters 4, 5, 12 and 15 of the FAA's Pilot's Handbook (PHAK) | `learn/` |

`limits.js` holds the V speeds, weights, balance limits and engine limits for every type, with handbook pages. Each aircraft's "V speeds and limits" tab and the side-by-side table on the home page are both drawn from it, so a number only has to be changed once, in `dev/limits/data.js`.

Every aircraft except N924JT (no weight sheet yet) also has "Weight and balance" and "Performance" tabs: a loading calculator, and the handbook's takeoff, landing, climb and cruise numbers. Their numbers are in `dev/limits/plan-data.js`, and they come out in `limits.js` too. `dev/notes/plan.md` says where they came from.

The home page is `index.html`. The list of aircraft, with notes on adding one, is in `fleet.js`. The files here are the site. Only `limits.js` is built, from `dev/limits/`.

The version number and list of changes at the bottom of every page come from `version.js`. Each update adds one line there.

The 3D is drawn by [three.js](https://threejs.org), version 0.147.0, kept in `lib/three/` under its MIT license.

For learning, not for flight. Use your own aircraft's handbook for limits and procedures.

Working on this with Claude Code? Start with `CLAUDE.md`. Notes, tests and the source of `limits.js` are in `dev/`.
