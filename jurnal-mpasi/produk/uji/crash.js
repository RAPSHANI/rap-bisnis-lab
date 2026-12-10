const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.goto('file:///tmp/claude-0/s/566026433233/scratchpad/app2/index.html');
const d=new Date();d.setMonth(d.getMonth()-8);await p.fill('#ob-name','A');await p.fill('#ob-dob',d.toISOString().slice(0,10));await p.click('#ob-sex .chip[data-v=P]');await p.click('text=Mulai Jurnal');
await p.click('nav button[data-p=growth]');await p.fill('#gr-w','7.8');await p.fill('#gr-h','100000000');await p.click('text=Simpan pengukuran').catch(()=>{});await p.waitForTimeout(500);
await p.click('nav button[data-p=home]');await p.click('nav button[data-p=growth]');await p.waitForTimeout(300);
console.log(JSON.stringify({errs:[...new Set(errs)].map(x=>x.slice(0,60)),deleteButtonVisible:await p.$$eval('#gr-list button',x=>x.length)}));await b.close()})();
