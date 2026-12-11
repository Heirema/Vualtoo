/* SPDX-License-Identifier: MPL-2.0 — Heirema */
import assert from 'node:assert/strict';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import http from 'node:http';
import { chromium } from 'playwright';
const nativePath = process.env.VUALTOO_WATOO_MODEL;
let nativeDetector = null;
if (nativePath) {
  const model = await readFile(nativePath, 'utf8');
  assert.equal(createHash('sha256').update(model).digest('hex'), 'd71e16e588e6f0d44c8b1d862e76e44419de8b6ea635acb78e3b2b9345236267');
  nativeDetector = model.slice(model.indexOf('function detect(){'), model.indexOf('\nfunction resolve(){')).trimEnd();
  assert.ok(nativeDetector.endsWith('return details;}'));
}
const server = http.createServer((req,res)=>{res.setHeader('Content-Type','text/html');res.end('<!doctype html><html lang="fr"><body><main><p>Texte local.</p></main></body></html>');});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser = await chromium.launch({headless:true});
const evidence = { nativeCompared: !!nativeDetector, cases: [] };
try {
  for (const edition of ['development','production']) {
    const page = await browser.newPage({viewport:{width:1280,height:900}});
    await page.goto('http://127.0.0.1:'+server.address().port);
    await page.addStyleTag({path:`dist/${edition}/toolbar.css`});
    await page.addScriptTag({path:`dist/${edition}/vualtoo.js`});
    if(nativeDetector) await page.addScriptTag({content:'window.originalDetect='+nativeDetector});
    await page.evaluate(()=>Object.defineProperty(performance,'now',{value:()=>0,configurable:true}));
    const fixtures = {
      simple:'<main><h1>Lecture</h1><p>Un texte.</p><button>Action</button></main>',
      complex:'<div id="ctz1"></div><div id="grid_TB"></div>'+('<table>'+('<tr><td>Cellule</td><td>Valeur</td></tr>'.repeat(40))+'</table>').repeat(10),
      overflow:'<div style="width:200px;height:80px;overflow:auto"><div style="width:600px;height:500px">Contenu</div></div>',
      deep:'<div>'.repeat(25)+'Texte'+'</div>'.repeat(25),
      scanLimit:'<span style="color:black">N</span>'.repeat(1900)
    };
    for (const [name,html] of Object.entries(fixtures)) {
      await page.evaluate(html=>{document.body.innerHTML=html;},html);
      const result=await page.evaluate(async () => {
        const native = window.originalDetect?.();
        window.api=await Vualtoo.createVualtoo({mode:'auto',language:'fr',persistence:false});
        const detection=api.getDetectionDetails(), resolved=api.getResolvedMode(), options=api.getOptions();
        api.open(); const count=document.querySelectorAll('#vualtoo-bar').length;
        api.destroy();return{native,detection,resolved,options,count};
      });
      if(nativeDetector) assert.deepEqual(result.detection,result.native,edition+'/'+name);
      assert.equal(result.options.mode,'auto');
      assert.equal(result.resolved,name==='complex'?'light':'full');
      assert.equal(result.count,1);
      evidence.cases.push({edition,name,branch:result.resolved,score:result.detection.score,parity:!!nativeDetector});
    }
    await page.evaluate(()=>{document.body.innerHTML='<main><p>Texte</p></main>';localStorage.clear();});
    const transitions = await page.evaluate(async()=>{
      const first=await Vualtoo.createVualtoo({mode:'auto',persistence:true});
      first.destroy();
      const second=await Vualtoo.createVualtoo();
      const restored=second.getOptions().mode==='auto'&&second.getDetectionDetails().fromStorage;
      await second.setOptions({language:'ar',configuration:second.getConfiguration()});
      const retained=second.getOptions().mode;
      await second.setMode('light');const forced=second.getResolvedMode();
      await second.setMode('auto');const auto=second.getResolvedMode();
      second.forgetPageMode();const forgotten=!localStorage.getItem('VUALTOO_MODE_PAGE::'+location.host+'::'+location.pathname);
      second.destroy();return{restored,retained,forced,auto,forgotten};
    });
    assert.deepEqual(transitions,{restored:true,retained:'auto',forced:'light',auto:'full',forgotten:true});
    evidence.cases.push({edition,name:'persistence-and-transitions',passed:true});
    await page.evaluate(()=>{localStorage.clear();document.body.innerHTML='<div id="ctz1"></div><div id="grid_TB"></div>'+'<table></table>'.repeat(6);});
    const stable=await page.evaluate(async()=>{
      const tools=await Vualtoo.createVualtoo({mode:'auto',persistence:false}),results=[tools.getDetectionDetails()];
      for(let i=0;i<4;i++){tools.open();await tools.setMode('auto');results.push(tools.getDetectionDetails());}
      tools.destroy();return results;
    });
    for(const result of stable){assert.equal(result.score,66);assert.equal(result.branch,'full');assert.equal(result.nodes,8);assert.equal(result.tables,6);assert.equal(result.td,0);}
    evidence.cases.push({edition,name:'reassessment-excludes-toolbar-and-help',passed:true});
    await page.addStyleTag({content:'body > main{width:100px;height:50px;overflow:auto}'});
    await page.evaluate(()=>{document.body.innerHTML='<main><div style="width:300px;height:200px"></div></main><button class="vualtoo-open"></button><input id="kept-value" value="initial"><button id="kept-event">Action</button><div id="ctz1"></div><div id="grid_TB"></div>'+'<table></table>'.repeat(6);});
    const layoutStable=await page.evaluate(async()=>{
      let clicks=0;document.getElementById('kept-event').addEventListener('click',()=>clicks++);document.getElementById('kept-value').value='conserved';
      const tools=await Vualtoo.createVualtoo({mode:'auto',persistence:false}),results=[tools.getDetectionDetails()];
      for(let i=0;i<4;i++){tools.open();await tools.setMode('auto');results.push(tools.getDetectionDetails());}
      document.getElementById('kept-event').click();if(clicks!==1||document.getElementById('kept-value').value!=='conserved')throw new Error('Host state lost');
      tools.destroy();return results;
    });
    for(const result of layoutStable)assert.deepEqual(result,layoutStable[0]);
    assert.equal(layoutStable[0].branch,'light');assert.equal(layoutStable[0].score,72);
    evidence.cases.push({edition,name:'reassessment-restores-body-layout-and-launcher',passed:true});
    const unsupported=await page.evaluate(async()=>{
      const tools=await Vualtoo.createVualtoo({mode:'full',persistence:false});tools.open();
      document.getElementById('kept-value').focus();
      const html=document.body.innerHTML,focused=document.activeElement,original=Element.prototype.moveBefore;
      let code='';Element.prototype.moveBefore=undefined;
      try{await tools.setMode('auto');}catch(error){code=error.code;}finally{Element.prototype.moveBefore=original;}
      const unchanged=html===document.body.innerHTML&&focused===document.activeElement&&tools.getOptions().mode==='full';
      tools.destroy();return{code,unchanged};
    });
    assert.deepEqual(unsupported,{code:'VUALTOO_AUTO_REEVALUATION_UNSUPPORTED',unchanged:true});
    evidence.cases.push({edition,name:'unsupported-reassessment-refused-before-mutation',passed:true});
    await page.close();
  }
  await mkdir('artifacts/auto-mode',{recursive:true});
  await writeFile('artifacts/auto-mode/parity.json',JSON.stringify(evidence,null,2));
  console.log(JSON.stringify(evidence));
} finally { await browser.close();await new Promise(resolve=>server.close(resolve)); }
