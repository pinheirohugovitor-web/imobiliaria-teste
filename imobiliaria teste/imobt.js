const $=s=>document.querySelector(s),R=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
const I=[
['Casa Maré Alta','Casa','Itanhaém','Praia do Sonho',580000,3,2,140,'#ffb454'],
['Residencial Gonzaga','Apartamento','Santos','Gonzaga',720000,2,2,86,'#7cc6d6'],
['Cobertura Horizonte','Cobertura','São Paulo','Moema',2450000,4,4,260,'#c9a7eb'],
['Sobrado das Palmeiras','Casa','Santos','Boqueirão',1150000,4,3,210,'#f28f79'],
['Studio Paulista','Apartamento','São Paulo','Bela Vista',430000,1,1,38,'#8fd1a5'],
['Chalé Cibratel','Casa','Itanhaém','Cibratel',390000,2,1,90,'#f6d365'],
['Vista Jardins','Apartamento','São Paulo','Jardins',1680000,3,3,148,'#9db4f0'],
['Cobertura Ponta da Praia','Cobertura','Santos','Ponta da Praia',1990000,3,3,190,'#f4a6c0']
].map((a,i)=>({id:i,nome:a[0],tipo:a[1],cid:a[2],bairro:a[3],preco:a[4],q:a[5],b:a[6],m:a[7],cor:a[8]}));

