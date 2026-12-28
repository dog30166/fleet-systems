// The two aircraft this site is matched to. Both are SR22s with the same body, engine, fuel and power systems.
// Their screens, radios, autopilot and engine gauges are different, so the page builds only one of them. Which one is settled here, before anything is drawn. Changing it loads the page again (see swap in app.js).
A.AC={N861TZ:{reg:'N861TZ',year:2004,type:'SR22',ws:'March 2018',book:'The SR22 handbook, 13772-001'},N708ES:{reg:'N708ES',year:2005,type:'SR22',ws:'February 2021',book:'The SR22 handbook, 13772-001'}};
A.KEYS2=Object.keys(A.AC);A.only={N861TZ:[],N708ES:[]};
A.tail='N708ES';{const w=/^tail-(\w+)$/.exec(window.name||'');let t=w&&w[1];if(!A.AC[t])try{t=localStorage.getItem('sr22-tail')}catch(e){}if(A.AC[t])A.tail=t}
A.TZ=A.tail==='N861TZ';
