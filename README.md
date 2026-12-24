# Fleet systems

3D guides to how fourteen training aircraft work. Pick a plane, turn it, take it apart, and watch a short video on each system.

Website: https://dog30166.github.io/fleet-systems/

| Aircraft | Folder |
| --- | --- |
| Piper Seneca II, N8076H and N6878C | `seneca/` |
| Cessna 172S, N484ER | `c172s/` |
| Cessna 152, N49439, N6146Q, N91HL and N95787 | `c152/` |
| Piper Archer, N2885G and N4142Q | `archer/` |
| Piper Warrior II, N2159Q and N80968 | `warrior/` |
| Piper Arrow IV, N82821 | `arrow/` |
| Cirrus SR20, N168SR and N78RC | `sr20/` |

`limits.js` holds the V speeds, weights, balance limits and engine limits for every type, with handbook pages. Each aircraft's "V speeds and limits" tab and the side-by-side table on the home page are both drawn from it, so a number only has to be changed there.

The home page is `index.html`. The list of aircraft, with notes on adding one, is in `fleet.js`. There is no build step: the files here are the site.

For learning, not for flight. Use your own aircraft's handbook for limits and procedures.