document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="ceu" x2="0" y2="1"><stop offset="0.0" stop-color="#4f86b8"/><stop offset="0.5" stop-color="#a9cbe0"/><stop offset="1.0" stop-color="#f6dcc0"/></linearGradient><linearGradient id="vidro" x2="1" y2="1"><stop offset="0.0" stop-color="#d9eef6"/><stop offset="0.3333333333333333" stop-color="#6f9db5"/><stop offset="0.6666666666666666" stop-color="#274a60"/><stop offset="1.0" stop-color="#7fa9bb"/></linearGradient><linearGradient id="luz" x2="0" y2="1"><stop offset="0.0" stop-color="#fff0c2"/><stop offset="0.5" stop-color="#f4b760"/><stop offset="1.0" stop-color="#9a6433"/></linearGradient><linearGradient id="parede" x2="0" y2="1"><stop offset="0.0" stop-color="#ffffff"/><stop offset="1.0" stop-color="#d5d2ca"/></linearGradient><linearGradient id="madeira" x2="0" y2="1"><stop offset="0.0" stop-color="#b9814f"/><stop offset="1.0" stop-color="#74492b"/></linearGradient><linearGradient id="agua" x2="0" y2="1"><stop offset="0.0" stop-color="#8fd6dc"/><stop offset="1.0" stop-color="#1d6f88"/></linearGradient><linearGradient id="grama" x2="0" y2="1"><stop offset="0.0" stop-color="#7c9b5c"/><stop offset="1.0" stop-color="#3f5c38"/></linearGradient><linearGradient id="piso" x2="0" y2="1"><stop offset="0.0" stop-color="#8a6446"/><stop offset="1.0" stop-color="#c59a72"/></linearGradient><linearGradient id="sala" x2="0" y2="1"><stop offset="0.0" stop-color="#f1ece3"/><stop offset="1.0" stop-color="#d8d0c3"/></linearGradient><linearGradient id="sombra" x2="0" y2="1"><stop offset="0.0" stop-color="#00000066"/><stop offset="1.0" stop-color="#00000000"/></linearGradient><radialGradient id="folha" cx=".35" cy=".3"><stop stop-color="#8fb56a"/><stop offset="1" stop-color="#1f4330"/></radialGradient><radialGradient id="brilho"><stop stop-color="#ffe2a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffc766" stop-opacity="0"/></radialGradient><filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter></defs></svg>`);
const rect=(x,y,w,h,f,r=0,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
const G=n=>`url(#${n})`;
const elipse=(x,y,rx,ry,f,a='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${a}/>`;
const sombra=(x,y,rx)=>elipse(x,y,rx,7,'#000','opacity=".35" filter="url(#blur)"');
const arvore=(x,y,r)=>sombra(x,y,r)+rect(x-3,y-r*2,6,r*2,'#4d3627')+[[0,-2.3,1],[-.7,-1.8,.75],[.7,-1.7,.7]].map(([a,b,c])=>`<circle cx="${x+a*r}" cy="${y+b*r}" r="${c*r}" fill="url(#folha)"/>`).join('');
function vidro(x,y,w,h,acesa,cols=3){
 let s=rect(x-2,y-2,w+4,h+4,'#22282c',1)+rect(x,y,w,h,G(acesa?'luz':'vidro'));
 if(!acesa)s+=`<path d="M${x+w*.15} ${y+h}L${x+w*.45} ${y}h${w*.14}L${x+w*.29} ${y+h}Z" fill="#fff" opacity=".18"/>`;
 for(let i=1;i<cols;i++)s+=rect(x+w*i/cols-1,y,2,h,'#22282c');
 return s;
}
function ripas(x,y,w,h){let s=rect(x,y,w,h,G('madeira'));for(let i=x+5;i<x+w;i+=8)s+=rect(i,y,1.5,h,'#3b2314',0,'opacity=".55"');return s}
function predio(x,n){
 if(x.tipo=='Casa')return sombra(205,212,170)
  +rect(70,125,265,85,G('parede'))+ripas(70,125,62,85)+vidro(145,140,110,70,n,4)+rect(272,150,40,60,G('madeira'))+rect(304,178,3,12,'#e8d3a2')
  +rect(120,68,200,58,G('parede'))+vidro(135,78,105,42,n)+ripas(258,68,62,58)
  +rect(108,58,224,11,'#2d3438',1)+rect(60,121,285,9,'#2d3438',1)+rect(120,130,200,14,G('sombra'))
  +rect(115,104,135,22,'#cfe8f0',0,'opacity=".3"')+rect(115,103,135,2,'#e9f4f7');
 const cob=x.tipo=='Cobertura',top=cob?52:30;
 let s=sombra(200,212,135)+rect(105,top,190,210-top,G('parede'))+ripas(105,top,34,210-top)+rect(295,top+8,22,202-top,'#8d8f8c');
 for(let y=top+10;y<170;y+=30){s+=vidro(148,y,138,20,n&&(y+x.id)%3!=0,4)+rect(140,y+21,160,5,'#f7f5f0')+rect(140,y+26,160,7,G('sombra'))+rect(142,y+11,156,10,'#bfe3ee',0,'opacity=".35"')}
 s+=vidro(160,180,80,30,n,2)+rect(148,174,104,5,'#2d3438');
 if(cob)s+=vidro(135,24,115,28,n,4)+rect(122,17,145,7,'#2d3438')+arvore(278,52,9)+rect(105,42,190,10,'#cfe8f0',0,'opacity=".4"');
 else s+=rect(100,top-6,200,7,'#2d3438');
 return s;
}
function cena(x){
 return rect(0,0,400,250,G('ceu'))+elipse(90,55,70,11,'#fff','opacity=".5" filter="url(#blur)"')+elipse(300,35,55,9,'#fff','opacity=".4" filter="url(#blur)"')
 +`<path d="M0 185Q90 135 190 180T400 160V220H0Z" fill="#6f8f8d" opacity=".55"/>`+rect(0,200,400,50,G('grama'))
 +predio(x,true)+rect(40,210,320,9,'#d9d3c7')+rect(75,222,250,24,G('agua'),3)
 +[228,234,240].map((y,i)=>rect(95+i*30,y,110,1.5,'#e8ffff',1,'opacity=".6"')).join('')
 +rect(150,223,80,21,'#ffd58a',0,'opacity=".25" filter="url(#blur)"')+arvore(40,212,24)+arvore(368,214,18);
}
function interior(x,quarto){
 let s=rect(0,0,400,170,G('sala'))+rect(0,170,400,80,G('piso'));
 for(let i=-6;i<=6;i++)s+=`<path d="M${200+i*40} 170L${200+i*95} 250" stroke="#5d3f2a" opacity=".35"/>`;
 s+=vidro(quarto?250:190,28,quarto?115:185,128,false,3)+rect(quarto?250:190,118,quarto?115:185,38,'#2f6276',0,'opacity=".55"')
  +`<path d="M190 170L375 170L330 250L90 250Z" fill="#fff" opacity=".12"/>`+sombra(165,215,140);
 if(quarto)s+=rect(55,80,185,95,G('madeira'),6)+rect(62,135,185,65,'#f6f3ee',9)+rect(75,122,70,28,'#fff',11)+rect(155,122,70,28,'#e6e2da',11)+rect(62,168,185,36,x.cor,6)+rect(62,168,185,10,G('sombra'))+rect(268,170,45,42,G('madeira'),3)+elipse(290,148,32,32,G('brilho'))+rect(281,140,18,16,'#f3dfae',3)+rect(289,156,3,14,'#333');
 else s+=elipse(170,218,140,24,'#e9e2d5')+rect(50,128,205,55,x.cor,14)+rect(50,128,205,55,G('sombra'),14)+rect(40,165,225,38,x.cor,9)+[52,122,192].map(a=>rect(a,160,68,22,'#fff',8,'opacity=".18"')).join('')+rect(65,142,34,30,'#efe6d6',8)+elipse(180,222,55,11,'#3b2a1f')+rect(176,224,8,16,'#2b1f17')+rect(165,209,22,7,'#d9d3c7',1)
  +rect(114,0,2,48,'#222')+elipse(115,70,55,45,G('brilho'))+`<path d="M95 62Q115 36 135 62Z" fill="#2d3438"/>`+rect(70,45,0,0,'none');
 return s+arvore(quarto?30:345,218,15)+rect(0,0,400,14,G('sombra'));
}
function foto(x,v=0){return `<svg viewBox="0 0 400 250" role="img" aria-label="${x.nome}">${v==0?cena(x):interior(x,v==2)}</svg>`}
let favs=[];try{favs=JSON.parse(localStorage.getItem('it-fav'))||[]}catch(e){}
let soFav=false,tm;
function toast(t){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(tm);tm=setTimeout(()=>e.style.display='none',2200)}
function favoritar(id){
 const tem=favs.includes(id);favs=tem?favs.filter(f=>f!=id):[...favs,id];
 try{localStorage.setItem('it-fav',JSON.stringify(favs))}catch(e){}
 toast(tem?'Removido dos favoritos':'Salvo nos favoritos');render();
}
function render(){
 const q=$('#q').value.toLowerCase(),max=+$('#max').value,o=+$('#ord').value;
 let l=I.filter(x=>(x.nome+x.bairro).toLowerCase().includes(q)&&(!$('#tipo').value||x.tipo==$('#tipo').value)&&(!$('#cid').value||x.cid==$('#cid').value)&&x.q>=+$('#qt').value&&x.preco<=max&&(!soFav||favs.includes(x.id)));
 if(o)l.sort((a,b)=>(a.preco-b.preco)*o);
 $('#pv').textContent=R(max);$('#n').textContent=l.length+(l.length==1?' imóvel':' imóveis');
 $('#lista').innerHTML=l.map(x=>`<article class="c"><span onclick="abrir(${x.id})">${foto(x)}</span><div><span class="price">${R(x.preco)}</span><h3>${x.nome}</h3><small>${x.bairro}, ${x.cid}</small><span>${x.q} quarto${x.q>1?'s':''}, ${x.b} banheiro${x.b>1?'s':''}, ${x.m} m²</span><div class="a"><button class="p" onclick="abrir(${x.id})">Ver detalhes</button><button onclick="favoritar(${x.id})" aria-pressed="${favs.includes(x.id)}">${favs.includes(x.id)?'♥ Salvo':'♡ Salvar'}</button></div></div></article>`).join('')||'<p>Nenhum imóvel com esses filtros. Aumente o preço máximo ou limpe os filtros.</p>';
}
function limpar(){['q','tipo','cid','ord'].forEach(i=>$('#'+i).value='');$('#qt').value=0;$('#max').value=3000000;soFav=false;$('#fav').setAttribute('aria-pressed',false);$('#fav').textContent='♡ Só favoritos';render()}
let at,v=0;
function abrir(id){at=I[id];v=0;desenha();$('#d').showModal()}
function troca(n){v=(v+n+3)%3;desenha()}
function desenha(){
 const x=at;$('#d').innerHTML=`${foto(x,v)}<div class="row"><button onclick="troca(-1)">Anterior</button><button onclick="troca(1)">Próxima</button><small style="align-self:center">${['Fachada','Sala','Quarto'][v]} (${v+1} de 3)</small></div><h3>${x.nome}</h3><p class="price">${R(x.preco)}</p><p>${x.tipo} de ${x.m} m² em ${x.bairro}, ${x.cid}. Quartos: ${x.q}. Banheiros: ${x.b}.</p><div class="row"><button class="p" onclick="ir('contato')">Agendar visita</button><button onclick="ir('simular')">Simular parcelas</button><button onclick="$('#d').close()">Fechar</button></div>`;
}
function ir(s){$('#d').close();if(s=='contato')$('#sel').value=at.nome;else{$('#v').value=at.preco;calc()}$('#'+s).scrollIntoView()}
function calc(){
 const val=+$('#v').value||0,e=+$('#e').value,n=$('#an').value*12,j=Math.pow(1.105,1/12)-1,f=val*(1-e/100);
 $('#ev').textContent=e+'% ('+R(val*e/100)+')';$('#av').textContent=$('#an').value+' anos';
 $('#parc').textContent=R(f*j/(1-Math.pow(1+j,-n)))+' por mês';
}
function rua(){
 const h=$('#hora').value/100,n=h>.5;
 let s=rect(0,0,1000,340,G('ceu'))+rect(0,0,1000,340,'#071233',0,`opacity="${h*.9}"`);
 if(n)for(let i=0;i<60;i++)s+=`<circle cx="${i*167%1000}" cy="${i*53%130}" r="1.2" fill="#fff" opacity="${h-.4}"/>`;
 s+=elipse(120+h*760,55,60,60,G('brilho'))+`<circle cx="${120+h*760}" cy="55" r="22" fill="${n?'#eef3ff':'#ffe08a'}"/>`
  +`<path d="M0 260Q200 130 420 230T1000 190V340H0Z" fill="#41676d" opacity=".55"/>`+rect(0,285,1000,55,G('grama'));
 [[-10,0],[310,2],[640,3]].forEach(([x,i])=>s+=`<g transform="translate(${x} 45) scale(.95 1.15)">${predio(I[i],n)}</g>`);
 s+=arvore(335,290,24)+arvore(668,292,20)+arvore(975,294,30)+rect(0,0,1000,340,'#06102a',0,`opacity="${n?.14:0}"`)+rect(0,296,1000,44,'#2b363c')+rect(0,318,1000,3,'#e9c46a',0,'stroke-dasharray="20"');
 $('#rua').innerHTML=s;
}
$('#sel').innerHTML=I.map(x=>`<option>${x.nome}</option>`).join('');
['q','tipo','cid','qt','ord','max'].forEach(i=>$('#'+i).addEventListener('input',render));
$('#fav').onclick=e=>{soFav=!soFav;e.target.setAttribute('aria-pressed',soFav);e.target.textContent=soFav?'♥ Mostrando favoritos':'♡ Só favoritos';render()};
['v','e','an'].forEach(i=>$('#'+i).addEventListener('input',calc));
$('#hora').oninput=rua;
$('#contato').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);$('#ok').textContent=`Pronto, ${f.get('nome')}! Visita ao ${f.get('imovel')} marcada para ${f.get('data').split('-').reverse().join('/')} (demonstração, nada foi enviado).`;e.target.reset();toast('Visita agendada')};
rua();render();calc();