{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='xrd-designer-v1',BAD=Symbol('bad');

/* ---------- i18n ---------- */
const LANG_KEY='xrd-lang';
const pl=(n,es,en)=>n===1?es:en;
const I18N={
es:{
  docTitle:'Generador y validador de XRD de Crossplane | xrdform',
  title:'Generador de XRD para Crossplane',
  intro:'Define los campos del <code>spec</code>, prueba el formulario que llenará quien pida el recurso y copia el XRD listo para Crossplane. También puedes pegar un XRD que ya tengas para revisarlo.',
  nF:'campos',nR:'obligatorios',nE:'errores en el formulario',nW:'avisos del XRD',
  definition:'Definición',undo:'Deshacer',example:'Cargar ejemplo',clear:'Vaciar',
  mMode:'Versión de Crossplane',mV2n:'v2, recurso con namespace (sin claims)',mV2c:'v2, recurso de clúster',mV1:'v1, con claims',
  mGroup:'Grupo',mVersion:'Versión',mClaimKind:'Kind del claim',mClaimPlural:'Plural del claim',xname:'metadata.name del XRD:',
  specFields:'Campos del spec',addField:'+ Agregar campo',bulkToggle:'Agregar varios a la vez',
  bulkHelp:'Una línea por campo: <code>ruta: tipo</code>. Agrega <code>!</code> para obligatorio, <code>[]</code> para lista y <code>= a|b|c</code> para valores permitidos. Usa puntos para anidar objetos.',
  bulkAria:'Campos en texto',bulkGo:'Agregar estos campos',
  tabForm:'Formulario',tabClaim:'Recurso generado',tabImp:'Importar XRD',
  copy:'Copiar YAML',copied:'Copiado',selected:'Seleccionado, usa Cmd+C',
  impHint:'Pega un XRD (v1 o v2). Reemplaza los campos actuales; puedes deshacer.',impAria:'YAML del XRD',impGo:'Cargar XRD',
  impNote:'Se leen type, description, default, enum, required, minimum, maximum, minLength, maxLength, pattern, minItems, maxItems e items. Otras reglas (por ejemplo x-kubernetes-validations) se avisan y no se conservan.',
  sName:'Nombre del clúster Aurora',sReplicas:'Réplicas de lectura',sSubnets:'Al menos dos subredes en zonas distintas',
  min:'Mínimo',max:'Máximo',minLen:'Largo mínimo',maxLen:'Largo máximo',minItems:'Mínimo de elementos',maxItems:'Máximo de elementos',
  desc:'Descripción',def:'Valor por defecto',enumv:'Valores permitidos (enum, con comas)',pattern:'Patrón (regex)',
  namePh:'nombreDelCampo',nameAria:'Nombre del campo',typeAria:'Tipo',itemTypeAria:'Tipo de cada elemento',itemOf:t=>`de ${t}`,
  required:'Obligatorio',rules:'Reglas',up:'Subir',down:'Bajar',del:'Eliminar',
  addChild:n=>`+ Campo dentro de ${n}`,thisObj:'este objeto',
  noFields:'Todavía no hay campos. Agrega uno, pega varios en texto o importa un XRD.',
  dupSkipped:'Ya existían, no se agregaron:',added:n=>`Se agregaron ${n} ${pl(n,'campo','campos')}.`,notParsed:'No se entendieron:',
  reqTitle:'obligatorio',freeObj:'Objeto libre: acepta cualquier clave (x-kubernetes-preserve-unknown-fields).',
  item:i=>`Elemento ${i}`,remove:'Quitar',addItem:'+ Agregar elemento',noValue:'Sin valor',
  listPh:t=>`valores de tipo ${t} separados por comas`,formEmpty:'Agrega campos para ver el formulario.',
  eReq:'Campo obligatorio',eItemType:t=>`Hay valores que no son ${t}`,eMinItems:(m,n)=>`Necesita al menos ${m} elementos (tiene ${n})`,eMaxItems:m=>`Admite como máximo ${m} elementos`,
  eInt:'Debe ser un número entero',eNum:'Debe ser un número',eEnum:o=>`Valor no permitido. Opciones: ${o}`,
  eMinLen:m=>`Mínimo ${m} caracteres`,eMaxLen:m=>`Máximo ${m} caracteres`,ePattern:p=>`No cumple el patrón ${p}`,
  eMin:m=>`Debe ser mayor o igual a ${m}`,eMax:m=>`Debe ser menor o igual a ${m}`,
  lGroup:'El grupo debe ser un dominio en minúsculas, por ejemplo databases.example.org',
  lKind:'El kind va en PascalCase, por ejemplo XDatabase',lPlural:'El plural va en minúsculas, por ejemplo xdatabases',
  lClaim:'Con claims (v1) hacen falta el kind y el plural del claim',lVersion:'La versión debe tener la forma v1, v1alpha1 o v1beta1',
  unnamed:'(sin nombre)',lNoName:w=>`Hay un campo sin nombre en ${w}`,lDup:a=>`Nombre repetido: ${a}`,lCamel:a=>`${a}: usa camelCase, sin espacios ni guiones`,
  lMinMaxNum:a=>`${a}: mínimo y máximo deben ser números`,lMinGtMax:a=>`${a}: el mínimo es mayor que el máximo`,lRegex:a=>`${a}: el patrón no es una regex válida`,
  lDefType:(a,t)=>`${a}: el default no es de tipo ${t}`,lDefEnum:a=>`${a}: el default no está entre los valores permitidos`,
  lEnumType:(a,t)=>`${a}: hay valores del enum que no son ${t}`,lReqDef:a=>`${a}: es obligatorio y tiene default, así que nunca va a faltar`,
  lEmptyObj:a=>`${a}: objeto sin campos; aceptará cualquier cosa`,lOk:'El XRD no tiene avisos.',
  stBad:n=>`Kubernetes rechazaría este recurso: ${n} ${pl(n,'error','errores')}.`,stOk:'El recurso es válido según el XRD.',
  exName:'ejemplo',claimHint:(v1,n)=>(v1?'Claim':'Recurso compuesto (XR)')+' con los valores del formulario'+(n?`. Tiene ${n} ${pl(n,'error','errores')}.`:'.'),
  iNoYaml:'No se pudo cargar el lector de YAML. Revisa tu conexión y recarga.',iNoXrd:'No encontré ningún documento con kind: CompositeResourceDefinition.',
  iNoSpec:'El XRD no tiene schema.openAPIV3Schema.properties.spec.',
  iLoaded:(n,k,v,c)=>`Se cargaron ${n} campos de ${k}${c>1?` (versión ${v} de ${c})`:''}.`,iLost:'No se conservaron:',
  srcLink:'Código en GitHub',docsLink:'Documentación de XRD en Crossplane',updated:'Actualizado el 6 de diciembre de 2026',
  privLink:'Aviso de privacidad',privClose:'Cerrar',
  privBody:`<h2 id="privH">Aviso de privacidad</h2>
<p class="hint">Última actualización: 6 de diciembre de 2026</p>
<h3>Qué datos recopilamos</h3>
<p>Ninguno. xrdform no tiene cuentas, no envía lo que escribes a ningún servidor, no usa cookies, ni analítica, ni anuncios.</p>
<h3>Qué se guarda en tu navegador</h3>
<p>Para que no pierdas tu trabajo al recargar, la página guarda en el <code>localStorage</code> de tu navegador:</p>
<ul><li><code>xrd-designer-v1</code>: la definición, los campos del spec y los valores del formulario.</li><li><code>xrd-lang</code>: el idioma que elegiste.</li></ul>
<p>Esa información no sale de tu navegador. Puedes borrarla con el botón <b>Vaciar</b> o borrando los datos del sitio en la configuración del navegador.</p>
<h3>Servicios de terceros</h3>
<p>Al abrir la página, tu navegador se conecta a estos servicios, que reciben datos técnicos como tu dirección IP y tu navegador, igual que con cualquier sitio web:</p>
<ul><li><b>GitHub Pages</b>, que aloja el sitio (<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">aviso de GitHub</a>).</li><li><b>Google Fonts</b>, para las tipografías (<a href="https://policies.google.com/privacy" target="_blank" rel="noopener">aviso de Google</a>).</li><li><b>cdnjs</b> de Cloudflare, para la librería js-yaml (<a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">aviso de Cloudflare</a>).</li></ul>
<p>Ninguno de ellos recibe el contenido de tus XRD ni de tus formularios.</p>
<h3>Cambios a este aviso</h3>
<p>Próximamente el sitio mostrará anuncios de Google AdSense. Antes de activarlos actualizaremos este aviso para explicar qué datos usa Google, qué cookies instala y cómo puedes desactivar los anuncios personalizados.</p>`
},
en:{
  docTitle:'Crossplane XRD Generator & Validator | xrdform',
  title:'Crossplane XRD generator',
  intro:'Define the <code>spec</code> fields, try the form that people requesting the resource will fill in, and copy an XRD ready for Crossplane. You can also paste an XRD you already have to review it.',
  nF:'fields',nR:'required',nE:'form errors',nW:'XRD warnings',
  definition:'Definition',undo:'Undo',example:'Load example',clear:'Clear',
  mMode:'Crossplane version',mV2n:'v2, namespaced resource (no claims)',mV2c:'v2, cluster-scoped resource',mV1:'v1, with claims',
  mGroup:'Group',mVersion:'Version',mClaimKind:'Claim kind',mClaimPlural:'Claim plural',xname:'XRD metadata.name:',
  specFields:'spec fields',addField:'+ Add field',bulkToggle:'Add several at once',
  bulkHelp:'One line per field: <code>path: type</code>. Add <code>!</code> for required, <code>[]</code> for a list and <code>= a|b|c</code> for allowed values. Use dots to nest objects.',
  bulkAria:'Fields as text',bulkGo:'Add these fields',
  tabForm:'Form',tabClaim:'Generated resource',tabImp:'Import XRD',
  copy:'Copy YAML',copied:'Copied',selected:'Selected, press Cmd+C',
  impHint:'Paste an XRD (v1 or v2). It replaces the current fields; you can undo.',impAria:'XRD YAML',impGo:'Load XRD',
  impNote:'Reads type, description, default, enum, required, minimum, maximum, minLength, maxLength, pattern, minItems, maxItems and items. Other rules (for example x-kubernetes-validations) are reported and not kept.',
  sName:'Aurora cluster name',sReplicas:'Read replicas',sSubnets:'At least two subnets in different zones',
  min:'Minimum',max:'Maximum',minLen:'Minimum length',maxLen:'Maximum length',minItems:'Minimum items',maxItems:'Maximum items',
  desc:'Description',def:'Default value',enumv:'Allowed values (enum, comma-separated)',pattern:'Pattern (regex)',
  namePh:'fieldName',nameAria:'Field name',typeAria:'Type',itemTypeAria:'Item type',itemOf:t=>`of ${t}`,
  required:'Required',rules:'Rules',up:'Move up',down:'Move down',del:'Delete',
  addChild:n=>`+ Field inside ${n}`,thisObj:'this object',
  noFields:'No fields yet. Add one, paste several as text, or import an XRD.',
  dupSkipped:'Already existed, not added:',added:n=>`Added ${n} ${pl(n,'field','fields')}.`,notParsed:'Could not parse:',
  reqTitle:'required',freeObj:'Free-form object: accepts any key (x-kubernetes-preserve-unknown-fields).',
  item:i=>`Item ${i}`,remove:'Remove',addItem:'+ Add item',noValue:'No value',
  listPh:t=>`comma-separated ${t} values`,formEmpty:'Add fields to see the form.',
  eReq:'Required field',eItemType:t=>`Some values are not ${t}`,eMinItems:(m,n)=>`Needs at least ${m} items (has ${n})`,eMaxItems:m=>`Allows at most ${m} items`,
  eInt:'Must be an integer',eNum:'Must be a number',eEnum:o=>`Value not allowed. Options: ${o}`,
  eMinLen:m=>`At least ${m} characters`,eMaxLen:m=>`At most ${m} characters`,ePattern:p=>`Does not match the pattern ${p}`,
  eMin:m=>`Must be greater than or equal to ${m}`,eMax:m=>`Must be less than or equal to ${m}`,
  lGroup:'The group must be a lowercase domain, for example databases.example.org',
  lKind:'The kind must be PascalCase, for example XDatabase',lPlural:'The plural must be lowercase, for example xdatabases',
  lClaim:'With claims (v1) you need the claim kind and plural',lVersion:'The version must look like v1, v1alpha1 or v1beta1',
  unnamed:'(unnamed)',lNoName:w=>`There is an unnamed field in ${w}`,lDup:a=>`Duplicate name: ${a}`,lCamel:a=>`${a}: use camelCase, no spaces or hyphens`,
  lMinMaxNum:a=>`${a}: minimum and maximum must be numbers`,lMinGtMax:a=>`${a}: the minimum is greater than the maximum`,lRegex:a=>`${a}: the pattern is not a valid regex`,
  lDefType:(a,t)=>`${a}: the default is not of type ${t}`,lDefEnum:a=>`${a}: the default is not one of the allowed values`,
  lEnumType:(a,t)=>`${a}: some enum values are not ${t}`,lReqDef:a=>`${a}: it is required and has a default, so it will never be missing`,
  lEmptyObj:a=>`${a}: object without fields; it will accept anything`,lOk:'The XRD has no warnings.',
  stBad:n=>`Kubernetes would reject this resource: ${n} ${pl(n,'error','errors')}.`,stOk:'The resource is valid according to the XRD.',
  exName:'example',claimHint:(v1,n)=>(v1?'Claim':'Composite resource (XR)')+' with the form values'+(n?`. It has ${n} ${pl(n,'error','errors')}.`:'.'),
  iNoYaml:'Could not load the YAML parser. Check your connection and reload.',iNoXrd:'No document with kind: CompositeResourceDefinition was found.',
  iNoSpec:'The XRD has no schema.openAPIV3Schema.properties.spec.',
  iLoaded:(n,k,v,c)=>`Loaded ${n} fields from ${k}${c>1?` (version ${v} of ${c})`:''}.`,iLost:'Not kept:',
  srcLink:'Source on GitHub',docsLink:'Crossplane XRD docs',updated:'Updated December 6, 2026',
  privLink:'Privacy notice',privClose:'Close',
  privBody:`<h2 id="privH">Privacy notice</h2>
<p class="hint">Last updated: December 6, 2026</p>
<h3>What data we collect</h3>
<p>None. xrdform has no accounts, does not send what you type to any server, and uses no cookies, analytics or ads.</p>
<h3>What is stored in your browser</h3>
<p>So you don't lose your work when you reload, the page stores in your browser's <code>localStorage</code>:</p>
<ul><li><code>xrd-designer-v1</code>: the definition, the spec fields and the form values.</li><li><code>xrd-lang</code>: the language you chose.</li></ul>
<p>This information never leaves your browser. You can delete it with the <b>Clear</b> button or by clearing the site data in your browser settings.</p>
<h3>Third-party services</h3>
<p>When you open the page, your browser connects to these services, which receive technical data such as your IP address and browser, as with any website:</p>
<ul><li><b>GitHub Pages</b>, which hosts the site (<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">GitHub's statement</a>).</li><li><b>Google Fonts</b>, for the typefaces (<a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google's policy</a>).</li><li><b>cdnjs</b> by Cloudflare, for the js-yaml library (<a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare's policy</a>).</li></ul>
<p>None of them receive the content of your XRDs or forms.</p>
<h3>Changes to this notice</h3>
<p>The site will soon show Google AdSense ads. Before turning them on, we will update this notice to explain what data Google uses, which cookies it sets and how you can turn off personalized ads.</p>`
}};
/* each language has its own URL; the page language comes from <html lang> */
const LANG_URL={en:'/',es:'/es/'};
const lang=document.documentElement.lang==='es'?'es':'en';
/* only the English home redirects (to the saved or browser language); /es/ never does, so crawlers can index both */
if(lang==='en'){
  let want=null;try{want=localStorage.getItem(LANG_KEY)}catch(e){}
  if(!I18N[want])want=(navigator.languages||[navigator.language||'']).map(l=>String(l).slice(0,2).toLowerCase()).find(b=>I18N[b])||'en';
  if(want!=='en')location.replace(LANG_URL[want]+location.hash);
}
const t=(k,...a)=>{const v=I18N[lang][k]??I18N.es[k]??k;return typeof v==='function'?v(...a):v};
function applyLang(){
  document.documentElement.lang=lang;
  document.title=t('docTitle');
  document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-html]').forEach(el=>el.innerHTML=t(el.dataset.i18nHtml));
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.i18nAria)));
  document.querySelectorAll('.lang [data-lang]').forEach(a=>a.dataset.lang===lang?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
}
const TYPES=['string','integer','number','boolean','object','array'],ITYPES=['string','integer','number','boolean','object'];
let uid=1;
const nf=(o={})=>({id:uid++,name:'',type:'string',required:false,description:'',def:'',enumv:'',min:'',max:'',pattern:'',itemType:'string',open:false,children:[],...o});
const emptyMeta=(mode='v2n')=>({mode,group:'',kind:'',plural:'',version:'',claimKind:'',claimPlural:''});
const sample=()=>({
  meta:{mode:'v2n',group:'databases.example.org',kind:'XAurorasServerless',plural:'xaurorasserverless',version:'v1alpha1',claimKind:'AurorasServerless',claimPlural:'aurorasserverless'},
  fields:[
    nf({name:'name',required:true,description:t('sName'),pattern:'^[a-z][a-z0-9-]{2,40}$'}),
    nf({name:'numberReplicas',type:'integer',required:true,min:'1',max:'10',description:t('sReplicas')}),
    nf({name:'engine',enumv:'aurora-postgresql, aurora-mysql',def:'aurora-postgresql'}),
    nf({name:'deletionProtection',type:'boolean',def:'true'}),
    nf({name:'network',type:'object',required:true,children:[nf({name:'vpcId',required:true}),nf({name:'subnetIds',type:'array',min:'2',description:t('sSubnets')})]}),
    nf({name:'tags',type:'array',itemType:'object',children:[nf({name:'key',required:true}),nf({name:'value'})]})
  ],
  values:{name:'orders-db',numberReplicas:'12',network:{vpcId:'vpc-0a12b34c',subnetIds:'subnet-01'},tags:[{key:'team',value:'payments'}]}
});
let S;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){S=null}
if(!S||!S.meta||!Array.isArray(S.fields))S={meta:emptyMeta(),fields:[],values:{}};
const maxId=l=>l.reduce((m,f)=>Math.max(m,f.id,maxId(f.children||[])),0);
uid=maxId(S.fields)+1;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const hist=[];
const snap=()=>{hist.push(JSON.stringify(S));if(hist.length>80)hist.shift();$('#undo').disabled=false};
const walk=(l,fn)=>{for(const f of l){fn(f,l);walk(f.children,fn)}};
const find=id=>{let r;walk(S.fields,(f,l)=>{if(f.id==id)r={f,l}});return r};
const hasKids=f=>f.type==='object'||(f.type==='array'&&f.itemType==='object');
const prim=(t,s)=>{s=String(s).trim();
  if(t==='integer')return /^-?\d+$/.test(s)?parseInt(s,10):BAD;
  if(t==='number')return s!==''&&isFinite(+s)?+s:BAD;
  if(t==='boolean')return s==='true'?true:s==='false'?false:BAD;
  return s};
