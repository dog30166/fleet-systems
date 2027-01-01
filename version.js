// The version line at the bottom of the home page and every guide. This is the only place to change it.
// For each update to the site, add one line at the TOP of the list: the date, then what changed, in plain words a student can follow.
// The version number is the number of lines, so never delete an old line. The date shown is the top line's.
{
const UPDATES=[
 ['January 1, 2027','Added twenty-three lessons from the FAA’s Pilot’s Handbook (PHAK). Chapter 4 covers the air, density altitude and how a wing makes lift. Chapter 5 covers how airplanes fly, from the four forces and stalls to weight and balance and high-speed flight. Chapter 12 covers the weather: wind, clouds, fog, fronts and thunderstorms. Chapter 15 covers airspace, with a 3D model of all six classes, the rules, and special areas. There are 160 pages with pictures you can move, a quiz for each lesson, what to read next, and links to each aircraft’s own pages. Open them from the top of the home page.'],
 ['January 1, 2027','Added more to the private section.'],
 ['January 1, 2027','Improved something in the private section.'],
 ['January 1, 2027','Added something new to the private section.'],
 ['December 31, 2026','Improved something in the private section.'],
 ['December 31, 2026','Added something new to the private section.'],
 ['December 31, 2026','Zooming in the 3D picture is smoother, and it now goes toward whatever your mouse is on.'],
 ['December 31, 2026','Added more detail to the private section.'],
 ['December 31, 2026','Gave the private section a new look.'],
 ['December 31, 2026','Updated the private section again.'],
 ['December 31, 2026','Updated the private section.'],
 ['December 30, 2026','Updated the private section again.'],
 ['December 30, 2026','Updated the private section.'],
 ['December 30, 2026','Added a private section that needs a password. The link is at the bottom of the home page.'],
 ['December 29, 2026','Added the last two Cessna 152s, N65561 and N94429. They share a guide with the other five, and each has its own paint, panel, radios and weights. N65561’s panel has a placard that doesn’t allow spins, and the 152 pages now explain why.'],
 ['December 29, 2026','The Seneca guide now shows what would change if it were a conventional twin, with both propellers turning the same way. New pages and a tour explain P-factor, accelerated slipstream, spiraling slipstream and torque. Find them in the One engine tab.'],
 ['December 28, 2026','Every guide now has a Pause button at the bottom left of the 3D picture, on tours too. On a keyboard, press P to pause or play.'],
 ['December 28, 2026','Added Weight and balance and Performance tabs to every aircraft except the SR20 N924JT, whose weight sheet isn’t available yet. Each one opens with that aircraft’s own empty weight and uses the numbers from its type’s handbook, with the page.'],
 ['December 28, 2026','Added Weight and balance and Performance tabs to N484ER. Load people, bags and fuel and see if it balances, then see its takeoff, landing, climb, cruise and trip fuel for the day. The other aircraft don’t have these yet.'],
 ['December 28, 2026','Added the Archer N229DM. It shares a guide with the other four Archers, and has its own paint, panel, radios and weights. Its heading comes from an electric screen, the Garmin G5 HSI, with a page on how that works.'],
 ['December 28, 2026','Added the Warrior N8323A. It shares a guide with the other two Warriors, and has its own paint, wheel fairings, panel, radios and weights.'],
 ['December 28, 2026','Fixed the crankshaft in every guide. The connecting rods used to pass through its bolts and the engine case, and the camshaft bumps touched it. Now everything turns freely.'],
 ['December 28, 2026','Added the Cirrus SR20 N924JT, a 2022 G6. It shares the SR20 guide, and has its own engine, electrical system, screens, paint and handbook pages. Its weights aren’t available yet.'],
 ['December 28, 2026','The Engine page in every guide now opens on the whole engine. Tap “Build it layer by layer” to start from the crankshaft.'],
 ['December 28, 2026','The home page now has Wisconsin Aviation’s logo and colors.'],
 ['December 28, 2026','Added the Cessna 152 N49288. It shares a guide with the other four 152s, and has its own paint, panel, radio and weights. Also fixed the big 152 on N49439’s right side, which was partly hidden.'],
 ['December 28, 2026','N9002E now shows its Horton STOL kit: a drooped front edge on the wing and drooped wingtips. Its Wing page explains what they do.'],
 ['December 28, 2026','Added the Arrow N300KR, a 1976 Arrow II. It shares a guide with N82821, and has its own shape, paint, panel, radios, weights and handbook pages. Its speeds are in miles an hour, like its own dial, with knots beside them.'],
 ['December 28, 2026','Added the Archer N2380M. It shares a guide with the other three Archers, and has its own paint, panel, radios, weights and handbook pages.'],
 ['December 28, 2026','Added the Cessna 172N N9002E. It shares a guide with N3421E, with a switch between them, and has its own paint, panel, radios and weights.'],
 ['December 28, 2026','Cruise speed, range and fuel burn are now at 75% power instead of about 65%, on the home page and in the guides. The Archer II now uses its own handbook instead of the Archer III’s. Speeds for N4142Q, N484ER, N3421E and the 152s now allow for having no wheel fairings.'],
 ['December 28, 2026','Fixed the big right knob on the GPS trainer. It now stops at NAV all the way left and at NRST all the way right, as on the real unit.'],
 ['December 28, 2026','Added Free play to the GPS trainer. Start at any of 12 airports, pick a speed, press anything, or try nine challenges.'],
 ['December 28, 2026','The GPS trainer now draws the hold after a missed approach and flies it. The FAA approach plate shows beside each approach, and tapping it makes it bigger.'],
 ['December 28, 2026','Added the six pack to the GPS trainer: six round flight instruments that move with the practice airplane. Tap one to read what it tells you.'],
 ['December 28, 2026','Added a GPS trainer: a working GNS 430W and GNS 530W to practice on, with 12 step-by-step lessons.'],
 ['December 24, 2026','Fixed the Seneca handbook page listed for the emergency gear knob’s 84 knot limit. It’s page 7-7.'],
 ['December 24, 2026','Fixed the Arrow N82821’s fuel amounts: 25 gallons a side at the tab, and about 2½ a side you can’t use. Added its engine speed limit: 2,700 rpm for 5 minutes, then 2,650. Its pages come from an earlier handbook, and the guide now says so.'],
 ['December 24, 2026','Fixed the colors and red line on the Dakota N2853Z’s backup airspeed dial. Its two magnetos are now shown in one body.'],
 ['December 24, 2026','Fixed the Warriors’ range. It now matches the speed and fuel burn beside it.'],
 ['December 24, 2026','Fixed the airspeed dial colors in the words of the Cessna 152 guide. The dial itself was right.'],
 ['December 24, 2026','Added the Cessna 172N N3421E, with its own guide, home page card, and V speeds and limits.'],
 ['December 24, 2026','The “not for flight” warning is now at the top of every page. Doubts about N8076H’s empty weight and three Cessna 152s’ numbers are shown beside those numbers.'],
 ['December 24, 2026','Added this version number, date and list of changes to the bottom of the home page and every guide.'],
 ['December 24, 2026','The 3D views no longer depend on an outside website to load.'],
 ['December 24, 2026','The home page graph compares cruise speeds.'],
 ['December 24, 2026','Added the Archer N8262S, the Dakota N2853Z and the SR22 N708ES. Took out the videos.'],
 ['December 24, 2026','Added the Warriors N2159Q and N80968 and the Arrow N82821.'],
 ['December 23, 2026','Added four Cessna 152s: N49439, N6146Q, N91HL and N95787. Aircraft of one type now share a home page card.'],
 ['December 23, 2026','New home page, with range, speed and fuel for each aircraft.'],
 ['December 23, 2026','Added the SR20 N78RC.'],
 ['December 23, 2026','Added a V speeds and limits tab to every aircraft, and a side-by-side table.'],
 ['December 23, 2026','Added the Archers N2885G and N4142Q.'],
 ['December 23, 2026','First version, with the Senecas N8076H and N6878C, the Cessna 172S N484ER and the SR20 N168SR.'],
];
const SHOWN=10,el=(t,p,a={})=>{const e=Object.assign(document.createElement(t),a);p.append(e);return e};
const at=document.getElementById('ft')||document.getElementById('side');     // the home page's footer, or a guide's text column
el('style',document.head,{textContent:`#ver{flex-basis:100%;margin:0;font-size:15px;color:var(--soft)}#ver summary{display:flex;align-items:center;gap:8px;min-height:44px;cursor:pointer;list-style:none;font-weight:500}#ver summary::-webkit-details-marker{display:none}
#ver svg{width:16px;height:16px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#ver[open] svg{transform:rotate(180deg)}
#ver ol{list-style:none;margin:0;padding:0 0 10px;max-width:78ch}#ver li{padding:8px 0;border-top:1px solid var(--line)}#ver b{display:block;font:600 15px/1.4 Barlow,Arial,sans-serif}`});
const box=el('details',at,{id:'ver'}),top=el('summary',box),list=el('ol',box);
el('span',top,{textContent:`Version ${UPDATES.length}, updated ${UPDATES[0][0]}`});
top.insertAdjacentHTML('beforeend','<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 6 4.5 4.5L12.5 6"/></svg>');
UPDATES.slice(0,SHOWN).forEach(([date,text],i)=>{const li=el('li',list);el('b',li,{textContent:`Version ${UPDATES.length-i}, ${date}`});li.append(text)});
}
