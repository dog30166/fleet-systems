// The list of lessons. Each lesson's words are in its own file in lessons/, and they show in the order index.html loads them.
// To add one: add a file there with the same parts, and a line for it in index.html. Each page's `mode` picks what the picture does (app.js, modes.js, modes2.js); `start` changes where that picture opens.
// A page has `text` (beside the picture), `more` (headings, each with paragraphs, lists in [ ], formulas {f} or terms {dl}), `keep` (the Remember box) and `ref`. *Stars* make a word bold.
// Every fact needs its page: PHAK pages are from the FAA's chapter PDFs, AFH is the Airplane Flying Handbook. Notes are in dev/notes/learn.md.
// `from` is the chapter. Each chapter is its own drop-down, with its name from CHAPTERS.
const CHAPTERS={'PHAK chapter 4':'Chapter 4: Principles of Flight','PHAK chapter 5':'Chapter 5: Aerodynamics of Flight'},TOPICS=[],PK={from:'PHAK chapter 5',CH5:'https://www.faa.gov/sites/faa.gov/files/07_phak_ch5_0.pdf',PHAK:'https://www.faa.gov/regulationspolicies/handbooksmanuals/aviation/phak/',AFH:'https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/airplane_handbook'};
PK.ch4=['PHAK chapter 4, Principles of Flight','Where lift comes from in the first place.',PK.PHAK+'chapter-4-principles-flight'];PK.afh=t=>['Airplane Flying Handbook',t,PK.AFH];PK.read=t=>['Chapter 5, Aerodynamics of Flight',t,PK.CH5];