const enumList=f=>f.enumv.split(',').map(s=>s.trim()).filter(Boolean).map(s=>{const v=prim(f.type,s);return v===BAD?s:v});
const opt=(a,v)=>a.map(t=>`<option ${t===v?'selected':''}>${t}</option>`).join('');

/* ---------- editor ---------- */
function fieldHTML(f){
  const isNum=f.type==='integer'||f.type==='number',isStr=f.type==='string',isArr=f.type==='array',kids=hasKids(f);
  let det='';
  if(f.open){
    const mn=t(isNum?'min':isStr?'minLen':'minItems'),mx=t(isNum?'max':isStr?'maxLen':'maxItems');
    det=`<div class="det">
      <label class="w2">${t('desc')}<input data-k="description" value="${esc(f.description)}" placeholder="${esc(t('sName'))}"></label>
      ${!kids&&!isArr?`<label>${t('def')}<input data-k="def" value="${esc(f.def)}" placeholder="${f.type==='boolean'?'true':isNum?'3':'aurora-postgresql'}" spellcheck="false"></label>`:''}
      ${isStr||isNum?`<label>${t('enumv')}<input data-k="enumv" value="${esc(f.enumv)}" placeholder="${isNum?'1, 2, 4':'aurora-postgresql, aurora-mysql'}" spellcheck="false"></label>`:''}
      ${isNum||isStr||isArr?`<label>${mn}<input data-k="min" inputmode="numeric" value="${esc(f.min)}" placeholder="${isArr?2:isStr?3:1}"></label><label>${mx}<input data-k="max" inputmode="numeric" value="${esc(f.max)}" placeholder="${isArr?6:isStr?40:10}"></label>`:''}
      ${isStr?`<label class="w2">${t('pattern')}<input data-k="pattern" value="${esc(f.pattern)}" placeholder="^[a-z][a-z0-9-]{2,40}$" spellcheck="false" class="mono"></label>`:''}
    </div>`;
  }
  return `<div class="f${kids?' obj':''}" data-type="${f.type}" data-id="${f.id}">
    <div class="row">
      <input class="nm" data-k="name" value="${esc(f.name)}" placeholder="${t('namePh')}" aria-label="${t('nameAria')}" spellcheck="false">
      <select data-k="type" aria-label="${t('typeAria')}">${opt(TYPES,f.type)}</select>
      ${isArr?`<select data-k="itemType" aria-label="${t('itemTypeAria')}">${ITYPES.map(it=>`<option value="${it}" ${it===f.itemType?'selected':''}>${t('itemOf',it)}</option>`).join('')}</select>`:''}
      <label class="chk"><input type="checkbox" data-k="required" ${f.required?'checked':''}>${t('required')}</label>
      <span class="acts"><button data-a="open" class="${f.open?'on':''}" aria-expanded="${f.open}">${t('rules')}</button><button data-a="up" aria-label="${t('up')}">↑</button><button data-a="down" aria-label="${t('down')}">↓</button><button data-a="del" aria-label="${t('del')}">✕</button></span>
    </div>
    ${det}
    ${kids?`<div class="kids">${f.children.map(fieldHTML).join('')}<button class="add" data-a="addc">${t('addChild',esc(f.name||t('thisObj'))+(isArr?'[]':''))}</button></div>`:''}
  </div>`;
}
function renderEditor(){
  $('#fields').innerHTML=S.fields.length?S.fields.map(fieldHTML).join(''):`<p class="hint">${t('noFields')}</p>`;
  renderForm();renderOut();
}
function renderMeta(){
  for(const k of Object.keys(S.meta)){const el=$('#m_'+k);if(el)el.value=S.meta[k]}
  document.querySelectorAll('.v1o').forEach(el=>el.hidden=S.meta.mode!=='v1');
}
const fe=$('#fields');
let focusSnap=false;
fe.addEventListener('focusin',e=>{if(e.target.matches('input[type=text],input:not([type])')&&!focusSnap){snap();focusSnap=true}});
fe.addEventListener('focusout',()=>{focusSnap=false});
fe.addEventListener('input',e=>{
  const k=e.target.dataset.k;if(!k||e.target.type==='checkbox'||e.target.tagName==='SELECT')return;
  find(e.target.closest('.f').dataset.id).f[k]=e.target.value;save();renderForm();renderOut();
});
fe.addEventListener('change',e=>{
  const k=e.target.dataset.k;if(!k)return;
  const t=e.target;if(t.tagName!=='SELECT'&&t.type!=='checkbox')return;
  snap();const {f}=find(t.closest('.f').dataset.id);
  if(t.type==='checkbox')f.required=t.checked;else f[k]=t.value;
  save();renderEditor();
});
fe.addEventListener('click',e=>{
  const b=e.target.closest('button[data-a]');if(!b)return;
  const {f,l}=find(b.closest('.f').dataset.id),i=l.indexOf(f),a=b.dataset.a;
  if(a==='open'){f.open=!f.open;save();renderEditor();return}
  snap();
  if(a==='del')l.splice(i,1);
  if(a==='up'&&i>0)[l[i-1],l[i]]=[l[i],l[i-1]];
  if(a==='down'&&i<l.length-1)[l[i+1],l[i]]=[l[i],l[i+1]];
  if(a==='addc')f.children.push(nf());
  save();renderEditor();
  if(a==='addc'){const ins=b.parentElement.querySelectorAll(':scope>.f>.row>.nm');ins[ins.length-1]?.focus()}
  else document.querySelector(`.f[data-id="${f.id}"] [data-a="${a}"]`)?.focus();
});
$('#addF').onclick=()=>{snap();S.fields.push(nf());save();renderEditor();const ins=document.querySelectorAll('#fields>.f>.row>.nm');ins[ins.length-1]?.focus()};
$('#meta').addEventListener('focusin',e=>{if(e.target.tagName==='INPUT')snap()});
$('#meta').addEventListener('input',e=>{
  const k=e.target.dataset.m;if(!k)return;const M=S.meta,old=M[k],v=e.target.value;
  if(k==='kind'){if(!M.plural||M.plural===old.toLowerCase()+'s')M.plural=v.toLowerCase()+'s';
    const ck=old.replace(/^X/,'');if(!M.claimKind||M.claimKind===ck){M.claimKind=v.replace(/^X/,'');M.claimPlural=M.claimKind.toLowerCase()+'s'}}
  if(k==='mode')snap();
  M[k]=v;save();renderMeta();renderForm();renderOut();
});

