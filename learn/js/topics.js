// The words of every topic. To add one: add an entry to TOPICS with the same parts. Each page's `mode` picks what the picture does (see app.js).
// Every fact needs its page: PHAK pages are from the FAA's chapter PDFs, AFH is the Airplane Flying Handbook. Notes are in dev/notes/learn.md.
const TOPICS=[{id:'stalls',name:'Stalls and angle of attack',from:'PHAK chapter 5',pages:[
 {id:'aoa',mode:'aoa',name:'What angle of attack is',
  text:'It’s the angle between the wing and the air coming at it. The air comes from wherever the airplane is really going, and that isn’t always where the nose points.',
  more:[['Try this','Tap “Climbing”, then “Sinking”. The nose is 10° up both times. Only the path changed, and one of them is stalled.'],['Why you care','You can’t see angle of attack by looking at the nose. You have to know which way the airplane is moving too.']],
  ref:'PHAK pages 5-2 and 5-3'},
 {id:'stall',mode:'stall',name:'What a stall is',
  text:'Tilt the wing more and it lifts more, until one angle. Past that the air can’t follow the top of the wing. It breaks away, and lift drops. That’s a stall.',
  more:[['The critical angle','For most airplanes it’s somewhere from 16 to 20°. For your airplane, flaps set the same way, it’s always the same angle, whatever the speed or weight.'],['It still makes some lift','A stalled wing doesn’t quit completely. It just can’t make enough to hold the airplane up.'],['Frost and ice','They spoil the smooth top of the wing, so the air lets go at a smaller angle. Clean it all off before you fly.']],
  ref:'PHAK pages 5-4, 5-5, 5-25, 5-26 and 5-27'},
 {id:'slow',mode:'slow',name:'Why slow flight gets close',
  text:'Slower air lifts less. To stay level as you slow down, you raise the nose and use a bigger angle. Keep slowing and you run out of angle.',
  more:[['Where stall speed comes from','It’s the speed where level flight needs all the angle the wing has. Here that’s 48 knots.'],['More weight','A heavier airplane needs more lift, so it reaches that angle at a higher speed. The stall speed goes up. The angle stays the same.']],
  ref:'PHAK pages 5-3, 5-4 and 5-25. 172S handbook page 5-12'},
 {id:'speed',mode:'any',name:'Any speed, any attitude',
  text:'This airplane is doing 100 knots, about twice its stall speed. Pull hard enough and it stalls anyway, even with the nose below the horizon.',
  more:[['Why','Pull hard and the nose swings up at once, but the airplane keeps going the old way for a moment. The angle jumps.'],['What it costs','Stalling at twice the normal speed takes 4 Gs. A normal category airplane like this one is built for 3.8.']],
  ref:'PHAK pages 5-25, 5-34 and 5-35'},
 {id:'turn',mode:'turn',name:'Turns raise the stall speed',
  text:'In a level turn the wings hold you up and pull you around too. That takes more lift, so more angle. The steeper the bank, the faster you can stall.',
  more:[['At 60° of bank','The wings carry twice the weight, 2 Gs. The stall speed goes up by about 40%, from 48 to 68 knots.'],['Where it bites','Low and slow, turning toward the runway. Don’t steepen the bank and pull to make it around. Go around instead.']],
  ref:'PHAK pages 5-25, 5-26, 5-34 and 5-35. 172S handbook page 5-12'},
 {id:'fix',mode:'fix',name:'Getting it flying again',
  text:'The angle is the problem, so fix the angle first. Ease the nose down until the warning stops. Then level the wings, add power as needed, and return to your path.',
  more:[['Why not power first?','Power helps you lose less height, but it doesn’t end the stall. The smaller angle does.'],['Don’t rush the last part','Pull up too hard and you can stall again.'],['In the real airplane','Follow the steps in its own handbook, and practice with an instructor.']],
  ref:'PHAK pages 5-25 and 5-26. Airplane Flying Handbook pages 5-15 and 5-16'}],
 quiz:[
  {q:'The nose is 10° above the horizon, but the airplane is sinking along a path 8° below it. What’s the angle of attack?',a:['2°','10°','18°'],ok:2,why:'Measure from the path to the nose: 8 below plus 10 above is 18°. That’s stalled in most airplanes.',ref:'PHAK 5-2, 5-25',go:'aoa'},
  {q:'You’re diving at 100 knots with the nose below the horizon. Can the wing stall?',a:['No, that’s too fast','No, the nose has to be high','Yes, if you pull hard enough'],ok:2,why:'A wing stalls at an angle, not at a speed or a nose position.',ref:'PHAK 5-25',go:'speed'},
  {q:'What happens to lift when a wing stalls?',a:['It drops, but doesn’t stop','It stops completely','It keeps growing'],ok:0,why:'There’s still some lift. There isn’t enough to hold the airplane up.',ref:'PHAK 5-25',go:'stall'},
  {q:'You fill the seats and the tanks. What changes?',a:['The angle it stalls at','The speed it stalls at','Both'],ok:1,why:'More weight needs more lift, so it stalls at a higher speed. The angle is the same.',ref:'PHAK 5-25',go:'slow'},
  {q:'An airplane stalls at 48 knots flying level. About where does it stall in a level turn at 60° of bank?',a:['48 knots','58 knots','68 knots'],ok:2,why:'At 60° the wings carry 2 Gs. Stall speed grows with the square root of that, 1.41. And 48 × 1.41 is about 68.',ref:'PHAK 5-34',go:'turn'},
  {q:'The airplane stalls. What do you do first?',a:['Add full power','Ease the nose down','Level the wings with the ailerons'],ok:1,why:'Make the angle smaller first. The ailerons work much better once the wing is flying again, and power comes after that.',ref:'Airplane Flying Handbook 5-15, 5-16',go:'fix'}],
 read:{first:['Chapter 5, Aerodynamics of Flight','Read “Stalls” and “Angle of Attack Indicators”, pages 5-25 to 5-27, then “Load Factors”, from page 5-33.','https://www.faa.gov/sites/faa.gov/files/07_phak_ch5_0.pdf'],
  also:[['PHAK chapter 4, Principles of Flight','Where lift comes from in the first place.','https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/chapter-4-principles-flight'],['Airplane Flying Handbook, chapter 5','Practicing stalls and recoveries, and how spins start.','https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/airplane_handbook/06_afh_ch5.pdf']]},
 // pages in each aircraft's own guide
 planes:{text:'Pick the airplane you fly to see its own stall speeds.',row:/^Stall/,go:[['plane-p_stall','Watch its wing stall'],['limits','All its speeds']]}
}];
