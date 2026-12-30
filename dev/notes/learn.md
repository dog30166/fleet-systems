# PHAK topics: facts and sources (December 29, 2026)

The lessons were made much fuller on December 29, 2026, after the owner said they read like a summary. The whole chapter (5-1 to 5-51) was read and compared with them. Left out on purpose: vectored thrust, weight-shift and powered parachute controls (5-13), and the second way to work out a turn's radius (5-40).

SOURCES
- PHAK chapter 5, Aerodynamics of Flight: https://www.faa.gov/sites/faa.gov/files/07_phak_ch5_0.pdf, linked from the FAA's chapter 5 page that day. The page numbers are the printed ones.
- Airplane Flying Handbook (AFH) chapter 5: https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/airplane_handbook/06_afh_ch5.pdf
- 48 knots, flaps up, full weight, power off: 172S handbook 5-12, read from `limits.js`.

- Best glide 68 knots (172S handbook 3-3) and maneuvering speeds by weight (2-4) are read from `limits.js` too.
- Advisory Circular 90-23G, linked for more reading on wake turbulence.

CHAPTER 5'S OTHER NINE LESSONS (PHAK pages)
- Forces: 5-1 to 5-3 balance; 5-4, 5-5 lift grows with speed squared, density; 5-5 to 5-8 parasite and induced drag, least where they're equal; 5-23, 5-24 a 10 degree climb needs drag plus about 17% of weight, absolute ceiling; 5-24, 5-25 descents.
- Tips and ground effect: 5-7 to 5-9 vortices, strongest heavy, clean and slow; 5-9, 5-10 how to avoid them, 3 rotor diameters, 10 knots is about 1,000 ft a minute, 3 minutes; 5-10 near the ground they slide at 2 or 3 knots, 1 to 5 knots of crosswind can hold one; 5-11 induced drag down 1.4% at one span, 23.5% at a quarter, 47.6% at a tenth; 5-12 floating, lifting off too slow.
- Stability: 5-12, 5-13 axes; 5-14, 5-15 static and dynamic; 5-16, 5-17 pitch and the trim test; 5-18, 5-19 dihedral, high wing about 5 degrees, 10 degrees of sweep about 1; 5-19, 5-20 the fin, Dutch roll, spiral. Spiral recovery order: AFH 5-26, 5-27.
- Wing shapes: 5-20 to 5-22, figure 5-33 for where each stalls first; 5-25 twist.
- Turns: 5-22 to 5-24 lift turns it, slips and skids; 5-38 to 5-41 rate = 1,091 x tan(bank) / TAS and radius = TAS squared / (11.26 x tan(bank)). The PHAK prints 8,861 ft for 240 knots at 30 degrees; the page works out 8,860. AFH 5-20, 5-22 skids and spins.
- Propeller: 5-28 to 5-30 twist, slip, 50 to 87%, best angle 1 to 4 degrees; 5-30 to 5-33 the four left-turning effects. PHAK figure 5-46 gives 129, 259 and 389 knots at 20, 40 and 60 inches; that only works out at 2,500 rpm if those are measured across the whole circle, so the page works out its own speeds from the distance to the middle.
- Loads: 5-33, 5-34 limits by category, 50% margin; 5-35 what Va does and doesn't cover; 5-37, 5-38 rough air, the Vg diagram (figure 5-55, in mph: stalls at 64, 4.4 G, caution from about 180, red line 225; the negative curve is read off the figure).
- Weight: 5-40 to 5-44; 100 lb over is 380 lb at 3.8 G.
- High speed: 5-44 to 5-49; figure 5-64 for Mach 0.50, 0.72 and 0.77; figure 5-68, Mach 0.85 feels like 0.70. Speed of sound 661 knots at sea level, 574 at FL380 (5-46).

