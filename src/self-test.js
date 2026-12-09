/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */
// Port of the native Watoo V4 active self-test. The exact unmodified payload
// and SHA-256 provenance are in references/watoo-v4/self-test.{js,manifest.json}.
// This module is included in both development and production distributions.
export function installSelfTest(doc, api, hooks = {}) {
  const window = doc.defaultView, document = doc;
  const location = window.location, console = window.console;
  const getComputedStyle = window.getComputedStyle.bind(window);
  const setTimeout = window.setTimeout.bind(window), clearTimeout = window.clearTimeout.bind(window);
  const addEventListener = window.addEventListener.bind(window), removeEventListener = window.removeEventListener.bind(window);
  const MouseEvent = window.MouseEvent, KeyboardEvent = window.KeyboardEvent;
var T={component:"VUALTOO",version:"v4.00",mode:"actif",context:"auto",row:[],visual:[],lastReport:"",running:false,restoration:"NON_EXECUTEE",error:[],handler:null,oldClick:null,oldMessage:null,saveClick:0,resetMessage:[],panel:null,fieldTrack:null,configFieldID:"C3",
q:function(id){return document.getElementById(id);},qa:function(s){return [].slice.call(document.querySelectorAll(s));},wait:function(ms){return new Promise(function(r){setTimeout(r,ms);});},proof:function(v){if(v===undefined||v===null)return"";if(typeof v==="string")return v.replace(/[\r\n|]+/g," ");try{return JSON.stringify(v).replace(/[\r\n|]+/g," ");}catch(e){return String(v);}},
branch:function(){var b=String(window.WATOO_V4_BRANCH_LOADED||window.WATOO_V4_BRANCH||"").toLowerCase(),bar=this.q("vualtoo-bar");if(bar&&bar.querySelector(".vualtoo-tab"))b="full";else if(bar&&bar.querySelector("#vualtoo-contrast"))b="light";return /^(full|light)$/.test(b)?b:"";},
add:function(st,code,ctx,sev,msg,p){this.row.push([st,code,this.version,this.branch().toUpperCase()||"INCONNUE",ctx,sev,msg,this.proof(p)].join("|"));},
seedVisual:function(){this.visual=["MAN|V01|v4.00|BRANCHE|VISUEL_CHARGEMENT|S1|Une seule barre, branche attendue, bouton source masque et aucune erreur JavaScript.|","MAN|V02|v4.00|FULL|VISUEL_ONGLET|S1|Etoile et fond distinctif sans soulignement sur tout onglet contenant une fonction active.|","MAN|V03|v4.00|LIGHT|TABLE_VISIBLE|S1|Focus table visible et actif ; la premiere cellule est amenee dans la zone visible, puis le defilement initial est restaure a la sortie.|","MAN|V04|v4.00|LIGHT|TABLE_MASQUEE|S1|Focus table visible, grise et inactif lorsque les tables admissibles existent uniquement dans un contenu masque.|","MAN|V05|v4.00|LIGHT|TABLE_ABSENTE|S1|Focus table absent lorsqu aucune table admissible n existe dans la page.|","MAN|V06|v4.00|BRANCHE|VISUEL_RESTAURATION|S1|Etat initial, ouverture, style, contenu actif et defilement exactement restaures en fin d audit.|"];},
build:function(type){var a=["VUALTOO_TEST_V1","TYPE|"+type,"DATE|"+new Date().toISOString(),"URL|"+location.href,"COMPOSANT|"+this.component,"VERSION|"+this.version,"MODE_TEST|"+this.mode,"BRANCHE|"+(this.branch().toUpperCase()||"INCONNUE"),"CONTEXTE_TEST|"+this.context,"RESTAURATION|"+(type==="AUDIT_ACTIF"?this.restoration:"NON_APPLICABLE"),"RESULTATS","STATUT|CODE|VERSION|BRANCHE|CONTEXTE|SEVERITE|MESSAGE|PREUVES"].concat(this.row);a.push("VERIFICATIONS_VISUELLES");a=a.concat(this.visual);a.push("FIN_RAPPORT");return a.join("\n");},
ready:function(){var b=this.branch();if(window.WATOO_V4_PAYLOAD_LOADED!=="1"||!b)return false;return b==="full"?window.WATOO_FULL_READY_JS==="1"&&window.Watoo&&typeof window.Watoo.getConfigJSON==="function":window.WatooV2Ready&&window.WatooState&&typeof window.WatooGetConfigJSON==="function";},
waitReady:function(){var s=this;return new Promise(function(r){var t=Date.now();(function f(){if(s.ready())return r(true);if(Date.now()-t>8000)return r(false);setTimeout(f,80);})();});},
parse:function(s){try{return JSON.parse(String(s||"").trim());}catch(e){return null;}},canon:function(v){var o=null,s=this;if(v===null||typeof v!=="object")return v;if(Array.isArray(v))return v.map(function(x){return s.canon(x);});o={};Object.keys(v).sort().forEach(function(k){o[k]=s.canon(v[k]);});return o;},norm:function(s){var o=this.parse(s);return o&&typeof o==="object"?JSON.stringify(this.canon(o)):"";},
cfgJSON:function(){try{return this.branch()==="full"?window.Watoo.getConfigJSON():window.WatooGetConfigJSON();}catch(e){return String(window.WATOO_CONFIG_JSON||"");}},cfg:function(){return this.parse(this.cfgJSON());},
apply:function(s){try{if(this.branch()==="full"){window.Watoo.applyConfigJSON(s);return true;}window.WatooApplyConfigJSON(s);return true;}catch(e){return false;}},
field:function(){var e=this.q(this.configFieldID),n=null;if(!e){n=document.getElementsByName(this.configFieldID);if(n&&n.length)e=n[0];}return e;},
fieldCheck:function(){var e=this.field(),fv=e?String(e.value||""):"",rv=this.cfgJSON(),fn=this.norm(fv),rn=this.norm(rv);return{ok:!!e&&!!fv.trim()&&!!fn&&!!rn&&fn===rn,norm:fn,evidence:{champ:!!e,nonVide:!!fv.trim(),jsonChamp:!!fn,jsonRuntime:!!rn,equivalent:!!fn&&fn===rn}};},
track:function(){var c=this.fieldCheck(),t=this.fieldTrack;if(t){t.sample++;if(c.norm&&c.norm!==t.before){t.changed=true;if(c.ok)t.synced=true;}t.last=c.evidence;}return c;},
displayed:function(e){var c=null,r=null;if(!e)return false;try{c=getComputedStyle(e);r=e.getBoundingClientRect();return !e.hidden&&c.display!=="none"&&c.visibility!=="hidden"&&r.width>0&&r.height>0;}catch(x){return false;}},barVisible:function(){return this.displayed(this.q("vualtoo-bar"));},
open:function(){if(this.branch()==="full"){if(!this.q("vualtoo-bar")&&window.Watoo.init)window.Watoo.init();window.Watoo.show(window.WATOO_V4_OPENER||document.activeElement);}else{if(!this.q("vualtoo-bar")&&window.WatooInitialise)window.WatooInitialise();window.WatooAffiche(window.WATOO_V4_OPENER||document.activeElement);}return true;},
close:function(){if(this.branch()==="full")window.Watoo.close();else window.WatooFerme();},panelName:function(){return this.branch()==="full"&&window.Watoo.activePanel?window.Watoo.activePanel():"texte";},setPanel:function(p){if(this.branch()==="full"&&window.Watoo.setPanel)window.Watoo.setPanel(p);},
style:function(v){if(this.branch()==="full")window.Watoo.applyBarStyle(v);else window.WatooLightApplyBarStyle(v);},styleState:function(){return this.branch()==="full"?Number(window.Watoo.barStyle||0):Number(window.WATOO_LIGHT_BAR_STYLE||0);},
capture:function(){var f=document.querySelector("[data-vualtoo-host]")||document.querySelector("body>form[name]")||document.querySelector("body>form"),fc=this.fieldCheck(),j=this.cfgJSON();return{json:j,norm:this.norm(j),fieldNorm:fc.norm,open:this.barVisible(),panel:this.panelName(),wx:window.pageXOffset||0,wy:window.pageYOffset||0,f:f,fx:f?f.scrollLeft:0,fy:f?f.scrollTop:0,suppress:!!window.WATOO_SUPPRESS_SAVE};},
restore:async function(s){var ok=false;try{window.WATOO_SUPPRESS_SAVE=true;this.apply(s.json);if(this.branch()==="full"&&window.Watoo.notifyConfigChange)window.Watoo.notifyConfigChange();else if(window.WatooForceConfigChange)window.WatooForceConfigChange();this.setPanel(s.panel);s.open?this.open():this.close();await this.wait(550);window.scrollTo(s.wx,s.wy);if(s.f){s.f.scrollLeft=s.fx;s.f.scrollTop=s.fy;}await this.wait(160);ok=this.norm(this.cfgJSON())===s.norm&&this.barVisible()===s.open;}catch(e){this.error.push(String(e&&e.stack||e));}window.WATOO_SUPPRESS_SAVE=s.suppress;this.restoration=ok?"OK":"KO";return ok;},
progress:function(t){var p=this.panel;if(!p){p=document.createElement("div");p.id="vualtoo-test-progress";p.style.cssText="all:initial;position:fixed!important;left:18px!important;bottom:18px!important;z-index:2147483647!important;padding:10px 14px!important;background:#fff!important;color:#000!important;border:3px solid #000!important;font:700 16px Arial,sans-serif!important";document.body.appendChild(p);this.panel=p;}p.textContent="VUALTOO_TEST_V1 - "+t;},step:async function(t,ms){this.progress(t);await this.wait(ms||400);this.track();},removeProgress:function(){if(this.panel&&this.panel.parentNode)this.panel.remove();this.panel=null;},
click:function(id){var e=this.q(id);if(!e)return false;e.click();return true;},active:function(id){var e=this.q(id);return !!(e&&e.classList.contains("active"));},
resetLocal:function(){if(this.branch()==="full"){window.Watoo.reset();window.Watoo.applyBarStyle(0);window.Watoo.setPanel("texte");}else{if(window.WatooState.active===false&&window.WatooToggle)window.WatooToggle();window.WatooReset();window.WatooLightApplyBarStyle(0);}},
tabProof:function(){var s=this;return this.qa(".vualtoo-tab[data-panel]").map(function(t){var p=s.q("panel-"+t.getAttribute("data-panel"));return{panel:t.getAttribute("data-panel"),selected:t.classList.contains("active"),marked:t.classList.contains("vualtoo-tab-has-active"),hasActive:!!(p&&p.querySelector(".vualtoo-tool.active,.vualtoo-img-option.active"))};});},
focusState:function(){var b=this.q("vualtoo-table-focus"),state={existe:false,disponible:false,total:0,visible:0},shown=false,disabled=true;if(typeof window.WatooTableEtat==="function")try{state=window.WatooTableEtat()||state;}catch(e){}shown=this.displayed(b);disabled=!!(!b||b.disabled||b.getAttribute("aria-disabled")==="true"||b.classList.contains("vualtoo-table-unavailable"));return{existe:!!state.existe,disponible:!!state.disponible,total:Number(state.total||0),visible:Number(state.visible||0),bouton:shown,desactive:shown&&disabled,actif:shown&&!disabled,hidden:b?!!b.hidden:true,aria:b?b.getAttribute("aria-disabled"):null,classe:b?b.className:""};},
resolveContext:function(){var s=this.focusState();if(this.context!=="auto")return this.context;if(s.existe&&s.disponible)this.context="table_visible";else if(s.existe)this.context="table_masquee";else this.context="table_absente";return this.context;},
errorOn:function(){var s=this;this.error=[];this.handler={e:function(e){s.error.push(e.message||String(e.error||""));},r:function(e){s.error.push(String(e.reason&&e.reason.stack||e.reason||""));}};addEventListener("error",this.handler.e);addEventListener("unhandledrejection",this.handler.r);},errorOff:function(){if(this.handler){removeEventListener("error",this.handler.e);removeEventListener("unhandledrejection",this.handler.r);}this.handler=null;},
guard:function(){var s=this;this.saveClick=0;this.resetMessage=[];this.oldClick=window.WatooClickSaveButton;this.oldMessage=window.WatooResetSaveMessage;window.WATOO_SUPPRESS_SAVE=true;if(window.WATOO_SAVE_TIMER){clearTimeout(window.WATOO_SAVE_TIMER);window.WATOO_SAVE_TIMER=null;}window.WatooClickSaveButton=function(){s.saveClick++;if(window.WatooSetSaveResult)window.WatooSetSaveResult("OK");return true;};window.WatooResetSaveMessage=function(c,d){s.resetMessage.push({code:c,detail:d||""});};},unguard:function(v){window.WatooClickSaveButton=this.oldClick;window.WatooResetSaveMessage=this.oldMessage;window.WATOO_SUPPRESS_SAVE=v;},
passive:async function(keep){var before=this.norm(this.cfgJSON()),c=this.cfg(),fc=this.fieldCheck(),b=this.branch(),tab=[],compat=false,err=[],fs=null,ctx="",stateOK=false;if(!keep){this.row=[];this.seedVisual();}this.add(this.ready()?"OK":"BLK","A01","CHARGEMENT","S1","Bootstrap et payload charges",{bootstrap:window.WATOO_V4_BOOTSTRAP_READY_JS,payload:window.WATOO_V4_PAYLOAD_LOADED});this.add(window.WATOO_VERSION==="v4.00"?"OK":"KO","A02","VERSION","S1","Version V4 identifiee",{version:window.WATOO_VERSION});this.add(/^(full|light)$/.test(b)?"OK":"KO","A03","BRANCHE","S1","Branche V4 resolue",{branche:b,score:window.WATOO_V4_SCORE});this.add(c?"OK":"KO","B01","CONFIGURATION","S1","Configuration JSON lisible",c||"invalide");compat=!!(c&&("barStyle" in c||"nBarStyle" in c)&&("contrast" in c||"sContraste" in c)&&("branch" in c||"sBranch" in c));this.add(compat?"OK":"KO","B03","COMPATIBILITE_V2_V3_V4","S2","Configuration canonique et historique disponibles",c||{});this.add(fc.ok?"OK":"KO","B09","CHAMP_CONFIG_JSON","S1","Champ de configuration conforme au runtime",fc.evidence);this.add(typeof window.WatooV4ResetSecu==="function"&&typeof window.WatooV4OuvreSecu==="function"?"OK":"KO","B05.1","SECURITE_CLAVIER","S1","Ouverture et reset securises disponibles",{});if(b==="full"){this.add(!this.q("vualtoo-table-focus")&&typeof window.WatooFocusTable==="undefined"?"NA":"KO","F00","FOCUS_TABLE_NON_APPLICABLE","S3","Focus Table absent de Full par conception",{});tab=this.tabProof();this.add(tab.length===5&&tab.filter(function(x){return x.selected;}).length===1?"OK":"KO","G07.1","ONGLET_STRUCTURE","S1","Cinq onglets et un seul onglet actif",tab);}else{this.add("NA","G07.1","ONGLET_NON_APPLICABLE","S3","Marquage des onglets non applicable a Light",{});fs=this.focusState();ctx=this.resolveContext();if(ctx==="table_visible")stateOK=fs.existe&&fs.disponible&&fs.bouton&&fs.actif;else if(ctx==="table_masquee")stateOK=fs.existe&&!fs.disponible&&fs.bouton&&fs.desactive;else stateOK=!fs.existe&&!fs.disponible&&!fs.bouton;this.add(stateOK?"OK":"KO","F01",ctx.toUpperCase(),"S1","Etat du bouton Focus table conforme au DOM global et au contenu rendu",fs);}["WATOO_FULL_LAST_LOAD_ERROR","WATOO_CONFIG_JSON_ERROR","WATOO_SAVE_LAST_ERROR","VUALTOO_TEST_LOAD_ERROR"].forEach(function(n){if(window[n])err.push(n+":"+window[n]);});this.add(err.length?"KO":"OK","J01","ERREUR_INTERNE","S1","Aucune erreur interne",err.length?err:"aucune");this.add(before===this.norm(this.cfgJSON())?"OK":"KO","J10.1","AUDIT_PASSIF","S1","Audit passif sans mutation de configuration",{});if(!keep){this.lastReport=this.build("AUDIT_PASSIF");console.log(this.lastReport);}return this.lastReport;},
ariaHostState:function(){var sel="#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-aria-overlay,#vualtoo-reading-mask,#vualtoo-reading-ruler,#vualtoo-ruler,#vualtoo-zebra-overlay,#vualtoo-magnifier,#vualtoo-column-reader,.vualtoo-scroll-proxy,.vualtoo-btn-picto,#vualtoo-test-copy-panel,#vualtoo-test-progress",attr=["role","aria-label","aria-labelledby","aria-describedby","aria-hidden","tabindex"],out=[];this.qa("body *").forEach(function(e){var v=[];if(e.closest&&e.closest(sel))return;attr.forEach(function(n){v.push(e.hasAttribute(n)?e.getAttribute(n):null);});out.push([e.tagName,e.id||"",e.getAttribute("name")||"",v]);});return JSON.stringify(out);},
testAria:async function(){var old=window.VUALTOO_ARIA_LAST,ov=null,last=[],field=[],cmod=[],desc=[],bad=[],sem={},before="",after="",openOK=false,closeOK=false,outsideOK=false,escapeOK=false,copyOK=false,reportOK=false,fieldOK=false,semOK=false,i=0,b=null,sentinel=null,sentinelRole=null,sentinelRolePresent=false,txt="";if(typeof window.VUALTOO_ARIA_Diag!=="function"){this.add("KO","I01","ARIA_DIAGNOSTIC","S1","Diagnostic ARIA indisponible dans la branche courante",{branche:this.branch(),fonction:typeof window.VUALTOO_ARIA_Diag});return;}before=this.ariaHostState();window.VUALTOO_ARIA_LAST_TEXT="";sentinel=this.q("vualtoo-bar");if(sentinel){sentinelRolePresent=sentinel.hasAttribute("role");sentinelRole=sentinel.getAttribute("role");sentinel.setAttribute("role","vualtoo-test-role-interne");}
try{await this.step("Diagnostic ARIA - execution",300);window.VUALTOO_ARIA_Diag();for(i=0;i<60;i++){ov=this.q("vualtoo-aria-overlay");txt=String(window.VUALTOO_ARIA_LAST_TEXT||"");if(document.body.classList.contains("vualtoo-aria-open")&&ov&&Array.isArray(window.VUALTOO_ARIA_LAST)&&txt.trim()&&(window.VUALTOO_ARIA_LAST!==old||window.VUALTOO_ARIA_FIELDS_READY))break;await this.wait(80);}}finally{if(sentinel){if(sentinelRolePresent)sentinel.setAttribute("role",sentinelRole||"");else sentinel.removeAttribute("role");}}
last=Array.isArray(window.VUALTOO_ARIA_LAST)?window.VUALTOO_ARIA_LAST:[];field=Array.isArray(window.VUALTOO_ARIA_FIELDS)?window.VUALTOO_ARIA_FIELDS:[];txt=String(window.VUALTOO_ARIA_LAST_TEXT||"");reportOK=!!txt.trim();if(reportOK&&window.console&&console.log)console.log(txt);b=this.q("vualtoo-aria-close");copyOK=!!this.q("vualtoo-aria-copy")&&typeof window.WatooARIACopy==="function";openOK=document.body.classList.contains("vualtoo-aria-open")&&!!ov&&!!b&&copyOK&&reportOK;this.add(openOK?"OK":"KO","I01","ARIA_DIAGNOSTIC","S1","Diagnostic ARIA execute et rapport console produit",{branche:this.branch(),ouvert:document.body.classList.contains("vualtoo-aria-open"),overlay:!!ov,fermer:!!b,copie:copyOK,rapport:reportOK,total:last.length,champs:field.length,statut:String(window.VUALTOO_ARIA_FIELDS_STATUS||"")});field.forEach(function(x){var n=String(x&&x.nom||"").toUpperCase(),p=n.substring(n.lastIndexOf(".")+1);if(p==="CMOD_WATOO")cmod.push(x);if(n.indexOf(".CMOD_WATOO.")>=0)desc.push(x);});fieldOK=field.length>0&&field.every(function(x){return x&&Object.prototype.hasOwnProperty.call(x,"nom")&&Object.prototype.hasOwnProperty.call(x,"id")&&Object.prototype.hasOwnProperty.call(x,"type");})&&cmod.length>0&&desc.length===0;this.add(fieldOK?"OK":"KO","I05","ARIA_ENUMERATION","S1","Champs types, CMOD_Watoo retourne et descendants internes exclus",{total:field.length,typePresent:field.filter(function(x){return x&&Object.prototype.hasOwnProperty.call(x,"type");}).length,cmod:cmod,descendant:desc});
if(window.VUALTOO_ARIA_SEMANTIC&&typeof window.VUALTOO_ARIA_SEMANTIC.selfTest==="function")sem=window.VUALTOO_ARIA_SEMANTIC.selfTest();semOK=!!sem&&Object.keys(sem).length>0&&Object.keys(sem).every(function(k){return sem[k]===true;});this.add(semOK?"OK":"KO","I06","ARIA_SEMANTIQUE","S1","ZONE, CELL, CMOD, table de donnees, doublon, role et onclick classes sans faux positif",sem||{api:"absente"});if(b)b.click();await this.wait(120);closeOK=!document.body.classList.contains("vualtoo-aria-open");document.body.classList.add("vualtoo-aria-open");ov=this.q("vualtoo-aria-overlay");if(ov)ov.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true}));await this.wait(120);outsideOK=!document.body.classList.contains("vualtoo-aria-open");document.body.classList.add("vualtoo-aria-open");document.body.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",code:"Escape",bubbles:true,cancelable:true}));await this.wait(140);escapeOK=!document.body.classList.contains("vualtoo-aria-open");this.add(closeOK&&outsideOK&&escapeOK?"OK":"KO","I03","ARIA_FERMETURES","S2","Fermetures ARIA par bouton, clic exterieur et Echap",{bouton:closeOK,exterieur:outsideOK,echap:escapeOK});last.forEach(function(x){var v=JSON.stringify(x||{}).toLowerCase();if(v.indexOf("vualtoo-test-role-interne")>=0)bad.push(x);});this.add(bad.length?"KO":"OK","I04","ARIA_EXCLUSIONS","S2","Element sentinelle interne window.Watoo exclu du diagnostic",bad.length?bad:"sentinelle interne absente du rapport");if(document.body.classList.contains("vualtoo-aria-open")&&typeof window.WatooARIAFerme==="function")window.WatooARIAFerme();await this.step("Diagnostic ARIA termine",250);after=this.ariaHostState();this.add(before===after?"OK":"KO","I07","ARIA_NON_MUTANT","S1","Le diagnostic ne modifie aucun attribut semantique de la page hote",{identique:before===after});},
testStyle:async function(){var a=[],i=0;for(i=0;i<3;i++){this.style(i);await this.step("Style "+i,280);a.push({demande:i,etat:this.styleState()});}this.add(a.every(function(x){return x.demande===x.etat;})?"OK":"KO","C02","STYLE_BARRE","S1","Trois styles de barre appliques",a);},
testFull:async function(){var item=[["texte","vualtoo-bold"],["affichage","vualtoo-dark"],["lecture","vualtoo-maskbtn"],["navigation","vualtoo-focusbtn"],["outils","vualtoo-loupe"]],a=[],i=0,x=null,t=null,on=false,off=false,sens=[["lecture","vualtoo-ruler"],["lecture","vualtoo-zebra"],["navigation","vualtoo-scrollbar"],["lecture","vualtoo-column"]],z=[];this.resetLocal();for(i=0;i<item.length;i++){x=item[i];this.setPanel(x[0]);this.click(x[1]);await this.step("Full "+x[1],300);t=document.querySelector('.vualtoo-tab[data-panel="'+x[0]+'"]');on=this.active(x[1])&&t.classList.contains("vualtoo-tab-has-active");this.click(x[1]);await this.wait(180);off=!this.active(x[1])&&!t.classList.contains("vualtoo-tab-has-active");a.push({onglet:x[0],on:on,off:off});}this.add(a.every(function(v){return v.on&&v.off;})?"OK":"KO","G07.2","ONGLET_FONCTION","S1","Marquage des cinq onglets conforme",a);this.resetLocal();this.click("vualtoo-bold");this.setPanel("affichage");this.click("vualtoo-dark");this.setPanel("navigation");await this.step("Onglets non selectionnes",220);on=document.querySelector('.vualtoo-tab[data-panel="texte"]').classList.contains("vualtoo-tab-has-active")&&document.querySelector('.vualtoo-tab[data-panel="affichage"]').classList.contains("vualtoo-tab-has-active");this.click("vualtoo-normal");await this.wait(220);off=!this.qa(".vualtoo-tab-has-active").length;this.add(on&&off?"OK":"KO","G07.4","ONGLET_NON_SELECTIONNE_NORMALE","S1","Marquage conserve hors onglet actif puis supprime par Normale",this.tabProof());this.resetLocal();for(i=0;i<sens.length;i++){x=sens[i];this.setPanel(x[0]);this.click(x[1]);await this.step("Full "+x[1],350);z.push({id:x[1],on:this.active(x[1])});this.click(x[1]);await this.wait(200);}this.add(z.every(function(v){return v.on;})?"OK":"KO","G02","FONCTION_SENSIBLE_FULL","S1","Regle, lignes, defilement et Colonne actifs",z);},
testLight:async function(){var e=0,o="",cfg=null,cs=null,n=[],r=[],states=[],stateList=[{n:"light",level:1,cls:"vualtoo-contraste-1",bg:"rgb(255, 255, 255)"},{n:"medium",level:3,cls:"vualtoo-contraste-3",bg:"rgb(238, 238, 238)"},{n:"dark",level:2,cls:"vualtoo-contraste-2",bg:"rgb(0, 0, 0)"}],state=null,si=0;this.resetLocal();this.click("vualtoo-a-plus");await this.step("Light - A plus",300);cfg=this.cfg()||{};n.push(Number(cfg.textSize||cfg.nTextSize||100)>100);this.click("vualtoo-a-moins");["vualtoo-line","vualtoo-uppercase","vualtoo-ruler-btn","vualtoo-zebra-btn"].forEach(function(id){T.click(id);n.push(T.active(id));T.click(id);});this.add(n.every(Boolean)?"OK":"KO","G02","FONCTION_LIGHT","S1","Taille, interligne, majuscules, regle et lignes actives",n);
for(si=0;si<stateList.length;si++){state=stateList[si];this.click("vualtoo-contrast");await this.step("Light - contraste "+state.n,500);cfg=this.cfg()||{};cs=getComputedStyle(document.body);states.push({nom:state.n,ok:document.body.classList.contains(state.cls)&&String(cfg.contrast||cfg.sContraste||"")===state.n&&Number(cfg.contrastLevel||cfg.nContraste||0)===state.level&&cs.backgroundColor===state.bg,fond:cs.backgroundColor});for(e=0;e<3;e++){o="vualtoo-img-contrast-"+e;this.click(o);await this.wait(180);cfg=this.cfg()||{};r.push({contraste:state.n,image:e,ok:this.active(o)&&Number(cfg.imageMode||cfg.nImageMode||0)===e});}}
this.click("vualtoo-contrast");await this.step("Light - contraste normal",300);cfg=this.cfg()||{};states.push({nom:"normal",ok:!String(cfg.contrast||cfg.sContraste||"")&&Number(cfg.contrastLevel||cfg.nContraste||0)===0&&Number(cfg.imageMode||cfg.nImageMode||0)===0});this.add(states.every(function(x){return x.ok;})?"OK":"KO","C05","CYCLE_CONTRASTE","S1","Cycle Normal, Clair, Intermediaire, Sombre, Normal",states);this.add(r.every(function(x){return x.ok;})?"OK":"KO","D02","CONTRASTE_IMAGE","S1","Trois contrastes et Options Images actives",r);},
testImage:async function(){var b=this.branch(),a=[],i=0,id="",m=0;if(b==="full"){this.resetLocal();this.setPanel("affichage");this.click("vualtoo-dark");await this.step("Images Full",300);for(i=0;i<3;i++){id="vualtoo-img-dark-"+i;this.click(id);await this.wait(180);m=Number(window.Watoo.imageMode||0);a.push({id:id,ok:m===i&&document.body.classList.contains("vualtoo-img-mode-"+i)});}this.click("vualtoo-dark");}else{this.resetLocal();this.click("vualtoo-contrast");await this.step("Images Light",300);for(i=0;i<3;i++){id="vualtoo-img-contrast-"+i;this.click(id);await this.wait(180);m=Number(window.WatooState.imageMode||0);a.push({id:id,ok:m===i&&document.body.classList.contains("vualtoo-img-mode-"+i)});}this.click("vualtoo-contrast");this.click("vualtoo-contrast");}this.add(a.length===3&&a.every(function(x){return x.ok;})?"OK":"KO","E06","IMAGE_MODE_0_1_2","S1","Trois modes Images appliques sous contraste",a);},
testFocusTable:async function(){var ctx="",fs=null,b=null,i0=0,i1=0,ov=null,on=false,initialVisible=false,overlay=false,stop=false,blocked=false,form=null,se=null,before=null,activation=null,after=null,scrollOK=false,cell=null,cr=null,bar=null,br=null,vh=window.innerHeight||0;if(this.branch()!=="light")return;this.resetLocal();await this.step("Etat Focus table",260);ctx=this.resolveContext();fs=this.focusState();b=this.q("vualtoo-table-focus");if(ctx==="table_visible"){form=document.querySelector("[data-vualtoo-host]")||document.querySelector("body>form[name]")||document.querySelector("body>form");se=document.scrollingElement||document.documentElement;before={x:window.pageXOffset||0,y:window.pageYOffset||0,docTop:se?se.scrollTop||0:0,docLeft:se?se.scrollLeft||0:0,formTop:form?form.scrollTop||0:0,formLeft:form?form.scrollLeft||0:0};i0=Number(window.WatooTableIndex);b.click();await this.step("Focus Table actif et premiere cellule revelee",420);on=!!(window.WatooState.tableFocus&&b.classList.contains("active"));cell=window.WatooTableCurrent||null;ov=this.q("vualtoo-table-focus-overlay");if(cell){cr=cell.getBoundingClientRect();bar=this.q("vualtoo-bar");br=bar?bar.getBoundingClientRect():null;initialVisible=this.displayed(ov)&&cr.bottom>Math.max(0,br?br.bottom:0)&&cr.top<vh;}activation={x:window.pageXOffset||0,y:window.pageYOffset||0,docTop:se?se.scrollTop||0:0,formTop:form?form.scrollTop||0:0,cibleVisible:initialVisible};document.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowRight",bubbles:true}));await this.wait(300);i1=Number(window.WatooTableIndex);overlay=this.displayed(this.q("vualtoo-table-focus-overlay"));document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true}));await this.wait(320);stop=!window.WatooState.tableFocus&&!b.classList.contains("active")&&!this.displayed(this.q("vualtoo-table-focus-overlay"));after={x:window.pageXOffset||0,y:window.pageYOffset||0,docTop:se?se.scrollTop||0:0,docLeft:se?se.scrollLeft||0:0,formTop:form?form.scrollTop||0:0,formLeft:form?form.scrollLeft||0:0};scrollOK=Math.abs(after.x-before.x)<=2&&Math.abs(after.y-before.y)<=2&&Math.abs(after.docTop-before.docTop)<=2&&Math.abs(after.docLeft-before.docLeft)<=2&&Math.abs(after.formTop-before.formTop)<=2&&Math.abs(after.formLeft-before.formLeft)<=2;this.add(on&&initialVisible&&i1!==i0&&overlay&&stop?"OK":"KO","F02","TABLE_VISIBLE","S1","Demarrage, revelation de la premiere cellule, navigation, cadre puis sortie conformes",{indexAvant:i0,indexApres:i1,cibleInitialeVisible:initialVisible,activation:activation,cadrePendantNavigation:overlay,sortie:stop});this.add(scrollOK?"OK":"KO","F03","TABLE_VISIBLE","S1","Defilement restaure apres la sortie de Focus table",{avant:before,apres:after});return;}if(ctx==="table_masquee"){i0=Number(window.WatooTableIndex);if(b)b.click();await this.wait(250);blocked=!!(b&&this.displayed(b)&&b.disabled&&!window.WatooState.tableFocus&&!this.displayed(this.q("vualtoo-table-focus-overlay"))&&Number(window.WatooTableIndex)===i0);this.add(blocked?"OK":"KO","F02","TABLE_MASQUEE","S1","Bouton visible mais inactif et aucun parcours demarre",this.focusState());this.add("NA","F03","TABLE_MASQUEE","S3","Restauration non applicable sans parcours demarre",{});return;}blocked=!fs.existe&&!fs.bouton&&!window.WatooState.tableFocus;this.add(blocked?"OK":"KO","F02","TABLE_ABSENTE","S1","Aucun bouton et aucun parcours Focus table disponible",fs);this.add("NA","F03","TABLE_ABSENTE","S3","Restauration non applicable sans table admissible",{});},
testReset:async function(){var n=this.saveClick,c=null,mark=0,msg=false,ok=false,open=false;if(this.branch()==="full"){this.resetLocal();this.click("vualtoo-bold");this.style(2);this.setPanel("affichage");}else{this.resetLocal();this.click("vualtoo-line");this.style(2);}await this.step("Reset securise",250);window.WatooV4ResetSecu();await this.wait(650);c=this.cfg()||{};mark=this.qa(".vualtoo-tab-has-active").length;msg=this.resetMessage.some(function(x){return x.code==="OK";});open=this.barVisible();ok=open&&this.styleState()===0&&(c.enabled!==false&&c.bEnabled!==false&&c.bActif!==false)&&Number(c.zoom||c.nZoom||0)===0&&!c.contrast&&!c.sContraste&&!c.line&&!c.bLine&&!c.bInterligne&&mark===0&&window.WATOO_RESET_SAVE_PENDING==="0"&&this.saveClick===n+1&&msg;if(this.branch()==="full")ok=ok&&this.panelName()==="texte"&&!c.bold&&!c.bBold&&!c.column&&!c.bColumn;this.add(ok?"OK":"KO","B05.2","RESET_SECU_ACTIF","S1","Reset Standard, barre conservee ouverte, confirmation et sauvegarde unique",{config:c,style:this.styleState(),barreOuverte:open,marque:mark,pending:window.WATOO_RESET_SAVE_PENDING,clic:this.saveClick-n,message:this.resetMessage});},
copyPanel:function(){var s=this,p=this.q("vualtoo-test-copy-panel"),b=null;if(p)return true;p=document.createElement("div");p.id="vualtoo-test-copy-panel";p.style.cssText="position:fixed;right:20px;bottom:20px;z-index:2147483647;padding:14px;background:#fff;color:#000;border:2px solid #000";b=document.createElement("button");b.textContent="Copier le rapport window.Watoo V4";b.onclick=function(){var t=document.createElement("textarea");t.value=s.lastReport||"";t.style.position="fixed";t.style.left="-9999px";document.body.appendChild(t);t.select();try{document.execCommand("copy");}catch(e){}t.remove();setTimeout(function(){p.remove();},700);};p.appendChild(b);document.body.appendChild(p);return true;},
runActive:async function(){var snap=null,old=false,rest=false,fc=null,t=null;if(this.running||this.mode!=="actif")return this.lastReport;this.running=true;this.row=[];this.seedVisual();if(!await this.waitReady()){this.add("BLK","A01","CHARGEMENT","S1","Payload non pret : ouvrir window.Watoo une fois puis relancer",{});this.lastReport=this.build("AUDIT_ACTIF");this.running=false;console.log(this.lastReport);return this.lastReport;}snap=this.capture();this.fieldTrack={before:snap.fieldNorm,changed:false,synced:false,sample:0,last:{}};old=!!window.WATOO_SUPPRESS_SAVE;this.errorOn();this.guard();try{this.open();await this.step("Demarrage",450);await this.passive(true);await this.testAria();await this.testStyle();if(this.branch()==="full")await this.testFull();else await this.testLight();await this.testImage();await this.testFocusTable();await this.testReset();}catch(e){this.add("BLK","J01.1","EXECUTION_ACTIVE","S1","Exception bloquante",String(e&&e.stack||e));this.error.push(String(e&&e.stack||e));}t=this.fieldTrack||{};this.add(t.changed&&t.synced?"OK":"KO","B09.1","SYNCHRONISATION_CHAMP_CONFIG","S1","Champ synchronise pendant les modifications",{modifie:!!t.changed,synchronise:!!t.synced,sondage:t.sample||0,dernier:t.last||{}});await this.step("Restauration",350);rest=await this.restore(snap);this.unguard(old);fc=this.fieldCheck();this.add(rest&&fc.ok?"OK":"KO","B09.2","RESTAURATION_CHAMP_CONFIG","S1","Champ conforme apres restauration",fc.evidence);this.errorOff();this.removeProgress();this.add(this.saveClick>=1?"OK":"KO","J10.0","SAUVEGARDE_INTERCEPTEE","S1","Aucune sauvegarde reelle pendant l audit",{clic:this.saveClick});this.add(this.error.length?"KO":"OK","J01.2","ERREUR_ACTIVE","S1","Aucune erreur JavaScript pendant les tests",this.error.length?this.error:"aucune");this.add(rest?"OK":"KO","J10.2","RESTAURATION_ACTIVE","S1","Etat initial restaure",{restauration:this.restoration});this.add(this.copyPanel()?"OK":"KO","J10.3","COPIE_RAPPORT","S2","Bouton de copie disponible",{});this.lastReport=this.build("AUDIT_ACTIF");this.running=false;console.log(this.lastReport);return this.lastReport;},
audit:function(){return this.passive(false);}};

  // The test bodies above retain native interactions and assertions. These
  // adapters bind their Webdev integration points to Vualtoo's public API.
  const previous = Object.getOwnPropertyDescriptor(window, 'VUALTOO_TEST');
  T.version = 'v' + (window.Vualtoo?.version || '0.4.0');
  let destroyed = false, pending = null, guarded = false, guardOldSuppress = false;
  const guardDescriptors = new Map(), waiters = new Map();
  const cancelled = new Error('Vualtoo audit cancelled.');
  cancelled.name = 'AbortError'; cancelled.code = 'VUALTOO_AUDIT_CANCELLED';
  const cancelledReport = () => '# VUALTOO_TEST_V1\n\n- `STATUS`: CANCELLED\n';
  const requireAlive = () => { if (destroyed) throw cancelled; };
  T.wait = function (ms) {
    if (destroyed) return Promise.reject(cancelled);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        waiters.delete(timer);
        if (destroyed) reject(cancelled); else resolve();
      }, ms);
      waiters.set(timer, reject);
    });
  };
  T.step = async function (message, ms) {
    requireAlive(); this.progress(message); await this.wait(ms || 400); requireAlive(); this.track();
  };
  T.waitReady = async function () {
    const started = Date.now();
    while (true) {
      requireAlive();
      if (this.ready()) return true;
      if (Date.now() - started > 8000) return false;
      await this.wait(80);
    }
  };
  // Preserve the native restoration sequence while making every continuation
  // cancellable. Its original catch writes the suppression global after an
  // interrupted wait, which would otherwise recreate globals after disposal.
  T.restore = async function (snapshot) {
    requireAlive();
    let restored = false;
    try {
      window.WATOO_SUPPRESS_SAVE = true; this.apply(snapshot.json);
      if (this.branch() === 'full' && window.Watoo.notifyConfigChange) window.Watoo.notifyConfigChange();
      else if (window.WatooForceConfigChange) window.WatooForceConfigChange();
      this.setPanel(snapshot.panel); snapshot.open ? this.open() : this.close();
      await this.wait(550); requireAlive();
      window.scrollTo(snapshot.wx, snapshot.wy);
      if (snapshot.f) { snapshot.f.scrollLeft = snapshot.fx; snapshot.f.scrollTop = snapshot.fy; }
      await this.wait(160); requireAlive();
      restored = this.norm(this.cfgJSON()) === snapshot.norm && this.barVisible() === snapshot.open;
    } catch (error) {
      if (destroyed) throw cancelled;
      this.error.push(String(error?.stack || error));
    }
    requireAlive();
    window.WATOO_SUPPRESS_SAVE = snapshot.suppress;
    this.restoration = restored ? 'OK' : 'KO';
    return restored;
  };
  const language = () => (api.state.language || 'en').split('-')[0];
  const languages = ['fr', 'en', 'es', 'de', 'ar'];
  const text = values => values[Math.max(0, languages.indexOf(language()))];
  const messages = {
    A01: ['Moteur et barre chargés', 'Engine and toolbar loaded', 'Motor y barra cargados', 'Engine und Werkzeugleiste geladen', 'تم تحميل المحرك وشريط الأدوات'],
    A02: ['Version du moteur Watoo V4 identifiée', 'Watoo V4 engine version identified', 'Versión del motor Watoo V4 identificada', 'Version der Watoo-V4-Engine erkannt', 'تم تحديد إصدار محرك Watoo V4'],
    A03: ['Mode actif résolu', 'Active mode resolved', 'Modo activo identificado', 'Aktiver Modus erkannt', 'تم تحديد الوضع النشط'],
    B01: ['Configuration JSON lisible', 'Readable JSON configuration', 'Configuración JSON legible', 'JSON-Konfiguration lesbar', 'إعدادات JSON قابلة للقراءة'],
    B03: ['Configuration native canonique et historique disponible', 'Canonical and legacy native configuration available', 'Configuración nativa canónica e histórica disponible', 'Kanonische und ältere native Konfiguration verfügbar', 'الإعدادات الأصلية الحالية والقديمة متاحة'],
    B09: ['Configuration publique conforme au moteur', 'Public configuration matches the engine', 'La configuración pública coincide con el motor', 'Öffentliche Konfiguration entspricht der Engine', 'الإعدادات العامة تطابق المحرك'],
    'B05.1': ['Ouverture et reset sécurisés disponibles', 'Safe open and reset available', 'Apertura y reinicio seguros disponibles', 'Sicheres Öffnen und Zurücksetzen verfügbar', 'الفتح وإعادة الضبط الآمنان متاحان'],
    F00: ['Focus table absent du mode Full par conception', 'Table focus is absent from Full by design', 'El enfoque de tablas no se aplica al modo Full', 'Tabellenfokus ist im Full-Modus nicht vorgesehen', 'تركيز الجدول غير متاح في الوضع الكامل حسب التصميم'],
    'G07.1': ['Structure des onglets selon le mode', 'Tab structure for the current mode', 'Estructura de pestañas del modo actual', 'Registerstruktur für den aktuellen Modus', 'بنية علامات التبويب للوضع الحالي'],
    F01: ['Bouton Focus table conforme au contenu présent et visible', 'Table focus button matches existing and visible content', 'El botón de enfoque de tabla corresponde al contenido existente y visible', 'Tabellenfokus-Schaltfläche entspricht vorhandenen und sichtbaren Inhalten', 'زر تركيز الجدول يطابق المحتوى الموجود والمرئي'],
    J01: ['Aucune erreur interne', 'No internal errors', 'Sin errores internos', 'Keine internen Fehler', 'لا أخطاء داخلية'],
    'J10.1': ['Audit passif sans mutation de configuration', 'Passive audit does not change configuration', 'La auditoría pasiva no modifica la configuración', 'Passive Prüfung verändert die Konfiguration nicht', 'التدقيق غير النشط لا يغير الإعدادات'],
    I01: ['Diagnostic ARIA natif et rapport disponibles', 'Native ARIA diagnostic and report available', 'Diagnóstico ARIA nativo e informe disponibles', 'Native ARIA-Diagnose und Bericht verfügbar', 'تشخيص ARIA الأصلي وتقريره متاحان'],
    I05: ['Inventaire typé des éléments hôtes, contrôles internes exclus', 'Typed host element inventory excludes internal controls', 'Inventario tipado de elementos externos sin controles internos', 'Typisiertes Inventar der Seitenelemente ohne interne Bedienelemente', 'جرد عناصر الصفحة مع أنواعها يستبعد عناصر التحكم الداخلية'],
    I06: ['Autotests sémantiques ARIA natifs', 'Native ARIA semantic self-tests', 'Autopruebas semánticas ARIA nativas', 'Native semantische ARIA-Selbsttests', 'اختبارات ARIA الدلالية الأصلية'],
    I03: ['Fermeture ARIA par bouton, extérieur et Échap', 'ARIA closes by button, outside click and Escape', 'Cierre ARIA por botón, clic exterior y Escape', 'ARIA schließt per Schaltfläche, Außenklick und Escape', 'إغلاق ARIA بالزر والنقر الخارجي ومفتاح Escape'],
    I04: ['Sentinelle interne exclue du diagnostic ARIA', 'Internal sentinel excluded from the ARIA diagnostic', 'Elemento interno de prueba excluido del diagnóstico ARIA', 'Internes Prüfelement von der ARIA-Diagnose ausgeschlossen', 'عنصر الاختبار الداخلي مستبعد من تشخيص ARIA'],
    I07: ['Attributs sémantiques de la page hôte inchangés', 'Host page semantic attributes remain unchanged', 'Los atributos semánticos de la página no cambian', 'Semantische Attribute der Seite bleiben unverändert', 'سمات الصفحة الدلالية لم تتغير'],
    C02: ['Trois styles de barre appliqués', 'Three toolbar styles applied', 'Tres estilos de barra aplicados', 'Drei Stile der Werkzeugleiste angewendet', 'تم تطبيق أنماط شريط الأدوات الثلاثة'],
    'G07.2': ['Marquage actif des cinq onglets Full', 'Active markers on all five Full tabs', 'Marcadores activos en las cinco pestañas Full', 'Aktivmarkierungen aller fünf Full-Register', 'علامات النشاط في علامات التبويب الخمس للوضع الكامل'],
    'G07.4': ['Fonctions sensibles Full activées et désactivées', 'Sensitive Full tools turn on and off', 'Las herramientas sensibles de Full se activan y desactivan', 'Empfindliche Full-Werkzeuge lassen sich ein- und ausschalten', 'تشغيل أدوات الوضع الكامل الحساسة وإيقافها'],
    G02: ['Taille, interligne, majuscules, règle et lignes Light', 'Light text size, line spacing, uppercase, ruler and stripes', 'Tamaño, interlineado, mayúsculas, regla y líneas Light', 'Light-Textgröße, Zeilenabstand, Großschreibung, Lineal und Streifen', 'حجم النص وتباعد الأسطر والأحرف الكبيرة والمسطرة والخطوط في الوضع المبسط'],
    C05: ['Cycle complet des contrastes Light', 'Complete Light contrast cycle', 'Ciclo completo de contrastes Light', 'Vollständiger Light-Kontrastzyklus', 'دورة التباين الكاملة للوضع المبسط'],
    D02: ['Options Images sous les trois contrastes', 'Image options under all three contrasts', 'Opciones de imagen con los tres contrastes', 'Bildoptionen bei allen drei Kontrasten', 'خيارات الصور مع أنماط التباين الثلاثة'],
    E06: ['Trois modes Images appliqués sous contraste', 'Three image modes applied under contrast', 'Tres modos de imagen aplicados con contraste', 'Drei Bildmodi bei aktivem Kontrast angewendet', 'تم تطبيق أوضاع الصور الثلاثة مع التباين'],
    F02: ['Parcours Focus table conforme au contexte', 'Table focus navigation matches the context', 'La navegación de enfoque de tabla corresponde al contexto', 'Tabellenfokus-Navigation entspricht dem Kontext', 'تنقل تركيز الجدول يطابق السياق'],
    F03: ['Défilement restauré à la sortie de Focus table', 'Scroll position restored after leaving table focus', 'Desplazamiento restaurado al salir del enfoque de tabla', 'Scrollposition nach Tabellenfokus wiederhergestellt', 'تمت استعادة موضع التمرير بعد الخروج من تركيز الجدول'],
    'B05.2': ['Reset Standard, barre ouverte et sauvegarde unique interceptée', 'Standard reset keeps the toolbar open and intercepts one save', 'Reinicio estándar con barra abierta y un guardado interceptado', 'Standard-Reset hält die Leiste offen und fängt genau einen Speichervorgang ab', 'إعادة الضبط القياسية تبقي الشريط مفتوحا وتعترض عملية حفظ واحدة'],
    'J01.1': ['Exception bloquante pendant les tests actifs', 'Blocking exception during active tests', 'Excepción bloqueante durante las pruebas activas', 'Blockierende Ausnahme während der aktiven Tests', 'استثناء يمنع متابعة الاختبارات النشطة'],
    'B09.1': ['Configuration publique synchronisée pendant les modifications', 'Public configuration stays synchronized during changes', 'La configuración pública se sincroniza durante los cambios', 'Öffentliche Konfiguration bleibt während Änderungen synchron', 'الإعدادات العامة متزامنة أثناء التغييرات'],
    'B09.2': ['Configuration publique conforme après restauration', 'Public configuration matches after restoration', 'La configuración pública coincide tras la restauración', 'Öffentliche Konfiguration stimmt nach Wiederherstellung überein', 'الإعدادات العامة متطابقة بعد الاستعادة'],
    'J10.0': ['Sauvegardes natives interceptées pendant les tests', 'Native saves intercepted during tests', 'Guardados nativos interceptados durante las pruebas', 'Native Speichervorgänge während der Tests abgefangen', 'تم اعتراض عمليات الحفظ الأصلية أثناء الاختبارات'],
    'J01.2': ['Aucune erreur JavaScript pendant les tests', 'No JavaScript errors during tests', 'Sin errores JavaScript durante las pruebas', 'Keine JavaScript-Fehler während der Tests', 'لا أخطاء JavaScript أثناء الاختبارات'],
    'J10.2': ['État initial restauré', 'Initial state restored', 'Estado inicial restaurado', 'Ausgangszustand wiederhergestellt', 'تمت استعادة الحالة الأولية'],
    'J10.3': ['Rapport Markdown disponible et copiable', 'Markdown report available to copy', 'Informe Markdown disponible para copiar', 'Markdown-Bericht zum Kopieren verfügbar', 'تقرير Markdown متاح للنسخ']
  };
  const nativeAdd = T.add;
  T.add = function (status, code, context, severity, message, evidence) {
    if (destroyed) return;
    if (code === 'I05' && window.VUALTOO_ARIA_FIELDS_STATUS === 'HTML_INVENTORY') {
      const fields = window.VUALTOO_ARIA_FIELDS;
      const valid = Array.isArray(fields) && fields.every(field => field && field.source === 'html' && field.type === 'HTML'
        && typeof field.nom === 'string' && typeof field.id === 'string'
        && !this.q(field.id)?.closest('[data-vualtoo-ui],#vualtoo-bar,#vualtoo-help-overlay,#vualtoo-aria-overlay'));
      status = valid ? 'OK' : 'KO';
      evidence = { source: 'HTML_INVENTORY', total: fields?.length || 0, typedHostElements: valid };
    }
    return nativeAdd.call(this, status, code, context, severity, messages[code] ? text(messages[code]) : message, evidence);
  };
  T.branch = () => api.state.mode;
  T.ready = function () {
    return !!this.q('vualtoo-bar') && (this.branch() === 'full'
      ? typeof window.Watoo?.getConfigJSON === 'function' : typeof window.WatooGetConfigJSON === 'function');
  };
  T.fieldCheck = function () {
    const publicJSON = api.getConfiguration(), publicConfig = this.parse(publicJSON), nativeConfig = this.cfg();
    const field = this.q('vualtoo-config-json'), fieldNorm = this.norm(field?.value || '');
    const nativeNorm = this.norm(this.cfgJSON());
    const inactive = this.branch() === 'light' ? ['bold', 'font', 'mask', 'column', 'focus', 'scrollbar', 'loupe', 'tab'] : [];
    const keys = publicConfig ? Object.keys(publicConfig).filter(key => !['schema', 'schemaVersion', 'mode', ...inactive, ...(hooks.extensionFields || [])].includes(key)) : [];
    const equivalent = !!field && !!fieldNorm && fieldNorm === nativeNorm
      && !!publicConfig && !!nativeConfig && publicConfig.mode === this.branch() && keys.every(key => {
      const value = key === 'contrast' ? (nativeConfig[key] || 'normal') : nativeConfig[key];
      return publicConfig[key] === value;
    });
    return { ok: equivalent, norm: fieldNorm, evidence: {
      surface: 'api.getConfiguration()', field: !!field, fieldMatchesRuntime: !!fieldNorm && fieldNorm === nativeNorm,
      readable: !!publicConfig, nativeReadable: !!nativeConfig, equivalent, comparedKeys: keys
    } };
  };
  T.seedVisual = function () {
    const messages = [
      ['Une seule barre, mode attendu, lanceur masqué et aucune erreur JavaScript.', 'One toolbar, expected mode, hidden launcher and no JavaScript errors.', 'Una barra, modo esperado, lanzador oculto y sin errores JavaScript.', 'Eine Leiste, erwarteter Modus, ausgeblendeter Starter und keine JavaScript-Fehler.', 'شريط واحد والوضع المتوقع وزر التشغيل مخفي ولا أخطاء JavaScript.'],
      ['Étoile et fond distinctif sur chaque onglet contenant une fonction active.', 'Distinct star and background on every tab containing an active tool.', 'Estrella y fondo distintivos en cada pestaña con una función activa.', 'Stern und eigener Hintergrund für jedes Register mit aktivem Werkzeug.', 'نجمة وخلفية مميزة لكل علامة تبويب تحتوي على أداة نشطة.'],
      ['Table visible : première cellule révélée, navigation puis défilement restauré.', 'Visible table: first cell revealed, navigation and restored scroll position.', 'Tabla visible: primera celda revelada, navegación y desplazamiento restaurado.', 'Sichtbare Tabelle: erste Zelle sichtbar, Navigation und Scrollposition wiederhergestellt.', 'جدول مرئي: إظهار الخلية الأولى والتنقل واستعادة التمرير.'],
      ['Tables masquées : bouton Focus table visible, grisé et inactif.', 'Hidden tables: table focus button visible, dimmed and disabled.', 'Tablas ocultas: botón de enfoque visible, atenuado y desactivado.', 'Verborgene Tabellen: Fokus-Schaltfläche sichtbar, ausgegraut und deaktiviert.', 'جداول مخفية: زر التركيز ظاهر ومعتم وغير نشط.'],
      ['Aucune table admissible : bouton Focus table absent.', 'No eligible tables: table focus button absent.', 'Sin tablas elegibles: botón de enfoque ausente.', 'Keine geeigneten Tabellen: Fokus-Schaltfläche nicht vorhanden.', 'لا جداول مؤهلة: زر تركيز الجدول غير موجود.'],
      ['État, ouverture, style, outils et défilement exactement restaurés.', 'State, visibility, style, tools and scroll position exactly restored.', 'Estado, visibilidad, estilo, herramientas y desplazamiento restaurados exactamente.', 'Zustand, Sichtbarkeit, Stil, Werkzeuge und Scrollposition exakt wiederhergestellt.', 'استعادة الحالة والظهور والنمط والأدوات وموضع التمرير بدقة.']
    ];
    this.visual = messages.map((message, index) => ['MAN', 'V0' + (index + 1), this.version,
      index === 1 ? 'FULL' : index > 1 && index < 5 ? 'LIGHT' : 'BRANCHE', 'VISUAL', 'S1', text(message), ''].join('|'));
  };
  T.build = function (type) {
    const headers = text([
      ['Statut', 'Code', 'Version', 'Mode', 'Contexte', 'Sévérité', 'Contrôle', 'Preuves'],
      ['Status', 'Code', 'Version', 'Mode', 'Context', 'Severity', 'Check', 'Evidence'],
      ['Estado', 'Código', 'Versión', 'Modo', 'Contexto', 'Gravedad', 'Control', 'Pruebas'],
      ['Status', 'Code', 'Version', 'Modus', 'Kontext', 'Schwere', 'Prüfung', 'Nachweis'],
      ['الحالة', 'الرمز', 'الإصدار', 'الوضع', 'السياق', 'الخطورة', 'الفحص', 'الأدلة']
    ]);
    const table = rows => ['| ' + headers.join(' | ') + ' |', '| ' + headers.map(() => '---').join(' | ') + ' |',
      ...rows.map(row => '| ' + row.split('|').map(value => value.replaceAll('<', '&lt;').replaceAll('>', '&gt;')).join(' | ') + ' |')].join('\n');
    const restoration = type === 'AUDIT_ACTIF' ? this.restoration : 'NA';
    const metadata = { TYPE: type, DATE: new Date().toISOString(), URL: location.href, COMPONENT: this.component,
      VERSION: this.version, ENGINE_VERSION: window.WATOO_VERSION, MODE_TEST: this.mode, BRANCH: this.branch().toUpperCase(), TEST_CONTEXT: this.context, RESTORATION: restoration };
    return '# VUALTOO_TEST_V1\n\n' + Object.entries(metadata).map(([key, value]) => '- `' + key + '`: ' + this.proof(value)).join('\n')
      + '\n\n' + table(this.row) + '\n\n## '
      + text(['Vérifications visuelles manuelles', 'Manual visual checks', 'Comprobaciones visuales manuales', 'Manuelle Sichtprüfungen', 'الفحوصات البصرية اليدوية'])
      + '\n\n' + table(this.visual) + '\n';
  };
  const nativeProgress = T.progress;
  T.progress = function () {
    if (destroyed) return;
    nativeProgress.call(this, text(['Tests actifs en cours', 'Running active tests', 'Pruebas activas en curso', 'Aktive Tests laufen', 'الاختبارات النشطة قيد التنفيذ']));
  };
  T.copyReport = async function () {
    if (destroyed || !this.lastReport) return false;
    if (window.navigator.clipboard?.writeText) {
      try { await window.navigator.clipboard.writeText(this.lastReport); return true; } catch { /* Use the native fallback. */ }
    }
    if (destroyed) return false;
    const field = doc.createElement('textarea');
    field.value = this.lastReport; field.style.cssText = 'position:fixed;left:-9999px';
    doc.body.append(field); field.select();
    try { return !!doc.execCommand('copy'); } catch { return false; } finally { field.remove(); }
  };
  T.copyPanel = function () {
    if (destroyed) return false;
    let panel = this.q('vualtoo-test-copy-panel');
    if (panel) return true;
    panel = doc.createElement('div'); panel.id = 'vualtoo-test-copy-panel'; panel.dataset.vualtooUi = 'self-test';
    panel.style.cssText = 'position:fixed;right:20px;bottom:20px;z-index:2147483647;padding:14px;background:#fff;color:#000;border:2px solid #000';
    const button = doc.createElement('button'); button.type = 'button';
    button.textContent = text(['Copier le rapport Vualtoo', 'Copy Vualtoo report', 'Copiar informe Vualtoo', 'Vualtoo-Bericht kopieren', 'نسخ تقرير Vualtoo']);
    button.addEventListener('click', async () => { if (await this.copyReport()) panel.remove(); });
    panel.append(button); doc.body.append(panel); return true;
  };
  const nativeGuard = T.guard, nativeUnguard = T.unguard, nativeRun = T.runActive;
  T.guard = function () {
    requireAlive(); guardDescriptors.clear(); guardOldSuppress = !!window.WATOO_SUPPRESS_SAVE;
    for (const name of ['WATOO_SUPPRESS_SAVE', 'WatooClickSaveButton', 'WatooResetSaveMessage', 'WatooSetSaveResult']) {
      guardDescriptors.set(name, Object.getOwnPropertyDescriptor(window, name));
    }
    if (typeof window.WatooSetSaveResult !== 'function') {
      // Exact native acknowledgement read from the same live reference. Its
      // provenance is recorded in self-test.manifest.json. The native guard
      // invokes this acknowledgement instead of performing a real save.
      window.WatooSetSaveResult = function(sRetour){var r=String(sRetour||""),u=r.toUpperCase();window.WATOO_SAVE_LAST_RESULT=r;window.WATOO_SAVE_LAST_ERROR="";window.WATOO_SAVE_LAST_DATE=(new Date()).toISOString();if(window.WATOO_RESET_SAVE_PENDING==="1"){window.WATOO_RESET_SAVE_PENDING="0";if(u==="OK"||u==="RESET_OK")window.WatooResetSaveMessage("OK","");else if(u==="IGNORE"||u==="RESET_IGNORE")window.WatooResetSaveMessage("IGNORE","");else window.WatooResetSaveMessage("ERREUR",r||"Retour de sauvegarde vide");}};
    }
    nativeGuard.call(this); guarded = true;
  };
  T.unguard = function (value) {
    if (!guarded) return;
    nativeUnguard.call(this, value);
    for (const [name, descriptor] of guardDescriptors) {
      if (descriptor) Object.defineProperty(window, name, descriptor);
      else delete window[name];
    }
    guardDescriptors.clear();
    guarded = false;
  };
  const requireOpen = () => {
    if (!api.state.opened) throw new Error(text(['Ouvrez la barre Vualtoo avant le diagnostic.', 'Open the Vualtoo toolbar before running diagnostics.',
      'Abra la barra Vualtoo antes del diagnóstico.', 'Öffnen Sie vor der Diagnose die Vualtoo-Werkzeugleiste.', 'افتح شريط Vualtoo قبل تشغيل التشخيص.']));
  };
  T.runActive = function () {
    if (destroyed) return Promise.resolve(cancelledReport());
    if (pending) return pending;
    try { requireOpen(); } catch (error) { return Promise.reject(error); }
    const runner = this;
    pending = (async () => {
      let snapshot, began = false, finished = false;
      const nativeSnapshot = runner.capture(), oldSuppress = !!window.WATOO_SUPPRESS_SAVE;
      runner.context = 'auto';
      try {
        snapshot = await hooks.begin?.(); began = true;
        requireAlive();
        const report = await nativeRun.call(runner); finished = true; return report;
      } catch (error) {
        if (destroyed) return runner.lastReport = cancelledReport();
        throw error;
      } finally {
        try {
          if (!destroyed && !finished && began) await runner.restore(nativeSnapshot);
        } finally {
          if (guarded) runner.unguard(oldSuppress);
          runner.errorOff(); runner.removeProgress(); runner.running = false;
          try { if (!destroyed && began) await hooks.end?.(snapshot); }
          finally { pending = null; }
        }
      }
    })();
    return pending;
  };
  const nativeAudit = T.audit;
  T.audit = function () {
    if (destroyed) return Promise.resolve(cancelledReport());
    if (pending) return pending;
    try { requireOpen(); } catch (error) { return Promise.reject(error); }
    this.context = 'auto'; return nativeAudit.call(this);
  };
  T.seedVisual(); window.VUALTOO_TEST = T;
  return {
    destroy() {
      if (destroyed) return;
      destroyed = true;
      for (const [timer, reject] of waiters) { clearTimeout(timer); reject(cancelled); }
      waiters.clear();
      if (guarded) T.unguard(guardOldSuppress);
      T.errorOff(); T.removeProgress(); T.running = false;
      T.restoration = 'CANCELLED'; T.lastReport = cancelledReport();
      doc.getElementById('vualtoo-test-copy-panel')?.remove();
      if (window.VUALTOO_TEST === T) {
        if (previous) Object.defineProperty(window, 'VUALTOO_TEST', previous);
        else delete window.VUALTOO_TEST;
      }
    }
  };
}