/* ---------- bulk ---------- */
$('#bulkT').onclick=()=>{const b=$('#bulk');b.hidden=!b.hidden;$('#bulkT').setAttribute('aria-expanded',!b.hidden);if(!b.hidden)$('#bulkIn').focus()};
$('#bulkGo').onclick=()=>{
  const re=/^([A-Za-z_][\w-]*(?:\.[A-Za-z_][\w-]*)*)\s*:\s*(string|integer|number|boolean|object|array)(\[\])?(!)?\s*(?:=\s*(.+))?$/;
  const lines=$('#bulkIn').value.split('\n').map(s=>s.trim()).filter(Boolean);
  snap();let added=0;const bad=[],dup=[];
  for(const line of lines){
    const m=line.match(re);if(!m){bad.push(line);continue}
    const parts=m[1].split('.'),name=parts.pop();let list=S.fields;
    for(const p of parts){let o=list.find(x=>x.name===p);if(!o){o=nf({name:p,type:'object'});list.push(o)}else if(!hasKids(o)){o.type='object'}list=o.children}
    if(list.some(x=>x.name===name)){dup.push(line);continue}
    const f=nf({name,type:m[3]?'array':m[2],required:!!m[4]});
    if(m[3])f.itemType=m[2]==='array'?'string':m[2];
    if(m[5])f.enumv=m[5].split('|').map(s=>s.trim()).filter(Boolean).join(', ');
    list.push(f);added++;
  }
  save();renderEditor();
  $('#bulkIn').value=bad.join('\n');
  const codes=l=>l.map(b=>`<code>${esc(b)}</code>`).join(', ');
  $('#bulkMsg').innerHTML=`<span style="color:var(--ok)">${t('added',added)}</span>`
    +(dup.length?`<br><span style="color:var(--mut)">${t('dupSkipped')} ${codes(dup)}</span>`:'')
    +(bad.length?`<br><span style="color:var(--err)">${t('notParsed')} ${codes(bad)}</span>`:'');
};