HOW A WING MAKES LIFT (added December 29, 2026, when the owner said it was missing)
- From PHAK chapter 4: 4-5, 4-6 Newton's laws, Bernoulli, venturi; 4-6, 4-7 airfoil parts, camber, scooped-out airfoils and flaps; 4-7, 4-8 low pressure above, high pressure below, stagnation point, no fixed split between top and bottom; 4-8 center of pressure moves forward at high angles; 4-8, 4-9 symmetrical airfoils, paper airplane, flow turning, hand out of a car window; 4-9 tip vortex, winglets.
- That the top air gets to the back first: NASA's Beginner's Guide to Aeronautics (wrong1.html), the guide the PHAK names on 4-9. The picture works it out too.
- Worked numbers: 100 to 200 knots at sea level drops the pressure 102 lb per sq ft (Bernoulli, 33.9 x (4 - 1)); normal pressure is 2,116. 2,550 lb over 174 sq ft is 14.7 lb per sq ft (172S handbook 2-7, 1-2).
- The air is a smooth, frictionless flow around a stretched circle (Joukowski), three shapes: curved, even, flat. No stall, so the sliders stop at 12 degrees.
- Interference drag has its own page (5-6). Its corner, fairing and tanks are drawn by eye. Form drag and skin friction are 5-5 to 5-7.
- The four flights over the runway (`A.FLOAT` in `modes3.js`) are made up. The induced drag number on that page is the PHAK's (5-11) at the wing's height: the wing is 6.8 ft above the wheels, and the band is 36 ft, one wingspan.

PAGES ADDED WHEN THE LESSONS WERE MADE FULLER
- Forces: 5-3 angle at three speeds (12, 6, 3 degrees, figure 5-3); 5-4, 5-5 lift and drag equations, density, wing area, L/D (its example wing: best at 6, drag climbs from 14, lift peaks at 20); 5-6, 5-7 form, interference, skin friction; 5-7, 5-8 downwash; 5-8 CG and center of pressure. From other chapters: indicated and true airspeed (8), reversed command, range, and L/D not changing with weight (11).
- Ground effect: 5-11, 5-12 what changes going in and coming out. Quartering tailwind: AC 90-23G.
- Stalls: 5-25 root first, twist, stall strips, why the nose drops, aft CG; 5-26 ice, 0.8 mm costs 25% of lift; 5-26 to 5-28 angle of attack indicators. AFH 5-20 be reluctant to pass 30 degrees of bank base to final. AFH 5-22 a spin needs a stall and yaw.
- Stability: 5-13, 5-14 moments, 20% MAC; 5-15 maneuverability, controllability; 5-16, 5-17 power and thrust line; 5-18, 5-19 four things for roll; 5-19 the heading isn't restored.
- Turns: 5-23 standard rate. The PHAK says a 44 degree bank leaves "about 79 percent" of the lift pointing up; cos 44 is 72%, so the page says 72. 5-39 49 degrees at 240 knots. 5-41 canyon. The PHAK says "about 4,000 feet" for the 120 knot airplane; twice its own radius is 4,430, so the page uses that.
- Propeller: 5-29 "74-48", 80%, 2 to 4 degrees (5-30 says 1 to 4); 5-30 constant speed, manifold pressure first when reducing.
- Loads: 5-34 categories; 5-35 stall speed and load; 5-36, 5-37 loads in stalls, spins, chandelles. The PHAK's 5-36 says 112 knots is 4 G for a 60 knot stall; it works out to 3.5, so it isn't quoted.
- Weight: 5-42 structure and baggage; 5-43 one or two inches; 5-44 front limit. The loading page uses N484ER's empty weight from `limits.js`.
- High speed: 5-44 to 5-51. The Mach page works out from 152 and 306 knots calibrated and Mach 0.82 in the standard atmosphere, and gives the PHAK's 0.23, 0.50 and 31,000 ft.

