const $=id=>document.getElementById(id)
const shapes={
pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
arrow:'M3 12h17m-7-7 7 7-7 7',
call:'M5 3h4l2 5-3 2q2 5 6 6l2-3 5 2v4q0 3-5 2Q5 18 3 7q-1-4 2-4Z',
chat:'M4 17a9.5 9.5 0 1 1 4 3l-6 2Z M8 10q2 5 7 5',
child:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 10v1m6-1v1m-6 4q3 3 6 0M10 3q0 5 4 3',
visit:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4',
pain:'M12 2v20M2 12h20M5 5l14 14M5 19 19 5',
tooth:'M12 5C3 0 1 8 5 14l2 6q2 4 3-2t4 0q1 6 3 2l2-6c4-6 2-14-7-9Z',
star:'M10 3Q9 12 2 13q7 1 8 9 1-8 8-9-7-1-8-10Zm9-1v6m-3-3h6',
heart:'M12 21 4 13C-3 4 8 0 12 7c4-7 15-3 8 6Z',
menu:'M3 7h18M3 16h18'}
const icon=k=>k?'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[k]+'"/></svg>':''
const btn=(go,label,ic='',cls='',arr=false)=>'<button class="'+cls+'" data-go="'+go+'">'+icon(ic)+label+(arr?icon('arrow'):'')+'</button>'
const cta=btn('request','Richiedi un appuntamento','','btn',true)
const links='<div class="links">'+btn('call','Chiama lo studio','call')+btn('chat','WhatsApp','chat')+'</div>'
const loc='<div class="label">'+icon('pin')+'Via Frejus 100 · Torino</div>'
const portraits='<div class="portraits"><div><img src="../assets/alice.jpg" alt="Dott.ssa Alice Frairia"><b>Alice Frairia</b></div><div><img src="../assets/fabrizio.jpg" alt="Dott. Fabrizio Frairia"><b>Fabrizio Frairia</b></div></div>'
const needs=[['pain','Ho dolore o un’urgenza','pain'],['prima','È la mia prima visita','visit'],['child','Cerco un dentista per mio figlio','child'],['clean','Vorrei un controllo o una pulizia','tooth'],['missing','Mi manca un dente','tooth'],['smile','Vorrei migliorare il sorriso','star'],['fear','Ho paura del dentista','heart']]
const care=[['clean','Cura e prevenzione','tooth'],['missing','Denti mancanti','tooth'],['smile','Estetica del sorriso','star'],['align','Denti allineati','star'],['child','Odontoiatria pediatrica','child']]
const rows=a=>a.map(x=>btn(...x,'',true)).join('')
const visit='<section id="prima" class="tint block"><div class="wrap"><div class="label">La prima visita</div><h2>Cosa succede in studio?</h2><div class="steps">'+[['Ci racconti','Partiamo dalle tue domande e da quello che ti ha portato qui.'],['Ti visitiamo','Controlliamo denti e gengive e ti spieghiamo quello che osserviamo.'],['Ne parliamo insieme','Se occorre una cura, discutiamo le alternative, i tempi e il preventivo.']].map(([t,d],i)=>'<div><b>0'+(i+1)+'</b><h3>'+t+'</h3><p>'+d+'</p></div>').join('')+'</div><div class="actions">'+cta+btn('fear','Hai paura del dentista?')+'</div></div></section>'
const contacts='<section id="contatti" class="dark"><div class="wrap split"><div><div class="label">Contatti e indicazioni</div><h2>Via Frejus 100<br>10139 Torino</h2><a href="https://www.google.com/maps/search/?api=1&query=Via+Frejus+100+Torino" target="_blank" rel="noopener">Apri in Google Maps</a></div><div>'+cta+links+'<p>Recapiti e orari da confermare con lo studio.</p></div></div></section>'
const variants={d:'Acqua',e:'Focus'}
let v='d',notes={d:'',e:''}
const nav={prima:'Prima visita',cure:'Trattamenti',child:'Bambini',studio:'Lo studio',contatti:'Contatti'}
const routes=[['prima','La prima visita','visit'],['child','Per i bambini','child'],['pain','Dolore o urgenza','pain']]
const short=['Cosa aspettarti','Prepararsi insieme','Come contattarci']
function render(k){
  v=k==='e'?'e':'d'
  const focusUI=v==='e'
  document.body.className=v
  document.title='Frairia · '+v.toUpperCase()+' · '+variants[v]
  $('switcher').innerHTML=Object.entries(variants).map(([id,t])=>'<button aria-label="'+id.toUpperCase()+' '+t+'" aria-pressed="'+(v===id)+'" data-go="'+id+'">'+id.toUpperCase()+'<span>'+t+'</span></button>').join('')
  const head='<header class="wrap"><button data-go="top" class="brand"><img class="original-mark" alt="" src="../studio.webp">'+(focusUI?'<span class="symbol new-mark" aria-hidden="true">'+icon('tooth')+'</span>':'<img class="new-mark" alt="" src="../mark.svg">')+'<span>Frairia<small>STUDIO DENTISTICO</small></span></button><nav id="nav" aria-label="Principale">'+Object.keys(nav).map(x=>btn(x,nav[x])).join('')+'</nav>'+btn('request','Richiedi un appuntamento','','btn')+'<button id="menu" aria-controls="nav" data-go="menu" aria-expanded="false">Menu '+icon('menu')+'</button></header>'
  const photo='<img alt="Il team dello Studio Dentistico Frairia" src="../assets/team.jpg">'
  const title=focusUI?'La prima visita.<br><em>Le tue domande.</em>':'Il tuo dentista<br><em>in via Frejus.</em>'
  const intro='<div class="intro">'+btn('contatti','Via Frejus 100 · Torino','pin','label')+'<h1>'+title+'</h1><p class="lead">Partiamo dalle tue domande. Ti spieghiamo cosa succede durante la visita e come decidiamo insieme le cure.</p>'+cta+'<p class="hint">Ti richiamiamo per concordare giorno e ora.</p>'+links+'</div>'
  const picture='<div class="picture"><div class="frame">'+photo+'</div>'+btn('studio','Conosci il team','','tag',true)+'</div>'
  const hero='<section class="hero"><div class="wrap split">'+intro+(focusUI?'':picture)+'</div></section>'
  const gallery=focusUI?'<div class="wrap gallery">'+
    btn('studio',photo+'<span>Chi ti riceve'+icon('arrow')+'</span>')+
    btn('imaging','<img src="../assets/imaging.jpg" alt="Apparecchio in studio"><span>Panoramica digitale'+icon('arrow')+'</span>')+'</div>':''
  const quick='<div class="quick wrap">'+routes.map(([id,t,i],n)=>btn(id,icon(i)+'<span>'+t+'<small>'+short[n]+'</small></span>','','',true)).join('')+'</div>'
  const directory='<section class="block wrap" id="cure"><div class="label">Trattamenti</div><h2>Di cosa hai bisogno?</h2><div class="tabs">'+btn('needs','Per esigenza')+btn('care','Per trattamento')+'</div><div class="list" id="choices">'+rows(needs)+'</div></section>'
  const team='<section class="wrap split" id="studio"><div><div class="label">Lo studio</div><h2>Alice e Fabrizio Frairia</h2><p>In via Frejus ti ricevono Alice e Fabrizio Frairia. In studio è presente un apparecchio per le radiografie panoramiche digitali.</p>'+btn('imaging','Vedi la strumentazione','','',true)+'</div>'+portraits+'</section>'
  $('site').innerHTML=head+'<main>'+hero+quick+gallery+directory+visit+team+contacts+'</main><footer class="wrap">Studio Dentistico Frairia · Bozza '+v.toUpperCase()+' · Testi e trattamenti da validare. Nessun invio attivo.</footer><div class="mobile">'+btn('call','Chiama','call')+btn('chat','WhatsApp','chat')+btn('request','Appuntamento','','btn')+'</div>'
  document.querySelectorAll('.tabs button').forEach(t=>t.setAttribute('aria-pressed',t.dataset.go==='needs'))
  window.scrollTo(0,0)
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('nav').classList.contains('open')){
    $('nav').classList.remove('open')
    $('menu').setAttribute('aria-expanded','false')
    $('menu').focus()
  }
})
const details={
child:['La visita dei bambini','Per organizzare la prima visita di tuo figlio, lascia il recapito di un adulto. Al telefono puoi chiedere come prepararlo all’incontro.','Bambini'],
clean:['Cura e prevenzione','Puoi chiedere un controllo o una seduta di igiene orale. Quando ti richiamiamo, ci accordiamo sul tipo di appuntamento.','Controllo o pulizia'],
missing:['Denti mancanti','Vuoi capire la differenza tra una protesi e un impianto? Durante la visita puoi discutere le possibilità con il dentista.','Denti mancanti'],
smile:['Estetica del sorriso','Colore, forma o posizione dei denti? Racconta al dentista quale aspetto del sorriso vorresti cambiare.','Estetica'],
align:['Denti allineati','Per informazioni su ortodonzia e allineatori puoi richiedere una visita di valutazione.','Ortodonzia'],
fear:['Se la visita ti preoccupa','Puoi parlarne quando ti richiamiamo. Prima della visita puoi chiedere cosa succederà e concordare come segnalare una pausa.','Prima visita'],
pain:['Dolore o urgenza','Per parlare con lo studio, chiama direttamente. La richiesta online non garantisce una risposta immediata.','Dolore o urgenza']}
const modal=$('modal')
function show(t,s){$('content').innerHTML='<div class="label">Bozza '+v.toUpperCase()+' · Frairia</div><h2 id="modal-title">'+t+'</h2>'+s;if(!modal.open)modal.showModal();modal.scrollTop=0;$('close').focus()}
$('close').onclick=()=>modal.close()
function request(reason='Prima visita'){
show('Richiedi un appuntamento','<p>Ti richiamiamo per concordare giorno e ora. Prova con dati di esempio, senza invio.</p><form id="form"><label>Nome<input disabled value="Persona di esempio"></label><label>Telefono<input disabled value="••• ••• ••••"></label><label>Motivo<select>'+[...new Set(Object.values(details).map(x=>x[2]).concat('Altro'))].map(t=>'<option '+(reason===t?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label>Quando preferisci essere contattato?<select><option>Indifferente</option><option>Mattina</option><option>Pomeriggio</option></select></label><label><input type="checkbox" required> Simula il consenso al ricontatto</label><button class="btn">Simula la richiesta</button></form>')
$('form').onsubmit=e=>{e.preventDefault();show('Prova completata','<p>Nessun dato inviato. Nel sito definitivo sarà lo studio a richiamarti per confermare l’appuntamento.</p>'+btn('dismiss','Torna al sito','','btn'))}}
document.addEventListener('click',e=>{
const el=e.target.closest('[data-go]');if(!el)return
let g=el.dataset.go
if(g==='menu'){el.setAttribute('aria-expanded',$('nav').classList.toggle('open'));return}
$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded',false)
if(variants[g]){if(modal.open)modal.close();try{const url=new URL(location.href);url.searchParams.set('v',g);history.replaceState(null,'',url)}catch{}render(g);return}
if(g==='review'){
show('Confronta le proposte','<p>D conserva i colori di A e spiega la visita passo per passo. E mette in primo piano i percorsi rapidi, seguiti dalle foto a colori del team e della strumentazione. Entrambe mantengono lo stesso menu.</p><p>Prova a cercare un dentista per un bambino, chiedere un appuntamento e trovare lo studio. In quale versione è più facile?</p><label>Note per '+v.toUpperCase()+' · '+variants[v]+'<textarea id="notes" placeholder="Terrei… Cambierei…"></textarea></label><small>Note temporanee, perse alla chiusura o ricarica. Nessun invio.</small><div class="actions">'+btn('download','Scarica tutte le note','','btn')+btn('dismiss','Chiudi')+'</div>');$('notes').value=notes[v];$('notes').oninput=e=>notes[v]=e.target.value;return}
if(g==='download'){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([Object.keys(notes).map(k=>k.toUpperCase()+' · '+variants[k]+'\n'+notes[k]).join('\n\n')],{type:'text/plain'}));a.download='Frairia-DE.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);return}
if(g==='dismiss'){modal.close();return}
if(g==='top'){window.scrollTo(0,0);return}
if(g==='request'||g.startsWith('req-'))return request(details[g.slice(4)]?.[2])
if(g==='call'||g==='chat')return show(g==='call'?'Chiama lo studio':'Scrivi su WhatsApp','<p>Il numero dello studio è da confermare. In questa bozza puoi provare la richiesta di ricontatto.</p>'+cta)
if(g==='imaging')return show('La panoramica digitale','<img style="width:100%;margin-top:20px;border-radius:20px" src="../assets/imaging.jpg" alt="Apparecchio per la panoramica digitale in studio">')
if(details[g])return show(details[g][0],'<p>'+details[g][1]+'</p><div class="actions">'+(g==='pain'?btn('call','Chiama lo studio','call'):'')+btn('req-'+g,'Richiedi un appuntamento','','btn')+'</div>')
if(g==='care'||g==='needs'){
let byName=g!=='needs';$('choices').innerHTML=rows(byName?care:needs);document.querySelectorAll('.tabs button').forEach(t=>t.setAttribute('aria-pressed',t.dataset.go===(byName?'care':'needs')));return}
const target=$(g)
if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView()}
})
render(new URLSearchParams(location.search).get('v'))