/* ---------- form preview ---------- */
const getV=p=>p.reduce((o,k)=>o==null?undefined:o[k],S.values);
const setV=(p,val)=>{let o=S.values;for(let i=0;i<p.length-1;i++){const k=p[i];if(o[k]==null||typeof o[k]!=='object')o[k]=typeof p[i+1]==='number'?[]:{};o=o[k]}o[p[p.length-1]]=val};
function formHTML(list,path){
  return list.filter(f=>f.name).map(f=>{
    const p=[...path,f.name],ps=esc(JSON.stringify(p)),v=getV(p),id='v_'+p.join('_').replace(/[^\w]/g,'_');
    const lab=`<span class="fl">${esc(f.name)}${f.required?`<b class="req" title="${t('reqTitle')}">*</b>`:''}</span>${f.description?`<span class="hint">${esc(f.description)}</span>`:''}`;
    const err=`<span class="err" data-err="${ps}"></span>`;
    if(f.type==='object')return `<fieldset><legend>${lab}</legend>${f.children.some(c=>c.name)?formHTML(f.children,p):`<span class="hint">${t('freeObj')}</span>`}${err}</fieldset>`;
    if(f.type==='array'&&f.itemType==='object'){
      const arr=Array.isArray(v)?v:[];
      return `<fieldset><legend>${lab}</legend>${arr.map((it,i)=>`<div class="item"><div class="ih">${t('item',i+1)}<button type="button" data-rm="${ps}" data-i="${i}">${t('remove')}</button></div>${formHTML(f.children,[...p,i])}</div>`).join('')}<button type="button" class="add" data-push="${ps}">${t('addItem')}</button>${err}</fieldset>`;
    }
    let ctl;
    const dflt=f.def!==''?` (default: ${esc(f.def)})`:'';
    if(f.type==='boolean')ctl=`<select id="${id}" data-p="${ps}"><option value="">${t('noValue')}${dflt}</option><option value="true" ${v===true?'selected':''}>true</option><option value="false" ${v===false?'selected':''}>false</option></select>`;
    else if(f.type!=='array'&&f.enumv.trim())ctl=`<select id="${id}" data-p="${ps}"><option value="">${t('noValue')}${dflt}</option>${enumList(f).map(o=>`<option ${String(o)===String(v??'')?'selected':''}>${esc(o)}</option>`).join('')}</select>`;
    else{
      const num=f.type==='integer'||f.type==='number';
      const ph=f.type==='array'?t('listPh',f.itemType):f.def!==''?'default: '+f.def:f.type;
      ctl=`<input id="${id}" data-p="${ps}" ${num?'inputmode="decimal"':''} value="${esc(v??'')}" placeholder="${esc(ph)}" spellcheck="false">`;
    }
    return `<div class="fi"><label for="${id}">${lab}</label>${ctl}${err}</div>`;
  }).join('');
}
function renderForm(){
  $('#ff').innerHTML=formHTML(S.fields,[])||`<p class="hint">${t('formEmpty')}</p>`;
}
const form=$('#form');
form.addEventListener('submit',e=>e.preventDefault());
const onForm=e=>{
  const t=e.target;
  if(!t.dataset.p)return;
  const p=JSON.parse(t.dataset.p),f=fieldAt(p);
  let v=t.value;
  if(f&&f.type==='boolean')v=v===''?undefined:v==='true';
  setV(p,v);save();renderOut();
};
form.addEventListener('input',onForm);
form.addEventListener('change',e=>{if(e.target.tagName==='SELECT')onForm(e)});
form.addEventListener('click',e=>{
  const b=e.target.closest('button[data-push],button[data-rm]');if(!b)return;
  const p=JSON.parse(b.dataset.push||b.dataset.rm);let arr=getV(p);if(!Array.isArray(arr)){arr=[];setV(p,arr)}
  if(b.dataset.push)arr.push({});else arr.splice(+b.dataset.i,1);
  save();renderForm();renderOut();
});
function fieldAt(p){let list=S.fields,f;for(const k of p){if(typeof k==='number')continue;f=list.find(x=>x.name===k);if(!f)return null;list=f.children}return f}