THE REST OF CHAPTER 4 (added December 29, 2026: lessons `air` and `dens`)
- Source: PHAK chapter 4, Principles of Flight, 4-1 to 4-5, from the FAA's chapter page. Chapter 11 (11-2 to 11-5, 11-16) and chapter 8 (8-5) fill in the methods.
- 4-1 the mix (78, 21, 1); most oxygen is below 35,000 ft. 4-2 fluids, viscosity, the ramps with water, oil and grease, rough and smooth, boundary layer. 4-3 pressure, 14.70 psi, 1,013.2 mb, half at 18,000 ft, 29.92 in, 15C, lapse rates 2C and 1 in per 1,000 ft. 4-4 pressure altitude, density altitude, what thin air costs. 4-5 pressure, temperature and humidity.
- 8-5: 1 inch is about 1,000 ft, and "from high to low, look out below".
- Left out on purpose: the PHAK says heavier gases like oxygen settle low. They don't: air is well mixed up to about 80 km, so the page says the mix stays the same. Oxygen thins out with height only because all the air does.
- Humidity check: the PHAK's example (4-5; 22.22 in, 80F, dew point 75F) gives 11,564 ft and almost 500 ft less when dry. Our formula (Magnus for vapor, then the standard atmosphere) gives about 11,550 and 11,080.
- 120 ft per degree C isn't in the PHAK. From the standard atmosphere it runs from 111 to 128 ft over the page's range, and the page says so. The page's 5,000 ft, 30C example is 7,800 ft by the formula and 8,000 by the rule.
- Pressure altitude uses 145,442 x (1 - (setting / 29.92)^0.190263), which matches figure 11-3 within a foot or two (28.0 is 1,824; 31.0 is -983).
- Takeoff distances: `PLANCALC.dist` with the 172S table (handbook 5-14, 2,550 lb, short field, flaps 10). 0 to 40C and up to 8,000 ft, so the sliders stop there.
- The box, the ramps, the dots and the hills are drawn by eye. The green water dots are shown five times too many, and the picture's caption says there are far fewer.

STALLS AND ANGLE OF ATTACK
PHAK 5-2 what the angle is. 5-3 angle at different speeds, and slowing to the critical angle. 5-4, 5-5 lift curve (its example wing peaks at 20 degrees). 5-25 a stall is passing the critical angle, at any attitude or speed; lift drops but doesn't stop; critical angle about 16 to 20 degrees, the same whatever the speed, weight, load or density altitude; low speed, high speed and turning stalls; pulling out of a dive at 100 knots. 5-26 level turns, the nose dropping and the wing flying again, frost and ice. 5-27 the angle is the same for a given configuration (flaps change it). 5-34 60 degrees of bank is 2 G; stall speed grows with the square root of the load; normal category limit 3.8 G. 5-35 an airplane that stalls at 50 knots stalls at 100 with 4 G.
AFH 5-15, 5-16 recovery order: autopilot off, nose down, wings level, power as needed, back to the path. Power doesn't end a stall.

SIMPLIFIED, AND THE PAGE SAYS SO
- Critical angle 17 degrees: picked inside the PHAK's range and close to where the guides' own stall pages let go. Not a 172S handbook number.
- The lift curve's shape, how the airflow breaks away, how fast it sinks, and the angles on the recovery page are made up to show the idea.
- Speeds other than 48 are worked out: speed = 48 x square root of (load / share of lift). Done in indicated knots, so approximate.
- The dive page freezes the moment of the pull. The path hasn't changed yet.
- Drag curve: half (speed / 68) squared plus half (68 / speed) squared, so it's lowest at best glide. That's the usual textbook shape, not a 172S chart. In the climb page, drag is 11% of weight, about right for best glide.
- Air density is the standard atmosphere. The PHAK says 18,000 ft has half the density of sea level; the standard figure is nearer 57%, so the slider stops at 14,000 and the page doesn't quote it.
- Ground effect between the PHAK's three points is joined with a smooth line. The 172S wing is about a fifth of its span up with the wheels on the ground, measured on the site's own model.
- Wake page: starts 100 ft apart and 150 ft up, sinks 500 ft a minute, stops at 25 ft, then slides at 3 knots.
- Ice page: the 25% is the PHAK's. The smaller critical angle (12.5) is made up.
- L/D page: worked out from the drag curve above, so its best angle (about 6 degrees) comes from best glide speed. The drop past 13 degrees is made up.
- The lever (300 lb at 4 ft), the angle of attack gauge, how power moves the nose, the boundary layer, the deep stall angles and the example jet are made up to show the idea.
- Made up to show the idea: arrow lengths, the size of every roll, swing and nudge, where the balance point turns unstable, how a stall spreads, the example propeller blade (38 inches, 2,500 rpm, shaped for 110 knots), and the shock wave picture.

