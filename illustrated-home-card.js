/* Illustrated Home Card: rooms drawn as a doll's house, driven by live Home Assistant states. */
(()=>{
const VERSION='1.0.0';
const R=(x,y,w,h,f,rx=0,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${o}/>`;
const C=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const P=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const L=(d,s,w=4,o='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const G=(c,s,o='')=>`<g class="${c}" ${o}>${s}</g>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);

/* Reusable props */
const win=(x,y,w,h,fr)=>R(x,y,w,h,fr,6)+R(x+6,y+6,w-12,h-12,'var(--glass)',3)+P(`M${x+6} ${y+6}h${w*.2}q-2 ${h*.5} -${w*.12} ${h-12}h-${w*.08}z`,'#fff','opacity=".75"')+P(`M${x+w-6} ${y+6}h-${w*.2}q2 ${h*.5} ${w*.12} ${h-12}h${w*.08}z`,'#fff','opacity=".75"');
const fan=(x,c)=>G('fan',R(x-1.5,0,3,30,c)+G('blades',P(`M${x-6} 32 L${x-42} 28 v7 L${x-6} 35z M${x+6} 32 L${x+42} 28 v7 L${x+6} 35z`,c),`style="transform-origin:${x}px 32px"`)+R(x-9,27,18,9,c,3));
const ac=(x,y,c)=>G('ac',R(x,y,84,24,'#fdfaf4',6)+R(x+8,y+17,68,3,c,1.5)+C(x+75,y+8,2,'#b9b4aa','class="led"')+G('air',[14,36,58].map(i=>L(`M${x+i} ${y+30}q6 7 0 14t0 14`,'#eaf8ff',3)).join('')));
const notes=(x,y,c)=>G('notes',`<text x="${x}" y="${y}" font-size="20" fill="${c}">♫</text><text x="${x+16}" y="${y+14}" font-size="14" fill="${c}">♪</text>`);
const glow=(x,y,r)=>C(x,y,r,'#fff3b8','class="glow"');
const plant=(x,y,p)=>P(`M${x} ${y}q-26 -18 -22 -46q20 12 22 40q2 -34 14 -52q14 26 -8 58z`,'#35734f')+P(`M${x-14} ${y}h30l-4 26h-22z`,p);
const lamp=(x,y,s,b)=>R(x-1.5,y+20,3,18,b)+P(`M${x-9} ${y}h18l6 22h-30z`,s);

/* Each scene is W wide and 276 high; the floor starts at y=222. */
const SCENES={
 living:()=>win(44,66,120,72,'#fbe6df')+fan(178,'#6e2c35')+ac(272,54,'#d98880')
  +glow(222,118,62)+R(220.5,112,3,106,'#6e2c35')+R(208,217,28,5,'#6e2c35',2)+P('M209 88h26l9 30h-44z','#fff0c9')
  +R(36,216,7,8,'#6e2c35')+R(186,216,7,8,'#6e2c35')+R(48,146,134,56,'#b4506a',14)+R(26,166,26,50,'#b4506a',11)+R(178,166,26,50,'#b4506a',11)+R(28,184,174,32,'#a04560',8)
  +G('someone',C(116,146,12,'#d99a76')+P('M104 143q2 -14 14 -13q12 0 11 12q-14 -5 -25 1z','#3b2723')+P('M94 190q0 -32 22 -32t22 32z','#4d7fa3'))
  +R(62,160,30,28,'#fbe6df',7)+R(146,160,30,28,'#f3c65f',7)
  +C(362,146,74,'#dfeaff','class="tvglow"')+R(306,114,110,62,'#6e2c35',5)+R(310,118,102,54,'#352a35',3)
  +G('screen',R(310,118,102,54,'#a9d0f0',3)+C(386,132,8,'#fff0c9')+P('M310 152q26 -22 52 -4t50 -6v27q0 3 -3 3h-96q-3 0 -3 -3z','#4a7fb5'))
  +R(298,192,126,20,'#6e2c35',5)+R(306,212,6,10,'#6e2c35')+R(410,212,6,10,'#6e2c35')+R(358,176,6,16,'#6e2c35')
  +G('pur',R(433,188,16,34,'#e9edf2',5)+R(434,142,14,48,'none',7,'stroke="#8fa3bd" stroke-width="4"')+G('puff',L('M428 150q-7 5 -1 11M428 168q-7 5 -1 11','#fff',3)))
  +notes(424,112,'#4b1f27')+G('vac',R(30,240,48,12,'#3a2430',6)+R(43,235,22,6,'#f3c65f',3)+C(39,246,2,'#9fe0c0')),
 kitchen:()=>R(14,62,66,44,'#2c5c7e',3)+P('M96 62h44v24l10 18h-64l10 -18z','#eef5fb')+glow(118,128,40)+R(20,166,152,56,'#2c5c7e',3)+R(28,176,36,40,'#5d90b3',4)+R(128,176,36,40,'#5d90b3',4)+R(78,186,36,3,'#e88f4e',1)+R(14,156,164,10,'#fff',3)
  +R(98,134,40,22,'#c4533a',5)+R(92,139,52,5,'#a8432e',2)+R(28,132,9,24,'#e88f4e',3)+R(42,140,8,16,'#fff',3)
  +R(196,84,60,138,'#eef5fb',7)+R(196,132,60,3,'#b7d3e6')+R(203,102,4,20,'#b7d3e6',2)+R(203,146,4,28,'#b7d3e6',2)
  +R(58,138,22,18,'#e9e4dc',7)+notes(56,126,'#17354b'),
 entrance:()=>glow(85,130,80)+R(40,72,90,150,'#8a4f1d',4)+R(47,79,76,143,'#4a2c14',2)
  +G('doorshut',R(47,79,76,143,'#c9772f',2)+R(57,92,56,46,'#b0621f',3)+R(57,150,56,58,'#b0621f',3)+C(113,146,4,'#ffe08a'))
  +G('dooropen',R(47,79,76,143,'#ffe9b0',2)+P('M47 79l30 14v129h-30z','#c9772f')+C(71,158,3,'#ffe08a'))
  +R(36,222,98,7,'#7a4a2a',2),
 balcony:()=>R(0,0,276,222,'var(--glass)')+[[14,40],[62,70],[112,52],[160,84],[216,60]].map(([x,h],i)=>R(x,222-h-28,42,h+28,i%2?'#7fa79b':'#93b8aa',2)+[0,1,2,3].map(j=>R(x+7,200-h+j*15,7,7,'var(--pane)',1)+R(x+25,200-h+j*15,7,7,'var(--pane)',1)).join('')).join('')
  +G('rain',[30,72,116,158,204,246].map((x,i)=>L(`M${x} ${56+i%3*16}l-6 16`,'#dff1ff',3)).join(''))
  +L('M0 58q46 24 92 6t92 4t92 -8','#2f6b4c',2.5)+[24,68,114,160,206,250].map((x,i)=>{const y=[66,69,62,68,70,65][i]+4;return glow(x,y,15)+C(x,y,5,'#fff3b8')}).join('')
  +plant(46,196,'#c4683a')+plant(226,196,'#e0a040')+R(98,186,68,6,'#a5713f',2)+R(106,192,5,30,'#a5713f')+R(153,192,5,30,'#a5713f')
  +R(0,164,276,5,'#2f6b4c')+[...Array(12)].map((_,i)=>R(8+i*24,166,3.5,58,'#2f6b4c')).join(''),
 bedroom:()=>win(26,66,78,72,'#f3e9f3')+fan(210,'#7d6291')+ac(286,54,'#b48fbb')+glow(80,166,48)+glow(352,166,48)
  +R(120,122,188,90,'#8f7296',14)+R(136,146,72,32,'#f6ecf6',9)+R(220,146,72,32,'#f6ecf6',9)
  +G('someone',C(172,158,13,'#d99a76')+P('M159 155q2 -14 14 -13q12 0 12 13q-14 -6 -26 0z','#3b2723')+`<text x="190" y="136" font-size="16" fill="#5b4270">z z</text>`)
  +R(114,172,200,12,'#f6ecf6',5)+R(116,182,196,36,'#ad87b5',8)+R(124,217,8,6,'#8f7296')+R(296,217,8,6,'#8f7296')
  +R(62,182,38,40,'#8f7296',4)+R(332,182,38,40,'#8f7296',4)+lamp(80,144,'#fbf0dc','#7d6291')+lamp(352,144,'#fbf0dc','#7d6291')
  +G('pur',R(390,170,32,52,'#fdfaf4',9)+C(406,185,8,'#cfd6dd')+C(406,185,3,'#8c98a5')+R(397,202,18,3,'#d7dbe0',1)+R(397,208,18,3,'#d7dbe0',1)+G('puff',L('M398 160q5 -7 0 -14M412 160q5 -7 0 -14','#fff',3))),
 study:()=>win(30,66,100,72,'#d9ebe5')+fan(212,'#2b5f58')+glow(74,146,46)
  +R(48,164,172,8,'#2b5f58',2)+R(56,172,7,50,'#2b5f58')+R(205,172,7,50,'#2b5f58')+R(140,122,62,36,'#24413f',4)+R(145,127,52,26,'#4b8f87',2)+R(167,158,8,7,'#24413f')+lamp(74,126,'#fff0c9','#2b5f58')
  +R(94,146,8,46,'#e08a45',4)+R(92,188,44,8,'#e08a45',4)+R(112,196,5,18,'#e08a45')+R(98,213,34,5,'#e08a45',2)
  +R(306,82,92,140,'#2b5f58',4)+[0,1,2].map(i=>R(313,90+i*43,78,36,'#4b8f87',2)+[['#e08a45',9,28],['#fff',7,24],['#c4533a',9,30],['#f3c65f',8,26],['#e08a45',8,22]].slice(i%2,4+i%2).map(([f,w,h],j)=>R(318+j*13+i*4,126+i*43-h,w,h,f,1)).join('')).join('')
  +G('dock',R(218,216,48,6,'#24413f',2)+R(233,198,18,20,'#e9edf2',4)+G('docked',R(200,238,48,12,'#24303a',6)+R(213,233,22,6,'#f3c65f',3)+C(209,244,2,'#9fe0c0'))),
 bathroom:()=>glow(64,110,46)+C(64,110,30,'#2f6474')+C(64,110,24,'#eef7fa')+R(38,158,52,8,'#fff',3)+P('M44 166h40l-6 22h-28z','#eef7fa')+R(60,188,8,34,'#eef7fa')
  +L('M262 210V80q0 -14 -16 -14h-10','#2f6474',4)+R(224,64,20,8,'#2f6474',3)
  +P('M196 158q-4 -18 12 -18q11 0 11 11q12 4 9 11h-32z','#f3b53f')+C(208,147,1.7,'#3b2723')+P('M219 148h9l-9 5z','#d9632f')
  +P('M130 162h134q-2 48 -28 50h-78q-26 -2 -28 -50z','#fff')+R(124,156,146,9,'#fff',4)+R(152,211,9,11,'#2f6474',3)+R(232,211,9,11,'#2f6474',3)};
const W={living:460,kitchen:280,entrance:170,balcony:276,bedroom:440,study:440,bathroom:314};
const COL={living:['#e79a90','#cd7f77'],kitchen:['#86b5d8','#689bbf'],entrance:['#f0ab46','#d6912f'],balcony:['#8fc3a3','#71a685'],bedroom:['#e0cfdf','#c1a3c8'],study:['#7dafa7','#5f9189'],bathroom:['#93cad8','#73b0bf']};
const NAME={living:'Living',kitchen:'Kitchen',entrance:'Entrance',balcony:'Balcony',bedroom:'Bedroom',study:'Study',bathroom:'Bathroom'};
const WIDE=[['bedroom','kitchen','bathroom','entrance'],['living','study','balcony']];
const NARROW=[['living'],['bedroom'],['kitchen','entrance'],['study'],['balcony','bathroom']];
const BTN=[['ac','mdi:air-conditioner','AC'],['purifier','mdi:air-purifier','Air purifier'],['fan','mdi:ceiling-fan','Fan'],['light','mdi:lightbulb-outline','Light'],['vacuum','mdi:robot-vacuum','Robot vacuum'],['speaker','mdi:speaker','Speaker']];
const TOGGLE=['light','fan','purifier'];
const CSS=`
:host{display:block;--ink:#2b231c;--glass:#c6dfe4;--pane:#dcefe6}
*{box-sizing:border-box}
.page{position:relative;min-height:calc(100vh - var(--header-height,56px));padding:clamp(12px,2vw,32px);color:var(--ink);background:linear-gradient(var(--s1),var(--s2) 45%);--s1:#d6e5e3;--s2:#dbdcd0;overflow:hidden;font-family:Figtree,"Avenir Next",Avenir,Nunito,Roboto,sans-serif;display:flex;flex-direction:column;justify-content:center;transition:color 1s}
.dusk{--s1:#f0b98f;--s2:#d9b3ac;--glass:#f3bd8e;--pane:#ffe49a}
.night{--s1:#18223c;--s2:#333a58;--ink:#f4eee2;--glass:#2b3a63;--pane:#ffe49a}
.wrap{position:relative;width:100%;max-width:calc((100vh - var(--header-height,56px) - 60px)*1.62);margin:0 auto;container-type:inline-size}
.narrow .wrap{max-width:620px}
.hills{position:absolute;left:0;right:0;top:90px;width:100%;height:calc(100% - 90px);opacity:.12;pointer-events:none}
.orb{position:absolute;top:10%;width:clamp(44px,6cqw,84px);aspect-ratio:1;border-radius:50%;background:#f5c45a;transform:translateX(-50%)}
.night .orb{background:#f4eed6;box-shadow:inset -.8em -.3em 0 #d9d2b8}
.cloudy .orb{opacity:.55}
.head{position:relative;display:flex;align-items:center;gap:2.2cqw;margin-bottom:2.6cqw;min-height:9cqw}
.clock{font-size:clamp(52px,8.6cqw,124px);font-weight:600;line-height:1;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.date{font-size:clamp(15px,1.9cqw,27px);font-weight:600;line-height:1.35}
.date small{display:block;font-size:.84em;font-weight:400;opacity:.8}
.right{margin-left:auto;display:flex;gap:clamp(6px,2.4cqw,36px);align-items:flex-end}
.stat{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;min-height:52px;min-width:52px;padding:4px 6px;border-radius:12px;font-size:clamp(13px,1.5cqw,21px);font-weight:600;white-space:nowrap}
.stat ha-icon{--mdc-icon-size:clamp(26px,2.9cqw,42px)}
.stat svg.sp{width:clamp(70px,8.6cqw,120px);height:clamp(20px,2.4cqw,34px)}
.stat:focus-visible,.btn:focus-visible,.temp:focus-visible,.hit:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.stat.arm{background:#c4533a;color:#fff}
.house{background:#fdf8ee;padding:.65cqw;border-radius:1.2cqw;display:flex;flex-direction:column;gap:.65cqw;position:relative}
.night .house{background:#e9dfcc}
.narrow .house{padding:7px;gap:7px;border-radius:14px}.row{display:flex;gap:inherit}
.room{position:relative;min-width:0;border-radius:6px;overflow:hidden;container-type:inline-size;color:#231a14}
.room>svg{position:absolute;inset:0;width:100%;height:100%}
.dim{position:absolute;inset:0;background:#141a3a;opacity:0;pointer-events:none;transition:opacity .6s}
.night .dim{opacity:.2}.night .has-light .dim{opacity:.42}.night .light-on .dim{opacity:0}
.name{position:absolute;top:5.2%;left:calc(16/var(--w)*100cqw);font-weight:600;font-size:max(14px,calc(20/var(--w)*100cqw));line-height:1.2;pointer-events:none}
.temp{all:unset;position:absolute;top:5.2%;right:calc(12/var(--w)*100cqw);font-weight:600;font-size:max(14px,calc(20/var(--w)*100cqw));cursor:pointer;text-align:right}
.temp.low{top:auto;bottom:4%;right:0;left:0;text-align:center}
.has-light .temp.low{right:auto;left:calc(14/var(--w)*100cqw)}
.temp small{display:block;font-size:.68em;font-weight:500}
.night .room:not(.light-on) .name,.night .room:not(.light-on) .temp{color:#fff}
.btns{position:absolute;right:calc(6/var(--w)*100cqw);bottom:2.2%;display:flex;gap:calc(7/var(--w)*100cqw)}
.btn{all:unset;cursor:pointer;width:max(42px,calc(54/var(--w)*100cqw));height:max(36px,calc(47/var(--w)*100cqw));border-radius:calc(14/var(--w)*100cqw);background:rgba(255,255,255,.45);display:grid;place-items:center;transition:background .3s,transform .1s;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.btn:active{transform:scale(.94)}
.btn ha-icon{--mdc-icon-size:max(21px,calc(25/var(--w)*100cqw));display:flex}
.btn.on{background:#ffdc78}.btn.na{opacity:.4}
.hit{cursor:pointer}
.no-fan .fan,.no-ac .ac,.no-purifier .pur,.no-vacuum .dock{display:none}
.blades{animation:spin .5s linear infinite;animation-play-state:paused}.fan-on .blades{animation-play-state:running}
@keyframes spin{0%{transform:scaleX(1)}50%{transform:scaleX(.15)}100%{transform:scaleX(1)}}
.glow,.tvglow{opacity:0;transition:opacity .6s}.light-on .glow{opacity:.55}.tv-on .tvglow{opacity:.35}
.screen,.air,.notes,.someone,.puff,.vac,.dooropen,.rain{opacity:0;transition:opacity .5s}
.tv-on .screen{opacity:1;animation:hue 14s ease-in-out infinite}
@keyframes hue{50%{filter:hue-rotate(150deg)}}
.ac-on .air{opacity:.95;animation:blow 1.6s ease-in-out infinite}.ac-on .led{fill:#3fb27f}
.pur-on .puff{opacity:.9;animation:blow 1.8s ease-in-out infinite}.pur-na .pur{opacity:.45}
@keyframes blow{50%{transform:translateY(4px)}}
.music .notes{opacity:1;animation:bob 1.8s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-6px)}}
.motion .someone{opacity:1}
.cleaning .vac{opacity:1;animation:roam 14s ease-in-out infinite}@keyframes roam{50%{transform:translateX(150px)}}
.away .docked{opacity:0}
.door-open .dooropen{opacity:1}.door-open .doorshut{opacity:0}
.wet .rain{opacity:.9;animation:fall .7s linear infinite}@keyframes fall{to{transform:translate(-6px,16px)}}
.narrow .head{flex-wrap:wrap;gap:4px 14px;margin-bottom:12px}.narrow .right{margin:4px 0 0;width:100%;justify-content:space-between}.narrow .orb{top:0;left:88%!important}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;

class IllustratedHomeCard extends HTMLElement{
 static getStubConfig(){return{rooms:{living:{light:'light.living_room'}}}}
 setConfig(c){
  const rooms=c?.rooms;
  if(!rooms||typeof rooms!='object'||Array.isArray(rooms))throw new Error('illustrated-home-card: "rooms" is required');
  const keys=[...Object.keys(rooms),...(c.layout||[]).flat(),...(c.layout_narrow||[]).flat()];
  const bad=keys.find(k=>!W[k]);
  if(bad)throw new Error(`illustrated-home-card: unknown room "${bad}". Use: ${Object.keys(W).join(', ')}`);
  this._c=c;this._mode=null;if(this.isConnected)this._build();
 }
 set hass(h){const first=!this._h;this._h=h;if(this._mode){this._update();if(first){this._tick();this._hist()}}}
 getCardSize(){return 12}
 getGridOptions(){return{columns:'full'}}
 connectedCallback(){this.style.display='block';if(!this.shadowRoot)this.attachShadow({mode:'open'});this._ro=new ResizeObserver(()=>this._build());this._ro.observe(this);this._t=setInterval(()=>this._tick(),1000);this._ht=setInterval(()=>this._hist(),600000);this._build()}
 disconnectedCallback(){this._ro?.disconnect();clearInterval(this._t);clearInterval(this._ht);clearTimeout(this._at)}
 _s(id){return this._h?.states[id]}
 _room(k){return this._c.rooms[k]||{}}
 _more(id){if(id)this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}))}
 _rows(m){
  const keep=rows=>rows.map(r=>r.filter(k=>this._c.rooms[k]!==undefined)).filter(r=>r.length);
  return keep(m=='wide'?this._c.layout||WIDE:this._c.layout_narrow||NARROW);
 }
 _build(){
  const w=this.clientWidth;if(!w||!this._c)return;
  const m=w<720?'narrow':'wide';if(m===this._mode)return;this._mode=m;
  const c=this._c,door=c.rooms.entrance?.door,chart=c.history_sensor;
  const room=k=>{
   const o=this._room(k),name=esc(o.name||NAME[k]),info=o.temperature||o.door||o.pm25||o.humidity||(k=='balcony'&&c.weather);
   const none=['fan','ac','purifier','vacuum'].filter(t=>!o[t]).map(t=>'no-'+t).join(' ');
   return `<div class="room ${o.light?'has-light':''} ${none}" data-r="${k}" style="flex:${W[k]} ${W[k]} 0;aspect-ratio:${W[k]}/276;--w:${W[k]};background:linear-gradient(${COL[k][0]} 80.4%,${COL[k][1]} 80.4%)"><svg viewBox="0 0 ${W[k]} 276" aria-hidden="true">${SCENES[k]()}</svg><div class="dim"></div>`
   +(k=='living'&&o.tv?`<svg viewBox="0 0 460 276" style="pointer-events:none"><rect class="hit" data-more="${esc(o.tv)}" tabindex="0" role="button" aria-label="TV" x="300" y="110" width="124" height="82" fill="transparent" style="pointer-events:all"/></svg>`:'')
   +`<div class="name">${name}</div>`+(info?`<button class="temp ${k=='entrance'?'low':''}" data-more="${esc(info)}"></button>`:'')
   +`<div class="btns">${BTN.filter(b=>o[b[0]]).map(([t,i,n])=>`<button class="btn" data-t="${t}" data-e="${esc(o[t])}" aria-label="${name} ${n}" title="${n}"><ha-icon icon="${i}"></ha-icon></button>`).join('')}</div></div>`};
  this.shadowRoot.innerHTML=`<style>${CSS}</style><div class="page ${m}"><svg class="hills" viewBox="0 0 1200 800" preserveAspectRatio="none"><path d="M0 60Q200 0 420 50T860 40T1200 50V800H0z" fill="#7f9a90"/></svg><div class="wrap"><div class="orb"></div><div class="head"><div class="clock"></div><div class="date"></div><div class="right">`
   +(c.all_off?'<button class="stat" data-alloff><ha-icon icon="mdi:power"></ha-icon><span>All off</span></button>':'')
   +(door?`<button class="stat" data-more="${esc(door)}"><ha-icon class="di"></ha-icon><span class="dl"></span></button>`:'')
   +(chart?`<button class="stat" data-more="${esc(chart)}"><svg viewBox="0 0 120 34" class="sp"></svg><span class="tl"></span></button>`:'')
   +`</div></div><div class="house">${this._rows(m).map(r=>`<div class="row">${r.map(room).join('')}</div>`).join('')}</div></div></div>`;
  const q=s=>this.shadowRoot.querySelectorAll(s);
  q('[data-more]').forEach(e=>{e.addEventListener('click',()=>this._more(e.dataset.more));if(e.tagName=='rect')e.addEventListener('keydown',v=>{if(v.key=='Enter'||v.key==' '){v.preventDefault();this._more(e.dataset.more)}})});
  q('.btn').forEach(b=>{let t,held;b.addEventListener('pointerdown',()=>{held=false;t=setTimeout(()=>{held=true;this._more(b.dataset.e)},550)});['pointerup','pointerleave','pointercancel'].forEach(v=>b.addEventListener(v,()=>clearTimeout(t)));b.addEventListener('contextmenu',v=>v.preventDefault());b.addEventListener('click',()=>{if(held){held=false;return}this._tap(b.dataset.t,b.dataset.e)})});
  const a=this.shadowRoot.querySelector('[data-alloff]');
  a?.addEventListener('click',()=>{const s=a.querySelector('span');clearTimeout(this._at);const reset=()=>{a.classList.remove('arm');s.textContent='All off'};if(a.classList.contains('arm')){reset();this._h.callService('homeassistant','turn_on',{entity_id:c.all_off})}else{a.classList.add('arm');s.textContent='Tap again';this._at=setTimeout(reset,4000)}});
  this._tick();if(this._h){this._update();this._hist()}
 }
 _tap(t,e){const s=this._s(e);if(!s||s.state=='unavailable'||!TOGGLE.includes(t))return this._more(e);this._h.callService('homeassistant','toggle',{entity_id:e})}
 _tick(){
  const r=this.shadowRoot,k=r?.querySelector('.clock');if(!k)return;
  const n=this._c.preview_time?new Date(this._c.preview_time):new Date(),tz=this._h?.config?.time_zone,f=o=>new Intl.DateTimeFormat('en-GB',{timeZone:tz,...o}).format(n);
  const c=f({hour:'2-digit',minute:'2-digit'});if(c===k.textContent)return;
  k.textContent=c;this._date=f({weekday:'long',day:'numeric',month:'short'});
  const [h,m]=c.split(':').map(Number),x=((h+m/60-7+24)%24)%12/12;r.querySelector('.orb').style.left=44+x*14+'%';
  if(this._h)this._update();
 }
 _update(){
  const r=this.shadowRoot,c=this._c,p=r.querySelector('.page');if(!p)return;
  const list=x=>[].concat(x||[]),on=id=>list(id).some(i=>this._s(i)?.state=='on'),na=i=>!this._s(i)||['unavailable','unknown'].includes(this._s(i).state);
  const num=id=>{const v=parseFloat(this._s(id)?.state);return isNaN(v)?null:v.toFixed(0)};
  const w=this._s(c.weather),el=this._s('sun.sun')?.attributes.elevation??30,ph=c.phase||(el>6?'day':el>-6?'dusk':'night'),ws=w?.state||'',wt=w?.attributes.temperature;
  p.classList.toggle('dusk',ph=='dusk');p.classList.toggle('night',ph=='night');p.classList.toggle('cloudy',!!w&&!/sunny|clear/.test(ws));p.classList.toggle('wet',/rain|pour|lightning/.test(ws));
  const sm=t=>Object.assign(document.createElement('small'),{textContent:t});
  r.querySelector('.date').replaceChildren(this._date||'',sm(w?`${wt!=null?Math.round(wt)+'°, ':''}${ws.replace('partlycloudy','partly cloudy').replace(/-/g,' ')}`:''));
  const ds=this._s(c.rooms.entrance?.door)?.state,open=ds=='on',di=r.querySelector('.di');
  if(di){di.setAttribute('icon',open?'mdi:door-open':'mdi:door-closed');r.querySelector('.dl').textContent=open?'Door open':ds=='off'?'Door closed':'Door unknown'}
  const tl=r.querySelector('.tl');if(tl){const v=num(c.history_sensor);tl.textContent=(c.history_name||'Living')+' '+(v!=null?v+'°':'–')}
  const vs=Object.values(c.rooms).map(o=>o?.vacuum).filter(Boolean).map(i=>this._s(i)?.state),away=vs.some(s=>['cleaning','returning','paused'].includes(s));
  r.querySelectorAll('.room').forEach(e=>{
   const k=e.dataset.r,o=this._room(k),t=(n,v)=>e.classList.toggle(n,!!v),acs=this._s(o.ac)?.state;
   t('light-on',on(o.light));t('fan-on',on(o.fan));t('ac-on',acs&&!['off','unavailable','unknown'].includes(acs));
   t('tv-on',o.tv&&!na(o.tv)&&!['off','standby'].includes(this._s(o.tv).state));t('music',list(o.music).some(i=>this._s(i)?.state=='playing'));t('motion',on(o.motion));
   t('pur-on',on(o.purifier));t('pur-na',o.purifier&&na(o.purifier));t('cleaning',k=='living'&&away);t('away',away);t('door-open',o.door&&open);
   const T=e.querySelector('.temp');
   if(T){
    let a='',b='';
    if(k=='entrance'&&o.door)a=open?'Open':ds=='off'?'Closed':'–';
    else{const v=o.temperature?num(o.temperature):k=='balcony'&&wt!=null?Math.round(wt):null,h=o.humidity&&num(o.humidity),pm=o.pm25&&num(o.pm25);a=v!=null?v+'°':'–';b=h!=null&&h!==undefined?h+'%':pm!=null&&pm!==undefined?'PM2.5 '+pm:''}
    T.replaceChildren(a,sm(b));
   }
   e.querySelectorAll('.btn').forEach(b=>{const s=this._s(b.dataset.e)?.state,x=na(b.dataset.e),A=!x&&!['off','docked','idle','standby'].includes(s);b.classList.toggle('on',A);b.classList.toggle('na',x);if(TOGGLE.includes(b.dataset.t))b.setAttribute('aria-pressed',A)});
  });
 }
 async _hist(){
  const id=this._c.history_sensor;if(!this._h||!id)return;
  try{
   const d=await this._h.callWS({type:'history/history_during_period',start_time:new Date(Date.now()-864e5).toISOString(),entity_ids:[id],minimal_response:true,no_attributes:true});
   const p=(d[id]||[]).map(x=>[x.lu||x.lc,+x.s]).filter(x=>!isNaN(x[1]));if(!p.length)return;
   const n=24,s=Date.now()/1000-86400,b=[];let last=p[0][1],i=0;
   for(let k=0;k<n;k++){while(i<p.length&&p[i][0]<s+(k+1)*3600)last=p[i++][1];b.push(last)}
   const lo=Math.min(...b),hi=Math.max(...b),sp=this.shadowRoot.querySelector('.sp');
   if(sp)sp.innerHTML=b.map((v,k)=>{const h=5+27*(v-lo)/Math.max(hi-lo,1);return `<rect x="${k*5}" y="${34-h}" width="3.4" height="${h}" rx="1.2" fill="currentColor" opacity="${k>n-4?1:.45}"/>`}).join('');
  }catch(e){console.warn('illustrated-home-card: history unavailable',e)}
 }
}
if(!customElements.get('illustrated-home-card'))customElements.define('illustrated-home-card',IllustratedHomeCard);
(window.customCards=window.customCards||[]).push({type:'illustrated-home-card',name:'Illustrated Home Card',description:'Your rooms as living illustrations'});
console.info(`illustrated-home-card ${VERSION}`);
})();
