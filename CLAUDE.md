# Fleet systems: read this first

3D guides to how a flight school's training aircraft work, for students. Twenty-seven aircraft, ten guides, one home page. This work began in a long Claude chat and moved here on December 24, 2026. The person you are working with is a pilot, not a programmer: explain things in plain words, do the work yourself, and don't hand them commands to run.

## Where it is published
1. **This GitHub project**, `dog30166/fleet-systems`, branch `main`. The files here are the site and are the master copy. Only `limits.js` is built from other files.
2. **The artifact "Fleet systems"** on claude.ai, which is public: https://claude.ai/code/artifact/9c9aa641-64dc-4132-bd32-b3f8054b01bd. It holds the same files at the same paths, without `dev/`, `README.md`, `CLAUDE.md` and `.nojekyll`. Update that same artifact, never make a second one. It has many files, so publish only the ones that changed and leave the rest alone. If your tools can't update a many-file artifact, say so and leave it as it is: never replace it with a single page.
3. **GitHub Pages** (https://dog30166.github.io/fleet-systems/) was not switched on as of December 24, 2026. The owner has to do it: Settings, Pages, Deploy from a branch, `main`, `/ (root)`.

**Every change visitors can see gets a line in `version.js`**: add one at the top of its list with the date and what changed, in plain words. That one line updates the version number and date at the bottom of the home page and every guide. The person uses it to tell that an update has gone live, so put it in the same commit as the change, and publish `version.js` to the artifact along with it.

After a change, commit to `main` if the person agrees to that, then update the artifact so the two stay the same.

## What the person wants
- **No videos.** They were removed on December 24, 2026 to save space. Don't add video files or a player.
- Clean, uncluttered pages. Plain short sentences a student can follow.
- Parts in the right place, on the right side, matching photos of the real aircraft.
- Each aircraft matched to its own tail number: paint, panel, radios, weights.
- Aircraft of one type share one guide and one home page card, with a dropdown to pick the tail number.
- The zoom in `lib/zoom.js` is the standard for every 3D airplane guide, old or new, public or private: smooth, and toward the mouse. The owner asked for this on December 31, 2026.
- An altitude control that stops at the service ceiling (the SR20 guide has one only for N924JT), search, step-by-step tours, and a V speeds and limits tab.

## Rules
- Every number needs a source, normally the pilot's handbook with its page. Never guess a limit. If something isn't confirmed, say so on the page and tell the person.
- It is for learning, not for flight. Keep that notice.
- Don't name or describe owners, instructors or people who signed paperwork. This project is public.
- Don't draw brand logos. The one exception is Wisconsin Aviation's own logo on the home page (`img/wisconsin-aviation.webp`): the owner said on December 28, 2026 that the school gave permission. Keep it unchanged and on white. The home page colors come from it, dark blue #005595 and sky blue #01a6e6. Don't copy handbook text; put it in your own words.
- Don't touch the person's separate private SR20 artifact.

## Layout
- `index.html`: home page. `fleet.js`: list of aircraft, with notes on adding one. `img/`: home page pictures, 1280 x 542 webp, see-through background.
- `version.js`: the version number, date and list of recent changes at the bottom of every page. The version number is the number of lines in its list.
- `limits.js`: every speed, weight and limit, for the V speeds tab and the home page table. **Built file.** Edit `dev/limits/data.js` (numbers) or `dev/limits/page.js` (how it draws), then run `bash dev/limits/build.sh`.
  - It also holds the **Weight and balance** and **Performance** tabs, which every aircraft has except N924JT (no weight sheet yet). Their numbers are in `dev/limits/plan-data.js`, one entry per type, and `dev/limits/plan.js` does the math and draws them. Read `dev/notes/plan.md` before changing either: it says which handbook each type's numbers came from, how the charts were read, and what looked wrong in the handbooks. An aircraft gets the tabs when its row in `data.js` has `wb:{w,arm}` from its own weight sheet and its type is in `plan-data.js`. For a new type, also copy the three places that mention `plan` from `c172s/js/search.js` to its guide's `search.js`, and add the handbook's worked examples to `dev/test/plan.js`. After any change, run `node dev/test/plan.js`.
- One folder per type: `seneca c172s c172n c152 archer warrior arrow dakota sr20 sr22`. In each `js/`:
  - `kit.js` drawing helpers (same file everywhere except the Seneca), `home.js` link back to the home page (same file everywhere)
  - `plane.js` body and paint, `frame.js` structure, `panel.js` instrument panel (`cockpit.js` in the SR20)
  - `conv.js` (Seneca only): the pictures for the pages that pretend it's a conventional twin (P-factor, accelerated and spiraling slipstream, torque). `S.conv` turns both propellers clockwise, on those pages only. Directions come from FAA handbooks and training notes; the sizes and the extra rudder (1.2 in `app.js`) are made up, and the pages say so.
  - SR20 only: `pick.js` chooses which files load. N924JT is a G6 with its own full set in `js/g6/`; the other two use the files in `js/`.
  - `engine.js`, `lever.js` (propeller or throttle parts), `fuelelec.js`, `instruments.js`, and `gear.js`, `heat.js`, `ice.js` where fitted
  - `efis.js`, `efisunit.js` glass screens, the same in the Archer, Dakota and SR22
  - `data.js` every page's words and numbers, `guide.js` tabs and chapters, `tour.js` tours, `search.js`, `yours.js` what differs per tail number
  - `third.js`, `fourth.js`, `fifth.js` (Archer only): words, numbers and pages for N8262S, N2380M and N229DM, in that order. Each one builds on the ones before it.
  - `arrow2.js` (Arrow only): every word, number and handbook page that differs for N300KR, an Arrow II. `data.js`, `tour.js` and `guide.js` are written for N82821, an Arrow IV, and this swaps them out. The two have different wings and tails, so `A.II` picks the shape in the drawing files, and changing tail number reloads the page.
  - `app.js` the page itself: camera, controls and flight simulation
- `gps/`: the GPS trainer, a working GNS 430W and 530W. It opens from the home page like an aircraft (`#gns530`, `#gns430`; the `GPS` and `UNITS` lines in `index.html`), but it isn't in `fleet.js` or `limits.js`. In its `js/`: `data.js` airports, beacons and approaches, `nav.js` math and the small airplane, `unit.js` what every key does, `screen.js` draws the screen, `six.js` the six round flight instruments, `box.js` the 3D case, `lessons.js` lessons, free play challenges and page descriptions, `app.js` the page. Facts and sources are in `dev/notes/gps.md`. After changing `nav.js`, `unit.js` or `lessons.js`, run `python3 dev/test/gps.py`, which plays every lesson and challenge on both units. Its frequencies and approaches go out of date: the ones there are from December 24, 2026. `plates/` holds the FAA's plates for the three approaches, good until January 21, 2027. To renew them, follow `dev/notes/gps.md`.
- 3D uses three.js r147, kept in `lib/three/` with its MIT license (`LICENSE.txt`) and shared by all ten guides and the GPS trainer. The files are unchanged copies from the npm package `three@0.147.0`; don't edit them, and keep the license with them. Units are feet; nose toward -z, up is +y. Check a guide's `plane.js` before placing parts.
- `lib/zoom.js`: zooming with the mouse wheel or trackpad, shared by all ten guides and the private ones. It zooms toward the spot under the mouse. Each `app.js` starts it with `A.zoomer` and runs `zoom(dt)` every frame.
- `private/`: the private section, opened by a password. Everything in it is encrypted, because this project is public. **Never put its password or its unlocked files in this project.** `locked.js` and `f-*.js` are built files: follow `dev/private/README.md` to change what's inside, and run `python3 dev/test/private.py <password file>` after.
- `dev/notes/`: facts gathered per aircraft, with handbook page numbers. Read the one for your type before changing it. The Seneca, 172S and the first two Archers have none, so their facts are in their `data.js` and in `dev/limits/data.js`.
- `dev/old-scripts/`: the one-time scripts that made each guide out of an earlier one. **For reference only. Don't run them:** their folder paths are gone, and they would put back old code. Edit the site's files directly.

## Checking your work
- `python3 dev/test/check.py` opens all twenty-seven aircraft and clicks every tab; add tail numbers in lower case to check only some. `python3 dev/test/picture.py N708ES out.png` saves a picture of one. Both need Playwright with Chromium. They work without internet and use the site's own three.js. `mini3.js` is an older stand-in for three.js that the checks no longer use.
- `python3 dev/test/pause.py` checks the Pause button (`playb` in every guide's `app.js`, and `sr20/js/g6/app.js`): it stops everything, works on tours and with the P key, and fits a phone. Run it after changing the strip of numbers under the 3D picture.
- `python3 dev/test/zoom.py` checks that zooming stays on the spot under the mouse and that zooming out brings the whole view back. Run it after changing `lib/zoom.js` or a guide's camera.
- Look at a picture after any 3D change. Also check phone width (390) for anything that changes the layout.
- In the engine, the connecting rods swing between the crankshaft's two cheeks. Nothing may cross that gap, and the cheeks stay inside 0.145 of each cylinder's center so the camshaft bumps pass beside them. The same lines are in every `engine.js`.

## Adding an aircraft
1. **Same type as a finished one** (for example a second SR22): add its entry to that guide's `yours.js`, its paint in `plane.js`, its panel differences in `panel.js`, and its row in `dev/limits/data.js`. Follow how the existing tail numbers do it: the switch key is used in `app.js` too.
2. **New type:** copy the closest guide's folder and change it part by part. Get the type's handbook first, and note facts and pages in `dev/notes/`.
3. Add a picture to `img/` and a key and color to its row in `fleet.js`. Update the table and count in `README.md`, and the list in `index.html`'s search text.
4. Make sure the guide has the standard zoom: `index.html` loads `../lib/zoom.js` right after `kit.js`, and `app.js` has the `A.zoomer` and `zoom(dt)` lines. Add one of its tail numbers to the list in `dev/test/zoom.py` and run it.
5. Run the check, look at pictures, publish.

Aircraft not built yet are the rows in `fleet.js` with no key.

## Still to confirm with the real aircraft
- **N484ER:** whether a weight sheet newer than November 17, 2020 exists. The Weight and balance tab opens with that sheet's 1,677.17 lb at 39.91 in, and a student can type in newer numbers.
- **N8262S:** the school says 1981, the registry 1980 (the site uses 1981). The panel photo was small, so check the dials at the left edge and the switch order.
- **N2380M:** whether a weight sheet newer than August 26, 2016 exists; the parts of the panel the left control wheel hides in the photo (key switch, S-TEC 50 autopilot box, a small dial at the far left, a round unit with a screen beside the tachometer, the left ends of both gauge strips); the seats' color was taken from the back seats; paint on the right side and under the tail. The school lists KX 155A radios, but their faces say KX 155.
- **N229DM:** whether a weight sheet newer than May 10, 2019 exists; whether the AutoFlite II autopilot and electric trim in its panel still work (the school's list leaves them out, and the owner wasn't sure on December 28, 2026); whether the small switch right of the GPS is the avionics master; what the dial right of the carburetor heat lever is (drawn as exhaust temperature, from the handbook's drawing); the tachometer's colors (hard to read in the photo, drawn from the handbook); which radio the round course dial shows; compass shape; paint on the left side. The owner confirmed on December 28, 2026 that the paint and the bare wheels are current. The registry says it was built in December 1977; the site uses the school's 1978.
- **N2853Z:** what the red light, the lower round dial and the white knob on the left are; switch order; muffler layout. Cruise and climb numbers are read off handbook charts.
- **N708ES:** order of the warning lights and switches (only OIL was readable); whether the round backup screen has its own battery; which bus feeds each new screen; where the ice fluid tank, pump and lines sit.
- **N80968:** a placard calls for a different handbook at 2,440 lb, but the school's weight sheet uses 2,325.
- **N8323A:** whether a weight sheet newer than February 24, 2009 exists; which unit sends ADS-B Out; how the gold and red bands run over the top of the wings; the breakers the right control wheel hides; the top of the XM / AUX switch's label; paint on the right side and underneath. Its words and numbers are in `warrior/js/third.js`.
- **N2159Q:** the standby vacuum type is worked out from its label.
- **N300KR:** whether the empty weight on its 2019 sheet already includes the engine oil, 15 lb (the Weight and balance tab has a line for it, set to 0); what the label under the gear lever that ends in REMOVED says (it may be the backup gear extender); whether a weight sheet newer than May 3, 2019 exists; whether the DME and radar altimeter on the school's list are still fitted and where; which air conditioning parts are still aboard; where the battery, gear pump and tail light sit; whether it has an alternate static valve or outside power plug; which Hartzell propeller; seat color; the parts of the panel the control wheels hide in the photo (third switch, cabin heat levers).
- **N82821:** whether the backup gear extender is active or disabled. Its serial number comes under handbook VB-1130, but the pages used are from VB-930 (1979 Arrows), because no copy of VB-1130 has been found. The owner agreed on December 24, 2026 to use VB-930 for now. Recheck the guide when one is, including the tachometer colors.
- **N3421E:** whether a weight sheet newer than February 17, 2021 exists; the parts of the panel the control wheels hide in the photo (primer, master, ignition, avionics switch, ammeter, low voltage light, flap switch, cabin heat); whether the propeller is the original kind; whether it has a full-flow oil filter or an outside power plug; which unit sends ADS-B Out; whether it still flies without wheel fairings.
- **N9002E:** whether its Horton STOL kit's supplement changes any speeds, flaps or weights (the site uses standard 172N numbers with a warning); which O-320 version (the owner confirmed an O-320 and 40 gallons on December 28, 2026); whether a weight sheet newer than May 22, 2019 exists and whether the camera is fitted; propeller; oil filter; whether the wing has the kit's stall fences and where; whether the round dial behind the left control wheel is a clock; whether an autopilot is fitted (a breaker names one); seat color.
- **N924JT:** its weight sheet (once it's here, its Weight and balance and Performance tabs can be built); which side the muffler is on (the handbook says both); whether unused fuel returns to the tanks; circuit breaker order; which bus runs the outside lights; whether the MD302 backup has its battery; the fuel flow placard's sea level and 4,000 ft lines; where the starter, air filter, oil cooler and air conditioning parts sit; paint on the right side and underneath; whether its own handbook is newer than January 2020.
- **N78RC:** its own SR20 handbook, 11934-002, is still to come from the owner. The numbers were checked against 11934-003, which is N168SR's. Check the guide against 11934-002 when it arrives.
- **N6146Q, N91HL, N94429, N95787:** the fastest speed with windows open. The site uses 143 knots from an earlier 1978 handbook; one dated July 1, 1978 says 149 (page 2-3). Check each aircraft's own handbook.
- **N49288:** where the transponder is, and whether the Collins nav radio, Collins DCE-400 and ADF on the school's list are still fitted (the July 2024 photo shows only a GNC 255A); the switch order, oil gauges and engine controls, which the control wheel hides in the photo; what the red light under the ammeter says (drawn as HIGH VOLTAGE); what the ridged round cover is; seat color; paint on the left side; whether a weight sheet newer than June 4, 2019 exists.
- **All seven 152s:** whether each has the rudder stop kit or the no-spins placard that FAA order AD 2009-10-09 calls for. Only N65561's placard has been seen; the other pages say to check the panel.
- **N65561:** whether a weight sheet newer than November 2, 2015 exists; whether it still has the no-spins placard and its main wheel fairings (photos from 2020 and 2019); which uAvionix ADS-B unit it has; what the belly drain drains (taken to be fuel); switch order and oil gauges, which the control wheel hides; seat color; paint on the right side.
- **N94429:** whether a weight sheet newer than July 2, 2019 exists; whether it has a KX 155 (2022 photo) or the RT-385A on the school's list; what the white one-knob plate on the map box is (taken to be the intercom); seat color; paint on the right side; whether the paint is still as in the photo from 2017 or earlier.
- **N95787:** the engine version, and which radios are fitted now. The school page and the weight sheet disagree.

- **N2853Z, cruise at 75% power:** the altitude that goes with 138 knots and its 75% range (handbook VB-910, 5-22 and 5-23): the range on the site is worked out from fuel burn.
- **Weight and balance, Performance:** N6146Q's sheet puts two 170 lb people up front slightly too far forward, so recheck its sheet. N95787's engine may differ from its handbook's. The Warriors' charts come from VB-1180, a later book than theirs, and N78RC's from 11934-003, not its own 11934-002. Chart readings are by eye, within a few percent.
- **GPS trainer:** the key spots, colors and page looks were done by eye from the guides. Compare with photos of N4142Q's 530W and N2885G's 430W. Also check which letter the real unit starts on when you spell a name (the trainer uses K), and the order of the 530W's NAV pages.

Comments from visitors go to a Tally form linked from the pages.