CHAPTER 12, WEATHER THEORY (added December 29, 2026: lessons `sky`, `wind`, `rise`, `fog`, `fronts`, `storms`)
- Source: PHAK chapter 12, 12-1 to 12-26, from the FAA's chapter page. Each page's `ref` has the PHAK page and says what is ours. The AIM (effective December 24, 2026) fills in microbursts (7-1-24), thunderstorms (7-1-26, 7-1-27), icing (7-1-20), flying in mountains (7-6-7) and the four flight categories (7-1).
- The PHAK gives a cold front's speed as 25 to 30 mph in one place and 20 to 35 in another (both 12-20). The page uses the first and mentions the second.
- Worked numbers: cloud base (85 - 71) / 4.4 = 3,180 ft, the PHAK's example (12-14). Water vapor per cubic meter is from the Magnus formula and matches the PHAK's three numbers.
- Made up to show the idea: shapes and sizes of clouds, fronts, storms and swirls, the altimeter trace in a storm, the example trips and runways. The two front trips (Pittsburgh to St. Louis) are the PHAK's.
- The microburst's wind is the AIM's typical 45 knots each way, and its falling air is the PHAK's most, 6,000 ft a minute.

CHAPTER 15, AIRSPACE (added December 29, 2026: lessons `classes`, `rules`, `special`, `other`)
- Source: PHAK chapter 15, 15-1 to 15-11, checked against the AIM effective December 24, 2026, sections 3-1 to 3-5, 4-1-20, 4-3-13, 4-4-6, 5-6 and 7-5-6. Where they differ, the lessons follow the AIM.
- Weather minimums: PHAK 15-8 and AIM table 3-1-1 match. Left out: 91.155(b), close to a runway at night in class G.
- Speed limits: 14 CFR 91.117 (not in the PHAK chapter). Students' weather limits: 14 CFR 61.89.
- Washington: 14 CFR 93.335 for the SFRA and FRZ, 91.161 for the training within 60 NM. The FRZ's real shape isn't a plain circle.
- Not in the PHAK or the AIM pages used: the stadium restriction (3 NM, 3,000 ft above the ground, an hour before and after, 30,000 seats; FAA handout Sports_TFR-UAS and FDC NOTAM 7/4319) and the usual size of the President's (10 and 30 NM, to 17,999 ft; an FAA Safety Team handout and the NBAA's TFR page). Both can change.
- Out of date in the PHAK, so not repeated: ADS-B Out as something still to come (required since January 1, 2020), drone rules "by summer 2016" (now 14 CFR part 107), local airport advisory (now only in Alaska), and its older address for the TFR website.
- The airspace model is made up: class B at -30 NM, C at 8, D at 27 and a small airport at 41, all at sea level. Heights are stretched near the ground. The slice, the yellow and the orange all come from `A.CLS`, `A.XPDR` and `A.FAST` in `space.js`, so a rule changed there changes the picture and the words together.
- P-40, R-4401, W-237, A-211 and Camden Ridge are real names from the PHAK. The shapes drawn for them are not the real ones.
