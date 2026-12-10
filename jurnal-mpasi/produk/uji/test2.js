const { chromium } = require('playwright');
const fs=require('fs');
const URL='file:///tmp/claude-0/s/566026433233/scratchpad/app2/index.html';
(async()=>{
 const b=await chromium.launch(); const out={}; const errs=[];
 async function fresh(){const ctx=await b.newContext({viewport:{width:390,height:800}});const p=await ctx.newPage();
   p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text())});p.on('dialog',d=>d.accept());
   await p.goto(URL);return p}
 const dobFor=mo=>{const d=new Date();d.setMonth(d.getMonth()-mo);return d.toISOString().slice(0,10)};
 const day=n=>{const d=new Date();d.setDate(d.getDate()+n);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
 async function onboard(p,mo){await p.fill('#ob-name','Alya');await p.fill('#ob-dob',dobFor(mo));await p.click('#ob-sex .chip[data-v=P]');await p.click('text=Mulai Jurnal')}
 // inject meals directly (same shape app creates)
 async function addMeal(p,date,foods,reaction,symptoms,suspects){await p.evaluate(([date,foods,reaction,symptoms,suspects])=>{const m={id:uid(),childId:S.activeId,date,time:'08:00',slot:'pagi',menu:foods.join('+'),foods,portion:'75',reaction,symptoms:symptoms||[],note:''};if(suspects)m.suspects=suspects;S.meals.push(m);save()},[date,foods,reaction,symptoms,suspects])}
 const status=(p,ids)=>p.evaluate(ids=>{const st=foodStats();return Object.fromEntries(ids.map(i=>[i,foodStatus(i,st)]))},ids);

 // A: menu pengguna baru 6 bulan
 let p=await fresh(); await onboard(p,6); await p.click('nav button[data-p=menu]');
 out.A_newUserMenu=(await p.innerText('#mn-out')).split('\n').slice(0,22).join('\n');

 // B: 4 bahan lama + ruam via UI
 p=await fresh(); await onboard(p,8);
 for(let d=-10;d<=-6;d++) await addMeal(p,day(d),['beras','hatiayam','wortel','butter'],'lahap');
 await p.click('nav button[data-p=log]');
 for(const id of ['beras','hatiayam','wortel','butter']) await p.evaluate(i=>pickFood(i),id);
 await p.click('#lg-reaction .chip[data-v=lahap]'); await p.click('#lg-sym .chip[data-v=ruam]'); await p.click('#lg-save'); await p.waitForTimeout(600);
 out.B_modal=(await p.innerText('#sheet')).slice(0,260);
 await p.click('#sus-save').catch(()=>{});
 out.B_status=await status(p,['beras','hatiayam','wortel','butter']);
 // C: telur baru + ruam
 await p.click('nav button[data-p=log]');
 for(const id of ['beras','telur']) await p.evaluate(i=>pickFood(i),id);
 await p.click('#lg-reaction .chip[data-v=biasa]'); await p.click('#lg-sym .chip[data-v=ruam]'); await p.click('#lg-save'); await p.waitForTimeout(600);
 await p.click('#sus-save').catch(()=>{});
 out.C_status=await status(p,['beras','telur']);
 await p.click('nav button[data-p=menu]'); out.C_menuHasItems=(await p.innerText('#mn-out')).includes('Beras');

 // D: reaksi tertunda: udang dikenalkan kemarin, ruam hari ini di menu tanpa udang
 p=await fresh(); await onboard(p,9);
 for(let d=-10;d<=-6;d++) await addMeal(p,day(d),['beras','dadaayam','labu'],'lahap');
 await addMeal(p,day(-1),['beras','udang'],'lahap');
 await p.click('nav button[data-p=log]');
 for(const id of ['beras','labu']) await p.evaluate(i=>pickFood(i),id);
 await p.click('#lg-reaction .chip[data-v=biasa]'); await p.click('#lg-sym .chip[data-v=ruam]'); await p.click('#lg-sym .chip[data-v=gatal]'); await p.click('#lg-save'); await p.waitForTimeout(600);
 out.D_modal=(await p.innerText('#sheet')).slice(0,320);
 await p.click('#sus-save').catch(()=>{});
 out.D_status=await status(p,['udang','beras','labu']);
 await p.click('nav button[data-p=home]'); out.D_homeBanners=(await p.innerText('#p-home')).slice(0,300);

 // E: gejala darurat; apakah ada peringatan sebelum simpan?
 p=await fresh(); await onboard(p,8);
 await p.click('nav button[data-p=log]'); await p.evaluate(()=>pickFood('telur'));
 await p.click('#lg-reaction .chip[data-v=gtm]'); await p.click('#lg-sym .chip[data-v=sesak]');
 out.E_beforeSaveVisibleWarning=await p.evaluate(()=>[...document.querySelectorAll('.banner')].filter(x=>x.offsetParent&&/IGD/.test(x.textContent)).length);
 await p.click('#lg-save'); await p.waitForTimeout(600);
 out.E_modalTop=(await p.innerText('#sheet')).slice(0,200);
 await p.click('#sus-save').catch(()=>{});
 await p.click('nav button[data-p=home]'); out.E_home=(await p.innerText('#p-home')).slice(0,220);
 // muntah berulang saja -> darurat?
 await p.click('nav button[data-p=log]'); await p.evaluate(()=>pickFood('beras'));
 await p.click('#lg-reaction .chip[data-v=gtm]'); await p.click('#lg-sym .chip[data-v=muntah]'); await p.click('#lg-save'); await p.waitForTimeout(600);
 out.E_muntahIsEmergencyBanner=(await p.innerText('#sheet')).startsWith('🚨');

 // F: grafik panjang badan
 p=await fresh(); await onboard(p,10);
 await p.click('nav button[data-p=growth]');
 await p.fill('#gr-date',day(-30)); await p.fill('#gr-w','7.6'); await p.fill('#gr-h','66'); await p.click('text=Simpan pengukuran');
 await p.fill('#gr-date',day(0)); await p.fill('#gr-w','7.8'); await p.fill('#gr-h','66.5'); await p.click('text=Simpan pengukuran');
 out.F_hInsight=await p.innerText('#gr-hinsight');
 out.F_svgNaN=await p.evaluate(()=>/NaN/.test(document.getElementById('gr-hchart').innerHTML)||/NaN/.test(document.getElementById('gr-chart').innerHTML));
 out.F_hchartExists=await p.evaluate(()=>!!document.querySelector('#gr-hchart svg'));
 // tinggi tidak masuk akal
 await p.fill('#gr-w','8'); await p.fill('#gr-h','665'); await p.click('text=Simpan pengukuran');
 out.F_absurdHeightAccepted=await p.evaluate(()=>S.growth.some(g=>g.h===665)); out.F_hInsight665=await p.innerText('#gr-hinsight');
 await p.evaluate(()=>openReport()); out.F_reportHasHeight=await p.evaluate(()=>/Panjang badan menurut umur/.test($('report').innerHTML));

 // G: restore backup berbahaya lewat input file
 p=await fresh(); await onboard(p,8);
 const bad={v:1,activeId:"a');window.__x=1;('",children:[{id:"a');window.__x=1;('",name:'<img src=x onerror="window.__y=1">',dob:dobFor(8),sex:'P'},{id:"b' onmouseover='window.__z=1",name:'B',dob:dobFor(8),sex:'L'}],
   meals:[{id:"m');window.__w=1;('",childId:"a');window.__x=1;('",date:day(0),slot:'pagi',menu:'<script>window.__v=1</script>',foods:['beras','__proto__','constructor'],reaction:'lahap',symptoms:['ruam','<b>x</b>'],suspects:['beras','toString'],note:'<img src=x onerror=window.__u=1>'}],
   growth:[{id:'g1',childId:"a');window.__x=1;('",date:day(0),w:'7.5',h:'72'}],override:{"a');window.__x=1;('":{beras:'reaction',hasOwnProperty:'like'}},settings:{lastBackup:'x'}};
 fs.writeFileSync('/tmp/claude-0/s/566026433233/scratchpad/t/bad.json',JSON.stringify(bad));
 await p.setInputFiles('#restoreFile','/tmp/claude-0/s/566026433233/scratchpad/t/bad.json'); await p.waitForTimeout(500);
 for(const pg of ['home','log','foods','growth','menu','more']){await p.click(`nav button[data-p=${pg}]`);}
 await p.evaluate(()=>{showSub('children');openChildPicker()}); const links=await p.$$('#sheet .menu-link'); for(const l of links){await l.click().catch(()=>{}); await p.evaluate(()=>openChildPicker()).catch(()=>{});}
 await p.evaluate(()=>closeModal());
 await p.click('nav button[data-p=log]'); const eb=await p.$$('#lg-history button'); if(eb[0])await eb[0].click();
 await p.evaluate(()=>openReport());
 out.G_executed=await p.evaluate(()=>({x:window.__x||0,y:window.__y||0,z:window.__z||0,w:window.__w||0,v:window.__v||0,u:window.__u||0}));
 out.G_state=await p.evaluate(()=>({kids:S.children.map(c=>c.id+'|'+c.name),foods:S.meals[0]&&S.meals[0].foods,h:S.growth[0]&&S.growth[0].h}));
 // H: localStorage poisoned (load path)
 p=await fresh(); await p.evaluate(b=>localStorage.setItem('jurnalMpasi_v1',JSON.stringify(b)),bad); await p.reload(); await p.waitForTimeout(300);
 await p.evaluate(()=>openChildPicker()); const l2=await p.$$('#sheet .menu-link'); for(const l of l2){await l.click().catch(()=>{});}
 out.H_executed=await p.evaluate(()=>({x:window.__x||0,y:window.__y||0}));
 // I: manifest / SW
 out.I_manifest=await p.evaluate(()=>!!document.querySelector('link[rel=manifest]')); out.I_sw=await p.evaluate(()=>'serviceWorker' in navigator && !!navigator.serviceWorker.controller);
 out.errs=[...new Set(errs)];
 console.log(JSON.stringify(out,null,1)); await b.close();
})();
