/* Illustrated Home Card: rooms drawn as a doll's house, driven by live Home Assistant states. */
(()=>{
const VERSION='1.6.0-preview';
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
const notes=(x,y,c)=>G('notes',`<text x="${x}" y="${y}" font-size="20" fill="${c}">&#9835;</text><text x="${x+16}" y="${y+14}" font-size="14" fill="${c}">&#9834;</text>`);
const glow=(x,y,r)=>C(x,y,r,'#fff3b8','class="glow"');
const plant=(x,y,p)=>P(`M${x} ${y}q-26 -18 -22 -46q20 12 22 40q2 -34 14 -52q14 26 -8 58z`,'#35734f')+P(`M${x-14} ${y}h30l-4 26h-22z`,p);
const lamp=(x,y,s,b)=>R(x-1.5,y+20,3,18,b)+P(`M${x-9} ${y}h18l6 22h-30z`,s);

/* Each scene is W wide and 276 high; the floor starts at y=222. */
const SCENES={
 living:()=>win(44,66,120,72,'#fbe6df')+fan(178,'#6e2c35')+ac(272,54,'#d98880')
  +G('lampset',glow(222,118,62)+R(220.5,112,3,106,'#6e2c35')+R(208,217,28,5,'#6e2c35',2)+P('M209 88h26l9 30h-44z','#fff0c9'))
  +R(36,216,7,8,'#6e2c35')+R(186,216,7,8,'#6e2c35')+R(48,146,134,56,'#b4506a',14)+R(26,166,26,50,'#b4506a',11)+R(178,166,26,50,'#b4506a',11)+R(28,184,174,32,'#a04560',8)
  +G('someone',C(116,146,12,'#d99a76')+P('M104 143q2 -14 14 -13q12 0 11 12q-14 -5 -25 1z','#3b2723')+P('M94 190q0 -32 22 -32t22 32z','#4d7fa3'))
  +R(62,160,30,28,'#fbe6df',7)+R(146,160,30,28,'#f3c65f',7)
  +G('tvset',C(362,146,74,'#dfeaff','class="tvglow"')+R(306,114,110,62,'#6e2c35',5)+R(310,118,102,54,'#352a35',3)
  +G('screen',R(310,118,102,54,'#a9d0f0',3)+C(386,132,8,'#fff0c9')+P('M310 152q26 -22 52 -4t50 -6v27q0 3 -3 3h-96q-3 0 -3 -3z','#4a7fb5'))+R(358,176,6,16,'#6e2c35'))
  +R(298,192,126,20,'#6e2c35',5)+R(306,212,6,10,'#6e2c35')+R(410,212,6,10,'#6e2c35')
  +G('pur',R(433,188,16,34,'#e9edf2',5)+R(434,142,14,48,'none',7,'stroke="#8fa3bd" stroke-width="4"')+G('puff',L('M428 150q-7 5 -1 11M428 168q-7 5 -1 11','#fff',3)))
  +G('vac',R(30,240,48,12,'#3a2430',6)+R(43,235,22,6,'#f3c65f',3)+C(39,246,2,'#9fe0c0')),
 kitchen:()=>R(14,62,66,44,'#2c5c7e',3)+P('M96 62h44v24l10 18h-64l10 -18z','#eef5fb')+G('lampset',glow(47,126,40)+R(20,106,54,4,'#fff3b8',2))+R(20,166,152,56,'#2c5c7e',3)+R(28,176,36,40,'#5d90b3',4)+R(128,176,36,40,'#5d90b3',4)+R(78,186,36,3,'#e88f4e',1)+R(14,156,164,10,'#fff',3)
  +R(98,134,40,22,'#c4533a',5)+R(92,139,52,5,'#a8432e',2)+R(28,132,9,24,'#e88f4e',3)+R(42,140,8,16,'#fff',3)
  +R(196,84,60,138,'#eef5fb',7)+R(196,132,60,3,'#b7d3e6')+R(203,102,4,20,'#b7d3e6',2)+R(203,146,4,28,'#b7d3e6',2),
 entrance:()=>G('lampset',glow(20,104,46)+R(17,110,6,20,'#8a4f1d',2)+P('M12 92h16l5 19h-26z','#fff0c9'))+R(40,72,90,150,'#8a4f1d',4)+R(47,79,76,143,'#4a2c14',2)
  +G('doorshut',R(47,79,76,143,'#c9772f',2)+R(57,92,56,46,'#b0621f',3)+R(57,150,56,58,'#b0621f',3)+C(113,146,4,'#ffe08a'))
  +G('dooropen',R(47,79,76,143,'#ffe9b0',2)+P('M47 79l30 14v129h-30z','#c9772f')+C(71,158,3,'#ffe08a'))
  +R(36,222,98,7,'#7a4a2a',2),
 balcony:()=>R(0,0,276,222,'var(--glass)')+[[14,40],[62,70],[112,52],[160,84],[216,60]].map(([x,h],i)=>R(x,222-h-28,42,h+28,i%2?'#7fa79b':'#93b8aa',2)+[0,1,2,3].map(j=>R(x+7,200-h+j*15,7,7,'var(--pane)',1)+R(x+25,200-h+j*15,7,7,'var(--pane)',1)).join('')).join('')
  +G('rain',[30,72,116,158,204,246].map((x,i)=>L(`M${x} ${56+i%3*16}l-6 16`,'#dff1ff',3)).join(''))
  +G('lampset',L('M0 58q46 24 92 6t92 4t92 -8','#2f6b4c',2.5)+[24,68,114,160,206,250].map((x,i)=>{const y=[66,69,62,68,70,65][i]+4;return glow(x,y,15)+C(x,y,5,'#fff3b8')}).join(''))
  +plant(46,196,'#c4683a')+plant(226,196,'#e0a040')+R(98,186,68,6,'#a5713f',2)+R(106,192,5,30,'#a5713f')+R(153,192,5,30,'#a5713f')
  +R(0,164,276,5,'#2f6b4c')+[...Array(12)].map((_,i)=>R(8+i*24,166,3.5,58,'#2f6b4c')).join(''),
 bedroom:()=>win(26,66,78,72,'#f3e9f3')+fan(238,'#7d6291')+ac(286,54,'#b48fbb')
  +R(120,122,188,90,'#8f7296',14)+R(136,146,72,32,'#f6ecf6',9)+R(220,146,72,32,'#f6ecf6',9)
  +G('someone',C(172,158,13,'#d99a76')+P('M159 155q2 -14 14 -13q12 0 12 13q-14 -6 -26 0z','#3b2723')+`<text x="190" y="136" font-size="16" fill="#5b4270">z z</text>`)
  +R(114,172,200,12,'#f6ecf6',5)+R(116,182,196,36,'#ad87b5',8)+R(124,217,8,6,'#8f7296')+R(296,217,8,6,'#8f7296')
  +R(62,182,38,40,'#8f7296',4)+R(332,182,38,40,'#8f7296',4)+G('lampset',glow(80,166,48)+glow(352,166,48)+lamp(80,144,'#fbf0dc','#7d6291')+lamp(352,144,'#fbf0dc','#7d6291'))
  +G('pur',R(390,170,32,52,'#fdfaf4',9)+C(406,185,8,'#cfd6dd')+C(406,185,3,'#8c98a5')+R(397,202,18,3,'#d7dbe0',1)+R(397,208,18,3,'#d7dbe0',1)+G('puff',L('M398 160q5 -7 0 -14M412 160q5 -7 0 -14','#fff',3))),
 study:()=>win(30,66,100,72,'#d9ebe5')+fan(212,'#2b5f58')
  +R(48,164,172,8,'#2b5f58',2)+R(56,172,7,50,'#2b5f58')+R(205,172,7,50,'#2b5f58')+R(140,122,62,36,'#24413f',4)+R(145,127,52,26,'#4b8f87',2)+R(167,158,8,7,'#24413f')+G('lampset',glow(74,146,46)+lamp(74,126,'#fff0c9','#2b5f58'))
  +R(94,146,8,46,'#e08a45',4)+R(92,188,44,8,'#e08a45',4)+R(112,196,5,18,'#e08a45')+R(98,213,34,5,'#e08a45',2)
  +R(306,82,92,140,'#2b5f58',4)+[0,1,2].map(i=>R(313,90+i*43,78,36,'#4b8f87',2)+[['#e08a45',9,28],['#fff',7,24],['#c4533a',9,30],['#f3c65f',8,26],['#e08a45',8,22]].slice(i%2,4+i%2).map(([f,w,h],j)=>R(318+j*13+i*4,126+i*43-h,w,h,f,1)).join('')).join(''),
 bathroom:()=>G('lampset',glow(64,108,48)+R(42,68,44,6,'#fff3b8',3))+C(64,110,30,'#2f6474')+C(64,110,24,'#eef7fa')+R(38,158,52,8,'#fff',3)+P('M44 166h40l-6 22h-28z','#eef7fa')+R(60,188,8,34,'#eef7fa')
  +L('M262 210V80q0 -14 -16 -14h-10','#2f6474',4)+R(224,64,20,8,'#2f6474',3)
  +P('M196 158q-4 -18 12 -18q11 0 11 11q12 4 9 11h-32z','#f3b53f')+C(208,147,1.7,'#3b2723')+P('M219 148h9l-9 5z','#d9632f')
  +P('M130 162h134q-2 48 -28 50h-78q-26 -2 -28 -50z','#fff')+R(124,156,146,9,'#fff',4)+R(152,211,9,11,'#2f6474',3)+R(232,211,9,11,'#2f6474',3)};
SCENES.dining=()=>win(196,66,78,76,'#f4f2d8')+G('lampset',R(108,0,3,96,'#8f9450')+P('M92 96h35l12 22h-59z','#8f9450')+C(109.5,121,6,'#fff6cf')+glow(109,122,52))
  +R(40,168,150,9,'#7f8443',3)+R(56,177,7,45,'#7f8443')+R(167,177,7,45,'#7f8443')+P('M92 156h38q-4 13 -19 13t-19 -13z','#d98a5f')+C(104,152,7,'#a9b45a')+C(117,151,7,'#f6efcf')
  +R(18,146,6,76,'#9ea653',2)+R(18,186,28,6,'#9ea653',2)+R(40,192,6,30,'#9ea653')+R(206,146,6,76,'#9ea653',2)+R(184,186,28,6,'#9ea653',2)+R(184,192,6,30,'#9ea653');
SCENES.other=()=>win(28,66,86,72,'#f3ece2')+G('lampset',glow(236,118,52)+R(234.5,112,3,106,'#7c6250')+R(223,217,26,5,'#7c6250',2)+P('M224 88h24l9 28h-42z','#fff0c9'))
  +R(118,150,84,56,'#b98a6a',14)+R(108,170,22,42,'#a87858',10)+R(190,170,22,42,'#a87858',10)+R(116,186,88,26,'#c99a79',7)+R(120,212,6,10,'#7c6250')+R(194,212,6,10,'#7c6250')+plant(60,196,'#c4683a');
SCENES.kids=()=>win(218,66,60,68,'#fff6dc')+fan(238,'#a8783c')
  +R(26,92,8,130,'#b9854a',2)+R(188,92,8,130,'#b9854a',2)+R(30,126,162,9,'#b9854a',2)+R(30,192,162,9,'#b9854a',2)+R(36,112,150,16,'#e88f6c',5)+R(36,178,150,16,'#7fb0a6',5)+R(40,106,38,14,'#fff6e2',6)+R(40,172,38,14,'#fff6e2',6)
  +G('someone',C(62,166,11,'#d99a76')+P('M51 164q2 -12 12 -11q10 0 10 11q-12 -5 -22 0z','#3b2723')+`<text x="80" y="160" font-size="14" fill="#7a5a2a">z z</text>`)
  +L('M166 134v88M182 134v88M166 152h16M166 170h16M166 206h16','#d9a767',4)
  +C(225,164,6,'#a8783c')+C(247,164,6,'#a8783c')+C(236,172,14,'#b9854a')+P('M220 222q-4 -38 16 -38t16 38z','#b9854a')+C(236,206,9,'#f3dfb8')+C(231,170,1.6,'#3b2723')+C(241,170,1.6,'#3b2723')+C(236,176,2.4,'#3b2723')
  +R(262,204,18,18,'#e88f6c',3)+R(281,204,18,18,'#7fb0a6',3)+R(272,186,18,18,'#f3c65f',3)
  +R(306,182,36,40,'#b9854a',4)+G('lampset',glow(324,166,48)+lamp(324,144,'#fff6e2','#a8783c'));
SCENES.guest=()=>win(28,66,72,70,'#eef0fa')+fan(238,'#6f75ad')
  +R(150,74,34,42,'#f7f4ea',2)+P('M154 112l10 -16l7 9l5 -6l4 13z','#8f96cc')+R(192,82,26,30,'#f7f4ea',2)+C(205,97,7,'#e8a87c')
  +R(106,142,10,80,'#6f75ad',4)+R(270,176,9,46,'#6f75ad',3)+R(112,184,162,26,'#8f96cc',6)+R(114,170,156,18,'#eef0fa',7)+R(118,158,42,18,'#fff',8)+P('M172 170h98q4 0 4 5v20h-102z','#7a82bf')
  +G('someone',C(144,152,12,'#d99a76')+P('M132 150q2 -13 13 -12q11 0 11 12q-13 -6 -24 0z','#3b2723')+`<text x="162" y="140" font-size="15" fill="#4c5290">z z</text>`)
  +R(296,182,36,40,'#6f75ad',4)+G('lampset',glow(314,166,48)+lamp(314,144,'#fbf0dc','#565c96'))
  +L('M349 186v-10h14v10','#a8623a',3)+R(341,186,30,34,'#c97f4e',4)+R(341,196,30,3,'#a8623a')+C(347,221,2.5,'#3b2723')+C(365,221,2.5,'#3b2723');
SCENES.pantry=()=>R(18,58,150,164,'#8a6a45',4)+[0,1,2,3].map(i=>R(25,65+i*39,136,32,'#b08a5c',2)).join('')
  +[['#c4533a',14,22],['#f3c65f',16,18],['#7fa36a',14,24],['#f7f4ea',18,20],['#5d90b3',14,22],['#c97f4e',16,17]].map(([f,w,h],i)=>R(30+i*21,97-h,w,h,f,3)).join('')
  +[['#f7f4ea',22],['#e8b98a',22],['#f7f4ea',22],['#d98a5f',22],['#f7f4ea',22]].map(([f,w],i)=>R(31+i*26,113,w,23,f,5)+R(33+i*26,109,w-4,5,'#6b4f32',2)).join('')
  +R(32,151,40,24,'#d9a767',3)+R(78,155,30,20,'#c4533a',2)+R(114,149,20,26,'#7fa36a',2)+R(139,153,18,22,'#f3c65f',2)
  +P('M32 194h50l-5 20h-40z','#d9a767')+C(47,192,7,'#c4533a')+C(60,190,8,'#e88f4e')+C(71,193,6,'#7fa36a')+[0,1,2].map(i=>R(94+i*21,186,13,28,'#2f5d4a',3)+R(98+i*21,180,5,8,'#2f5d4a',1)).join('')
  +P('M180 222q-6 -32 6 -42q14 -6 26 0q12 10 6 42z','#efe2c6')+R(188,176,22,5,'#b08a5c',2)+G('lampset',R(195,0,2.5,64,'#6b4f32')+P('M184 64h25l8 14h-41z','#fff0c9')+glow(196,86,40));
SCENES.garden=()=>R(0,0,300,222,'var(--glass)')+[...Array(13)].map((_,i)=>P(`M${i*24-4} 222v-66l11 -9l11 9v66z`,i%2?'#d9c3a0':'#e4d1b2')).join('')+R(0,172,300,5,'#c2a77e')+R(0,204,300,5,'#c2a77e')
  +G('rain',[30,72,116,158,204,246,284].map((x,i)=>L(`M${x} ${56+i%3*16}l-6 16`,'#dff1ff',3)).join(''))
  +R(57,148,12,74,'#7a5233',3)+C(42,126,26,'#4f8a53')+C(82,128,26,'#4f8a53')+C(62,104,30,'#5c9a5f')+[[46,118],[74,104],[84,132]].map(([x,y])=>C(x,y,4,'#e06a4c')).join('')
  +C(122,212,14,'#4f8a53')+C(140,208,17,'#5c9a5f')+C(158,213,13,'#4f8a53')+[[126,206],[140,200],[153,208]].map(([x,y],i)=>C(x,y,3.5,['#f3c65f','#f7f4ea','#e8879c'][i])).join('')
  +L('M206 196l-8 26M232 196l8 26','#3a3f45',4)+P('M194 178h50q-2 20 -25 20t-25 -20z','#c4533a')+P('M194 175q2 -17 25 -17t25 17z','#a8432e')+R(214,153,10,5,'#3a3f45',2)
  +G('lampset',L('M0 58q50 24 100 6t100 4t100 -8','#6b4f32',2.5)+[26,74,124,174,224,272].map((x,i)=>{const y=[66,69,62,68,70,65][i]+4;return glow(x,y,15)+C(x,y,5,'#fff3b8')}).join(''));

/* Rooms that share a drawing get different colours, so two bedrooms never look the same. */
const LOOK={
 bedroom:[['#e0cfdf','#c1a3c8','#8f7296','#ad87b5','#7d6291','#f6ecf6','#f3e9f3','#b48fbb'],
  ['#cddbe8','#9db9d1','#54748f','#7d9fbd','#45627c','#edf4fa','#e8f0f7','#7c9ebc'],
  ['#d3e0cc','#a7c19c','#65805a','#8cab80','#55704b','#f1f6ec','#edf3e8','#8baa7f'],
  ['#f1d8c4','#d9ae8e','#a0694a','#cf9370','#86563b','#fcf1e8','#faeee4','#ce926f']],
 living:[['#e79a90','#cd7f77','#b4506a','#a04560','#6e2c35','#fbe6df','#d98880'],
  ['#a9c3cf','#7fa1b0','#3f6b85','#345a71','#28404f','#eaf3f6','#8fb3c2'],
  ['#e6c98a','#c9a55f','#a8632f','#8f5226','#5a3419','#fbf1d9','#d3ae68']]};
/* Wall decoration for the second, third and fourth bedroom. */
const DECOR=[()=>'',
 ()=>R(140,78,32,36,'#fdfaf4',2)+P('M144 110l9 -14l7 8l4 -5l5 11z','#7d9fbd')+R(182,72,40,42,'#fdfaf4',2)+C(202,93,11,'#f3c65f'),
 ()=>C(160,92,20,'#fdfaf4')+C(160,92,15,'#c9dccb')+R(196,108,44,4,'#55704b',2)+R(206,96,14,12,'#c4683a',2)+P('M213 96q-14 -8 -10 -20q9 4 10 14q3 -14 11 -18q3 14 -11 24z','#35734f'),
 ()=>R(134,106,84,5,'#86563b',2)+[['#c4533a',8,24],['#fdfaf4',7,20],['#f3c65f',9,26],['#54748f',8,22]].map(([f,w,h],i)=>R(140+i*11,106-h,w,h,f,1)).join('')+C(203,97,9,'#e8b98a')];
const look=(z,i,t)=>LOOK[z]&&i?LOOK[z][0].reduce((u,c,k)=>u.split(c).join(LOOK[z][i%LOOK[z].length][k]),t):t;

/* Devices that any room can have. Each is drawn only when the room has it. */
const speaker=(x,y,h=30,c='#3b3a40')=>G('spk',R(x,y-h,20,h,c,4)+C(x+10,y-9,6,'#77757f')+C(x+10,y-9,2.5,c)+C(x+10,y-h+8,3.5,'#77757f')+notes(x-2,y-h-10,'#2b231c'));
const wallTv=(x,y,k=1)=>G('tvset',G('',C(31,20,38,'#dfeaff','class="tvglow"')+R(0,0,62,40,'#3f3444',4)+R(3,3,56,34,'#241f28',2)
 +G('screen',R(3,3,56,34,'#a9d0f0',2)+C(46,11,4.5,'#fff0c9')+P('M3 24q15 -13 29 -2t27 -4v17q0 2 -2 2h-52q-2 0 -2 -2z','#4a7fb5')),`transform="translate(${x} ${y}) scale(${k})"`));
const purifier=(x,y,k=1)=>G('pur',G('',R(0,0,32,52,'#fdfaf4',9)+C(16,15,8,'#cfd6dd')+C(16,15,3,'#8c98a5')+R(7,32,18,3,'#d7dbe0',1)+R(7,38,18,3,'#d7dbe0',1)+G('puff',L('M8 -10q5 -7 0 -14M22 -10q5 -7 0 -14','#fff',3)),`transform="translate(${x} ${y}) scale(${k})"`));
const dock=(x,y)=>G('dock',R(x+18,y,48,6,'#3a3f45',2)+R(x+33,y-18,18,20,'#e9edf2',4)+G('docked',R(x,y+22,48,12,'#24303a',6)+R(x+13,y+17,22,6,'#f3c65f',3)+C(x+9,y+28,2,'#9fe0c0')));
/* Where each device goes. Fans, ACs, purifiers and the living room TV already sit in some scenes above. */
const cctv=(x,y)=>G('cam',R(x+8,y-10,4,12,'#8a8f96',1)+R(x-4,y,26,13,'#f7f7f5',5)+C(x+1,y+6.5,4.5,'#24303a')+C(x+1,y+6.5,1.8,'#7fb8d8')+C(x+17,y+4,1.6,'#d9432f'));
const PROPS={
 kids:()=>speaker(350,222,46)+ac(286,54,'#e6c169')+wallTv(374,104)+purifier(390,170)+dock(14,222),
 guest:()=>speaker(34,222,46)+ac(286,54,'#8f96cc')+wallTv(374,104)+purifier(390,170)+dock(14,222),
 pantry:()=>speaker(150,58)+fan(136,'#6b4f32')+purifier(214,190,.62)+dock(10,222),
 garden:()=>speaker(262,222)+dock(14,222),
 living:()=>speaker(262,222,52)+dock(14,222),
 bedroom:()=>speaker(34,222,46)+wallTv(374,104)+dock(14,222),
 study:()=>speaker(340,82)+ac(214,56,'#4b8f87')+wallTv(238,106,.95)+purifier(270,170)+dock(146,222),
 kitchen:()=>speaker(55,156)+fan(160,'#2c5c7e')+ac(182,50,'#5d90b3')+wallTv(153,116,.64)+purifier(259,190,.62)+dock(10,222),
 dining:()=>speaker(233,222,46)+fan(190,'#7f8443')+ac(12,54,'#a9b45a')+wallTv(16,96,.8)+purifier(255,170)+dock(14,222),
 entrance:()=>speaker(140,140)+ac(43,42,'#b0621f')+wallTv(4,140,.52)+purifier(135,170)+dock(4,222),
 balcony:()=>speaker(122,186)+dock(14,222),
 bathroom:()=>G('spk',R(98,132,28,4,'#2f6474',2))+speaker(102,132)+fan(180,'#2f6474')+ac(118,50,'#73b0bf')+wallTv(150,92,.85)+purifier(91,170)+dock(10,222),
 other:()=>speaker(10,222,46)+fan(170,'#7c6250')+ac(126,54,'#c99a79')+wallTv(130,96)+purifier(247,170)+dock(14,222)};
const W={kids:440,guest:440,pantry:240,garden:300,dining:290,other:280,living:460,kitchen:280,entrance:170,balcony:276,bedroom:440,study:440,bathroom:314};
const COL={kids:['#f7dfa0','#e6c169'],guest:['#d4d6e8','#a9aed6'],pantry:['#e3d3b4','#c4ad83'],garden:['#9cc7a0','#6fa65f'],dining:['#d9d9ab','#b5b872'],other:['#ddcdbb','#bfa88f'],living:['#e79a90','#cd7f77'],kitchen:['#86b5d8','#689bbf'],entrance:['#f0ab46','#d6912f'],balcony:['#8fc3a3','#71a685'],bedroom:['#e0cfdf','#c1a3c8'],study:['#7dafa7','#5f9189'],bathroom:['#93cad8','#73b0bf']};
const NAME={kids:'Kids',guest:'Guest',pantry:'Pantry',garden:'Garden',dining:'Dining',other:'Room',living:'Living',kitchen:'Kitchen',entrance:'Entrance',balcony:'Balcony',bedroom:'Bedroom',study:'Study',bathroom:'Bathroom'};
const BTN=[['ac','mdi:air-conditioner','AC'],['purifier','mdi:air-purifier','Air purifier'],['fan','mdi:ceiling-fan','Fan'],['light','mdi:lightbulb-outline','Light'],['vacuum','mdi:robot-vacuum','Robot vacuum'],['speaker','mdi:speaker','Speaker'],['tv','mdi:television','TV'],['camera','mdi:cctv','Cameras']];
/* Where the TV can be tapped in rooms that draw one; other rooms get a button. */
const TV={living:[300,110,124,82],bedroom:[366,96,74,56],kids:[366,96,74,56],guest:[366,96,74,56],study:[232,98,72,54],other:[124,88,74,54]};
const ENERGY=[['solar','mdi:solar-power','Solar'],['grid','mdi:transmission-tower','Grid'],['battery_level','mdi:battery','Battery']];
/* Drawn devices you can tap: [kind, class in the drawing, label]. Later ones sit on top. */
const DRAWN=[['light','lampset','light'],['fan','fan','fan'],['tv','tvset','TV'],['ac','ac','AC'],['purifier','pur','air purifier'],['vacuum','dock','robot vacuum'],['camera','cam','cameras'],['speaker','spk','speaker']];
const TOGGLE=['light','fan','purifier'];

/* ---------- Automatic setup: turn Home Assistant areas and devices into rooms ---------- */
const list=x=>[].concat(x||[]);
const words=t=>String(t||'').replace(/[_\-.]+/g,' ').toLowerCase();
/* First match wins, so "master bath" is a bathroom and "bedroom" is not. */
const KIND=[
 ['bathroom',/bath|toilet|washroom|restroom|powder room|\bwc\b|shower|en ?suite/],
 ['kids',/\bkids?\b|child|nursery|playroom/],
 ['guest',/guest|spare/],
 ['bedroom',/bed|\bmaster\b|sleep/],
 ['pantry',/pantry|larder|store ?room|storage/],
 ['garden',/garden|yard|outdoor|outside|patio|alfresco|lawn|tree|flower/],
 ['kitchen',/kitchen|cook|countertop|fridge/],
 ['dining',/dining|breakfast|silverware/],
 ['living',/living|lounge|family|entertain|sitting|\btv\b|media|theat|cinema|sofa|television/],
 ['study',/study|office|\bden\b|work ?room|library|desk/],
 ['balcony',/balcon|\bdeck\b|terrace|porch/],
 ['entrance',/entr(y|ance)|hall|foyer|corridor|landing|front door|door/]];
const ORDER=['living','dining','kitchen','pantry','entrance','balcony','garden','bedroom','kids','guest','study','bathroom','other'];
const OPEN=['balcony','garden'];
const kindOf=a=>(KIND.find(([,r])=>r.test(words(a.name)))||KIND.find(([,r])=>r.test(words(a.icon)))||['other'])[0];
const DEAD=['unavailable','unknown'];
function discover(h){
 const by={},loose=[],info={};
 for(const id of Object.keys(h.states).sort()){
  const e=h.entities?.[id];if(!e||e.hidden||e.entity_category)continue;
  const dev=h.devices?.[e.device_id],s=h.states[id],area=e.area_id||dev?.area_id;
  const x={id,domain:id.split('.')[0],dc:s.attributes.device_class,a:s.attributes,dead:DEAD.includes(s.state),dev:e.device_id,name:words(s.attributes.friendly_name||id),model:words([dev?.manufacturer,dev?.model,dev?.name_by_user||dev?.name,e.platform].join(' '))};
  info[id]=x;if(area&&h.areas?.[area])(by[area]=by[area]||[]).push(x);else loose.push(x);
 }
 const frontDoor=x=>x.domain=='binary_sensor'&&['door','opening'].includes(x.dc);
 const rooms={};let anyDoor=null;
 for(const [aid,xs] of Object.entries(by)){
  const area=h.areas[aid],scene=kindOf(area),of=(d,f=()=>true)=>xs.filter(x=>x.domain==d&&f(x));
  /* Working devices first, then the given preference, then by id so the choice is stable. */
  const best=(l,score=()=>0)=>[...l].sort((a,b)=>a.dead-b.dead||score(b)-score(a)||(a.id<b.id?-1:1))[0]?.id;
  const minor=/\bir\b|infrared|indicator|\bled\b|status|backlight|night ?light|display|screen/;
  let lights=of('light',x=>!minor.test(x.name)).concat(of('switch',x=>/\b(lights?|lamps?)\b/.test(x.name)&&!minor.test(x.name)));
  const members=new Set(lights.flatMap(x=>list(x.a.entity_id)));
  lights=lights.filter(x=>!members.has(x.id));const live=lights.filter(x=>!x.dead);if(live.length)lights=live;
  const airDev=new Set(xs.filter(x=>x.domain=='sensor'&&['pm25','pm10','aqi','volatile_organic_compounds'].includes(x.dc)).map(x=>x.dev).filter(Boolean));
  const isPur=x=>/purif|air ?clean/.test(x.name+' '+x.model)||airDev.has(x.dev);
  const fans=of('fan'),wallFans=of('switch',x=>/\bfan\b/.test(x.name));
  const ambient=x=>!/cpu|gpu|chip|processor|thermal|battery|water|fridge|freezer|oven|internal|target|probe|board|soc\b|device temp/.test(x.name);
  const hums=of('sensor',x=>x.dc=='humidity'&&ambient(x)),humDev=new Set(hums.map(x=>x.dev));
  const temp=area.temperature_entity_id||best(of('sensor',x=>x.dc=='temperature'&&ambient(x)),x=>(humDev.has(x.dev)?2:0)-(isPur(x)?1:0));
  const tDev=info[temp]?.dev,isTv=x=>x.dc=='tv'||/\btv\b|television/.test(x.name)||(x.dc!='speaker'&&/\btv\b|mitv|bravia|chromecast|webos|tizen|roku/.test(x.model));
  const door=best(xs.filter(frontDoor),x=>/front|main|entr/.test(x.name)?1:0);
  const o={scene,name:area.name,floor:h.floors?.[area.floor_id]?.level??undefined,
   light:lights.map(x=>x.id),
   fan:best(fans.filter(x=>!isPur(x)).concat(wallFans),x=>/ceiling/.test(x.name)?2:/\bfan\b/.test(x.name)?1:0),
   purifier:best(fans.filter(isPur)),
   ac:best(of('climate'),x=>(list(x.a.hvac_modes).includes('cool')?2:0)+(x.a.current_temperature!=null?1:0)),
   /* Many TVs drop off the network when switched off, so an unavailable one still counts. */
   tv:best(of('media_player',isTv),x=>x.dc=='tv'?1:0),
   speaker:best(of('media_player',x=>!isTv(x)&&!x.dead),x=>x.dc=='speaker'?1:0),
   music:of('media_player',x=>!isTv(x)&&!x.dead).map(x=>x.id),
   motion:of('binary_sensor',x=>['motion','occupancy','presence'].includes(x.dc)).map(x=>x.id),
   temperature:temp,humidity:area.humidity_entity_id||best(hums,x=>x.dev===tDev?1:0),
   pm25:best(of('sensor',x=>x.dc=='pm25')),vacuum:best(of('vacuum')),camera:of('camera',x=>!x.dead).map(x=>x.id)};
  if(scene=='entrance'&&door){o.door=door;anyDoor=anyDoor||door}
  const useful=['light','fan','purifier','ac','tv','speaker','temperature','vacuum','door','camera'].some(k=>list(o[k]).length);
  if(useful)rooms[aid]=o;
 }
 if(!anyDoor){
  const d=Object.values(info).filter(x=>frontDoor(x)&&/front|main|entr(y|ance)/.test(x.name)).sort((a,b)=>a.dead-b.dead)[0]?.id;
  if(d){const k=Object.keys(rooms).find(k=>rooms[k].scene=='entrance');if(k)rooms[k].door=d;else rooms.entrance={scene:'entrance',door:d}}
 }
 const wx=Object.keys(h.states).filter(i=>i.startsWith('weather.')).sort();
 return{rooms,weather:['weather.home','weather.forecast_home'].find(i=>wx.includes(i))||wx.find(i=>!DEAD.includes(h.states[i].state))||wx[0]};
}
/* Fill rows of roughly equal width, keeping living spaces first. */
function pack(keys,scene,narrow,floor=()=>undefined,one=false,small=()=>false){
 /* A home with several floors is stacked like the real one, unless a floor is too small to fill a row. */
 const levels=[...new Set(keys.map(floor).filter(f=>f!==undefined))].sort((a,b)=>b-a);
 if(levels.length>1){
  const ground=levels.reduce((a,b)=>Math.abs(b)<Math.abs(a)?b:a),groups=levels.map(l=>keys.filter(k=>(floor(k)??ground)===l));
  if(narrow||groups.every(g=>g.reduce((t,k)=>t+W[scene(k)],0)>=700))return groups.flatMap(g=>pack(g,scene,narrow,undefined,true,small));
 }
 const ks=[...keys].sort((a,b)=>ORDER.indexOf(scene(a))-ORDER.indexOf(scene(b))),w=k=>W[scene(k)];
 if(narrow){
  /* Pair rooms of a similar width first, then whatever is left over. */
  const rows=[],wait={};
  for(const k of ks){const t=w(k)>400;if(t&&!small(k))rows.push([k]);else if(wait[t]){wait[t].push(k);wait[t]=null}else rows.push(wait[t]=[k])}
  if(wait.true&&wait.false){wait.true.push(...wait.false);rows.splice(rows.indexOf(wait.false),1)}
  return rows;
 }
 const sum=ks.reduce((t,k)=>t+w(k),0),n=Math.max(!one&&ks.length>3?2:1,Math.round(sum/1250)),rows=[...Array(n)].map(()=>[]),tot=Array(n).fill(0);
 for(const k of [...ks].sort((a,b)=>w(b)-w(a))){const i=tot.indexOf(Math.min(...tot));rows[i].push(k);tot[i]+=w(k)}
 return rows.map(r=>r.sort((a,b)=>ks.indexOf(a)-ks.indexOf(b))).sort((a,b)=>ks.indexOf(a[0])-ks.indexOf(b[0]));
}
const CSS=`
:host{display:block;--ink:#2b231c;--glass:#c6dfe4;--pane:#dcefe6}
*{box-sizing:border-box}
.page{position:relative;min-height:calc(100vh - var(--header-height,56px));padding:clamp(12px,2vw,32px);color:var(--ink);background:linear-gradient(var(--s1),var(--s2) 45%);--s1:#d6e5e3;--s2:#dbdcd0;overflow:hidden;font-family:Figtree,"Avenir Next",Avenir,Nunito,Roboto,sans-serif;display:flex;flex-direction:column;justify-content:center;transition:color 1s}
.dusk{--s1:#f0b98f;--s2:#d9b3ac;--glass:#f3bd8e;--pane:#ffe49a}
.night{--s1:#18223c;--s2:#333a58;--ink:#f4eee2;--glass:#2b3a63;--pane:#ffe49a}
.wrap{position:relative;width:100%;max-width:calc((100vh - var(--header-height,56px) - 60px)*1.62*var(--fill,1));margin:0 auto;container-type:inline-size}
.narrow .wrap{max-width:620px}
.hills{position:absolute;left:0;right:0;top:90px;width:100%;height:calc(100% - 90px);opacity:.12;pointer-events:none}
.orb{position:absolute;top:10%;width:clamp(44px,6cqw,84px);aspect-ratio:1;border-radius:50%;background:#f5c45a;transform:translateX(-50%)}
.night .orb{background:#f4eed6;box-shadow:inset -.8em -.3em 0 #d9d2b8}
.cloudy .orb{opacity:.55}
.head{position:relative;display:flex;align-items:center;gap:2.2cqw;margin-bottom:2.6cqw;min-height:9cqw}
.clock{font-size:clamp(52px,8.6cqw,124px);font-weight:600;line-height:1;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.date{font-size:clamp(15px,1.9cqw,27px);font-weight:600;line-height:1.35}
.date small{display:block;font-size:.84em;font-weight:400;opacity:.8}
.right{margin-left:auto;display:flex;gap:clamp(6px,2.4cqw,36px);align-items:flex-start}
.page:not(.narrow) .head{width:max(100%,min(920px,var(--pw,0px) - 48px));margin-left:50%;transform:translateX(-50%)}
.stat{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;min-height:52px;min-width:52px;padding:4px 6px;border-radius:12px;font-size:clamp(13px,1.5cqw,21px);font-weight:600;white-space:nowrap}
.stat ha-icon{--mdc-icon-size:clamp(26px,2.9cqw,42px)}
.stat small{font-size:.82em;font-weight:500;opacity:.8;margin-top:-5px}
.stat svg.sp{width:clamp(70px,8.6cqw,120px);height:clamp(26px,2.9cqw,42px)}
.stat:focus-visible,.btn:focus-visible,.temp:focus-visible,.hit:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
.stat.arm{background:#c4533a;color:#fff}
.house{background:#fdf8ee;padding:.65cqw;border-radius:1.2cqw;display:flex;flex-direction:column;gap:.65cqw;position:relative}
.night .house{background:#e9dfcc}
.narrow .house{padding:7px;gap:7px;border-radius:14px}.row{display:flex;gap:inherit}
.room{position:relative;min-width:0;border-radius:6px;overflow:hidden;container-type:inline-size;color:#231a14}
.room>svg{position:absolute;inset:0;width:100%;height:100%}
.dim{position:absolute;inset:0;background:#141a3a;opacity:0;pointer-events:none;transition:opacity .6s}
.night .dim{opacity:.2}.night .has-light .dim{opacity:.42}.night .light-on .dim{opacity:0}
.name{position:absolute;top:5.2%;left:calc(16/var(--w)*100cqw);font-weight:600;font-size:max(14px,calc(20/var(--w)*100cqw));line-height:1.2;pointer-events:none;max-width:72%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s-entrance .name{max-width:88%}
.empty{max-width:32em;margin:auto;text-align:center;font-size:20px;line-height:1.5}
.temp{all:unset;position:absolute;top:5.2%;right:calc(12/var(--w)*100cqw);font-weight:600;font-size:max(14px,calc(20/var(--w)*100cqw));cursor:pointer;text-align:right}
.temp.low{top:auto;bottom:4%;right:0;left:0;text-align:center}
.has-light .temp.low{right:auto;left:calc(14/var(--w)*100cqw)}
.temp small{display:block;font-size:.68em;font-weight:500}
.night .room:not(.light-on) .name,.night .room:not(.light-on) .temp,.night :is(.s-balcony,.s-garden) :is(.name,.temp){color:#fff}
.btns{position:absolute;right:calc(6/var(--w)*100cqw);bottom:2.2%;display:flex;gap:calc(7/var(--w)*100cqw)}
.btn{all:unset;cursor:pointer;width:max(42px,calc(54/var(--w)*100cqw));height:max(36px,calc(47/var(--w)*100cqw));border-radius:calc(14/var(--w)*100cqw);background:rgba(255,255,255,.45);display:grid;place-items:center;transition:background .3s,transform .1s;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.btn:active{transform:scale(.94)}
.btn ha-icon{--mdc-icon-size:max(21px,calc(25/var(--w)*100cqw));display:flex}
.btn.on{background:#ffdc78}.btn.na{opacity:.4}
.hits{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.hit{cursor:pointer;fill:transparent;pointer-events:all;touch-action:manipulation;-webkit-touch-callout:none}
[data-drawn]:active{fill:rgba(255,255,255,.35)}
.no-fan .fan,.no-ac .ac,.no-purifier .pur,.no-vacuum .dock,.no-tv .tvset,.no-light .lampset,.no-speaker .spk,.no-camera .cam{display:none}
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
.cams{position:fixed;inset:0;z-index:20;background:rgba(16,20,34,.93);color:#fff;padding:16px;overflow:auto;font-family:Figtree,"Avenir Next",Avenir,Nunito,Roboto,sans-serif;display:flex;flex-direction:column;gap:12px}
.cbar{display:flex;justify-content:space-between;align-items:center;font-size:22px}
.cx,.cshot{all:unset;cursor:pointer;border-radius:12px}.cx{width:48px;height:48px;display:grid;place-items:center;background:rgba(255,255,255,.14)}
.cx:focus-visible,.cshot:focus-visible{outline:3px solid #ffdc78;outline-offset:2px}
.cgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,max(420px,30%)),1fr));gap:12px}
.cshot{position:relative;aspect-ratio:16/9;background:#2b3145;overflow:hidden}.cshot img{width:100%;height:100%;object-fit:cover;display:block}.cshot img:not([src]){visibility:hidden}
.cshot span{position:absolute;left:10px;bottom:10px;background:rgba(0,0,0,.6);padding:4px 10px;border-radius:8px;font-size:15px}
.cshot.load::after{content:"Loading"}.cshot.off::after{content:"No picture"}.cshot:is(.load,.off)::after{position:absolute;inset:0;display:grid;place-items:center;opacity:.75}
.opens{cursor:pointer}.name[data-page]:focus-visible{outline:3px solid var(--ink);outline-offset:3px;border-radius:4px}
.sheet{position:fixed;inset:0;z-index:20;background:rgba(16,20,34,.55);display:grid;place-items:center;padding:24px;--bg:#fdf8ee;--box:#f1e8d8;--chip:#e2d4bd}
.night .sheet{--bg:#1d2540;--box:#2a3354;--chip:#3b4670}
.panel{width:min(100%,1040px);max-height:100%;overflow:auto;background:var(--bg);color:var(--ink);border-radius:20px;overscroll-behavior:contain}
.narrow .sheet{padding:0;place-items:stretch}.narrow .panel{border-radius:0;height:100%}
.pbar{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:12px;padding:10px 16px;background:var(--bg);font-size:24px}
.pbar .read{margin-left:auto;display:flex;gap:4px;font-size:18px}
.sheet button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.sheet :is(button,input):focus-visible{outline:3px solid #e0902f;outline-offset:2px}
.sheet .read button{padding:10px;border-radius:10px;font-weight:600}
.sheet .pback{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:var(--box);--mdc-icon-size:30px}
.stagebg{--hh:clamp(120px,21vh,240px);height:var(--hh);overflow:hidden;display:flex;justify-content:center;position:relative}
.hero{height:var(--hh);width:calc(var(--hh)*var(--w)/276);border-radius:0;overflow:visible}.hero .dim{display:none}
.pbody{columns:280px 3;column-gap:12px;padding:16px 16px 4px}
.pbox{background:var(--box);border-radius:16px;padding:14px 16px 16px;margin-bottom:12px;break-inside:avoid}.pbox.wide{column-span:all}.pbox.gone{opacity:.65}
.ph{display:flex;align-items:center;gap:10px;min-height:40px;font-size:17px}.ph b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ph span{margin-left:auto;font-size:15px;opacity:.8;text-align:right;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.sheet .info{flex:none;width:40px;height:40px;margin:0 -10px 0 -4px;border-radius:50%;display:grid;place-items:center}
.sheet .ptext{flex:none;padding:10px 14px;border-radius:12px;background:var(--chip);font-weight:600;font-size:15px}
.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr));gap:10px;margin-top:6px}.pl.gone{opacity:.45}
.sheet .pb{display:flex;align-items:center;justify-content:center;gap:8px;min-height:52px;width:100%;padding:8px 12px;border-radius:14px;background:var(--chip);font-size:16px;font-weight:600;text-align:center;transition:background .15s,transform .1s}
.sheet .pb.on{background:#ffdc78;color:#2b231c}.sheet .pb:active{transform:scale(.97)}.sheet .pb.big{margin-top:6px}
.sheet .pb.round{width:56px;height:56px;border-radius:50%;padding:0;flex:none}
.dial{display:flex;align-items:center;justify-content:space-between;margin:6px 0 12px}.dial strong{font-size:44px;font-weight:600;font-variant-numeric:tabular-nums}.dial.faint strong{opacity:.45}
.chips{display:grid;grid-template-columns:repeat(auto-fit,minmax(74px,1fr));gap:8px;margin-top:6px}
.chips .pb{flex-direction:column;gap:2px;font-size:14px;padding:8px 4px;--mdc-icon-size:22px}.chips.small .pb{min-height:44px}.chips.small .pb ha-icon{display:none}.chips.small{margin-top:10px}
.sub{font-size:14px;opacity:.8;margin:12px 0 -4px}
.ps{display:flex;align-items:center;gap:10px;font-size:14px;margin-top:10px}.ps input{flex:1;min-width:0;height:36px;accent-color:#d99a1c;cursor:pointer}.ps output{width:3em;text-align:right}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;

class IllustratedHomeCard extends HTMLElement{
 static getStubConfig(){return{}}
 setConfig(c){
  c=c||{};
  if(c.rooms!=null&&(typeof c.rooms!='object'||Array.isArray(c.rooms)))throw new Error('illustrated-home-card: "rooms" must be a list of named rooms');
  for(const [k,o] of Object.entries(c.rooms||{})){
   if(o?.scene&&!W[o.scene])throw new Error(`illustrated-home-card: unknown scene "${o.scene}". Use: ${Object.keys(W).join(', ')}`);
   if(o&&!o.scene&&!W[k]&&!this._isAuto(c))throw new Error(`illustrated-home-card: room "${k}" needs a "scene". Use: ${Object.keys(W).join(', ')}`);
  }
  this._c=c;this._r=null;this._sig=null;this._mode=null;if(this._h)this._resolve();if(this.isConnected)this._build();
 }
 _isAuto(c=this._c){return c.auto??!c.rooms}
 /* Works out the rooms to draw. Returns true when they changed. */
 _resolve(){
  const c=this._c,h=this._h;if(!c||!h)return false;
  this._reg=[h.entities,h.devices,h.areas,h.floors];
  const auto=this._isAuto(),found=auto?discover(h):{rooms:{}},rooms={};
  for(const k of new Set([...Object.keys(found.rooms),...Object.keys(c.rooms||{})])){
   const mine=c.rooms?.[k];if(mine===false)continue;
   const o={...found.rooms[k],...mine};o.scene=o.scene||(W[k]?k:'other');o.name=o.name||NAME[k]||NAME[o.scene];rooms[k]=o;
  }
  const r={rooms,weather:c.weather??found.weather,all_off:c.all_off??auto,energy:c.energy,history_sensor:c.history_sensor,history_name:c.history_name};
  if(auto&&!c.energy&&c.history_sensor===undefined){const k=Object.keys(rooms).filter(k=>rooms[k].temperature).sort((a,b)=>ORDER.indexOf(rooms[a].scene)-ORDER.indexOf(rooms[b].scene))[0];if(k){r.history_sensor=rooms[k].temperature;r.history_name=c.history_name||rooms[k].name}}
  const sig=JSON.stringify(r);if(sig===this._sig)return false;
  this._sig=sig;this._r=r;this._mode=null;return true;
 }
 set hass(h){
  const first=!this._h;this._h=h;
  const changed=!this._r||[h.entities,h.devices,h.areas,h.floors].some((x,i)=>x!==this._reg[i]);
  if(changed&&this._resolve())return this._build();
  if(this._mode){this._update();if(first){this._tick();this._hist()}}
 }
 getCardSize(){return 12}
 getGridOptions(){return{columns:'full'}}
 connectedCallback(){this.style.display='block';if(!this.shadowRoot)this.attachShadow({mode:'open'});this._ro=new ResizeObserver(()=>this._build());this._ro.observe(this);this._t=setInterval(()=>this._tick(),1000);this._ht=setInterval(()=>this._hist(),600000);this._build()}
 disconnectedCallback(){this._ro?.disconnect();clearInterval(this._t);clearInterval(this._ht);clearTimeout(this._at);this._closeCams();this._closeRoom()}
 /* A state as the card should show it: what was just asked for, until Home Assistant confirms it or time runs out. */
 _s(id){
  const x=this._h?.states[id],w=this._want?.[id];if(!x||!w)return x;
  const near=(k,v)=>v===x.attributes[k]||(['brightness','percentage','volume_level'].includes(k)&&Math.abs(v-x.attributes[k])<=(k=='volume_level'?.02:3));
  if(Date.now()>w.until||((w.state==null||w.state===x.state)&&Object.entries(w.attributes||{}).every(([k,v])=>near(k,v)))){delete this._want[id];return x}
  return{...x,state:w.state??x.state,attributes:{...x.attributes,...w.attributes}};
 }
 /* Show the result at once, then send the command. If it fails or nothing happens, the real state comes back. */
 _hope(ids,patch,ms=8000){
  for(const id of ids){const old=this._s(id)&&this._want?.[id];(this._want??={})[id]={state:patch.state??old?.state,attributes:{...old?.attributes,...patch.attributes},until:Date.now()+ms}}
  setTimeout(()=>this._mode&&this._update(),ms+50);this._update();
 }
 async _call(domain,service,data,patch,{ms,retry}={}){
  const ids=list(data.entity_id);if(patch)this._hope(ids,patch,ms);
  const sent=ids.map(i=>[i,this._want?.[i]]);
  try{await this._h.callService(domain,service,data)}
  catch(e){console.warn('illustrated-home-card:',domain,service,e);sent.forEach(([i,w])=>{if(w&&this._want?.[i]===w)delete this._want[i]});if(this._mode)this._update();return}
  /* Some lights miss a command, so ask once more if one hasn't followed. */
  if(retry&&patch)setTimeout(()=>{const late=sent.filter(([i,w])=>{this._s(i);return w&&this._want?.[i]===w}).map(x=>x[0]);if(late.length)this._h.callService(domain,service,{...data,entity_id:late}).catch(()=>{})},4000);
 }
 _room(k){return this._r.rooms[k]||{}}
 _more(id){if(id)this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}))}
 /* Keep only as many buttons as fit, dropping the least used first. */
 _buttons(k){const o=this._room(k),z=o.scene;return ['light','camera','fan','ac','purifier','vacuum','speaker','tv'].filter(t=>list(o[t]).length&&!(TV[z]&&t=='tv')).slice(0,Math.floor((W[z]-8)/61))}
 _style(k){const o=this._room(k),same=Object.keys(this._r.rooms).filter(j=>this._room(j).scene==o.scene);return (o.style??same.indexOf(k)+1)-1}
 _rows(m){
  const rooms=this._r.rooms,own=m=='wide'?this._c.layout:this._c.layout_narrow;
  if(own)return own.map(r=>list(r).filter(k=>rooms[k])).filter(r=>r.length);
  return pack(Object.keys(rooms),k=>rooms[k].scene,m!='wide',k=>rooms[k].floor,false,k=>rooms[k].scene!='living'&&this._buttons(k).length<4);
 }
 _build(){
  const w=this.clientWidth;if(!w||!this._r)return;this.style.setProperty('--pw',w+'px');
  const m=w<720?'narrow':'wide';if(m===this._mode)return;this._mode=m;this._closeCams();this._closeRoom();
  const c=this._r,door=Object.values(c.rooms).map(o=>o.door).find(Boolean),chart=c.history_sensor,rows=this._rows(m);
  if(!rows.length){this.shadowRoot.innerHTML=`<style>${CSS}</style><div class="page"><p class="empty">No rooms to draw yet. In Settings &gt; Areas, add your devices to rooms and they will appear here.</p></div>`;return}
  const room=k=>{
   const o=this._room(k),z=o.scene,v=Math.max(0,this._style(k)|0),wall=look(z,v,COL[z].join()).split(','),name=esc(o.name),info=list(o.temperature||o.door||o.pm25||o.humidity||(OPEN.includes(z)&&c.weather))[0];
   const heatOnly=o.ac&&this._s(o.ac)&&!list(this._s(o.ac).attributes.hvac_modes||'cool').includes('cool');
   const none=['light','fan','ac','purifier','vacuum','tv','speaker','camera'].filter(t=>!list(o[t]).length||(t=='ac'&&heatOnly)).map(t=>'no-'+t).join(' ');
   const keep=this._buttons(k),open=list(o.camera).length&&[...OPEN,'entrance'].includes(z);
   return `<div class="room s-${z} ${list(o.light).length?'has-light':''} ${none}" data-r="${esc(k)}" style="flex:${W[z]} ${W[z]} 0;aspect-ratio:${W[z]}/276;--w:${W[z]};background:linear-gradient(${wall[0]} 80.4%,${wall[1]} 80.4%)"><svg viewBox="0 0 ${W[z]} 276" aria-hidden="true">${z=='bedroom'?DECOR[v%4]():''}${look(z,v,SCENES[z]()+PROPS[z]())}${z=='entrance'?cctv(142,62):cctv(W[z]-36,88)}</svg><div class="dim"></div>`
   +(open?`<svg viewBox="0 0 ${W[z]} 276" style="pointer-events:none"><rect class="hit" data-cams="${esc(k)}" tabindex="0" role="button" aria-label="${name} cameras" x="0" y="44" width="${W[z]}" height="174" fill="transparent" style="pointer-events:all"/></svg>`:'')
   +`<svg class="hits" viewBox="0 0 ${W[z]} 276"></svg><div class="name" ${this._hasPage(k)?`role="button" tabindex="0" data-page aria-label="Open ${name}"`:''}>${name}</div>`+(info?`<button class="temp ${z=='entrance'?'low':''}" data-more="${esc(info)}"></button>`:'')
   +`<div class="btns">${BTN.filter(b=>keep.includes(b[0])).map(([t,i,n])=>{if(t=='ac'&&heatOnly){i='mdi:thermostat';n='Heating'}return `<button class="btn" data-t="${t}" data-e="${esc(list(o[t]).join(','))}" aria-label="${name} ${n}" title="${n}"><ha-icon icon="${i}"></ha-icon></button>`}).join('')}</div></div>`};
  /* Shrink the house until every row fits on the screen. */
  const fill=m=='wide'?Math.min(1,.46/rows.reduce((t,r)=>t+276/r.reduce((u,k)=>u+W[this._room(k).scene],0),0)):1;
  this.shadowRoot.innerHTML=`<style>${CSS}</style><div class="page ${m}"><svg class="hills" viewBox="0 0 1200 800" preserveAspectRatio="none"><path d="M0 60Q200 0 420 50T860 40T1200 50V800H0z" fill="#7f9a90"/></svg><div class="wrap" style="--fill:${fill.toFixed(3)}"><div class="orb"></div><div class="head"><div class="clock"></div><div class="date"></div><div class="right">`
   +(c.all_off?'<button class="stat" data-alloff><ha-icon icon="mdi:power"></ha-icon><span>All off</span></button>':'')
   +(door?`<button class="stat" data-more="${esc(door)}"><ha-icon class="di"></ha-icon><span class="dl"></span></button>`:'')
   +ENERGY.filter(([t])=>c.energy?.[t]).map(([t,i,n])=>`<button class="stat" data-more="${esc(c.energy[t])}" data-en="${t}"><ha-icon icon="${i}"></ha-icon><span class="ev"></span><small>${n}</small></button>`).join('')
   +(chart?`<button class="stat" data-more="${esc(chart)}"><svg viewBox="0 0 120 34" class="sp"></svg><span class="tl"></span></button>`:'')
   +`</div></div><div class="house">${rows.map(r=>`<div class="row">${r.map(room).join('')}</div>`).join('')}</div></div></div>`;
  const q=s=>this.shadowRoot.querySelectorAll(s);
  q('[data-more]').forEach(e=>{e.addEventListener('click',()=>this._more(e.dataset.more));if(e.tagName=='rect')e.addEventListener('keydown',v=>{if(v.key=='Enter'||v.key==' '){v.preventDefault();this._more(e.dataset.more)}})});
  /* Tap acts, hold opens the device's details. */
  const press=(b,tap)=>{let t,held;const ids=b.dataset.e.split(','),k=b.closest('.room').dataset.r;
   b.addEventListener('pointerdown',()=>{held=false;t=setTimeout(()=>{held=true;this._more(ids[0])},550)});['pointerup','pointerleave','pointercancel'].forEach(v=>b.addEventListener(v,()=>clearTimeout(t)));
   b.addEventListener('contextmenu',v=>v.preventDefault());b.addEventListener('click',()=>{if(held){held=false;return}tap(b.dataset.t,b.dataset.e,k)});
   if(b.tagName!='BUTTON')b.addEventListener('keydown',v=>{if(v.key=='Enter'||v.key==' '){v.preventDefault();tap(b.dataset.t,b.dataset.e,k)}})};
  q('.btn').forEach(b=>press(b,(...a)=>this._tap(...a)));
  q('.room').forEach(e=>{
   this._hits(e);const k=e.dataset.r;if(!this._hasPage(k))return;
   e.classList.add('opens');e.addEventListener('click',v=>{if(!v.target.closest('button,.hit'))this._open(k)});
   e.querySelector('[data-page]').addEventListener('keydown',v=>{if(v.key=='Enter'||v.key==' '){v.preventDefault();this._open(k)}});
  });
  q('[data-drawn]').forEach(b=>press(b,(...a)=>this._switch(...a)));
  q('[data-cams]').forEach(e=>{e.addEventListener('click',()=>this._cams(e.dataset.cams));e.addEventListener('keydown',v=>{if(v.key=='Enter'||v.key==' '){v.preventDefault();this._cams(e.dataset.cams)}})});
  const a=this.shadowRoot.querySelector('[data-alloff]');
  a?.addEventListener('click',()=>{const s=a.querySelector('span');clearTimeout(this._at);const reset=()=>{a.classList.remove('arm');s.textContent='All off'};if(a.classList.contains('arm')){reset();this._allOff()}else{a.classList.add('arm');s.textContent='Tap again';this._at=setTimeout(reset,4000)}});
  this._tick();if(this._h){this._update();this._hist()}
 }
 /* Lay a tap area over each drawn device. Glows, air and music notes don't count as part of it. */
 _hits(el){
  const k=el.dataset.r,o=this._room(k),w=W[o.scene],min=Math.min(72,Math.max(44,32*w/(el.clientWidth||w)));let out='';
  for(const [t,c,n] of DRAWN){
   const ids=list(o[t]),g=el.querySelector('svg .'+c);
   if(!ids.length||!g||getComputedStyle(g).display=='none')continue;
   let b=[];
   if(t=='fan'){const x=+g.firstElementChild.getAttribute('x')+1.5;b=[[x-42,0,x+42,42]]}
   else el.querySelectorAll(`svg .${c} :is(rect,circle,path)`).forEach(e=>{
    if(e.matches('.glow,.tvglow')||e.closest('.air,.puff,.notes,.screen'))return;
    const r=e.getBBox(),m=e.closest('[transform]')?.transform.baseVal.consolidate()?.matrix||{a:1,d:1,e:0,f:0};
    b.push([r.x*m.a+m.e,r.y*m.d+m.f,(r.x+r.width)*m.a+m.e,(r.y+r.height)*m.d+m.f]);
   });
   /* Parts that touch become one area, so two bedside lamps stay separate. */
   for(let i=0;i<b.length;i++)for(let j=i+1;j<b.length;j++){const p=b[i],q=b[j];if(p[0]<=q[2]+3&&q[0]<=p[2]+3&&p[1]<=q[3]+3&&q[1]<=p[3]+3){b[i]=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[2],q[2]),Math.max(p[3],q[3])];b.splice(j,1);i=-1;break}}
   b.forEach(([x,y,X,Y],i)=>{const gx=Math.max(4,(min-X+x)/2),gy=Math.max(4,(min-Y+y)/2);
    out+=`<rect class="hit" data-drawn data-t="${t}" data-e="${esc(ids.join(','))}" ${i?'aria-hidden="true"':`tabindex="0" role="button" aria-label="${esc(o.name)} ${n}"`} x="${x-gx}" y="${y-gy}" width="${X-x+2*gx}" height="${Y-y+2*gy}" rx="8"/>`});
  }
  el.querySelector('.hits').innerHTML=out;
 }
 /* Tapping a drawn device switches it. Anything that can't be switched opens its details instead. */
 _switch(t,e,k){
  const id=e.split(',')[0],x=this._s(id),f=x?.attributes.supported_features||0,call=(d,s,state,more)=>this._call(d,s,{entity_id:id,...more},{state},{ms:12000});
  if(TOGGLE.includes(t)||t=='camera')return this._tap(t,e,k);
  if(x&&!DEAD.includes(x.state)){
   if(t=='ac'){
    if(!id.startsWith('climate.'))return call('homeassistant','toggle',x.state=='on'?'off':'on');
    const modes=x.attributes.hvac_modes||[],last=x.attributes.last_on_operation||this._mem?.[id];
    if(x.state!='off'){(this._mem??={})[id]=x.state;if(modes.includes('off'))return call('climate','set_hvac_mode','off',{hvac_mode:'off'})}
    else{const m=modes.includes(last)&&last!='off'?last:modes.includes('cool')?'cool':null;if(m)return call('climate','set_hvac_mode',m,{hvac_mode:m})}
   }
   if(t=='tv'||t=='speaker'){
    if(x.state=='off'){if(f&128)return call('media_player','turn_on',t=='tv'?'on':'idle')}
    else if(t=='tv'){if(f&256)return call('media_player','turn_off','off')}
    else if(x.state=='playing'&&f&1)return call('media_player','media_pause','paused');
    else if(x.state=='paused'&&f&16384)return call('media_player','media_play','playing');
   }
  }
  this._more(id);
 }
 _tap(t,e,k){
  if(t=='camera')return this._cams(k);
  const ids=e.split(','),live=ids.filter(i=>this._s(i)&&this._s(i).state!='unavailable');
  if(!live.length||!TOGGLE.includes(t))return this._more(ids[0]);
  /* Several lights act as one: if any is on, turn them all off. */
  const off=live.some(i=>this._s(i).state=='on');
  this._call('homeassistant',off?'turn_off':'turn_on',{entity_id:live},{state:off?'off':'on'},{retry:t=='light'});
 }
 /* ---- a page for one room ---- */
 _hasPage(k){const o=this._room(k);return ['light','fan','purifier','ac','tv','speaker','music','vacuum','camera'].some(t=>list(o[t]).length)}
 _open(k){
  this._closeRoom();const o=this._room(k),root=this.shadowRoot,tile=[...root.querySelectorAll('.house .room')].find(e=>e.dataset.r===k);
  const d=document.createElement('div');d.className='sheet';d.innerHTML=`<div class="panel" role="dialog" aria-modal="true" aria-label="${esc(o.name)}"><div class="pbar"><button class="pback" data-close aria-label="Back to home"><ha-icon icon="mdi:chevron-left"></ha-icon></button><b>${esc(o.name)}</b><span class="read"></span></div><div class="stagebg" style="background:${tile.style.background}"></div><div class="pbody"></div></div>`;
  const hero=tile.cloneNode(true);hero.classList.add('hero');hero.classList.remove('opens');hero.style.background='none';hero.style.flex='none';hero.querySelectorAll('.btns,.hits,.name,.temp,svg:has([data-cams])').forEach(e=>e.remove());d.querySelector('.stagebg').append(hero);
  root.querySelector('.page').append(d);this._page={k,d,back:root.activeElement,html:''};
  d.addEventListener('click',e=>{
   if(e.target===d||e.target.closest('[data-close]'))return this._closeRoom(true);
   const b=e.target.closest('[data-act]');if(b)this._page.acts[b.dataset.act]?.();
  });
  d.addEventListener('pointerdown',e=>{if(e.target.matches('input'))this._page.drag=true});
  d.addEventListener('pointerup',()=>{if(this._page)this._page.drag=false});d.addEventListener('pointercancel',()=>{if(this._page)this._page.drag=false});
  d.addEventListener('change',e=>{if(!e.target.matches('input')||!this._page)return;this._page.drag=false;this._page.acts[e.target.dataset.slide]?.(+e.target.value)});
  d.addEventListener('keydown',e=>{
   if(e.key=='Escape'){e.stopPropagation();this._closeRoom(true)}
   if(e.key=='Tab'){const f=[...d.querySelectorAll('button:not(:disabled),input')],i=f.indexOf(root.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length]?.focus()}});
  this._update();d.querySelector('.pback').focus({preventScroll:true});
 }
 _closeRoom(focus){const p=this._page;this._page=null;if(!p)return;p.d.remove();if(focus)p.back?.focus?.({preventScroll:true})}
 _drawPage(){
  const P=this._page;if(!P||P.drag)return;
  const o=this._room(P.k),acts=[],act=f=>acts.push(f)-1,s=i=>this._s(i),dead=i=>!s(i)||DEAD.includes(s(i).state),has=(i,bit)=>!!((s(i)?.attributes.supported_features||0)&bit);
  const nice=t=>{t=String(t).replace(/_/g,' ');return t.charAt(0).toUpperCase()+t.slice(1)};
  const label=i=>{const n=String(s(i)?.attributes.friendly_name||i.split('.')[1]).replace(/_/g,' ').trim(),r=o.name.toLowerCase();return nice(n.toLowerCase().startsWith(r+' ')?n.slice(r.length+1):n)};
  const btn=(icon,text,on,f,more='')=>`<button class="pb ${on?'on':''} ${more}" data-act="${act(f)}" ${more=='round'?`aria-label="${esc(text)}"`:''} aria-pressed="${!!on}"><ha-icon icon="${icon}"></ha-icon>${more=='round'?'':`<span>${esc(text)}</span>`}</button>`;
  const go=(icon,text,f,off)=>`<button class="pb round" data-act="${act(f)}" aria-label="${esc(text)}" ${off?'disabled':''}><ha-icon icon="${icon}"></ha-icon></button>`;
  const slide=(name,v,f,min=0,step=1)=>`<label class="ps"><span>${name}</span><input type="range" min="${min}" max="100" step="${step}" value="${Math.round(v)}" data-slide="${act(f)}" aria-label="${name}"><output>${Math.round(v)}%</output></label>`;
  const box=(id,name,word,inner)=>`<section class="pbox ${dead(id)?'gone':''}"><div class="ph"><b>${esc(name)}</b><span>${esc(dead(id)?'Offline':word)}</span><button class="info" data-act="${act(()=>this._more(id))}" aria-label="${esc(name)} details"><ha-icon icon="mdi:dots-vertical"></ha-icon></button></div>${dead(id)?'':inner}</section>`;
  const out=[];
  /* Lights: a group is shown as the lights in it. */
  const lights=[...new Set(list(o.light).flatMap(i=>{const m=list(s(i)?.attributes.entity_id).filter(s);return m.length?m:[i]}))],lit=lights.filter(i=>s(i)?.state=='on');
  const light=(ids,on)=>{ids=ids.filter(i=>!dead(i));if(ids.length)this._call('homeassistant',on?'turn_on':'turn_off',{entity_id:ids},{state:on?'on':'off'},{retry:true})};
  if(lights.length){
   const one=i=>{const on=s(i)?.state=='on',dims=list(s(i)?.attributes.supported_color_modes).some(m=>m!='onoff');
    return `<div class="pl ${dead(i)?'gone':''}">${btn(on?'mdi:lightbulb-on':'mdi:lightbulb-outline',lights.length>1?label(i):'Light',on,()=>dead(i)?this._more(i):light([i],!on))}${dims&&on?slide('Brightness',(s(i).attributes.brightness||255)/2.55,v=>this._call('light','turn_on',{entity_id:i,brightness_pct:v},{state:'on',attributes:{brightness:Math.round(v*2.55)}}),1):''}</div>`};
   out.push(`<section class="pbox ${lights.length>1?'wide':''}"><div class="ph"><b>Lights</b><span>${lit.length?(lights.length>1?`${lit.length} of ${lights.length} on`:'On'):'Off'}</span>${lights.length>1?`<button class="ptext" data-act="${act(()=>light(lights,!lit.length))}">${lit.length?'Turn all off':'Turn all on'}</button>`:''}</div><div class="pgrid">${lights.map(one).join('')}</div></section>`);
  }
  for(const i of list(o.ac)){
   if(!i.startsWith('climate.')){const on=s(i)?.state=='on';out.push(box(i,'AC',on?'On':'Off',btn('mdi:power',on?'On':'Off',on,()=>this._switch('ac',i,P.k))));continue}
   const a=s(i)?.attributes||{},m=s(i)?.state,t=a.temperature,step=a.target_temp_step||1,set=by=>{
    const now=this._s(i).attributes.temperature,to=Math.min(a.max_temp??35,Math.max(a.min_temp??7,Math.round((now+by*step)*10)/10));this._hope([i],{attributes:{temperature:to}},15000);
    /* Wait for the last tap, so several taps send one command. */
    clearTimeout(this._tt);this._tt=setTimeout(()=>this._call('climate','set_temperature',{entity_id:i,temperature:to},{attributes:{temperature:to}},{ms:15000}),700)};
   const M={off:['Off','mdi:power'],cool:['Cool','mdi:snowflake'],heat:['Heat','mdi:fire'],dry:['Dry','mdi:water-percent'],fan_only:['Fan','mdi:fan'],auto:['Auto','mdi:thermostat-auto'],heat_cool:['Auto','mdi:thermostat-auto']};
   const fm=list(a.fan_modes);
   out.push(box(i,'AC',(M[m]?.[0]||nice(m||''))+(a.current_temperature!=null?` · room ${Math.round(a.current_temperature)}°`:''),
    (t!=null?`<div class="dial ${m=="off"?"faint":""}">${go('mdi:minus','Cooler',()=>set(-1))}<strong>${t}°</strong>${go('mdi:plus','Warmer',()=>set(1))}</div>`:'')
    +`<div class="chips">${list(a.hvac_modes).map(x=>btn(M[x]?.[1]||'mdi:thermostat',M[x]?.[0]||nice(x),m==x,()=>this._call('climate','set_hvac_mode',{entity_id:i,hvac_mode:x},{state:x},{ms:15000}))).join('')}</div>`
    +(fm.length>1&&fm.length<7?`<div class="sub">Fan speed</div><div class="chips small">${fm.map(x=>btn('mdi:fan',nice(x),a.fan_mode==x,()=>this._call('climate','set_fan_mode',{entity_id:i,fan_mode:x},{attributes:{fan_mode:x}},{ms:15000}))).join('')}</div>`:'')));
  }
  for(const [t,name,icon] of [['fan','Fan','mdi:fan'],['purifier','Air purifier','mdi:air-purifier']])for(const i of list(o[t])){
   const a=s(i)?.attributes||{},on=s(i)?.state=='on',pre=list(a.preset_modes),real=i.startsWith('fan.');
   out.push(box(i,name,on?(real&&has(i,1)&&a.percentage?`On · ${Math.round(a.percentage)}%`:'On'):'Off',
    btn(icon,on?'Turn off':'Turn on',on,()=>this._tap(t,i,P.k),'big')
    +(real&&has(i,1)?slide('Speed',on?a.percentage||0:0,v=>v?this._call('fan','set_percentage',{entity_id:i,percentage:v},{state:'on',attributes:{percentage:v}}):this._call('fan','turn_off',{entity_id:i},{state:'off'})):'')
    +(real&&has(i,8)&&pre.length&&pre.length<7?`<div class="chips small">${pre.map(x=>btn('mdi:tune-variant',nice(x),on&&a.preset_mode==x,()=>this._call('fan','set_preset_mode',{entity_id:i,preset_mode:x},{state:'on',attributes:{preset_mode:x}}))).join('')}</div>`:'')));
  }
  const tvs=list(o.tv),sp=[...new Set([...list(o.speaker),...list(o.music)])].filter(i=>!tvs.includes(i)&&s(i));
  for(const i of [...tvs,...sp]){
   const tv=tvs.includes(i),x=s(i),st=x?.state,a=x?.attributes||{},on=tv?!['off','standby'].includes(st):st=='playing',can=tv?has(i,on?256:128):on?has(i,1|4096):['paused','idle','standby','on'].includes(st)?has(i,16384):has(i,128);
   const flip=()=>tv?this._call('media_player',on?'turn_off':'turn_on',{entity_id:i},{state:on?'off':'on'},{ms:12000})
    :on?this._call('media_player',has(i,1)?'media_pause':'media_stop',{entity_id:i},{state:'paused'})
    :st=='off'?this._call('media_player','turn_on',{entity_id:i},{state:'idle'}):this._call('media_player','media_play',{entity_id:i},st=='paused'?{state:'playing'}:null);
   out.push(box(i,tv?'TV':label(i),[nice(st||''),a.media_title].filter(Boolean).join(' · '),
    (can?btn(tv||st=='off'?'mdi:power':on?'mdi:pause':'mdi:play',tv?(on?'Turn off':'Turn on'):st=='off'?'Turn on':on?'Pause':'Play',on,flip,'big'):'')
    +(has(i,4)&&a.volume_level!=null&&st!='off'?slide('Volume',a.volume_level*100,v=>this._call('media_player','volume_set',{entity_id:i,volume_level:v/100},{attributes:{volume_level:v/100}})):'')));
  }
  for(const i of list(o.vacuum)){
   const st=s(i)?.state,run=v=>()=>this._call('vacuum',v,{entity_id:i});
   out.push(box(i,'Robot vacuum',nice(st||''),`<div class="chips">${st=='cleaning'?(has(i,4)?btn('mdi:pause','Pause',0,run('pause')):''):btn('mdi:play','Start',0,run('start'))}${st!='docked'&&has(i,16)?btn('mdi:home-import-outline','Dock',0,run('return_to_base')):''}</div>`));
  }
  if(list(o.camera).length)out.push(`<section class="pbox"><div class="ph"><b>Cameras</b></div>${btn('mdi:cctv',list(o.camera).length>1?'See cameras':'See camera',0,()=>{const k=P.k;this._closeRoom();this._cams(k)},'big')}</section>`);
  const read=[['temperature','°'],['humidity','%'],['pm25','']].map(([t,u])=>{const v=parseFloat(s(list(o[t])[0])?.state);return isNaN(v)?'':`<button data-act="${act(()=>this._more(list(o[t])[0]))}">${t=='pm25'?'PM2.5 ':''}${Math.round(v)}${u}</button>`}).join('');
  P.acts=acts;const html=read+out.join('');if(html===P.html)return;P.html=html;
  /* Keep the keyboard focus and scroll position when the controls are redrawn. */
  const body=P.d.querySelector('.pbody'),rd=P.d.querySelector('.read'),f=this.shadowRoot.activeElement,all=()=>[...P.d.querySelectorAll('button,input')],at=f&&P.d.contains(f)?all().indexOf(f):-1;
  rd.innerHTML=read;body.innerHTML=out.join('');if(at>0)all()[at]?.focus({preventScroll:true});
 }
 /* One camera opens straight away; several open as a grid of still pictures that refresh. */
 _cams(k){
  const ids=list(this._room(k).camera),root=this.shadowRoot,back=root.activeElement;
  if(ids.length<2)return this._more(ids[0]);
  this._closeCams();
  const d=document.createElement('div');d.className='cams';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',this._room(k).name+' cameras');
  d.innerHTML=`<div class="cbar"><b>${esc(this._room(k).name)}</b><button class="cx" aria-label="Close"><ha-icon icon="mdi:close"></ha-icon></button></div><div class="cgrid">${ids.map(i=>`<button class="cshot load" data-i="${esc(i)}"><img alt=""><span>${esc(String(this._s(i)?.attributes.friendly_name||i).replace(/_/g,' '))}</span></button>`).join('')}</div>`;
  root.append(d);
  /* One picture at a time: many cameras can't answer several requests at once. */
  const wait=ms=>new Promise(f=>setTimeout(f,ms)),load=b=>new Promise(f=>{
   const src=this._s(b.dataset.i)?.attributes.entity_picture,im=b.querySelector('img');
   if(!src){b.classList.add('off');return f()}
   const n=new Image(),end=ok=>{clearTimeout(t);if(ok){im.src=n.src;b.classList.remove('off')}else if(!im.src)b.classList.add('off');b.classList.remove('load');f()},t=setTimeout(()=>end(false),20000);
   n.onload=()=>end(true);n.onerror=()=>end(false);n.src=src+(src.includes('?')?'&':'?')+'t='+Date.now()});
  (async()=>{while(d.isConnected){const t=Date.now();for(const b of d.querySelectorAll('.cshot')){if(!d.isConnected)return;if(!document.hidden)await load(b)}await wait(Math.max(1000,5000-Date.now()+t))}})();
  const close=()=>{this._closeCams();back?.focus?.()};
  d.addEventListener('click',e=>{const b=e.target.closest('.cshot');if(b)this._more(b.dataset.i);else if(e.target===d||e.target.closest('.cx'))close()});
  d.addEventListener('keydown',e=>{if(e.key=='Escape'){e.stopPropagation();close()}
   if(e.key=='Tab'){const f=[...d.querySelectorAll('button')],i=f.indexOf(root.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
  d.querySelector('.cx').focus();
 }
 _closeCams(){this.shadowRoot?.querySelector('.cams')?.remove()}
 _allOff(){
  const c=this._r;if(typeof c.all_off=='string')return this._h.callService('homeassistant','turn_on',{entity_id:c.all_off});
  const of=t=>Object.values(c.rooms).flatMap(o=>list(o[t])),call=(d,ids)=>{ids=[...new Set(ids)].filter(i=>this._s(i)&&!DEAD.includes(this._s(i).state));if(ids.length)this._h.callService(d,'turn_off',{entity_id:ids})};
  call('homeassistant',[...of('light'),...of('fan')]);call('climate',of('ac'));
 }
 _tick(){
  const r=this.shadowRoot,k=r?.querySelector('.clock');if(!k)return;
  const n=this._c.preview_time?new Date(this._c.preview_time):new Date(),tz=this._h?.config?.time_zone,f=o=>new Intl.DateTimeFormat('en-GB',{timeZone:tz,...o}).format(n);
  const c=f({hour:'2-digit',minute:'2-digit'});if(c===k.textContent)return;
  if(k.textContent&&this._isAuto()&&this._resolve())return this._build();
  k.textContent=c;this._date=f({weekday:'long',day:'numeric',month:'short'});
  const [h,m]=c.split(':').map(Number),x=((h+m/60-7+24)%24)%12/12;r.querySelector('.orb').style.left=44+x*14+'%';
  if(this._h)this._update();
 }
 _update(){
  const r=this.shadowRoot,c=this._r,p=r.querySelector('.page');if(!p||!r.querySelector('.clock'))return;
  const on=id=>list(id).some(i=>this._s(i)?.state=='on'),na=i=>!this._s(i)||['unavailable','unknown'].includes(this._s(i).state);
  const num=id=>{const v=parseFloat(this._s(id)?.state);return isNaN(v)?null:v.toFixed(0)};
  const w=this._s(c.weather),el=this._s('sun.sun')?.attributes.elevation??30,ph=this._c.phase||(el>6?'day':el>-6?'dusk':'night'),ws=w?.state||'',wt=w?.attributes.temperature;
  p.classList.toggle('dusk',ph=='dusk');p.classList.toggle('night',ph=='night');p.classList.toggle('cloudy',!!w&&!/sunny|clear/.test(ws));p.classList.toggle('wet',/rain|pour|lightning/.test(ws));
  const sm=t=>Object.assign(document.createElement('small'),{textContent:t});
  r.querySelector('.date').replaceChildren(this._date||'',sm(w?`${wt!=null?Math.round(wt)+'°, ':''}${ws.replace('partlycloudy','partly cloudy').replace(/-/g,' ')}`:''));
  const ds=this._s(Object.values(c.rooms).map(o=>o.door).find(Boolean))?.state,open=ds=='on',di=r.querySelector('.di');
  if(di){di.setAttribute('icon',open?'mdi:door-open':'mdi:door-closed');r.querySelector('.dl').textContent=open?'Door open':ds=='off'?'Door closed':'Door unknown'}
  const tl=r.querySelector('.tl');if(tl){const v=num(c.history_sensor);tl.textContent=(c.history_name||'Living')+' '+(v!=null?v+'°':'–')}
  r.querySelectorAll('[data-en]').forEach(e=>{
   const t=e.dataset.en,x=this._s(c.energy[t]),v=parseFloat(x?.state),val=e.querySelector('.ev'),lab=e.querySelector('small'),ic=e.querySelector('ha-icon');
   if(isNaN(v)){val.textContent='–';return}
   if(t=='battery_level'){const n=Math.round(v/10)*10;val.textContent=Math.round(v)+'%';ic.setAttribute('icon',n>=100?'mdi:battery':n<10?'mdi:battery-outline':'mdi:battery-'+n);return}
   let k=/^kW$/.test(x.attributes.unit_of_measurement)?v*1000:v;
   if(t=='grid'){if(c.energy.grid_invert)k=-k;lab.textContent=Math.abs(k)<50?'Grid':k>0?'Importing':'Exporting'}
   val.textContent=Math.abs(k)>=1000?(Math.abs(k)/1000).toFixed(1)+' kW':Math.round(Math.abs(k))+' W';
  });
  const vs=Object.values(c.rooms).flatMap(o=>list(o.vacuum)).map(i=>this._s(i)?.state),away=vs.some(s=>['cleaning','returning','paused'].includes(s));
  const roam=Object.keys(c.rooms).find(k=>c.rooms[k].scene=='living');
  r.querySelectorAll('.room').forEach(e=>{
   const k=e.dataset.r,o=this._room(k),z=o.scene,t=(n,v)=>e.classList.toggle(n,!!v),acs=this._s(o.ac)?.state;
   t('light-on',on(o.light));t('fan-on',on(o.fan));t('ac-on',acs&&!['off','unavailable','unknown'].includes(acs));
   t('tv-on',o.tv&&!na(o.tv)&&!['off','standby'].includes(this._s(o.tv).state));t('music',list(o.music).some(i=>this._s(i)?.state=='playing'));t('motion',on(o.motion));
   t('pur-on',on(o.purifier));t('pur-na',o.purifier&&na(o.purifier));t('cleaning',k===roam&&away);t('away',away);t('door-open',o.door&&open);
   const T=e.querySelector('.temp');
   if(T){
    let a='',b='';
    if(z=='entrance'&&o.door)a=open?'Open':ds=='off'?'Closed':'–';
    else{const v=o.temperature?num(o.temperature):OPEN.includes(z)&&wt!=null?Math.round(wt):null,h=o.humidity&&num(o.humidity),pm=o.pm25&&num(o.pm25);a=v!=null?v+'°':'';b=h!=null&&h!==undefined?h+'%':pm!=null&&pm!==undefined?'PM2.5 '+pm:''}
    T.replaceChildren(a,sm(b));
   }
   e.querySelectorAll('.btn').forEach(b=>{const ids=b.dataset.e.split(','),x=ids.every(na),A=ids.some(i=>!na(i)&&!['off','docked','idle','standby'].includes(this._s(i).state));b.classList.toggle('on',A);b.classList.toggle('na',x);if(TOGGLE.includes(b.dataset.t))b.setAttribute('aria-pressed',A)});
  });
  this._drawPage();
 }
 async _hist(){
  const id=this._r?.history_sensor;if(!this._h||!id)return;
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
