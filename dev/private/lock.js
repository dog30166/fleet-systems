// Locks and unlocks the private section. Read dev/private/README.md first.
//   node dev/private/lock.js lock   <folder> <password file>   folder/section.html and its files -> private/
//   node dev/private/lock.js unlock <folder> <password file>   private/ -> a new folder, to edit
const fs=require('fs'),path=require('path'),{webcrypto:C}=require('crypto');
const [,,what,dir,pwf]=process.argv,ROOT=path.resolve(__dirname,'../..'),OUT=path.join(ROOT,'private'),ROUNDS=1000000;
const die=m=>{console.error(m);process.exit(1)};
if(!/^(lock|unlock)$/.test(what)||!dir||!pwf)die('Use: node dev/private/lock.js lock|unlock <folder> <password file>');
// this project is public: neither the plain files nor the password may ever sit inside it
for(const p of [dir,pwf]){const r=path.relative(ROOT,path.resolve(p));if(!r.startsWith('..'))die(p+' is inside the public project. Keep it somewhere else.')}
const TYPES={html:'text/html',pdf:'application/pdf',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',txt:'text/plain'};
const pw=fs.readFileSync(pwf,'utf8').trim().toLowerCase().replace(/[\s-]+/g,'-').normalize('NFC');
const derive=async(salt,n)=>C.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:n},await C.subtle.importKey('raw',Buffer.from(pw),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
(async()=>{
 if(what==='lock'){
  // anyone can download the locked files and guess at them for as long as they like, so the password is the whole lock
  if(pw.length<10)die('The password needs at least 10 characters.');
  if(pw.split('-').length<5)console.warn('Note: a short password can be guessed. Five or more random words is much safer. Do not lock anything sensitive with this one.');
  const salt=C.getRandomValues(new Uint8Array(16)),key=await derive(salt,ROUNDS),files={},made={};
  const seal=async b=>{const iv=C.getRandomValues(new Uint8Array(12));return Buffer.concat([iv,Buffer.from(await C.subtle.encrypt({name:'AES-GCM',iv},key,b))]).toString('base64')};
  const html=fs.readFileSync(path.join(dir,'section.html'),'utf8'),names=fs.readdirSync(dir).filter(n=>n!=='section.html');
  for(const [,n] of html.matchAll(/data-file="([^"]+)"/g))if(!names.includes(n))die('section.html asks for '+n+', which is not in the folder.');
  for(const n of names){const id='f-'+Buffer.from(C.getRandomValues(new Uint8Array(6))).toString('hex');files[n]={id,type:TYPES[n.split('.').pop().toLowerCase()]||'application/octet-stream'};made[id]=`LOCKED['${id}']='${await seal(fs.readFileSync(path.join(dir,n)))}'\n`}
  const main=await seal(Buffer.from(JSON.stringify({html,files})));
  for(const n of fs.readdirSync(OUT))if(/^f-\w+\.js$/.test(n))fs.unlinkSync(path.join(OUT,n));
  for(const id in made)fs.writeFileSync(path.join(OUT,id+'.js'),made[id]);
  fs.writeFileSync(path.join(OUT,'locked.js'),`// Encrypted. Made by dev/private/lock.js.\nvar LOCKED=${JSON.stringify({salt:Buffer.from(salt).toString('base64'),rounds:ROUNDS,main})}\n`);
  console.log(`Locked the page and ${names.length} files.`);
 }else{
  if(fs.existsSync(dir)&&fs.readdirSync(dir).length)die(dir+' is not empty.');
  const L=JSON.parse(fs.readFileSync(path.join(OUT,'locked.js'),'utf8').split('var LOCKED=')[1]),key=await derive(Buffer.from(L.salt,'base64'),L.rounds);
  const open=async s=>{const b=Buffer.from(s,'base64');return Buffer.from(await C.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12)},key,b.subarray(12)))};
  let d;try{d=JSON.parse(await open(L.main))}catch(e){die('Wrong password.')}
  fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'section.html'),d.html);
  for(const n in d.files)fs.writeFileSync(path.join(dir,path.basename(n)),await open(fs.readFileSync(path.join(OUT,d.files[n].id+'.js'),'utf8').split("='")[1].split("'")[0]));
  console.log(`Unlocked the page and ${Object.keys(d.files).length} files into ${dir}`);
 }
})();
