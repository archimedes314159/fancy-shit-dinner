(async function(){
async function load(path){const r=await fetch(path, { cache: 'no-cache' });if(!r.ok)throw Error(path);return r.text()}
const nav=document.createElement('nav');nav.className='site-nav';nav.setAttribute('aria-label','Rezeptnavigation');
nav.innerHTML='<a class="nav-brand" href="#start"><img src="logo-hero.svg" alt="">Fancy-Shit-Dinner</a><button class="nav-toggle" type="button" aria-expanded="false" aria-label="Menü öffnen">☰</button><div class="nav-items"><a href="#start">Startseite</a></div>';
document.body.prepend(nav);
const menu=nav.querySelector('.nav-items'),toggle=nav.querySelector('.nav-toggle');
toggle.onclick=()=>{const open=nav.classList.toggle('menu-open');toggle.setAttribute('aria-expanded',String(open))};
function navState(){nav.classList.toggle('solid',window.scrollY>20||document.body.classList.contains('detail'))}
window.addEventListener('scroll',navState,{passive:true});
function closeMenus(){nav.querySelectorAll('details').forEach(d=>d.open=false);nav.classList.remove('menu-open');toggle.setAttribute('aria-expanded','false')}
document.addEventListener('click',e=>{if(!nav.contains(e.target))closeMenus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenus()});
window.addEventListener('hashchange',()=>requestAnimationFrame(navState));navState();
await Promise.all(Array.from(document.querySelectorAll('[data-recipe-file]')).map(async el=>{try{el.outerHTML=await load(el.dataset.recipeFile)}catch(e){el.textContent='Rezept konnte nicht geladen werden: '+el.dataset.recipeFile}}));
try{const r=await fetch('rezepte/alt/manifest.json', { cache: 'no-cache' });if(r.ok){const list=await r.json();const results=await Promise.all(list.map(async item=>{try{return [item,await load(item.path)]}catch(e){return [item,null]}}));for(const [item,html] of results){const sec=document.getElementById(item.category);if(sec&&html)sec.insertAdjacentHTML('beforeend',html);}}}catch(e){console.warn('Altimport',e)}

/* Einheitliche Druckfunktion für alle geladenen Rezepte. */
(function(){
 for(const recipe of document.querySelectorAll('details.recipe')){
  const article=recipe.querySelector('article');if(!article)continue;
  const heading=article.querySelector('h2');
  if(heading){
   let wrap=heading.closest('.recipe-heading-with-logo');
   if(!wrap){wrap=document.createElement('div');wrap.className='recipe-heading-with-logo';heading.before(wrap);wrap.append(heading)}
   if(!wrap.querySelector('.recipe-heading-logo')){const logo=document.createElement('img');logo.src='logo.svg';logo.alt='Fancy-Shit-Dinner-Logo';logo.className='recipe-heading-logo';wrap.append(logo)}
  }
  let button=article.querySelector('.recipe-pdf-button');
  if(!button){button=document.createElement('button');button.type='button';button.className='recipe-pdf-button';button.textContent='Rezept als PDF drucken';article.prepend(button)}
  button.removeAttribute('onclick');
  button.addEventListener('click',function(){
   recipe.open=true;document.body.classList.add('printing-recipe');recipe.classList.add('print-target');
   const clean=()=>{document.body.classList.remove('printing-recipe');recipe.classList.remove('print-target');window.removeEventListener('afterprint',clean)};
   window.addEventListener('afterprint',clean);window.print();
  });
 }
})();

(function(){function route(){var id=decodeURIComponent(location.hash.slice(1));var target=document.getElementById(id);var recipe=target&&target.matches('details.recipe')?target:null;if(recipe){recipe.open=true;target=recipe.closest('main>section')}var detail=target&&target.tagName==='SECTION';document.body.classList.toggle('detail',!!detail);document.querySelectorAll('main>section').forEach(function(el){el.classList.toggle('active',detail&&el===target)});if(recipe){recipe.scrollIntoView({block:'start'})}else{window.scrollTo(0,0)}}window.addEventListener('hashchange',route);route()})();
;

(function(){
var grid=document.querySelector('#home .tile-grid');if(!grid)return;
var sections=Array.from(document.querySelectorAll('main>section[id^="k"]'));
var labels={k0:'Pasten & Soßen',k1:'Suppen',k2:'Teige',k3:'Salate & Beilagen',k5:'Pasta & Sugo',k6:'Vegetarisches',k7:'Indisch & Ostasiatisch',k8:'Hauptspeisen',k9:'Nachspeisen'};
sections.forEach(sec=>{
 const group=document.createElement('details');group.className='nav-group';
 const title=document.createElement('summary');title.textContent=labels[sec.id]||sec.querySelector('h2').textContent;group.append(title);
 const panel=document.createElement('div');panel.className='nav-dropdown';
 const all=document.createElement('a');all.href='#'+sec.id;all.textContent='Alle Rezepte';panel.append(all);
 sec.querySelectorAll('details.recipe').forEach((d,i)=>{
 if(!d.id)d.id=sec.id+'-rezept-'+(i+1);
 const a=document.createElement('a');a.href='#'+d.id;a.textContent=d.querySelector('summary').textContent.replace(/\s*·?\s*(?:Testrezept|Rezept) öffnen\s*/gi,'').trim();
 a.addEventListener('click',()=>{d.open=true;if(location.hash===a.hash)d.scrollIntoView({block:'start'})});panel.append(a);
 });
 group.append(panel);menu.append(group);
 group.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&window.innerWidth>1450)group.open=true});
 group.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&window.innerWidth>1450)group.open=false});
 group.addEventListener('toggle',()=>{if(group.open)menu.querySelectorAll('details').forEach(other=>{if(other!==group)other.open=false})});
});
const shopping=document.createElement('a');shopping.href='#einkaufslisten';shopping.textContent='Einkaufslisten';menu.append(shopping);
window.dispatchEvent(new Event('hashchange'));navState();
var photos={k0:'saucen.jpg',k1:'suppen.jpg',k2:'teige.jpg',k3:'beilagen.jpg',k5:'pasta.jpg',k6:'vegetarisch.jpg',k7:'asiatisch.jpg',k8:'hauptspeisen.jpg'};
grid.innerHTML='';
sections.forEach(function(sec){
 var row=document.createElement('div');row.className='category-row';
 var h=document.createElement('h2');h.textContent=(sec.querySelector('h2')||{}).textContent||sec.id;row.appendChild(h);
 var content=document.createElement('div');content.className='category-content';
 var visual=document.createElement('div');visual.className='category-visual'+(photos[sec.id]?'':' no-photo');
 if(photos[sec.id]){var img=document.createElement('img');img.src=photos[sec.id];img.alt='Foto zur Kategorie '+h.textContent;img.loading='lazy';visual.appendChild(img)}
 else{var label=document.createElement('span');label.textContent=h.textContent;visual.appendChild(label)}
 content.appendChild(visual);
 var links=document.createElement('div');links.className='category-links';
 sec.querySelectorAll('.names span').forEach(function(n){var span=document.createElement('span');span.textContent=n.textContent;links.appendChild(span)});
 sec.querySelectorAll('details.recipe').forEach(function(d,i){var summary=d.querySelector('summary');if(!summary)return;var a=document.createElement('a');a.href='#'+sec.id;a.textContent=summary.textContent.replace(/\s*(?:Testrezept|Rezept) öffnen\s*/gi,'').trim();a.addEventListener('click',function(){d.open=true});links.appendChild(a)});
 if(!links.children.length){var p=document.createElement('span');p.className='not-yet';p.textContent='Rezepte folgen';links.appendChild(p)}
 content.appendChild(links);row.appendChild(content);grid.appendChild(row);
});
})();

})();