/* ---------- validation + build ---------- */
function build(list,vals,path,errs){
  const out={};
  for(const f of list){if(!f.name)continue;
    const p=[...path,f.name],key=JSON.stringify(p);
    const r=conv(f,vals?vals[f.name]:undefined,p,errs);
    if(r===undefined){if(f.required&&f.def==='')errs[key]=errs[key]||t('eReq')}
    else out[f.name]=r;
  }
  return out;
}
function conv(f,raw,p,errs){
  const key=JSON.stringify(p),e=m=>{errs[key]=m};
  if(f.type==='object'){
    if(!f.children.some(c=>c.name))return undefined;
    const sub={},o=build(f.children,raw||{},p,sub);
    if(!Object.keys(o).length&&!f.required)return undefined;
    Object.assign(errs,sub);return Object.keys(o).length?o:undefined;
  }
  let arr;
  if(f.type==='array'){
    if(f.itemType==='object')arr=(Array.isArray(raw)?raw:[]).map((it,i)=>build(f.children,it||{},[...p,i],errs));
    else{
      if(raw==null||String(raw).trim()==='')return undefined;
      arr=String(raw).split(',').map(s=>s.trim()).filter(Boolean).map(s=>prim(f.itemType,s));
      if(arr.includes(BAD)){e(t('eItemType',f.itemType));arr=arr.filter(x=>x!==BAD)}
    }
    if(!arr.length)return undefined;
    if(f.min!==''&&arr.length<+f.min)e(t('eMinItems',f.min,arr.length));
    if(f.max!==''&&arr.length>+f.max)e(t('eMaxItems',f.max));
    return arr;
  }
  if(f.type==='boolean')return typeof raw==='boolean'?raw:undefined;
  if(raw==null||String(raw).trim()==='')return undefined;
  const v=prim(f.type,raw);
  if(v===BAD){e(t(f.type==='integer'?'eInt':'eNum'));return undefined}
  if(f.enumv.trim()&&!enumList(f).includes(v))e(t('eEnum',enumList(f).join(', ')));
  if(f.type==='string'){
    if(f.min!==''&&v.length<+f.min)e(t('eMinLen',f.min));
    if(f.max!==''&&v.length>+f.max)e(t('eMaxLen',f.max));
    if(f.pattern){try{if(!new RegExp(f.pattern).test(v))e(t('ePattern',f.pattern))}catch(x){}}
  }else{
    if(f.min!==''&&v<+f.min)e(t('eMin',f.min));
    if(f.max!==''&&v>+f.max)e(t('eMax',f.max));
  }
  return v;
}
function lint(){
  const w=[],M=S.meta;
  if(!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(M.group))w.push(t('lGroup'));
  if(!/^[A-Z][A-Za-z0-9]*$/.test(M.kind))w.push(t('lKind'));
  if(!M.plural||M.plural!==M.plural.toLowerCase())w.push(t('lPlural'));
  if(M.mode==='v1'&&!(/^[A-Z][A-Za-z0-9]*$/.test(M.claimKind)&&M.claimPlural))w.push(t('lClaim'));
  if(!/^v\d+((alpha|beta)\d+)?$/.test(M.version))w.push(t('lVersion'));
  const chk=(list,where)=>{const seen=new Set();
    for(const f of list){const at=where+(f.name||t('unnamed'));
      if(!f.name)w.push(t('lNoName',where.slice(0,-1)));
      else if(seen.has(f.name))w.push(t('lDup',at));
      else{seen.add(f.name);if(!/^[a-zA-Z][a-zA-Z0-9]*$/.test(f.name))w.push(t('lCamel',at))}
      const nn=x=>x!==''&&!isFinite(+x);
      if(nn(f.min)||nn(f.max))w.push(t('lMinMaxNum',at));
      else if(f.min!==''&&f.max!==''&&+f.min>+f.max)w.push(t('lMinGtMax',at));
      if(f.type==='string'&&f.pattern){try{new RegExp(f.pattern)}catch(x){w.push(t('lRegex',at))}}
      if(f.def!==''&&!hasKids(f)&&f.type!=='array'){const v=prim(f.type,f.def);if(v===BAD)w.push(t('lDefType',at,f.type));else if(f.enumv.trim()&&!enumList(f).includes(v))w.push(t('lDefEnum',at))}
      if(f.enumv.trim()&&f.type!=='string'&&enumList(f).some(v=>typeof v==='string'))w.push(t('lEnumType',at,f.type));
      if(f.required&&f.def!==''&&!hasKids(f))w.push(t('lReqDef',at));
      if(f.type==='object'&&!f.children.some(c=>c.name))w.push(t('lEmptyObj',at));
      if(hasKids(f))chk(f.children,at+(f.type==='array'?'[].':'.'));
    }};
  chk(S.fields,'spec.');
  return w;
}
function sch(f){
  const s={type:f.type};
  if(f.description)s.description=f.description;
  if(f.type==='object'){Object.assign(s,objSch(f.children));return s}
  if(f.type==='array'){
    s.items=f.itemType==='object'?{type:'object',...objSch(f.children)}:{type:f.itemType};
    if(f.min!=='')s.minItems=+f.min;if(f.max!=='')s.maxItems=+f.max;return s;
  }
  if(f.def!==''){const v=prim(f.type,f.def);s.default=v===BAD?f.def:v}
  if(f.type!=='boolean'&&f.enumv.trim())s.enum=enumList(f);
  if(f.type==='string'){if(f.min!=='')s.minLength=+f.min;if(f.max!=='')s.maxLength=+f.max;if(f.pattern)s.pattern=f.pattern}
  else if(f.type!=='boolean'){if(f.min!=='')s.minimum=+f.min;if(f.max!=='')s.maximum=+f.max}
  return s;
}
function objSch(list){
  const named=list.filter(f=>f.name);if(!named.length)return {'x-kubernetes-preserve-unknown-fields':true};
  const properties={},req=[];for(const f of named){properties[f.name]=sch(f);if(f.required)req.push(f.name)}
  const o={properties};if(req.length)o.required=req;return o;
}
function xrd(){
  const M=S.meta,v1=M.mode==='v1',spec={};
  if(!v1)spec.scope=M.mode==='v2c'?'Cluster':'Namespaced';
  spec.group=M.group;spec.names={kind:M.kind,plural:M.plural};
  if(v1)spec.claimNames={kind:M.claimKind,plural:M.claimPlural};
  spec.versions=[{name:M.version,served:true,referenceable:true,schema:{openAPIV3Schema:{type:'object',properties:{spec:{type:'object',...objSch(S.fields)}}}}}];
  return {apiVersion:'apiextensions.crossplane.io/'+(v1?'v1':'v2'),kind:'CompositeResourceDefinition',metadata:{name:`${M.plural}.${M.group}`},spec};
}
const dump=o=>jsyaml.dump(o,{noRefs:true,lineWidth:-1});
const hl=t=>t.split('\n').map(l=>{const m=l.match(/^(\s*(?:- )?)([^:\s'"][^:]*?)(:)(\s|$)(.*)$/);return m?`${esc(m[1])}<span class="k">${esc(m[2])}</span>:${esc(m[4]+m[5])}`:esc(l)}).join('\n');
let cnt;
function renderOut(){
  const M=S.meta,v1=M.mode==='v1',errs={};
  const spec=build(S.fields,S.values,[],errs);
  document.querySelectorAll('#form [data-err]').forEach(el=>{const m=errs[el.dataset.err]||'';el.textContent=m;const c=el.parentElement.querySelector(':scope>input,:scope>select');if(c)c.setAttribute('aria-invalid',!!m)});
  const ne=Object.keys(errs).length;
  const st=$('#status');st.className='status'+(ne?' bad':'');
  st.textContent=ne?t('stBad',ne):t('stOk');
  const meta={name:t('exName')};if(M.mode!=='v2c')meta.namespace='default';
  const claim={apiVersion:`${M.group}/${M.version}`,kind:v1?M.claimKind:M.kind,metadata:meta,spec};
  $('#claimPre').innerHTML=hl(dump(claim));
  $('#claimHint').textContent=t('claimHint',v1,ne);
  $('#xrdPre').innerHTML=hl(dump(xrd()));
  $('#xrdFile').textContent=M.plural&&M.group?`${M.plural}.${M.group}`:'CompositeResourceDefinition';
  $('#xname').textContent=M.plural&&M.group?`${M.plural}.${M.group}`:'—';
  const w=lint();
  $('#lint').innerHTML=w.length?w.map(x=>`<li>${esc(x)}</li>`).join(''):`<li class="okk">${t('lOk')}</li>`;
  let nF=0,nR=0;walk(S.fields,f=>{if(f.name){nF++;if(f.required)nR++}});
  $('#nF').textContent=nF;$('#nR').textContent=nR;$('#nE').textContent=ne;$('#nW').textContent=w.length;
  $('#nEw').className=ne?'bad':'';
}

/* ---------- import ---------- */
const KNOWN=new Set(['type','description','default','enum','properties','required','items','minimum','maximum','minLength','maxLength','pattern','minItems','maxItems','x-kubernetes-preserve-unknown-fields']);
function fromObj(o,path,lost){const req=o.required||[];return Object.entries(o.properties||{}).map(([n,s])=>fromSch(n,s||{},req.includes(n),path+n,lost))}
function fromSch(name,s,required,path,lost){
  for(const k of Object.keys(s))if(!KNOWN.has(k))lost.push(`${path}: ${k}`);
  const t=s.type||(s.properties?'object':'string'),str=x=>x==null?'':String(x);
  const f=nf({name,type:t,required,description:s.description||''});
  if(t==='array'){const it=s.items||{};f.itemType=ITYPES.includes(it.type)?it.type:'string';if(f.itemType==='object')f.children=fromObj(it,path+'[].',lost);f.min=str(s.minItems);f.max=str(s.maxItems)}
  else if(t==='object')f.children=fromObj(s,path+'.',lost);
  else{if(s.default!==undefined)f.def=str(s.default);if(Array.isArray(s.enum))f.enumv=s.enum.join(', ');
    if(t==='string'){f.min=str(s.minLength);f.max=str(s.maxLength);f.pattern=s.pattern||''}else{f.min=str(s.minimum);f.max=str(s.maximum)}}
  return f;
}
/* campos -> sintaxis de carga masiva: ruta: tipo[][!] [= a|b] */
function toBulk(list,prefix=''){
  return list.filter(f=>f.name).flatMap(f=>{
    const path=prefix+f.name,isArr=f.type==='array';
    const ty=isArr?f.itemType+'[]':f.type;
    const en=!isArr&&f.type!=='boolean'&&f.enumv.trim()?' = '+enumList(f).join('|'):'';
    return [`${path}: ${ty}${f.required?'!':''}${en}`,...(hasKids(f)?toBulk(f.children,path+'.'):[])];
  });
}
$('#impGo').onclick=()=>{
  const msg=$('#impMsg');
  try{
    if(!window.jsyaml)throw Error(t('iNoYaml'));
    const docs=jsyaml.loadAll($('#impIn').value).filter(Boolean);
    const d=docs.find(x=>x&&x.kind==='CompositeResourceDefinition');
    if(!d)throw Error(t('iNoXrd'));
    const sp=d.spec||{},vers=sp.versions||[],ver=vers.find(v=>v.referenceable)||vers[0];
    const ss=ver&&ver.schema&&ver.schema.openAPIV3Schema&&ver.schema.openAPIV3Schema.properties&&ver.schema.openAPIV3Schema.properties.spec;
    if(!ss)throw Error(t('iNoSpec'));
    const v1=/\/v1$/.test(String(d.apiVersion)),lost=[];
    snap();
    S.meta={mode:v1?'v1':sp.scope==='Cluster'?'v2c':'v2n',group:sp.group||'',kind:(sp.names||{}).kind||'',plural:(sp.names||{}).plural||'',version:ver.name||'v1alpha1',claimKind:(sp.claimNames||{}).kind||'',claimPlural:(sp.claimNames||{}).plural||''};
    S.fields=fromObj(ss,'spec.',lost);S.values={};
    save();renderMeta();renderEditor();
    $('#bulkIn').value=toBulk(S.fields).join('\n');$('#bulk').hidden=false;$('#bulkT').setAttribute('aria-expanded','true');$('#bulkMsg').textContent='';
    let n=0;walk(S.fields,()=>n++);
    msg.innerHTML=`<span style="color:var(--ok)">${t('iLoaded',n,esc(S.meta.kind),esc(ver.name),vers.length)}</span>`+(lost.length?`<br><span style="color:var(--err)">${t('iLost')} ${lost.map(x=>`<code>${esc(x)}</code>`).join(', ')}</span>`:'');
  }catch(err){msg.innerHTML=`<span style="color:var(--err)">${esc(err.message)}</span>`}
};

/* ---------- tabs, copy, undo ---------- */
document.querySelector('.tabs').addEventListener('click',e=>{
  const b=e.target.closest('[data-t]');if(!b)return;
  document.querySelectorAll('.tabs [data-t]').forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);$('#p_'+x.dataset.t).hidden=!on});
});
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-copy]');if(!b)return;
  const pre=$('#'+b.dataset.copy);
  try{await navigator.clipboard.writeText(pre.textContent);b.textContent=t('copied')}
  catch(x){const r=document.createRange();r.selectNodeContents(pre);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent=t('selected')}
  setTimeout(()=>b.textContent=t('copy'),1800);
});
$('#undo').onclick=()=>{const h=hist.pop();if(!h)return;S=JSON.parse(h);uid=Math.max(uid,maxId(S.fields)+1);save();renderMeta();renderEditor();$('#undo').disabled=!hist.length};
$('#ex').onclick=()=>{snap();S=sample();uid=maxId(S.fields)+1;save();renderMeta();renderEditor()};
$('#clr').onclick=()=>{snap();S.meta=emptyMeta(S.meta.mode);S.fields=[];S.values={};save();renderMeta();renderEditor()};

/* the ES/EN links change page; remember the choice so the English home doesn't redirect */
document.querySelector('.lang').addEventListener('click',e=>{
  const a=e.target.closest('[data-lang]');if(a)try{localStorage.setItem(LANG_KEY,a.dataset.lang)}catch(x){}
});

/* ---------- aviso de privacidad ---------- */
const priv=$('#priv'),PRIV_HASH=['#privacidad','#privacy'];
const openPriv=()=>{if(!priv.open)priv.showModal()};
$('#privT').onclick=()=>{history.replaceState(null,'',lang==='es'?'#privacidad':'#privacy');openPriv()};
priv.addEventListener('close',()=>{if(PRIV_HASH.includes(location.hash))history.replaceState(null,'',location.pathname+location.search)});
priv.addEventListener('click',e=>{if(e.target===priv)priv.close()});
window.addEventListener('hashchange',()=>{if(PRIV_HASH.includes(location.hash))openPriv()});

applyLang();renderMeta();renderEditor();
if(PRIV_HASH.includes(location.hash))openPriv();
}
