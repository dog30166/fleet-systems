# GPS trainer: facts and sources (December 28, 2026)

GUIDES (page numbers are printed ones)
- 400W series Pilot's Guide, 190-00356-00 Rev. K, January 2016: https://static.garmin.com/pumac/190-00356-00_K.pdf . Read in part. Pages 62 to 107 were partly read from copies of Rev. E and G on manual sites.
- 400W series Quick Reference, 190-00356-01 Rev. G, September 2012 ("quick" on the page): https://www.aerodynamicaviation.com/wp-content/uploads/2016/03/GNS430W-Quick-Guide.pdf
- 500W series Pilot's Guide, 190-00357-00 Rev. B and C, and Quick Reference 190-00357-01 Rev. F.
- Older GNS 430 guide, 190-00140-00 (the plain 430), and GNS 530 Quick Reference 190-00181-01 Rev. C.

FACTS
400W 2-4 keys and knobs; hold COM swap about 2 s for 121.500; hold CLR for the first page. 5-8 start-up: welcome and self-test, database (ENT), instrument panel test (ENT), satellite page. Test values (old guide 1-6): half left, TO, BRG 135, 10.0 nm, 4 min, DTK 149.5, 150 kt, glideslope half up. 9 the tuning cursor goes back to COM after 30 s. 10-12 page groups. 13, 30 430 first page fields: DIS DTK BRG GS TRK ETE. 14, 33-35 map: RNG, CLR levels -1 -2 -3, pointer; fields WPT DTK DIS GS. 16 direct-to. 18-19 nearest. 21-22 flight plans, 20 of up to 100 waypoints. 72-73 flight plan menu. 84 Activate Approach, Activate Vector-To-Final. 104 the needle switches to VLOC by itself within 1.2 nm of the final course, 2.0 to 15.0 nm from the final fix; closer than 2.0 it won't. 106 the ILS frequency goes in VLOC standby and the pilot swaps it; GPS green, VLOC white; terminal within 31 nm.
Needle full scale 2.0 en route, 1.0 terminal, 0.3 approach (30); from 2.0 nm before the final fix it tightens to an angle. Quick 15 insert, delete with CLR. Quick 17-19 vectors, SUSP, OBS, missed approach, holds, LPV LNAV MAPR TERM ENR.
Cancel direct-to: direct-to, MENU, "Cancel Direct-To NAV?" (old guide 4-5). Activate a leg by pressing direct-to twice on it (manual page 65).
500W 4 VNAV key. 30 first page: map in the middle, needle at the bottom; the guide lists its corner fields two ways, and the trainer uses DTK, DIS, GS, ETE. 189-191 VNAV: starts at 400 ft/min, messages start off, message a minute before.

DATA
- Frequencies, elevations, runways: airnav.com, FAA data effective December 24, 2026 (KDLL November 26, 2026). Madison approach is 120.1 east, 135.45 west.
- Positions: OurAirports, public domain. Fixes: opennav.com.
- Charts, valid December 24, 2026 to January 21, 2027 (aeronav.faa.gov/d-tpp/2613): KMSN ILS or LOC/DME 36 Amdt 2B (I-MSN 110.1, 005, TDZE 862, TCH 58, missed 2,700, hold DECAL), RNAV 36 Amdt 2E (LPV, hold AYECO at 3,000), KUNU RNAV 26 Amdt 1 (261, LNAV 1,320, hold PEBIY at 3,000). The fix roles were checked against the plates themselves on December 28, 2026. Distances from the positions: PACOV to CUKRA 6.0 (chart 13.6 and 7.6 DME), CUKRA to OZMIX 3.0 (7.6 and 4.6), OZMIX to ZIMIT 3.4, CORIR to DODGE 8.2 (chart 8.1). They fit. Fixes FELIL, ZIMIT and PARVE, and the other starting fixes, are left out.
- The ILS minimum used, 1,062, is 200 ft above the touchdown zone, the same as the RNAV chart's LPV number.
- Holds, read off the plates: DECAL 179 inbound, right turns, no length given (flown as one minute, 1.8 nm at 110 kt). AYECO 185 inbound, right turns, 4 nm. PEBIY 081 inbound, right turns, 5 nm. All three are entered nearly head-on, so the entry is a teardrop or a parallel, out for a minute.
- Plate pictures (`gps/plates/`): FAA charts, public domain. From https://aeronav.faa.gov/d-tpp/2613/ : 00245ILD36.PDF, 00245R36.PDF, 05452R26.PDF. To renew: 2613 is the chart cycle; look the names up in that cycle's xml_data/d-TPP_Metafile.xml, make each a 200 dpi gray webp, change the dates in `G.PLATES` in `data.js`, and recheck every number in `G.APR` against the new plates.

BIG RIGHT KNOB: turned all the way right it ends on NRST, and it doesn't carry on round to NAV. Garmin's guides don't say. Sources: https://www.flugplatzwangen.ch/wp-content/uploads/GARMIN-GNS-430-Basic-Guide.pdf and https://www.flyingmag.com/tricks-for-the-430/ , and a pilot reported the old wrap-around as wrong. The big left knob does loop at the ends of the radio band, 136 back to 118 on COM: a pilot confirmed it on December 28, 2026.

SIX PACK (`six.js`)
- FAA Pilot's Handbook of Aeronautical Knowledge, chapter 8: https://www.faa.gov/sites/faa.gov/files/10_phak_ch8.pdf . 8-4 and 8-7 altimeter and 29.92; 8-8 vertical speed takes 6 to 9 seconds to settle; 8-9 true airspeed is higher than indicated, more so with height; 8-17 standard rate is 3 degrees a second; 8-19 bank marks.
- The airplane holds 110 kt over the ground, or 90 or 140 if picked in Free play. Airspeed is that corrected for standard air. Bank is what 3 degrees a second needs at that speed, about 17 degrees. Nose angle is just the climb or descent angle, so a real airplane's nose would sit a little higher. Speed builds in a few seconds at takeoff, though the GPS shows 110 at once.
- No colored speed ranges: the airplane isn't one of the fleet's, so it has no limits to show. The dial faces are general, not matched to one aircraft.

SIMPLIFIED OR A GUESS: key spots and case size, colors, page looks, zoom steps, first letter K, one magnetic variation of 3 west (1 west on the Juneau approach, to match its chart), needle angle past the final fix, 110 kt and no wind.

WHO HAS WHAT: 530W N4142Q, N6878C. 430W N2885G, N82821, N168SR, N78RC. Plain 430 N2159Q, N3421E. N484ER has a 400W, which has no radios. N8262S has no GPS.
