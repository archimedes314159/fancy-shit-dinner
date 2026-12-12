(async function(){
async function load(path){const r=await fetch(path, { cache: 'no-cache' });if(!r.ok)throw Error(path);return r.text()}
await Promise.all(Array.from(document.querySelectorAll('[data-recipe-file]')).map(async el=>{try{el.outerHTML=await load(el.dataset.recipeFile)}catch(e){el.textContent='Rezept konnte nicht geladen werden: '+el.dataset.recipeFile}}));
try{const r=await fetch('rezepte/alt/manifest.json', { cache: 'no-cache' });if(r.ok){const list=await r.json();const results=await Promise.all(list.map(async item=>{try{return [item,await load(item.path)]}catch(e){return [item,null]}}));for(const [item,html] of results){const sec=document.getElementById(item.category);if(sec&&html)sec.insertAdjacentHTML('beforeend',html);}}}catch(e){console.warn('Altimport',e)}
(function(){function route(){var id=decodeURIComponent(location.hash.slice(1));var target=document.getElementById(id);var recipe=target&&target.matches('details.recipe')?target:null;if(recipe){recipe.open=true;target=recipe.closest('main>section')}var detail=target&&target.tagName==='SECTION';document.body.classList.toggle('detail',!!detail);document.querySelectorAll('main>section').forEach(function(el){el.classList.toggle('active',detail&&el===target)});if(recipe){recipe.scrollIntoView({block:'start'})}else{window.scrollTo(0,0)}}window.addEventListener('hashchange',route);route()})();
;

(function(){
var grid=document.querySelector('#home .tile-grid');if(!grid)return;
var sections=Array.from(document.querySelectorAll('main>section[id^="k"]'));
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