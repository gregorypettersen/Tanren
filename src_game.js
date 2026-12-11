<script>
{
/* ===== números ===== */
const RAR=[{n:"Comum",c:"#9aa3ad"},{n:"Incomum",c:"#5fbf6a"},{n:"Raro",c:"#4a90e2"},{n:"Épico",c:"#a45be0"},{n:"Lendário",c:"#f0a020"},{n:"Mítico",c:"#ff4d6d"}];
const BASE=[60,27,10,2.7,.3,0],MAXC=[30,32,25,10,2.8,.2],MULT=[1,1.3,1.7,2.3,3.2,4.5],NAFF=[0,1,2,3,4,4],MAXUP=[5,7,9,11,13,15];
const TM=3.2,HG=1.19,AG=1.15,MIT=10,KILLHEAL=.10,HLVB=.05;
const SUF=["","K","M","B","T","Qa","Qi","Sx","Sp","Oc","No","Dc"];
const fmt=n=>{n=Math.round(n);if(!isFinite(n))return"∞";const a=Math.abs(n);if(a<10000)return n.toLocaleString("pt-BR");let e=Math.floor(Math.log10(a)/3);let su=SUF[Math.min(e,SUF.length-1)];if(e>=SUF.length){const k=e-SUF.length;su=String.fromCharCode(97+Math.floor(k/26)%26)+String.fromCharCode(97+k%26)}const v=n/Math.pow(1000,e);return v.toFixed(Math.abs(v)<100?1:0).replace(".",",")+su};
const lf=x=>x.charAt(0).toLowerCase()+x.slice(1);
const pctOf=(x,m)=>Math.max(1,Math.round(x/m*100))+"%";

/* ===== materiais ===== */
const MT={min:{n:"Minério",ic:"⛏️",t:1},cou:{n:"Couro",ic:"🟫",t:1},mad:{n:"Madeira",ic:"🪵",t:1},rubi:{n:"Rubi",ic:"🔴",t:1,gem:1},safira:{n:"Safira",ic:"🔵",t:1,gem:1},esmeralda:{n:"Esmeralda",ic:"🟢",t:1,gem:1},topazio:{n:"Topázio",ic:"🟡",t:1,gem:1},onix:{n:"Ônix",ic:"⚫",t:1,gem:1}};
const COUN=["de Lobo","de Coiote","de Salamandra","de Sapo-Boi","de Urso Polar","de Escorpião","Sombrio","de Grifo","Sagrado","de Serpente Celeste"],MADN=["de Carvalho","de Pinho Seco","Carbonizada","de Mangue","de Pinho Gelado","de Palmeira","Petrificada","de Cedro Antigo","de Bambu Sagrado","de Nuvem"];
function matN(m,t){const i=(t-1)%10,lap=Math.floor((t-1)/10),su=lap?" "+roman(lap+1):"";return m==="cou"?"Couro "+COUN[i]+su:m==="mad"?"Madeira "+MADN[i]+su:m==="min"?"Minério de "+METALS[i]+su:MT[m].n}
const BASEM=["min","cou","mad"],SPEC=["rubi","safira","esmeralda","topazio","onix"];
const GEMS={rubi:["atkP",3,"% de dano"],safira:["hpP",4,"% de vida"],esmeralda:["crit",1.2,"% de crítico"],topazio:["spdP",2,"% de velocidade"],onix:["defP",4,"% de defesa"]};
const gemVal=(c,L)=>Math.round(GEMS[c][1]*L*(1+.25*(L-1))*10)/10;
const gemLv=t=>1+Math.floor((t-1)/3);
const SOCK=[0,0,1,2,3,3];
const spA=t=>1+Math.floor((t-1)/3);

/* ===== regiões infinitas ===== */
const BIOMES=[["Floresta","#2b3b52","#3a2c20",{},"mad",["esmeralda"],null],["Desfiladeiro","#5a3a2a","#4a2a18",{g:"#d9822b",d:"#8a4a1a",o:"#c0602a",y:"#d9a45b",u:"#7a3a1a",t:"#c26a2a"},"min",["topazio"],"veloz"],["Vulcão","#3a1414","#1e1414",{g:"#5a2a6a",d:"#2a1a3a",o:"#3a3a3a",y:"#6a6a6a",u:"#1a1a1a",t:"#3a2a3a",x:"#ff4d1a"},"min",["rubi"],"espinhos"],["Pântano","#2a3a30","#1e2a18",{g:"#6a8a3a",d:"#3a5a1a",o:"#5a6a3a",y:"#8a9a4a",u:"#2a3a1a",t:"#4a6a2a"},"cou",["onix"],"veneno"],["Geleira","#4a6a7a","#8a9aa8",{g:"#9ad4f0",d:"#5a9ac0",o:"#c0d8e8",y:"#e0f0ff",u:"#5a7a9a",t:"#a8c8e0"},"cou",["safira"],"couraca"],["Deserto","#7a6a4a","#8a6a3a",{g:"#d9b45b",d:"#a8843a",o:"#c09040",y:"#e8c878",u:"#8a6a2a",t:"#c8a050"},"mad",["topazio"],"regen"],["Abismo","#1a1a2a","#101018",{g:"#4a2a8a",d:"#2a1a5a",o:"#3a2a6a",y:"#6a4aaa",u:"#1a1030",t:"#3a2a5a",x:"#c08aff"},"min",["onix"],"veneno"],["Cidadela","#3a3a4a","#2a2a30",{g:"#8a8aa0",d:"#5a5a70",o:"#7a7a8a",y:"#b0b0c0",u:"#3a3a4a",t:"#6a6a7a"},"min",["safira"],"couraca"],["Templo","#4a3a2a","#3a2a1a",{g:"#c8a040",d:"#8a6a20",o:"#b08030",y:"#e0c060",u:"#6a4a1a",t:"#a07a30"},"mad",["rubi"],"regen"],["Céu","#4a6a9a","#5a6a7a",{g:"#e0e8ff",d:"#a0b0d0",o:"#c8d0e8",y:"#fff4c0",u:"#7a8ab0",t:"#b8c8e8",x:"#ffd27a"},"cou",["esmeralda"],"veloz"]];
const METALS=["Ferro","Cobre","Obsidiana","Prata","Mithril","Adamantita","Oricalco","Tamahagane","Aço Estelar","Aço do Vazio"];
const BOSSES=["Golem da Mina","Golem de Cobre","Titã de Obsidiana","Hidra do Pântano","Colosso de Gelo","Escorpião Rei","Devorador do Abismo","Guardião da Cidadela","Monge de Bronze","Dragão Celeste"];
const TR={veloz:{n:"Velozes",d:"atacam 50% mais rápido",tip:"defesa, esquiva e habilidades de defesa ajudam"},
 espinhos:{n:"Espinhos",d:"cada golpe seu fere você também",tip:"poucos golpes fortes sofrem menos que muitos golpes rápidos; roubo de vida ajuda"},
 veneno:{n:"Venenosos",d:"cada golpe envenena: você perde 3% da vida por turno, por 3 turnos",tip:"curas e roubo de vida ajudam"},
 couraca:{n:"Couraça",d:"ataques normais causam 40% menos dano; habilidades atravessam",tip:"use habilidades (Inteligência reduz a recarga)"},
 regen:{n:"Regeneração",d:"recuperam 2% da vida por turno",tip:"críticos e habilidades fortes acabam rápido com eles"}};
const roman=n=>{const v=[[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];let r="";for(const[a,b]of v)while(n>=a){r+=b;n-=a}return r};
const REG=[];function genReg(n){const i=(n-1)%10,lap=Math.floor((n-1)/10),su=lap?" "+roman(lap+1):"",b=BIOMES[i];return{n:`${b[0]} de ${METALS[i]}${su}`,tn:METALS[i]+su,boss:BOSSES[i]+su,sky:b[1],gr:b[2],sw:b[3],rich:b[4],sp:b[5],trait:b[6]||(lap?"regen":null)}}
function ensureReg(n){while(REG.length<n)REG.push(genReg(REG.length+1))}

/* ===== classes, atributos, habilidades ===== */
const ATN={FOR:"Força",AGI:"Agilidade",INT:"Inteligência",VIT:"Vitalidade"};
const ATD={FOR:"+1,5% de dano com armas de Força, mais defesa",AGI:"+0,1% de crítico, +0,2% de velocidade e +0,05% de esquiva; dano com adagas",INT:"+1,5% de dano com cajados e −0,2% de recarga das habilidades",VIT:"+2% de vida e mais defesa"};
const CLS={guerreiro:{n:"Guerreiro",hp:120,atk:12,def:6,crit:5,c:"#c0392b",d:"Espada e armadura pesada. Bloqueia golpes",base:{FOR:8,AGI:3,INT:1,VIT:6},auto:{FOR:2,VIT:1},rate:1.1,dm:1,anim:"lunge",pas:"Bloqueio: 20% de chance de receber só metade de um golpe"},
 mago:{n:"Mago",hp:110,atk:16,def:5,crit:6,c:"#5b6ee1",d:"Ataca de longe e usa mais habilidades",base:{FOR:1,AGI:3,INT:8,VIT:4},auto:{INT:2,VIT:1},rate:1.15,dm:1.4,anim:"cast",cdr:30,pas:"Arcano: habilidades recarregam 30% mais rápido. De longe: o inimigo perde o primeiro turno chegando perto"},
 lutador:{n:"Lutador",hp:135,atk:10,def:7,crit:6,c:"#d98e04",d:"Socos muito rápidos e roubo de vida",base:{FOR:6,AGI:6,INT:1,VIT:5},auto:{FOR:1,AGI:1,VIT:1},rate:.55,dm:.66,anim:"flurry",ls:6,pas:"Punhos rápidos: ataca quase 2× mais rápido, rouba 6% do dano como vida e sofre só metade dos Espinhos e Contra-golpes"},
 assassino:{n:"Assassino",hp:100,atk:13,def:5,crit:18,c:"#2c3e50",d:"Esquiva e críticos fortes",base:{FOR:4,AGI:8,INT:1,VIT:4},auto:{AGI:2,VIT:1},rate:1,dm:1,anim:"blink",dodge:15,critM:2,pas:"Sombra: 15% de esquiva e críticos de ×2"}};
const SK={
 golpe:{v:2.2,n:"Golpe Pesado",ic:"💥",cd:3,ty:"of",d:"dano ×2,2",go:C=>{hHit(C,2.2,{sk:1})}},
 grito:{v:1.2,n:"Grito de Guerra",ic:"📣",cd:5,ty:"buff",d:"+40% de dano por 3 turnos",go:C=>{C.h.atkT=3}},
 fogo:{v:3.3,n:"Bola de Fogo",ic:"🔥",cd:3,ty:"of",d:"dano ×1,8 e queimadura (×0,5 por turno, 3 turnos)",go:C=>{hHit(C,1.8,{sk:1});C.f.burn=C.st.atk*.5;C.f.burnT=3}},
 escudo:{dv:.3,n:"Escudo Arcano",ic:"🔮",cd:5,ty:"def",d:"escudo que absorve 30% da vida e tira venenos",go:C=>{C.h.sh=C.h.max*.3;C.h.psnT=0}},
 rajada:{v:2.4,dv:.1,n:"Rajada",ic:"👊",cd:3,ty:"of",d:"3 socos de ×0,8 com +20% de roubo de vida",go:C=>{for(let k=0;k<3;k++)hHit(C,.8,{sk:1,ls:20})}},
 postura:{dv:.25,n:"Postura de Ferro",ic:"🛡️",cd:4,ty:"def",d:"recebe 60% menos dano por 2 turnos",go:C=>{C.h.dr=.6;C.h.drT=2}},
 sombra:{v:2.8,n:"Golpe nas Sombras",ic:"🗡️",cd:3,ty:"of",d:"crítico garantido de ×1,4",go:C=>{hHit(C,1.4,{sk:1,crit:1})}},
 lamina:{v:3,n:"Lâmina Envenenada",ic:"🧪",cd:4,ty:"of",d:"veneno: ×0,6 de dano por turno durante 4 turnos",go:C=>{hHit(C,.6,{sk:1});C.f.psn=C.st.atk*.6;C.f.psnT=4}},
 contra:{v:1.2,dv:.15,n:"Contra-ataque",ic:"⚔️",cd:4,ty:"def",d:"por 2 turnos recebe 30% menos dano e revida cada golpe (×1,2)",go:C=>{C.h.reflT=2;C.h.dr=.3;C.h.drT=2}},
 medita:{dv:.3,n:"Meditação",ic:"🧘",cd:5,ty:"heal",d:"cura 30% da vida",go:C=>{heal(C,C.h.max*.3)}},
 fantasma:{v:.8,dv:.2,n:"Passo Fantasma",ic:"👻",cd:4,ty:"def",d:"esquiva o próximo golpe e o próximo ataque é crítico",go:C=>{C.h.dodge=true;C.h.critNext=true}},
 bencao:{dv:.22,n:"Bênção de Âmbar",ic:"✨",cd:5,ty:"heal",d:"cura 20% da vida e remove venenos",go:C=>{heal(C,C.h.max*.2);C.h.psnT=0}},
 atordoa:{v:1,dv:.25,n:"Golpe Atordoante",ic:"🔨",cd:6,ty:"def",d:"dano ×1 e o inimigo perde o próximo ataque (cancela o golpe esmagador)",go:C=>{hHit(C,1,{sk:1});C.f.stun=true}},
 furia:{v:1,n:"Fúria Escamosa",ic:"🐲",cd:5,ty:"buff",d:"+50% de chance de crítico por 3 turnos",go:C=>{C.h.critT=3}}};
const SLOTS=[["arma","Arma"],["elmo","Elmo"],["peitoral","Peitoral"],["luvas","Luvas"],["botas","Botas"],["anel","Anel"],["colar","Colar"],["amuleto","Amuleto"]];
const RECIPES=[
 {id:"espada",n:"Espada",ic:"🗡️",slot:"arma",cat:"arma",st:{atk:7},mat:{min:5,cou:3},g:20,req:{FOR:1},sk:["golpe","grito"]},
 {id:"cajado",n:"Cajado",ic:"🪄",slot:"arma",cat:"arma",st:{atk:6,crit:2},mat:{mad:5,cou:2},g:20,req:{INT:1},sk:["fogo","escudo"]},
 {id:"manoplas",n:"Manoplas",ic:"🥊",slot:"arma",cat:"arma",st:{atk:6,def:1},mat:{min:3,cou:5},g:20,req:{FOR:.6,AGI:.6},sk:["rajada","postura"]},
 {id:"adagas",n:"Adagas",ic:"🔪",slot:"arma",cat:"arma",st:{atk:6,crit:3},mat:{min:4,mad:3},g:20,req:{AGI:1},sk:["sombra","lamina"]},
 {id:"pesada",n:"Armadura Pesada",ic:"🛡️",slot:"peitoral",cat:"arm",st:{def:6,hp:30},mat:{min:6,cou:3},g:40,req:{FOR:.5,VIT:.5},sk:["contra"]},
 {id:"manto",n:"Manto Arcano",ic:"🧥",slot:"peitoral",cat:"arm",st:{def:4,hp:30,atk:2},mat:{cou:5,mad:3},g:40,req:{INT:.8},sk:["medita"]},
 {id:"couraca",n:"Couraça Leve",ic:"🦺",slot:"peitoral",cat:"arm",st:{def:4,hp:26,crit:1},mat:{cou:6,min:2},g:40,req:{AGI:.8},sk:["fantasma"]},
 {id:"elmo",n:"Elmo",ic:"⛑️",slot:"elmo",cat:"arm",st:{def:3,hp:15},mat:{min:3,cou:2},g:15,req:{VIT:.6}},
 {id:"luvas",n:"Luvas",ic:"🧤",slot:"luvas",cat:"arm",st:{atk:3,def:2},mat:{cou:4,min:1},g:15,req:{}},
 {id:"botas",n:"Botas",ic:"🥾",slot:"botas",cat:"arm",st:{def:2,hp:12},mat:{cou:3,mad:2},g:12,req:{VIT:.4}},
 {id:"anel",n:"Anel",ic:"💍",slot:"anel",cat:"ace",st:{atk:3,crit:2},mat:{min:3,mad:1},c:1,g:60,req:{}},
 {id:"colar",n:"Colar",ic:"📿",slot:"colar",cat:"ace",st:{atk:2,def:2,hp:15},mat:{cou:2,mad:2},g:30,req:{}},
 {id:"amuOsso",n:"Amuleto do Trovão",ic:"⚡",slot:"amuleto",cat:"ace",st:{atk:3,hp:18},mat:{mad:3,min:2},c:1,g:50,req:{FOR:.4},sk:["atordoa"]},
 {id:"amuAmbar",n:"Amuleto da Aurora",ic:"🌅",slot:"amuleto",cat:"ace",st:{atk:2,hp:22},mat:{mad:3,cou:2},c:1,g:50,req:{INT:.4},sk:["bencao"]},
 {id:"amuEscama",n:"Amuleto do Dragão",ic:"🐉",slot:"amuleto",cat:"ace",st:{atk:3,hp:18},mat:{mad:3,min:2},c:1,g:50,req:{AGI:.4},sk:["furia"]},
 {id:"colarM",n:"Colar do Mestre",ic:"📿",slot:"colar",cat:"ace",st:{atk:6,def:4,hp:30,crit:3},mat:{cou:6,mad:5},c:5,g:300,leg:true,req:{}}];
const RB={};RECIPES.forEach(r=>RB[r.id]=r);
const CLSW={guerreiro:"espada",mago:"cajado",lutador:"manoplas",assassino:"adagas"};
const SETB=[[8,75],[6,45],[4,25],[2,10]];
const FOCUS={eq:{n:"Equilíbrio",d:"atributos normais",a:1,d2:1},atk:{n:"Ataque",d:"+30% de dano, −15% de defesa e vida",a:1.3,d2:.85},def:{n:"Defesa",d:"+30% de defesa e vida, −15% de dano",a:.85,d2:1.3}};
const AFF=[["atkP","% de dano",5,12],["hpP","% de vida",5,12],["defP","% de defesa",5,12],["crit","% de crítico",2,5],["goldP","% de ouro",5,15],["spdP","% de velocidade",3,8],["FOR"," de Força",2,4],["AGI"," de Agilidade",2,4],["INT"," de Inteligência",2,4],["VIT"," de Vitalidade",2,4]];
const FOES=[{n:"Slime",k:"slime",h:1,a:.8},{n:"Lobo",k:"lobo",h:.8,a:1.2},{n:"Goblin",k:"goblin",h:1.1,a:1}];
const FK={slime:{h:1,a:.8},lobo:{h:.8,a:1.2},goblin:{h:1.1,a:1},morcego:{h:.65,a:1.35},esqueleto:{h:1.3,a:.9}};
const BFOES=[[["slime","Slime"],["lobo","Lobo"],["goblin","Goblin"]],[["morcego","Morcego das Rochas"],["goblin","Goblin Minerador"],["lobo","Coiote"]],[["slime","Slime de Magma"],["esqueleto","Esqueleto Chamuscado"],["morcego","Morcego de Brasa"]],[["slime","Lodo Vivo"],["esqueleto","Afogado"],["goblin","Goblin do Brejo"]],[["lobo","Lobo da Neve"],["slime","Slime de Gelo"],["esqueleto","Guerreiro Congelado"]],[["esqueleto","Múmia"],["goblin","Saqueador"],["morcego","Abutre"]],[["morcego","Sombra Alada"],["esqueleto","Cavaleiro Caído"],["slime","Massa do Vazio"]],[["esqueleto","Sentinela"],["goblin","Desertor"],["lobo","Cão de Guerra"]],[["goblin","Monge Corrompido"],["morcego","Morcego do Sino"],["esqueleto","Guardião de Barro"]],[["morcego","Harpia"],["lobo","Grifo Jovem"],["slime","Nuvem Viva"]]];
const BSK=[["Endurecer","fica 50% mais resistente por 2 turnos","venenos e queimaduras ignoram a dureza"],["Tremor","você perde a próxima ação","defenda-se e cure-se antes"],["Erupção","queima você: 4% da vida por turno, por 3 turnos","curas e escudo"],["Cabeça Nova","recupera 6% da vida","dano alto de uma vez e venenos"],["Congelar","seu dano cai 30% por 3 turnos","use os buffs depois do gelo passar"],["Ferrão","veneno forte: 6% da vida por turno, por 3 turnos","Bênção de Âmbar, Kaito e roubo de vida"],["Devorar","rouba seus escudos e buffs e se cura um pouco","guarde os buffs para depois do Devorar"],["Escudo de Pedra","ganha um escudo de 15% da vida dele","venenos e queimaduras passam por baixo do escudo"],["Contra-golpe","por 2 turnos, cada golpe seu fere você também","pare de bater forte: defenda ou use cura nesses turnos"],["Sopro do Dragão","golpe ×2 que ignora a sua defesa","Defender, esquiva, escudo e o Goro"]];
const PETS=[
 {id:"toupeira",n:"Toupeira Mineira",ic:"🦡",d:"cava Minério da região mais funda",cost:250},
 {id:"corvo",n:"Corvo Brilhante",ic:"🐦",d:"acha gemas para o Joalheiro",cost:400},
 {id:"tanuki",n:"Tanuki da Sorte",ic:"🦝",d:"volta com ouro",cost:300},
 {id:"salamandra",n:"Salamandra de Brasa",ic:"🦎",d:"aquece a forja: cada brasa melhora a raridade de uma forja",cost:500},
 {id:"tartaruga",n:"Tartaruga Paciente",ic:"🐢",d:"traz Couro e Madeira; e cada nível aumenta em 30 min o limite offline",cost:350}];
const EXPH=[1,4,8],EXPM={1:1,4:4.4,8:10};
function petYield(id,h){const lv=S.pets[id]||1,m=EXPM[h]*(1+.25*(lv-1)),t=S.maxReg;
 if(id==="toupeira")return{mats:{min:Math.round(8*m)}};if(id==="corvo")return{gems:Math.max(1,Math.round(.8*m))};if(id==="tanuki")return{gold:Math.round(120*eco(t)*m)};
 if(id==="salamandra")return{brasa:Math.max(1,Math.round(m))};return{mats:{cou:Math.round(4*m),mad:Math.round(4*m)}}}
const yTxt=y=>[y.mats?Object.entries(y.mats).map(([k,v])=>`${MT[k].ic} ${v}`).join(" "):"",y.gems?`💎 ${y.gems} gema${y.gems>1?"s":""}`:"",y.gold?`🪙 ${fmt(y.gold)}`:"",y.brasa?`🔥 ${y.brasa} brasa${y.brasa>1?"s":""}`:""].filter(Boolean).join(" · ");
function petCollect(id){const e=S.pexp[id];if(!e||now()<e.end)return;const y=petYield(id,e.h);delete S.pexp[id];cx();S.st2.exp++;festAdd("exp");
 if(y.mats)for(const k in y.mats)addMat(k,S.maxReg,y.mats[k]);if(y.gold)S.gold+=y.gold;if(y.brasa)S.brasa=(S.brasa||0)+y.brasa;if(y.gems)for(let k=0;k<y.gems;k++)addMat(SPEC[ri(0,4)],gemLv(S.maxReg),1);
 log(`${PETS.find(p=>p.id===id).n} voltou: ${yTxt(y)}.`);renderAll()}
const petsReady=()=>Object.keys(S.pexp||{}).some(id=>now()>=S.pexp[id].end);
const TAL=[{id:"dano",n:"Lâmina Ancestral",d:"dano ×1,25 por nível"},{id:"vida",n:"Pele de Ferro",d:"vida e defesa ×1,25 por nível"},{id:"maos",n:"Mãos de Mestre",d:"+8% nas chances de Raro ou melhor por nível"},{id:"fortuna",n:"Fortuna do Ferreiro",d:"ouro e materiais ×1,2 por nível"},{id:"pressa",n:"Memória do Herói",d:"XP do herói ×1,2 por nível"},{id:"heranca",n:"Herança do Aprendiz",d:"cada renascimento começa com +3 níveis de herói por nível"}];
const MIS=[{id:"kill",t:"Derrote 150 inimigos",n:150},{id:"forge",t:"Forje 5 itens",n:5},{id:"perfect",t:"Acerte 6 marteladas perfeitas",n:6},{id:"boss",t:"Vença 1 chefe",n:1},{id:"tower",t:"Suba 3 andares na torre",n:3},{id:"salv",t:"Funda 5 itens",n:5},{id:"up",t:"Aprimore itens 5 vezes",n:5},{id:"skill",t:"Use 30 habilidades",n:30}];
const LOGIN=[{t:"ouro",f:()=>S.gold+=300*eco(S.maxReg)},{t:"3 cristais",f:()=>S.crystal+=3},{t:"materiais",f:()=>BASEM.forEach(m=>addMat(m,S.maxReg,8))},{t:"muito ouro",f:()=>S.gold+=800*eco(S.maxReg)},{t:"Corvo Brilhante grátis + 2 fragmentos",big:1,f:()=>{S.frag+=2;S.pets.corvo=Math.max(1,S.pets.corvo||0)}},{t:"5 gemas raras",f:()=>SPEC.forEach(m=>addMat(m,gemLv(S.maxReg)+1,1))},{t:"Skin Brasa + 3 fragmentos",f:()=>{if(!S.skins.includes("brasa"))S.skins.push("brasa");S.frag+=3}}];
const SKINS=[{id:"padrao",n:"Padrão",c:null,p:"grátis"},{id:"brasa",n:"Brasa",c:"#ff6a1a",p:"R$ 9,90"},{id:"aco",n:"Aço frio",c:"#7fa7c9",p:"R$ 9,90"},{id:"sombra",n:"Sombra",c:"#3b2a4a",p:"R$ 9,90"},{id:"ouro",n:"Ouro do mestre",c:"#e0b020",p:"R$ 14,90"}];

/* ===== estado ===== */
const ALLY={
 kaito:{n:"Kaito",t:"Monge",reg:3,minDay:1,d:lv=>`cura ${2+lv}% da sua vida a cada turno${lv>=3?" e tira venenos":""}`,
  q:[{ty:"give",m:"esmeralda",n:4,t:"Traga 4 Esmeraldas",line:"Esmeralda moída vira um chá ótimo para feridas. Confie em mim."},{ty:"kill",n:150,t:"Derrote 150 inimigos com o grupo",line:"Meu mestre dizia: mil golpes antes do almoço. Vamos começar com cento e cinquenta."},{ty:"give",m:"safira",n:6,t:"Traga 6 Safiras",line:"A Safira guarda luz antiga. Com ela eu consigo curar até veneno."},{ty:"boss",n:6,t:"Derrote o Escorpião Rei (região 6)",line:"Dizem que o Escorpião Rei viu a luz que nos trouxe. Quero perguntar a ele."}]},
 hana:{n:"Hana",t:"Caçadora",reg:4,minDay:3,d:lv=>`atira uma flecha de ${15+10*lv}% do seu dano a cada turno`,
  q:[{ty:"give",m:"topazio",n:4,t:"Traga 4 Topázios",line:"Ponta de flecha de Topázio voa mais rápido. Me ajuda?"},{ty:"boss",n:4,t:"Derrote a Hidra do Pântano",line:"A Hidra destruiu minha aldeia. Hoje ela paga."},{ty:"kill",n:250,t:"Derrote 250 inimigos com o grupo",line:"Caçar é paciência. E muita flecha."},{ty:"tower",n:10,t:"Chegue ao andar 10 da Torre",line:"Do alto da Torre dá para ver o mundo todo. Quero ver se a minha aldeia ainda existe."}]},
 goro:{n:"Goro",t:"Escudeiro",reg:5,minDay:5,d:lv=>`segura ${30+10*lv}% do golpe esmagador e dá +${5*lv}% de defesa`,
  q:[{ty:"give",m:"onix",n:6,t:"Traga 6 Ônix",line:"Meu escudo racha. Ônix serve de reforço. Não pergunte."},{ty:"boss",n:7,t:"Derrote o Devorador do Abismo (região 7)",line:"Foi ele que derrubou a Cidadela. Eu estava lá."},{ty:"give",m:"rubi",n:6,t:"Traga 6 Rubis",line:"Rubi do Vulcão. Se o Tetsu forjar isso no meu escudo, nada atravessa."},{ty:"tower",n:20,t:"Chegue ao andar 20 da Torre",line:"Hmpf. Quero ver se você aguenta de verdade."}]}};
const SPK={tetsu:["Mestre Tetsu","tetsu"],kaito:["Kaito","kaito"],hana:["Hana","hana"],goro:["Goro","goro"]};
const KEY="tanren-proto-v9";
const fresh=()=>({cls:null,reg:1,maxReg:1,prog:{},stage:1,kills:0,gold:40,mats:{"min:1":2,"cou:1":2,"mad:1":2},crystal:0,frag:0,ess:0,lv:1,xp:0,hlv:1,hxp:0,al:{FOR:0,AGI:0,INT:0,VIT:0},free:0,autoPts:false,pE:0,pL:0,pR:0,inv:[],eq:{},passe:false,martelo:false,legRec:false,bossWon:{},spd:1,skip:false,forged:0,uid:1,pets:{},pet:null,anv:1,bossFarm:false,tower:0,ftier:1,fcat:"arma",skin:"padrao",skins:["padrao"],keepEpic:true,ea:0,tal:{},rebirths:0,best:1,daily:null,login:{streak:0,last:null,pending:false},dayOff:0,firstGuar:true,focus:"eq",ups:0,q:0,gq:null,seen:{},allies:{},ak:{},tb:0,open:{},showAll:false,prologue:false,sock:{},pexp:{},brasa:0,rescued:{},rescDay:{},pendRescue:null,start:0,tOff:0,order:null,orderDay:-1,lastSeen:0,ads:{d:"",forge:0,buff:0},buffUntil:0,freeForge:false,noAds:false});
let S=fresh();try{const raw=localStorage.getItem(KEY);if(raw)S=Object.assign(fresh(),JSON.parse(raw))}catch(e){}
const AWAY0=S.lastSeen?Date.now()-S.lastSeen:0;
const save=()=>{try{if(!hiddenAt)S.lastSeen=Date.now();localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let hiddenAt=0;
const $=id=>document.getElementById(id);
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const tl=k=>(S.tal&&S.tal[k])||0;
const eco=t=>Math.pow(1.48,t-1);
const mk=(id,t)=>MT[id].t?id+":"+t:id;
const mat=(id,t)=>S.mats[mk(id,t)]||0;
const addMat=(id,t,n)=>{const k=mk(id,t);S.mats[k]=(S.mats[k]||0)+n};
const petCost=(p,lv)=>Math.round(p.cost*.5*Math.pow(1.45,lv));
const anvCost=()=>Math.round(400*Math.pow(2,S.anv-1));
const xpNeed=()=>Math.round(40*Math.pow(S.lv,1.35));
const hxpNeed=()=>Math.round(40*Math.pow(1.13,S.hlv-1));
const idx=()=>(S.reg-1)*10+S.stage;
const RBE=.25,RBF=.2,rbE=()=>{try{return 1+RBE*((S&&S.rebirths)||0)}catch(e){return 1}},rbF=r=>1+RBF*(r||0);
const eHp=i=>50*Math.pow(HG,i-1)*rbE(),eAtk=i=>4*Math.pow(AG,i-1)*rbE();
const mit=(def,i)=>{const r=MIT*Math.pow(AG,i-1);return r/(r+def)};
const byId=id=>S.inv.find(i=>i.id===id);
const now=()=>Date.now()+(S.tOff||0);
const dayNum=ts=>Math.floor((ts-new Date(ts).getTimezoneOffset()*60000)/864e5);
const dayIdx=()=>dayNum(now()+(S.dayOff||0)*864e5)-dayNum(S.start||now());
const gemTot=c=>Object.keys(S.mats).filter(k=>k.startsWith(c+":")).reduce((a,k)=>a+S.mats[k],0);
/* ===== v31: Códex do Ferreiro, conquistas, festival semanal, forja automática, celebrações ===== */
function cx(){if(!S.cx)S.cx={f:{},k:{},b:{}};if(!S.st2)S.st2={kills:0,perf:0,trip:0,boss:0,gold:0,leg:0,exp:0,fuse:0,auto:0};if(!S.ach)S.ach={};if(!S.troph)S.troph={};return S.cx}
const CXF=.4,KT=[25,250,2500],BT=[1,10,50];
const bits=m=>{let n=0;while(m){n+=m&1;m>>=1}return n};
const cxStamps=()=>{const c=cx();let n=0;for(const k in c.f)n+=bits(c.f[k]);return n};
const cxMax=()=>RECIPES.reduce((s,r)=>s+(r.leg?6:5),0);
let PB=null,PBk="";
function permB(){const c=cx(),key=JSON.stringify([c,S.ach,S.troph]);if(PB&&PBk===key)return PB;
 const st=cxStamps();let kt=0,bt=0;for(const k in c.k)kt+=KT.filter(x=>c.k[k]>=x).length;for(const k in c.b)bt+=BT.filter(x=>c.b[k]>=x).length;
 const ach=achStars(),tr=Object.values(S.troph).reduce((a,b)=>a+b,0);
 PBk=key;PB={st,kt,bt,ach,tr,atk:st*CXF+kt*.3+ach*.5+tr*2,hp:st*CXF+bt+ach*.5+tr*2,gold:kt};return PB}
function cxForge(it){const c=cx(),m=c.f[it.rid]||0,b=1<<it.r;S.st2.leg+=it.r>=4?1:0;if(m&b)return;c.f[it.rid]=m|b;
 toast("📖",`Novo no Códex: ${RB[it.rid].n} ${RAR[it.r].n}`,`+${String(CXF).replace(".",",")}% de dano e vida para sempre`,RAR[it.r].c);achCheck()}
function cxBoss(r){const c=cx(),b=(r-1)%10+1;c.b[b]=(c.b[b]||0)+1;if(BT.includes(c.b[b]))toast("📖",`Bestiário: ${BOSSES[b-1]} ×${c.b[b]}`,"+1% de vida para sempre","#ff8a5a")}
function cxKill(f){const c=cx();if(!f||f.boss||!f.img)return;const n=(c.k[f.img]||0)+1;c.k[f.img]=n;if(KT.includes(n))toast("📖",`Bestiário: ${f.n.replace("Elite: ","")} ×${fmt(n)}`,"+1% de ouro e +0,3% de dano para sempre","#9ad36f")}

/* conquistas: [chave, nome, descrição, metas] */
const ACH=[["kills","Caçador","Derrote inimigos",[100,1000,1e4,1e5,1e6]],["forged","Mãos de Ferreiro","Forje itens",[10,50,250,1000,5000]],["perf","Martelo Certeiro","Acerte marteladas perfeitas",[10,100,500,2000,1e4]],["trip","Perfeição Tripla","Três perfeitas na mesma forja",[1,10,50,200,1000]],
 ["boss","Matador de Chefes","Vença chefes",[1,10,50,200,1000]],["best","Desbravador","Chegue à região",[3,6,10,15,25]],["tow","Alpinista","Chegue ao andar da Torre",[10,25,50,100,200]],["ups","Aprimorador","Aprimore itens",[10,100,500,2000,1e4]],
 ["leg","Lenda da Forja","Forje itens Lendários ou melhores",[1,5,25,100,500]],["rebirths","Ciclo Eterno","Renasça",[1,3,10,25,50]],["exp","Amigo dos Bichos","Complete expedições de pets",[1,10,50,200,1000]],["fuse","Joalheiro Mestre","Funda gemas",[5,50,250,1000,5000]],
 ["cx","Colecionador","Carimbos no Códex da forja",[10,25,45,65,85]],["gold","Mão de Ouro","Ouro ganho em batalha",[1e4,1e6,1e8,1e10,1e12]]];
const ACHR=[3,6,12,25,50];
function achVal(k){cx();const s=S.st2;switch(k){case"forged":return S.forged||0;case"ups":return S.ups||0;case"best":return S.best||1;case"rebirths":return S.rebirths||0;case"tow":return S.tb||0;case"cx":return cxStamps();default:return s[k]||0}}
const achStars=()=>Object.values(S.ach||{}).reduce((a,b)=>a+b,0);
const achReady=()=>ACH.some(([k,,,g])=>{const lv=(S.ach||{})[k]||0;return lv<g.length&&achVal(k)>=g[lv]});
let achSeen={};
function achCheck(){if(!S.cls)return;ACH.forEach(([k,n,,g])=>{const lv=S.ach[k]||0;if(lv<g.length&&achVal(k)>=g[lv]&&achSeen[k]!==lv){achSeen[k]=lv;toast("🏆",`Conquista: ${n} ${roman(lv+1)}`,"Coletar em Mais → Coleção","#ffd27a")}})}
function achClaim(k){const a=ACH.find(x=>x[0]===k);if(!a)return;let n=0;while((S.ach[k]||0)<a[3].length&&achVal(k)>=a[3][S.ach[k]||0]){const lv=S.ach[k]||0;S.crystal+=ACHR[lv];S.ach[k]=lv+1;n+=ACHR[lv]}
 if(n){log(`Conquista ${a[1]}: +${n} cristais e +0,5% de dano e vida por estrela.`);burst("🏆",`${a[1]} ${roman(S.ach[k])}`,`+${n} cristais`)}renderAll()}

/* festival semanal: tema muda toda segunda-feira */
const FEST=[{id:"brasa",n:"Festival da Brasa",ic:"🔥",d:"Forjar e acertar marteladas vale o dobro de fichas",ev:["forge","perf"]},{id:"caca",n:"Grande Caçada",ic:"⚔️",d:"Derrotar inimigos e elites vale o dobro de fichas",ev:["kill"]},
 {id:"chefes",n:"Semana dos Chefes",ic:"👑",d:"Chefes e andares da Torre valem o dobro de fichas",ev:["boss","tower"]},{id:"gemas",n:"Lua das Gemas",ic:"💎",d:"Fundir gemas e expedições de pets valem o dobro de fichas",ev:["fuse","exp"]}];
const FPT={kill:1,elite:3,forge:8,perf:2,boss:25,tower:12,fuse:3,exp:20};
const FTH=[60,180,360,600,900,1300,1800,2400,3100,3900,4800,5800,6900,8100,9500];
const festWeek=()=>Math.floor((dayNum(now()+(S.dayOff||0)*864e5)+3)/7);
const festNow=()=>FEST[((festWeek()%4)+4)%4];
function fest(){const w=festWeek();if(!S.fest||S.fest.w!==w)S.fest={w,pts:0,got:0};return S.fest}
const festOn=()=>!!(S.cls&&(S.bossWon[1]||S.rebirths));
function festAdd(ev,n){if(!festOn())return;const F0=fest(),e=festNow(),k=ev==="elite"?"kill":ev,before=F0.pts;F0.pts+=FPT[ev]*(n||1)*(e.ev.includes(k)?2:1);
 const lv0=FTH.filter(x=>before>=x).length,lv1=FTH.filter(x=>F0.pts>=x).length;if(lv1>lv0)toast(e.ic,`${e.n}: nível ${lv1} de ${FTH.length}`,"Recompensa pronta em Mais → Festival","#c77dff")}
const festLeft=()=>{const d0=(festWeek()+1)*7-3,ms=(d0*864e5)+new Date().getTimezoneOffset()*60000-(now()+(S.dayOff||0)*864e5);const h=Math.max(0,Math.floor(ms/3600e3));return h>=24?`${Math.floor(h/24)} d ${h%24} h`:`${h} h`};
function festRw(i){const t=S.maxReg,e=festNow(),L=gemLv(t);const R=[
 {t:"ouro",f:()=>S.gold+=400*eco(t)},{t:"3 cristais",f:()=>S.crystal+=3},{t:"materiais",f:()=>BASEM.forEach(m=>addMat(m,t,15))},{t:"2 brasas da Salamandra",f:()=>S.brasa=(S.brasa||0)+2},{t:"5 cristais",f:()=>S.crystal+=5},
 {t:"3 gemas raras",f:()=>{for(let k=0;k<3;k++)addMat(SPEC[ri(0,4)],L+1,1)}},{t:"muito ouro",f:()=>S.gold+=1200*eco(t)},{t:"2 fragmentos",f:()=>{S.frag+=2;checkFrag()}},{t:"8 cristais",f:()=>S.crystal+=8},{t:"muitos materiais",f:()=>BASEM.forEach(m=>addMat(m,t,40))},
 {t:"3 brasas da Salamandra",f:()=>S.brasa=(S.brasa||0)+3},{t:"5 gemas raras",f:()=>{for(let k=0;k<5;k++)addMat(SPEC[ri(0,4)],L+1,1)}},{t:"12 cristais",f:()=>S.crystal+=12},{t:"montanha de ouro",f:()=>S.gold+=3000*eco(t)},
 {t:`Troféu: ${e.n} (+2% de dano e vida para sempre) e 20 cristais`,big:1,f:()=>{S.troph[e.id]=(S.troph[e.id]||0)+1;S.crystal+=20}}];return R[i]}
function festClaim(){const F0=fest(),lv=FTH.filter(x=>F0.pts>=x).length,got=[];while(F0.got<lv){const r=festRw(F0.got);r.f();got.push(r.t);F0.got++}
 if(got.length){log("Festival: "+got.join(", ")+".");burst(festNow().ic,"Recompensas do festival",got.slice(-3).join(" · "))}renderAll()}

/* forja automática: libera ao vencer o chefe da região 2 */
const autoFOn=()=>!!(S.bossWon[2]||S.rebirths);
let autoFT=0;
function autoForge(dt){if(!S.autoF||!autoFOn()||!S.cls||!A||F||T||!$("modal").hidden)return;autoFT+=dt*(S.spd||1);if(autoFT<6000)return;autoFT=0;
 const rec=recommend();if(!rec||!canPay(rec.r,rec.t))return;const P0=powerOf(stats());pay(rec.r,rec.t);const it=forgeCore(rec.r,rec.t,avgP());S.st2.auto++;
 const d=powerWith(it)-P0;if(d>0&&canEquip(it)){S.eq[it.slot]=it.id;toast("🤖",`Forja automática: ${RB[it.rid].n} ${RAR[it.r].n}`,`equipado · +${fmt(d)} de poder`,RAR[it.r].c)}
 else if(it.r<3){const i=S.inv.indexOf(it);if(i>=0){S.inv.splice(i,1);addMat(primMat(it),it.t,1+it.r)}}
 renderAll()}

/* avisos e celebrações */
const TQ=[];let toastBusy=false;
function toast(ic,t,sub,col){if(!S.cls)return;TQ.push({ic,t,sub,col});if(TQ.length>4)TQ.splice(0,TQ.length-4);if(!toastBusy)toastNext()}
function toastNext(){const x=TQ.shift();if(!x){toastBusy=false;return}toastBusy=true;let box=$("toasts");if(!box){box=document.createElement("div");box.id="toasts";document.body.appendChild(box)}
 const d=document.createElement("div");d.className="toast";d.style.setProperty("--c",x.col||"#ffb347");d.innerHTML=`<span class="ti">${x.ic}</span><div><b>${esc(x.t)}</b>${x.sub?`<small>${esc(x.sub)}</small>`:""}</div>`;
 box.appendChild(d);setTimeout(()=>{d.classList.add("out");setTimeout(()=>{d.remove();toastNext()},300)},2300)}
function burst(ic,t,sub){if(S.eco)return;const d=document.createElement("div");d.className="burst";d.innerHTML=`<div class="bi">${ic}</div><b class="px">${esc(t)}</b>${sub?`<small>${esc(sub)}</small>`:""}`;document.body.appendChild(d);
 for(let k=0;k<26;k++){const p=document.createElement("i");p.style.setProperty("--a",(k/26*360)+"deg");p.style.setProperty("--r",(90+Math.random()*90)+"px");p.style.background=k%3?"#ffd27a":"#ff7a1a";d.appendChild(p)}setTimeout(()=>d.remove(),1900)}
let lastP=0,lastPT=0;
function powerPulse(P){if(!lastP||P<lastP){lastP=P;return}const n=performance.now();if(P>=lastP*1.03&&n-lastPT>2500&&$("arena").offsetParent){const a=lastP;lastPT=n;
 const d=document.createElement("div");d.className="pwup";d.innerHTML=`<small>PODER</small><b>${fmt(a)}</b><em>+${Math.round((P/a-1)*100)}%</em>`;$("arena").appendChild(d);const b=d.querySelector("b"),t0=n;
 const step=()=>{const k=Math.min(1,(performance.now()-t0)/700);b.textContent=fmt(a+(P-a)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step);setTimeout(()=>d.remove(),1800)}lastP=P}

/* telas novas */
function renderColecao(){const c=cx(),pb=permB(),pg=S.cxPage||"forja";
 const head=`<h3 class="px" style="margin:0 0 4px">Coleção</h3><p style="font-size:13px;color:var(--mute);margin:0 0 8px">Tudo aqui é permanente: continua depois de renascer.</p>
 <div class="cxsum"><div><span>Dano</span><b>+${pb.atk.toFixed(1).replace(".",",")}%</b></div><div><span>Vida</span><b>+${pb.hp.toFixed(1).replace(".",",")}%</b></div><div><span>Ouro</span><b>+${pb.gold}%</b></div></div>
 <div class="cats">${[["forja","Códex"],["best","Bestiário"],["ach","Conquistas"+(achReady()?" •":"")]].map(([k,n])=>`<button data-cxp="${k}" class="${pg===k?"on":""}">${n}</button>`).join("")}</div>`;
 if(pg==="forja"){return head+`<p style="font-size:13px;margin:6px 0">Carimbos: <b>${pb.st}/${cxMax()}</b> · cada peça em cada raridade dá +${String(CXF).replace(".",",")}% de dano e vida. Forje de tudo um pouco!</p>
  <div class="cxgrid">${RECIPES.map(r=>{const m=c.f[r.id]||0,known=m||!r.leg||S.legRec;return `<div class="cxrow"><span class="ic">${known?r.ic:"❔"}</span><div><b>${known?r.n:"Receita lendária"}</b><div class="dots">${RAR.slice(0,r.leg?6:5).map((R,i)=>`<i title="${R.n}" style="${m&(1<<i)?`background:${R.c};box-shadow:0 0 6px ${R.c}`:""}"></i>`).join("")}</div></div><small>${bits(m)}/${r.leg?6:5}</small></div>`}).join("")}</div>
  ${Object.keys(S.troph).length?`<h4 style="margin:12px 0 6px">Troféus de festival</h4><div class="cxsum">${FEST.map(e=>`<div style="${S.troph[e.id]?"":"opacity:.35"}"><span>${e.ic} ${e.n}</span><b>×${S.troph[e.id]||0}</b></div>`).join("")}</div>`:""}`}
 if(pg==="best"){let rows="";const seenReg=Math.min(10,Math.max(S.best||1,S.maxReg));
  for(let b=1;b<=10;b++){const open=b<=seenReg;rows+=`<div class="bst"><h4>${open?BIOMES[b-1][0]:"???"}</h4><div class="bcards">${BFOES[b-1].map(([k,n],j)=>{const key=`mob_${b}_${j}`,v=c.k[key]||0,tier=KT.filter(x=>v>=x).length;
   return `<div class="bcard ${v?"":"lock"}"><img src="assets/${key}.webp" alt="" loading="lazy"><b>${v?n:"???"}</b><small>${fmt(v)} · ${"★".repeat(tier)}${"☆".repeat(3-tier)}</small></div>`}).join("")}
   ${(()=>{const v=c.b[b]||0,tier=BT.filter(x=>v>=x).length;return `<div class="bcard boss ${v?"":"lock"}"><img src="assets/boss_${b}.webp" alt="" loading="lazy"><b>${v?BOSSES[b-1]:"Chefe"}</b><small>${v}× · ${"★".repeat(tier)}${"☆".repeat(3-tier)}</small></div>`})()}</div></div>`}
  return head+`<p style="font-size:13px;margin:6px 0">Estrelas de inimigo em ${KT.join(", ")} derrotas: +1% de ouro e +0,3% de dano cada. Chefes em ${BT.join(", ")} vitórias: +1% de vida cada.</p>${rows}`}
 return head+`<p style="font-size:13px;margin:6px 0">Estrelas: <b>${pb.ach}</b> · cada estrela dá +0,5% de dano e vida, além dos cristais.</p><div class="recipes">${ACH.map(([k,n,d,g])=>{const lv=S.ach[k]||0,v=achVal(k),goal=g[Math.min(lv,g.length-1)],done=lv>=g.length,ready=!done&&v>=goal;
  return `<div class="rec"><div class="ic">🏆</div><div><b>${n}</b> <span style="color:#ffd27a">${"★".repeat(lv)}${"☆".repeat(g.length-lv)}</span><small>${d}: ${fmt(Math.min(v,goal))}/${fmt(goal)}${done?" · completa!":` · prêmio: 🔷 ${ACHR[lv]}`}</small><div class="meter"><i style="width:${done?100:Math.min(100,v/goal*100)}%"></i></div></div>${ready?`<button class="hot pulse" data-achc="${k}">Coletar</button>`:""}</div>`}).join("")}</div>`}
function renderFestival(){const F0=fest(),e=festNow(),lv=FTH.filter(x=>F0.pts>=x).length,nx=FTH[lv];
 return `<div class="festhead"><div class="fi">${e.ic}</div><div><h3 class="px" style="margin:0">${e.n}</h3><small>Termina em ${festLeft()} · toda segunda começa um festival novo</small></div></div>
 <p style="margin:8px 0;font-size:14px"><b>Bônus da semana:</b> ${e.d}.</p>
 <div class="rec" style="grid-template-columns:minmax(0,1fr) auto"><div><b>🎟️ ${fmt(F0.pts)} fichas · nível ${lv}/${FTH.length}</b><small>${nx?`Próximo nível em ${fmt(nx)} fichas`:"Festival completo!"}</small><div class="meter"><i style="width:${nx?Math.min(100,(F0.pts-(FTH[lv-1]||0))/(nx-(FTH[lv-1]||0))*100):100}%;background:#c77dff"></i></div></div>${lv>F0.got?`<button class="hot pulse" id="festClaim">Coletar ${lv-F0.got}</button>`:""}</div>
 <p style="font-size:12px;color:var(--mute);margin:8px 0">Fichas: inimigo 1, elite 3, forja 8, martelada perfeita 2, chefe 25, andar da Torre 12, gema fundida 3, expedição 20.</p>
 <div class="ftrack">${FTH.map((x,i)=>{const r=festRw(i),st=i<F0.got?"got":i<lv?"ready":"";return `<div class="fstep ${st} ${r.big?"big":""}"><span class="fn">${i+1}</span><span class="ft">${esc(r.t)}</span><span class="fx">${st==="got"?"✓":fmt(x)}</span></div>`}).join("")}</div>`}

function takeGems(c,n){const ks=Object.keys(S.mats).filter(k=>k.startsWith(c+":")&&S.mats[k]>0).sort((a,b)=>+a.split(":")[1]-+b.split(":")[1]);for(const k of ks){const x=Math.min(n,S.mats[k]);S.mats[k]-=x;n-=x;if(!n)break}}
const sockOf=slot=>{S.sock=S.sock||{};return S.sock[slot]||(S.sock[slot]=[])};
const hms=ms=>{const tm=Math.max(1,Math.ceil(ms/60e3)),h=Math.floor(tm/60),m=tm%60;return h?(m?`${h} h ${m} min`:`${h} h`):`${m} min`};
const alv=id=>(S.allies&&S.allies[id])||0;
ensureReg(Math.max(S.maxReg,S.reg)+1);

/* ===== sprites ===== */
const PAL={k:"#1a1410",s:"#e8b98a",h:"#6b4a2a",w:"#d8dde3",g:"#5fbf6a",d:"#3d8b45",r:"#ff5a4f",o:"#b0622a",b:"#5a3a1e",y:"#c9c14a",t:"#7a8590",u:"#4a525a",x:"#ffd27a",e:"#f2f2f2",a:"#8a4a2a"};
const SPR={
hero:["....hhhh....","...hhhhhh...","...hssssh...","...sksksk...","...ssssss...","..CCCCCCCC..",".sCCCCCCCCs.",".sCCwwwwCCs.","..CCCCCCCC..","...CC..CC...","...bb..bb...","..kkk..kkk.."],
tetsu:["....eeee....","...eeeeee...","...ssssss...","..sksssks...","...ssssss...","..eeessee...","..eeeeeeee..",".aaeeeeeeaa.",".saaeeeeaas.","..aaaaaaaa..","..aa....aa..",".kkk....kkk."],
slime:["............","............","............","....gggg....","...gggggg...","..gggggggg..","..gkggggkg..","..gggggggg..",".gggggggggg.",".dgggggggggd",".dddddddddd.","............"],
lobo:["............","..o.......o.","..oo....oo..","..oooooooo..","..okoooook..","..oooxxooo..","...oorroo...","..oooooooo..",".oooooooooo.",".oo.oooo.oo.",".kk..kk..kk.","............"],
goblin:["............","...yyyyyy...","..yykyykyy..","..yyyyyyyy..","...yrrrry...","..bbbbbbbb..",".ybbbbbbbby.",".yb.bbbb.by.","...bb..bb...","...bb..bb...","..kkk..kkk..","............"],
kaito:["............","....ssss....","...ssssss...","...sksksk...","...ssssss...","..oooooooo..",".soooxxooos.",".s.oooooo.s.","...oooooo...","...oo..oo...","...bb..bb...","..kkk..kkk.."],
hana:["....dddd....","...dddddd...","...dssssd...","...sksksk...","...ssssss...","..dddddddd..",".sddggggdds.",".s.dddddd.so",".o.dddddd.o.","...dd..dd...","...bb..bb...","..kkk..kkk.."],
goro:["...tttttt...","..tttttttt..","..tsssssst..","..sksssksh..","..ssssssss..",".uuuuuuuuuu.","uuttttttttuu","uuttxxxxttuu","uuttttttttuu","..uuu..uuu..","..uuu..uuu..",".kkkk..kkkk."],
morcego:["............","............","o....oo....o","oo..oooo..oo","oooorooroooo","oooooooooooo",".oooooooooo.","..o.oooo.o..","....o..o....","............","............","............"],
esqueleto:["....wwww....","...wwwwww...","...wkwwkw...","...wwwwww...","....wkkw....","..wwwwwwww..",".w..wwww..w.",".w..wkkw..w.","....wwww....","...ww..ww...","...w....w...","..ww....ww.."],
golem:["...uuuuuu...","..uttttttu..","..utxttxtu..","..uttttttu..","uuuuuuuuuuuu","uttttttttttu","utttxxxxtttu","uttttttttttu","uuuttttttuuu","..uttu.uttu.","..uttu.uttu.",".uuuuu.uuuuu"]};

/* ===== v16: arte 2D ===== */
Object.defineProperty(Element.prototype,"hh",{set(v){if(this._hh!==v){this._hh=v;this.innerHTML=v}},get(){return this._hh}});
const AV="29";const ART=k=>`assets/${k}.webp?v=${AV}`;
const pic=(k,cls)=>`<span class="spr"><img class="art${cls?" "+cls:""}" src="${ART(k)}" alt="" draggable="false" onerror="this.style.visibility='hidden'"></span>`;
const heroArt=c=>"hero_"+(c||S.cls||"guerreiro");
function foeArt(f){if(f.img)return f.img;if(f.boss||f.bk!==undefined&&f.charger)return "boss_"+(((f.bk||0)%10)+1);const b=(S.reg-1)%10,L=BFOES[b];let j=L.findIndex(x=>x[0]===f.k);if(j<0)j=0;return `mob_${b+1}_${j}`}
const TPOSE=t=>/cuidado|perig|atenç|golpe esmagador|defenda|venceu|derrot/i.test(t)?"tetsu_serio":/\?/.test(t)?"tetsu_pensando":/!|parabéns|muito bem|isso|ótimo|excelente/i.test(t)?(/(lend|perfeit|incr|uau|nossa)/i.test(t)?"tetsu_surpreso":"tetsu_feliz"):/forj|martel|aço|meu mestre|lâmina/i.test(t)?"tetsu_orgulhoso":"tetsu_feliz";
const por=(k,t)=>k==="tetsu"?`<div class="por pose"><img src="${ART(TPOSE(t||""))}" alt="" draggable="false"></div>`:`<div class="por"><img src="${ART(ALLY[k]?"ally_"+k:k)}" alt="" draggable="false"></div>`;
const PETART={toupeira:1,corvo:1,tanuki:1,salamandra:1,tartaruga:1};
function preloadReg(r){if(S.eco)return;const b=((r-1)%10)+1;[`bg_${b}`,`mob_${b}_0`,`mob_${b}_1`,`mob_${b}_2`,`boss_${b}`].forEach(k=>{if(k[0]!=="b"||k[1]==="o"){if(b===litKey())litURL(k,()=>{})}const i=new Image();i.src=ART(k)})}
/* efeitos */

/* ===== v17: poses + animação por código ===== */
const ARTP=new Set();
/* ===== luz por região: personagem recebe a luz do cenário ===== */
const LIT={
1:{a:[.86,.94,.8],k:[1,.95,.7,.14],b:[.35,.55,.2,.3],r:[1,.95,.7,.55],s:.88,sh:"20,30,10",g:"255,240,180",gb:"40,70,20"},
2:{a:[1,.88,.82],k:[1,.9,.75,.14],b:[.85,.42,.25,.35],r:[1,.85,.6,.55],s:.88,sh:"60,25,15",g:"255,220,180",gb:"120,50,25"},
3:{a:[.72,.68,.7],k:[.6,.6,.64,.06],b:[1,.42,.1,.5],r:[1,.5,.15,.85],s:.82,sh:"25,10,8",g:"150,150,160",gb:"255,90,20"},
4:{a:[.86,.93,.82],k:[.8,.92,.8,.08],b:[.28,.4,.22,.35],r:[.8,.95,.8,.38],s:.78,sh:"15,22,12",g:"200,230,200",gb:"30,50,25"},
5:{a:[.82,.9,1],k:[.85,.95,1,.16],b:[.5,.72,.95,.35],r:[.8,.95,1,.65],s:.78,sh:"20,35,55",g:"200,230,255",gb:"60,100,150"},
6:{a:[1,.93,.82],k:[1,.9,.7,.2],b:[.95,.72,.42,.4],r:[1,.9,.6,.7],s:.92,sh:"90,55,20",g:"255,225,170",gb:"200,140,60"},
7:{a:[.82,.76,.96],k:[.5,.4,.85,.1],b:[.32,.16,.5,.35],r:[.85,.65,1,1],s:.72,sh:"10,5,20",g:"120,80,200",gb:"40,15,70"},
8:{a:[.88,.9,.95],k:[.95,.97,1,.1],b:[.45,.45,.47,.3],r:[1,1,.95,.42],s:.82,sh:"20,22,25",g:"220,230,245",gb:"60,60,65"},
9:{a:[.95,.96,.9],k:[1,.97,.85,.12],b:[.55,.5,.4,.3],r:[1,.95,.8,.48],s:.88,sh:"35,30,20",g:"255,245,215",gb:"90,80,60"},
10:{a:[1,.97,.92],k:[1,.95,.8,.15],b:[.5,.58,.35,.3],r:[1,.95,.8,.6],s:.92,sh:"30,40,20",g:"255,245,215",gb:"80,95,50"}};
const LITC={};let litB=0;
const litKey=()=>S.eco?0:((S.reg-1)%10)+1;
function relightImg(im,L){const w=im.naturalWidth,h=im.naturalHeight,cv=document.createElement("canvas");cv.width=w;cv.height=h;const x=cv.getContext("2d",{willReadFrequently:true});x.drawImage(im,0,0);const D=x.getImageData(0,0,w,h),d=D.data,n=w*h,A=new Uint8Array(n);
 let y0=h,y1=0;for(let p=0;p<n;p++){const a=d[p*4+3];A[p]=a;if(a>20){const y=(p/w)|0;if(y<y0)y0=y;if(y>y1)y1=y}}
 const R=Math.max(2,Math.round(h/95)),[ar,ag,ab]=L.a.map(v=>1-(1-v)*.78),[kr,kg,kb]=L.k,ks=L.k[3]*.7,[br,bg,bb,bs]=L.b,[rr,rg,rb,rs]=L.r,sat=1-(1-L.s)*.7,span=Math.max(1,y1-y0);
 for(let y=y0;y<=y1;y++){const t=(y-y0)/span,kt=ks*(1-t)*(1-t),bt=bs*t*t,ao=t>.9?1-.28*(t-.9)/.1:1;
  for(let xx=0;xx<w;xx++){const p=y*w+xx;if(A[p]<8)continue;const i=p*4;let r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255;
   const l=.3*r+.59*g+.11*b;r=l+(r-l)*sat;g=l+(g-l)*sat;b=l+(b-l)*sat;
   if(l<.16){const m=(.16-l)/.16*.55;r+=(ar*.28-r)*m;g+=(ag*.28-g)*m;b+=(ab*.28-b)*m}
   r*=ar;g*=ag;b*=ab;
   r+=r*(br*1.7-1)*bt;g+=g*(bg*1.7-1)*bt;b+=b*(bb*1.7-1)*bt;
   r=1-(1-r)*(1-kr*kt);g=1-(1-g)*(1-kg*kt);b=1-(1-b)*(1-kb*kt);
   let eL=0,eR=0,eU=0;for(let s=1;s<=R;s++){if(xx-s<0||A[p-s]<40)eL=1;if(xx+s>=w||A[p+s]<40)eR=1;if(y-s<0||A[p-s*w]<40)eU=1}
   const e=Math.min(1,(eL+eR)*.7+eU*.6)*rs*(1-.55*t);
   if(e>0){r=1-(1-r)*(1-rr*e);g=1-(1-g)*(1-rg*e);b=1-(1-b)*(1-rb*e)}
   d[i]=Math.min(255,r*ao*255);d[i+1]=Math.min(255,g*ao*255);d[i+2]=Math.min(255,b*ao*255)}}
 x.putImageData(D,0,0);return cv}
function litURL(k,cb){const b=litKey(),L=LIT[b];if(!L)return cb(ART(k));const id=k+"|"+b,v=LITC[id];if(typeof v==="string")return cb(v);if(v){v.push(cb);return}LITC[id]=[cb];
 const done=u=>{const q=LITC[id];LITC[id]=u;if(Array.isArray(q))q.forEach(f=>f(u))};
 const im=new Image();im.onload=()=>{let cv;try{cv=relightImg(im,L)}catch(e){return done(ART(k))}
  if(cv.toBlob)cv.toBlob(bl=>done(bl?URL.createObjectURL(bl):ART(k)),"image/webp",.9);else done(cv.toDataURL())};
 im.onerror=()=>{const q=LITC[id];delete LITC[id];if(Array.isArray(q))q.forEach(f=>f(ART(k)))};im.src=ART(k)}
const litNow=k=>{const v=LITC[k+"|"+litKey()];return typeof v==="string"?v:ART(k)};
function relightArena(){const b=litKey(),ar=$("arena");if(!ar)return;
 if(b!==litB){for(const id in LITC){const v=LITC[id];if(!id.endsWith("|"+b)&&typeof v==="string"){if(v.startsWith("blob:"))setTimeout(()=>URL.revokeObjectURL(v),4000);delete LITC[id]}}litB=b;
  const L=LIT[b];if(L){ar.style.setProperty("--shc",L.sh);ar.style.setProperty("--gk",L.g);ar.style.setProperty("--gb",L.gb)}ar.classList.toggle("lit",!!L);ar.querySelectorAll("[data-k]").forEach(e=>{const k=e.dataset.k;if(/^(hero|ally|mob|boss)_[a-z0-9_]+$/.test(k))prePose(k)})}
 ar.querySelectorAll(".spr img.art").forEach(im=>{const box=im.closest("[data-k]"),k=box&&box.dataset.k;if(!k)return;const tag=b+"|"+k;if(im.dataset.lb===tag)return;im.dataset.lb=tag;
  litURL(k,u=>{if(im.dataset.lb===tag&&!box._pt)im.src=u})})}
function prePose(k){if(!k||S.eco)return;const sk=wsk(k);(/^(hero|ally)_/.test(k)?["atk","hit"]:["atk"]).forEach(p=>{const kk=k+"_"+p+(sk?"_"+sk:"");if(ARTP.has(kk)){litURL(kk,()=>{});return}const i=new Image();i.onload=()=>{ARTP.add(kk);litURL(kk,()=>{})};i.src=ART(kk)})}
function sprOf(w){const el=typeof w==="string"&&w.length>1?$(w):$(w==="h"?"heroSprite":"foeSprite");return el}
function setPose(w,p,ms){const box=sprOf(w);if(!box)return;const im=box.querySelector("img.art"),k=box.dataset.k,sk=k&&wsk(k),pk=k+"_"+p+(sk?"_"+sk:"");if(!im||!k)return;if(!ARTP.has(pk)){prePose(k);return}im.src=litNow(pk);clearTimeout(box._pt);box._pt=setTimeout(()=>{box._pt=0;im.src=litNow(k)},ms)}
/* ===== RIG: corpo deformável (pés presos, tronco respira, cabelo/roupa atrasados) ===== */
const RIGS=new Set();let rigRAF=0,rigT=0;
const RMO=matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
function rigKind(k){return /^mob_/.test(k)?{sw:.028,br:.045,sec:.011,f:1.25,j:1.4}:/^boss_/.test(k)?{sw:.016,br:.028,sec:.008,f:.8,j:.8}:/^ally_/.test(k)?{sw:.02,br:.028,sec:.012,f:1.05,j:1}:{sw:.019,br:.028,sec:.012,f:1,j:1}}

/* ===== animação quadro a quadro (Wan): folhas anim_<chave>_idle ===== */
const ANIMDEF=/*ANIMDEF*/{"hero_guerreiro":{"n":17,"fw":202,"fh":343,"ox":-1,"fps":8,"dy":9},"hero_mago":{"n":17,"fw":199,"fh":344,"ox":-3,"fps":8,"dy":9},"hero_assassino":{"n":17,"fw":168,"fh":331,"ox":0,"fps":8,"dy":0},"hero_lutador":{"n":17,"fw":184,"fh":336,"ox":-1,"fps":8,"dy":1},"ally_kaito":{"n":17,"fw":196,"fh":332,"ox":-3,"fps":8,"dy":0},"ally_hana":{"n":17,"fw":268,"fh":332,"ox":-6,"fps":8,"dy":0},"ally_goro":{"n":17,"fw":268,"fh":330,"ox":0,"fps":8,"dy":0},"hero_lutador_atk":{"n":11,"fw":332,"fh":331,"ox":26,"fps":8,"dy":0},"hero_guerreiro@brasa":{"n":17,"fw":196,"fh":337,"ox":0,"fps":8,"dy":0}}/*END*/;const ANIMG={};
const WSK={espada:[{id:"base",n:"Espada do Aprendiz",d:"a espada de sempre",ok:()=>true},{id:"brasa",n:"Brasa Viva",r:"Épica",d:"lâmina de rocha vulcânica com rachaduras de magma",how:"vença o chefe do Vulcão (região 3)",ok:()=>S.maxReg>3||S.rebirths>0||!!(S.bossWon&&S.bossWon[3])}]};
function wsk(k){const c=S.cls;if(!S.wskin||k!=="hero_"+c)return null;const s=S.wskin[c];return s&&s!=="base"&&ANIMDEF[k+"@"+s]?s:null}
function animImg(k,sf="idle"){const id=k+"|"+sf+"|"+litKey();let o=ANIMG[id];if(o)return o.ok?o.im:null;o=ANIMG[id]={im:new Image(),ok:0};o.im.onload=()=>o.ok=1;litURL("anim_"+k+"_"+sf,u=>{o.im.src=u});return null}
function rigUp(){if(S.eco||RMO)return;const ar=$("arena");if(!ar)return;
 ar.querySelectorAll(".spr").forEach(sp=>{const im=sp.querySelector("img.art"),box=sp.closest("[data-k]");if(!im||!box)return;let r=sp._rig;
  if(!r){const cv=document.createElement("canvas");cv.className="rig";sp.appendChild(cv);sp.classList.add("rigd");
   r=sp._rig={sp,im,cv,ctx:cv.getContext("2d"),ph:Math.random()*6.28,lean:0,lv:0,jig:0,jv:0,sq:0,sv:0};RIGS.add(r)}
  r.k=box.dataset.k;r.p=rigKind(r.k);r.dir=box.id==="foeSprite"?-1:1});
 for(const r of RIGS)if(!r.sp.isConnected)RIGS.delete(r);
 if(!rigRAF&&RIGS.size)rigRAF=requestAnimationFrame(rigLoop)}
function rigOf(w){const b=sprOf(w),sp=b&&b.querySelector(".spr");return sp&&sp._rig}
function rigKick(w,lean,jig,sq){const r=rigOf(w);if(!r)return;if(lean)r.lv+=lean*r.dir;if(jig)r.jv+=jig;if(sq)r.sv+=sq}
function rigLoop(t){rigRAF=0;if(!RIGS.size&&!AMBS&&!PROPS.length)return;const dt=Math.min(.05,rigT?(t-rigT)/1000:.016);rigT=t;
 const ar=$("arena"),vis=ar&&ar.offsetParent&&!document.hidden;
 if(vis){const dpr=Math.min(2,devicePixelRatio||1),T=t/1000;ambDraw(dt,T);dioDraw(dt,T,dpr);
  for(const r of RIGS){if(!r.sp.isConnected){RIGS.delete(r);continue}const im=r.im;if(!im.complete||!im.naturalWidth)continue;
   // molas: inclinação, chacoalho, achatamento
   r.lv+=(-170*r.lean-13*r.lv)*dt;r.lean+=r.lv*dt;r.jv+=(-420*r.jig-9*r.jv)*dt;r.jig+=r.jv*dt;r.sv+=(-300*r.sq-16*r.sv)*dt;r.sq+=r.sv*dt;
   const W=im.offsetWidth,H=im.offsetHeight;if(!W||!H)continue;const pX=Math.round(W*(ANIMDEF[r.k]?.45:.22)),pY=Math.round(H*.14),cw=W+pX*2,ch=H+pY;
   const cv=r.cv;if(cv._w!==cw||cv._h!==ch){cv._w=cw;cv._h=ch;cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);cv.style.width=cw+"px";cv.style.height=ch+"px"}
   cv.style.left=(im.offsetLeft-pX)+"px";cv.style.top=(im.offsetTop-pY)+"px";
   const box=r.sp.closest("[data-k]"),WS=wsk(r.k);let A=WS?ANIMDEF[r.k+"@"+WS]:ANIMDEF[r.k],ai=A&&!(box&&box._pt)&&!S.eco?animImg(r.k,WS?"idle_"+WS:"idle"):null,of=-1;
   const AK=ANIMDEF[r.k+"_atk"];if(AK&&box&&box._ak){const e=(performance.now()-box._ak)/box._akd;if(e>=1)box._ak=0;else{const a2=animImg(r.k,"atk");if(a2){ai=a2;A=AK;of=Math.min(AK.n-1,Math.floor(e*AK.n))}}}
   let src=im,sx0=0,nw=im.naturalWidth,nh=im.naturalHeight,P=r.p,fW=W,fH=H,ox=0,dyo=0;
   if(ai){const n=A.n,q=Math.floor(T*A.fps)%(2*n-2),f=of>=0?of:q<n?q:2*n-2-q,sc=H/im.naturalHeight;src=ai;sx0=f*A.fw;nw=A.fw;nh=A.fh;fH=A.fh*sc;fW=A.fw*sc;ox=A.ox*sc;dyo=(A.dy||0)*sc;P={...P,sw:P.sw*.25,br:P.br*.3,sec:P.sec*.25}}
   const c=r.ctx,s=nh/fH;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,cw,ch);
   const ph=T*1.9*P.f+r.ph,brt=Math.sin(ph*1.6),sway=Math.sin(ph*.8),sq=r.sq,stretch=1+P.br*.45*brt-sq*.5,base=pY+H+dyo,cx=pX+W/2,
     step=Math.max(2,Math.round(H/70));
   for(let y=0;y<fH;y+=step){const hh=Math.min(step,fH-y),u=1-(y+hh/2)/fH,u2=u*u;
    const bell=Math.exp(-((u-.6)*(u-.6))/.05),sx=1+P.br*.5*brt*bell+sq*.6*(1-u)*.5,
     dx=(P.sw*sway*Math.pow(u,1.6)+P.sec*Math.sin(ph*2.3-u*5)*u2*u+r.lean*u*.18*r.dir+r.jig*P.j*.08*Math.sin(u*7.5-T*30)*u)*W,
     dy=base-(fH-y)*stretch;
    c.drawImage(src,sx0,y*s,nw,hh*s,cx+ox-fW*sx/2+dx,dy,fW*sx,hh*stretch+.75)}}}
 rigRAF=requestAnimationFrame(rigLoop)}

/* ===== CENÁRIO VIVO: partículas atrás e na frente dos personagens ===== */
const AMB={1:{t:"leaf",c:["#8fbf4a","#c9d96a","#e8c35a"],n:9,vx:.5,vy:.35,s:7,g:"#fff6b0",gn:6},
2:{t:"dust",c:["#e8a86a","#d48a52"],n:16,vx:1.6,vy:.05,s:3},
3:{t:"ember",c:["#ffb347","#ff6a1a","#ffd27a"],n:22,vx:.15,vy:-.9,s:3,glow:1},
4:{t:"fog",c:["#d8f0d0"],n:5,vx:.12,vy:0,s:90,g:"#d6ff7a",gn:7},
5:{t:"snow",c:["#ffffff","#e6f4ff"],n:30,vx:.3,vy:.7,s:3.5},
6:{t:"sand",c:["#f0d49a","#e0b870"],n:20,vx:2.4,vy:.05,s:2.5},
7:{t:"spark",c:["#c08aff","#8a5aff","#e0c8ff"],n:16,vx:0,vy:-.45,s:2.5,glow:1,bolt:1},
8:{t:"dust",c:["#ffffff"],n:10,vx:.25,vy:-.05,s:2,a:.5},
9:{t:"petal",c:["#ffc4d8","#ffb0c8","#fff0f4"],n:16,vx:.7,vy:.4,s:6},
10:{t:"cloud",c:["#ffffff"],n:4,vx:.25,vy:0,s:70,g:"#fff6c0",gn:0,bird:1}};
let AMBS=null;
function ambInit(){const ar=$("arena");if(!ar||S.eco||RMO)return;if(!ar.querySelector("canvas.ambB")){["ambB","ambF"].forEach(c=>{const cv=document.createElement("canvas");cv.className="amb "+c;ar.insertBefore(cv,c==="ambB"?ar.firstChild:null)})}
 const b=litKey(),D=AMB[b];if(!D){AMBS=null;return}if(AMBS&&AMBS.b===b)return;
 const mk=(f)=>({x:Math.random(),y:Math.random(),z:f?1.6+Math.random()*.8:.6+Math.random()*.6,f,r:Math.random()*6.28,vr:(Math.random()-.5)*3,c:D.c[(Math.random()*D.c.length)|0],w:Math.random()*6.28});
 const ps=[];for(let i=0;i<D.n;i++)ps.push(mk(i%3===0));for(let i=0;i<(D.gn||0);i++)ps.push(Object.assign(mk(Math.random()<.4),{gl:1,c:D.g}));
 AMBS={b,D,ps,fl:0,nb:4+Math.random()*6};if(!rigRAF)rigRAF=requestAnimationFrame(rigLoop)}
function ambDraw(dt,T){const ar=$("arena");if(!AMBS||!ar)return;const D=AMBS.D,dpr=Math.min(2,devicePixelRatio||1),W=ar.clientWidth,H=ar.clientHeight;
 const L=[ar.querySelector("canvas.ambB"),ar.querySelector("canvas.ambF")];if(!L[0])return;
 L.forEach(cv=>{if(cv._w!==W||cv._h!==H){cv._w=W;cv._h=H;cv.width=W*dpr;cv.height=H*dpr}const c=cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H)});
 for(const p of AMBS.ps){const c=L[p.f?1:0].getContext("2d"),z=p.z,sp=dt*.06*z;
  if(p.gl){p.x+=Math.sin(T*.7+p.w)*dt*.02;p.y+=Math.cos(T*.9+p.w)*dt*.015}else{p.x+=(D.vx+Math.sin(T*1.3+p.w)*.4)*sp;p.y+=(D.vy+Math.cos(T*1.1+p.w)*.15)*sp}
  p.r+=p.vr*dt;if(p.x>1.08)p.x=-.08;if(p.x<-.08)p.x=1.08;if(p.y>1.08)p.y=-.08;if(p.y<-.08){p.y=1.08;p.x=Math.random()}
  const x=p.x*W,y=p.y*H,s=D.s*Math.min(z,1.4);c.globalAlpha=(D.a||1)*(p.f?.85:.6);
  if(p.gl){const a=.35+.35*Math.sin(T*3+p.w*3);c.globalAlpha=a;c.fillStyle=p.c;c.shadowColor=p.c;c.shadowBlur=8;c.beginPath();c.arc(x,y,2.2*z,0,7);c.fill();c.shadowBlur=0;continue}
  c.fillStyle=p.c;
  if(D.t==="leaf"||D.t==="petal"){c.save();c.translate(x,y);c.rotate(p.r);c.scale(1,Math.abs(Math.sin(p.r*1.3))*.7+.3);c.beginPath();c.ellipse(0,0,s,s*.5,0,0,7);c.fill();c.restore()}
  else if(D.t==="fog"||D.t==="cloud"){const g=c.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,D.t==="fog"?"rgba(216,240,208,.28)":"rgba(255,255,255,.22)");g.addColorStop(1,"rgba(255,255,255,0)");c.globalAlpha=p.f?.7:1;c.fillStyle=g;c.fillRect(x-s,y-s*.5,s*2,s)}
  else if(D.t==="sand"||(D.t==="dust"&&D.vx>1)){c.globalAlpha*=.7;c.fillRect(x,y,s*4,Math.max(1,s*.45))}
  else{if(D.glow){c.shadowColor=p.c;c.shadowBlur=6}c.beginPath();c.arc(x,y,s*.5,0,7);c.fill();c.shadowBlur=0}}
 L.forEach(cv=>cv.getContext("2d").globalAlpha=1);
 if(D.bolt){AMBS.nb-=dt;if(AMBS.nb<=0){AMBS.nb=5+Math.random()*7;ar.classList.remove("flash");void ar.offsetWidth;ar.classList.add("flash")}}}
function dustAt(w){if(S.eco)return;const p=fxPos(w);const D=AMB[litKey()];const col=litKey()===5?"#eef6ff":litKey()===3?"#6a5a5a":"#c8b090";for(let i=0;i<6;i++){const a=(i%2?1:-1)*(.3+Math.random()*.6);fxEl("pt dust",p.x+a*p.w*.3,p.y+p.h*.47,520,{"--dx":a*34+"px","--dy":-(6+Math.random()*12)+"px","--ms":".5s",background:col,color:col})}}
/* ===== DIORAMA: camadas de profundidade, câmera e sombra projetada ===== */
const DIO={sh:{1:[.55,.3],2:[.7,.32],3:[-.35,.26],4:[.3,.22],5:[.6,.3],6:[.9,.34],7:[-.4,.22],8:[.5,.28],9:[.6,.3],10:[.7,.3]},
 lay:[{k:"m1",c:"layM",st:"left:-5%;bottom:calc(var(--gnd,7%) + 4%);height:92%"},{k:"m2",c:"layM",st:"right:-6%;bottom:calc(var(--gnd,7%) + 7%);height:42%"},
      {k:"f1",c:"layF",st:"left:40%;bottom:-13%;height:32%"},{k:"f2",c:"layF",st:"right:-9%;bottom:-11%;height:28%"}]};
const PROPS=[],PRIG=new Set(["1m2","2m1","3m1","3m2","5m1","6m2","7m2","8m2","9m2","10m2","2f1","3f1","3f2","5f2","6f1","7f1","7f2","8f1","8f2","6f2","10f1"]),PFLT=new Set(["7m1","10m1","10f1"]),POVR={"5m1":"left:-4%;bottom:calc(var(--gnd,7%) + 4%);height:66%","10m1":"left:-3%;bottom:50%;height:40%","7m1":"left:-2%;bottom:34%;height:62%"};let CAM={x:0,v:0,push:0},dioB=0;
function dioInit(){const ar=$("arena");if(!ar)return;const b=litKey()||((S.reg-1)%10)+1;if(b===dioB&&ar.querySelector(".prop"))return;dioB=b;
 ar.querySelectorAll(".prop").forEach(e=>e.remove());PROPS.length=0;if(S.eco)return;
 if(!ar.querySelector("canvas.shd")){const c=document.createElement("canvas");c.className="shd";const ab=ar.querySelector("canvas.ambB");ar.insertBefore(c,ab?ab.nextSibling:ar.firstChild)}
 DIO.lay.forEach(L=>{const k=`prop_${b}_${L.k}`,id=b+L.k,cv=document.createElement("canvas");cv.className="prop "+L.c;cv.style.cssText=POVR[id]||L.st;
  const im=new Image();const p={k,cv,im,ph:Math.random()*6.28,front:L.c==="layF",rig:PRIG.has(id),flt:PFLT.has(id)};im.onload=()=>{p.ok=1};im.onerror=()=>cv.remove();
  litURL(k,u=>{im.src=u});const ref=L.c==="layM"?ar.querySelector("canvas.shd"):ar.querySelector("canvas.ambF");ar.insertBefore(cv,ref?ref.nextSibling:null);PROPS.push(p)});
 if(!rigRAF)rigRAF=requestAnimationFrame(rigLoop)}
function camPush(v){CAM.push=v;setTimeout(()=>{if(CAM.push===v)CAM.push=0},420)}
function dioDraw(dt,T,dpr){const ar=$("arena");if(!ar)return;
 // câmera: deriva lenta + empurrão na ação
 const tg=Math.sin(T*.23)*7+Math.sin(T*.11+1)*4+CAM.push;CAM.v+=((tg-CAM.x)*30-CAM.v*9)*dt;CAM.x+=CAM.v*dt;ar.style.setProperty("--cx",CAM.x.toFixed(2));
 // objetos do cenário balançando com o vento
 CAM.f=(CAM.f||0)+1;if(CAM.f%2)for(const p of PROPS){if(!p.ok||!p.cv.isConnected)continue;const im=p.im,H=p.cv.clientHeight,W=Math.round(H*im.naturalWidth/im.naturalHeight);if(!H)continue;
  const pad=Math.round(W*.08),cw=W+pad*2;if(p.cv._w!==cw||p.cv._h!==H){p.cv._w=cw;p.cv._h=H;p.cv.width=cw*dpr;p.cv.height=H*dpr;p.cv.style.width=cw+"px"}
  const c=p.cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,cw,H);const s=im.naturalHeight/H,st=Math.max(3,Math.round(H/40)),A=(p.rig?0:p.front?.018:.026)*(RMO?0:1),fy=p.flt&&!RMO?Math.sin(T*.9+p.ph)*H*.035:0;
  for(let y=0;y<H;y+=st){const hh=Math.min(st,H-y),u=1-(y+hh/2)/H,dx=(A*Math.sin(T*1.15+p.ph)*u*u+A*.35*Math.sin(T*2.9+p.ph-u*4)*u*u*u)*W;c.drawImage(im,0,y*s,im.naturalWidth,hh*s,pad+dx,y+fy,W,hh+.6)}}
 // sombra projetada no chão, na direção da luz
 const sc=ar.querySelector("canvas.shd");if(!sc)return;const AW=ar.clientWidth,AH=ar.clientHeight;if(sc._w!==AW||sc._h!==AH){sc._w=AW;sc._h=AH;sc.width=AW;sc.height=AH}
 const g=sc.getContext("2d");g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,AW,AH);const [sk,len]=DIO.sh[dioB]||[.5,.3],ab=ar.getBoundingClientRect();
 g.globalCompositeOperation="source-over";
 for(const r of RIGS){const cv=r.cv;if(!cv.isConnected||!cv._w)continue;const q=cv.getBoundingClientRect();if(!q.width)continue;const fx=q.left-ab.left+q.width/2,fy=q.bottom-ab.top-2;
  g.save();g.translate(fx,fy);g.transform(1,0,-sk,-len,0,0);g.drawImage(cv,-q.width/2,-q.height,q.width,q.height);g.restore()}
 g.globalCompositeOperation="source-in";g.fillStyle="#000";g.fillRect(0,0,AW,AH);g.globalCompositeOperation="source-over"}

function allyPos(id){const a=$("arena").getBoundingClientRect(),e=$("al_"+id),sp=e&&e.querySelector(".spr");if(!sp)return null;const r=sp.getBoundingClientRect();return{x:r.left-a.left+r.width/2,y:r.top-a.top+r.height*.45,w:r.width,h:r.height}}
function shot(p0,p1,ms,cls,done){const ar=$("arena"),d=document.createElement("div");d.className="fx "+cls;ar.appendChild(d);const ang=Math.atan2(p1.y-p0.y,p1.x-p0.x)*180/Math.PI;
 const an=d.animate([{left:p0.x+"px",top:p0.y+"px",transform:`translate(-50%,-50%) rotate(${ang}deg)`},{left:p1.x+"px",top:p1.y+"px",transform:`translate(-50%,-50%) rotate(${ang}deg)`}],{duration:ms,easing:"cubic-bezier(.3,.1,.6,1)"});an.onfinish=()=>{d.remove();done&&done()}}
function allyFx(id){if(S.eco||!A||!A.f)return;const w="al_"+(id==="goroBlock"?"goro":id);if(!$(w))return;const p=allyPos(w.slice(3));if(!p)return;
 if(id==="hana"){setTimeout(()=>setPose(w,"atk",320),40);rigKick(w,-4);setTimeout(()=>{rigKick(w,5);const f=fxPos("f");shot({x:p.x+p.w*.3,y:p.y-p.h*.05},{x:f.x-f.w*.15,y:f.y},300,"arrowfx",()=>{parts(f.x-f.w*.15,f.y,6,"#c9f07a",34,320);rigKick("f",-3,6);if(A.f&&A.f.la)numAt("f",fmt(A.f.la),"#c9f07a")})},150);return}
 if(id==="kaito"){setPose(w,"atk",420);rigKick(w,-3,0,-1);const h=fxPos("h");fxEl("ring",p.x,p.y,500,{"--c":"#7dffa8"});shot({x:p.x,y:p.y-p.h*.2},{x:h.x,y:h.y},420,"healfx",()=>{fxEl("aura",h.x,h.y,520,{"--c":"#7dffa8"});parts(h.x,h.y+h.h*.2,8,"#9dffb8",36,520,true)});return}
 const box=$(w),sp=box.querySelector(".spr");if(!sp)return;
 if(id==="goroBlock"){const h=fxPos("h"),dx=h.x+h.w*.45-p.x;const z0=box.style.zIndex;box.style.zIndex=9;setPose(w,"atk",520);sp.animate([{transform:"none"},{transform:`translateX(${dx}px)`,offset:.3},{transform:`translateX(${dx}px) scale(1.05)`,offset:.75},{transform:"none"}],{duration:760,easing:"ease-out"});setTimeout(()=>{const q=allyPos("goro");if(q){fxEl("ring",q.x+q.w*.3,q.y,420,{"--c":"#9ad4ff"});parts(q.x+q.w*.35,q.y,10,"#cfe8ff",44,380)}shk(4)},260);setTimeout(()=>box.style.zIndex=z0,780);return}
 if(id==="goro"){const f=fxPos("f"),dx=f.x-f.w*.55-p.x,z0=box.style.zIndex;box.style.zIndex=9;setTimeout(()=>setPose(w,"atk",300),120);rigKick(w,8);dustAt("f");sp.animate([{transform:"none"},{transform:`translateX(${-8}px)`,offset:.12},{transform:`translateX(${dx}px)`,offset:.42},{transform:`translateX(${dx-10}px)`,offset:.6},{transform:"none"}],{duration:620,easing:"cubic-bezier(.3,.7,.4,1)"});
  setTimeout(()=>{hurtAnim("f");slashAt(fxPos("f"),"#cfe8ff",-10);shk(3);if(A.f&&A.f.lb)numAt("f",fmt(A.f.lb),"#cfe8ff")},270);setTimeout(()=>box.style.zIndex=z0,640)}}

const FRONT={goro:0,guerreiro:1,lutador:1,assassino:2,hana:3,mago:4,kaito:5};
function formation(){const ar=$("arena");if(!ar||!S.cls)return;const mob=ar.clientWidth<480;
 const sz=ar.querySelector("#heroBox img.art"),hs=sz&&sz.offsetHeight?sz.offsetHeight:(mob?78:98),st=mob?.62*hs:1.0*hs,x0=mob?.5*hs:.85*hs,X={B:x0,M:x0+st,F:x0+2*st},Y={F:7,M1:mob?21:19,M2:mob?-5:-3,B:7,M:7};
 const u=[{id:"h",el:$("heroBox"),s:FRONT[S.cls]??1}].concat(Object.keys(S.allies||{}).map(id=>({id,el:$("al_"+id),s:FRONT[id]??3}))).filter(x=>x.el).sort((a,b)=>a.s-b.s||(a.id==="h"?-1:1));
 const n=u.length,slots=n===1?["F"]:n===2?["F","M"]:n===3?["F","M1","M2"]:["F","M1","M2","B"];
 const sh=n===1?2*st:n<4?st:0;
 u.forEach((x,k)=>{const sl=slots[k]||"B",col=sl[0],e=x.el,b=Y[sl];e.style.left=Math.round(X[col]-sh)+"px";e.style.right="auto";e.style.bottom=b+"%";e.style.transform="translateX(-50%)";
  e.style.zIndex=x.id==="h"?6:(sl==="M2"?7:sl==="M1"?2:sl==="F"?6:3);if(x.id==="h"&&sl==="M2")e.style.zIndex=7;if(x.id==="h"&&sl==="M1")e.style.zIndex=2;
  e.style.setProperty("--rs",sl==="M1"?.93:sl==="B"?.96:1)})}
function gapHF(){const a=$("heroSprite"),b=$("foeSprite"),sa=a&&a.querySelector(".spr"),sb=b&&b.querySelector(".spr");if(!sa||!sb)return 60;const ra=sa.getBoundingClientRect(),rb=sb.getBoundingClientRect();return Math.max(24,(rb.left+rb.width*.3)-(ra.right-ra.width*.3))}
function actAnim(w,kind,dir){if(S.eco)return;const box=sprOf(w);const sp=box&&box.querySelector(".spr");if(!sp||!sp.animate)return;const d=dir||(w==="f"?-1:1),ally=/^al_/.test(w);
 const front=()=>{const z=box.style.zIndex;box.style.zIndex=9;setTimeout(()=>box.style.zIndex=z,560)};
 if(kind==="cast"){setPose(w,"atk",380);rigKick(w,-4,0,-1.2);setTimeout(()=>rigKick(w,6,0,.8),200);sp.animate([{transform:"none",filter:"none"},{transform:"translateY(-9px) scale(1.04)",filter:"drop-shadow(0 0 12px #9ad4ff) brightness(1.25)",offset:.35},{transform:"translateY(-4px)",filter:"drop-shadow(0 0 8px #9ad4ff)",offset:.7},{transform:"none",filter:"none"}],{duration:460,easing:"ease-out"});return}
 if(ally){setTimeout(()=>setPose(w,"atk",270),100);rigKick(w,-3);setTimeout(()=>rigKick(w,8),110);sp.animate([{transform:"none"},{transform:`translateX(${-6*d}px)`,offset:.2},{transform:`translateX(${30*d}px)`,offset:.5},{transform:"none"}],{duration:480,easing:"cubic-bezier(.3,.7,.4,1)"});return}
 const G=gapHF();front();dustAt(w);setTimeout(()=>dustAt(w),360);camPush(w==="f"?-16:16);
 if(kind==="dash"){setTimeout(()=>setPose(w,"atk",230),60);rigKick(w,10);sp.animate([{transform:"none",opacity:1},{transform:`translateX(${-6*d}px)`,offset:.12},{transform:`translateX(${G*1.02*d}px) skewX(${-8*d}deg)`,opacity:.6,offset:.4},{transform:`translateX(${G*.94*d}px)`,opacity:1,offset:.6},{transform:"none"}],{duration:480,easing:"cubic-bezier(.2,.8,.3,1)"});return}
 if(kind==="jab"){if(ANIMDEF[box.dataset.k+"_atk"]&&animImg(box.dataset.k,"atk")){box._ak=performance.now();box._akd=560}else setTimeout(()=>setPose(w,"atk",320),80);rigKick(w,6);setTimeout(()=>rigKick(w,7,4),230);sp.animate([{transform:"none"},{transform:`translateX(${G*.92*d}px)`,offset:.35},{transform:`translateX(${G*.8*d}px)`,offset:.48},{transform:`translateX(${G*d}px) scale(1.04)`,offset:.62},{transform:"none"}],{duration:540,easing:"ease-out"});return}
 setTimeout(()=>setPose(w,"atk",270),120);rigKick(w,-5,0,-1);setTimeout(()=>rigKick(w,12,0,1),90);
 sp.animate([{transform:"none"},{transform:`translateX(${-10*d}px) scaleY(.96)`,offset:.14},{transform:`translateX(${G*.55*d}px) translateY(-10px)`,offset:.28},{transform:`translateX(${G*d}px) scale(1.04)`,offset:.42},{transform:`translateX(${G*.93*d}px)`,offset:.6},{transform:"none"}],{duration:520,easing:"cubic-bezier(.3,.7,.4,1)"})}
function hurtAnim(w){if(S.eco)return;const box=sprOf(w);const sp=box&&box.querySelector(".spr");if(!sp||!sp.animate)return;const d=w==="f"?1:-1;setPose(w,"hit",260);rigKick(w,-9,18,-1.4);
 sp.animate([{transform:"none",filter:"none"},{transform:`translateX(${12*d}px) rotate(${6*d}deg)`,filter:"brightness(2.4) saturate(0)",offset:.18},{transform:`translateX(${9*d}px) rotate(${4*d}deg)`,filter:"brightness(1.05) sepia(.7) saturate(3) hue-rotate(-45deg)",offset:.42},{transform:"none",filter:"none"}],{duration:340,easing:"ease-out"})}
function fxPos(w){const a=$("arena").getBoundingClientRect(),el=$(w==="h"?"heroSprite":"foeSprite").getBoundingClientRect();return{x:el.left-a.left+el.width/2,y:el.top-a.top+el.height*.5,w:el.width,h:el.height}}
function fxEl(cls,x,y,ms,st){const d=document.createElement("div");d.className="fx "+cls;d.style.left=x+"px";d.style.top=y+"px";if(st)for(const k in st)d.style.setProperty(k,st[k]);$("arena").appendChild(d);setTimeout(()=>d.remove(),ms);return d}
function parts(x,y,n,col,sp,ms,up){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,r=sp*(.4+Math.random()*.6);fxEl("pt",x+(Math.random()-.5)*10,y+(Math.random()-.5)*10,ms+60,{"--dx":Math.cos(a)*r+"px","--dy":(up?-Math.abs(Math.sin(a))*r*1.3-10:Math.sin(a)*r)+"px","--ms":ms/1000+"s",background:col,color:col})}}
function shk(px){if(S.eco)return;const a=$("arena");a.style.setProperty("--sh",px+"px");a.classList.remove("shake");void a.offsetWidth;a.classList.add("shake")}
function ball(col,ms,done){const h=fxPos("h"),f=fxPos("f");fxEl("ball",h.x+h.w*.35,h.y-h.h*.1,ms+40,{"--c":col,"--tx":f.x+"px","--ty":f.y+"px","--ms":ms/1000+"s"});setTimeout(done,ms)}
function slashAt(p,col,r,n){for(let k=0;k<(n||1);k++)setTimeout(()=>fxEl("slash",p.x,p.y,320,{"--c":col,"--r":(r+k*70)+"deg"}),k*70)}
function boltAt(p){const H=p.y+p.h*.4;const d=fxEl("bolt",p.x,H/2,420,{});d.style.height=H+"px";d.innerHTML=`<svg viewBox="0 0 40 100" preserveAspectRatio="none"><polyline points="22,0 12,40 26,44 10,100" fill="none" stroke="#fff6a8" stroke-width="5" stroke-linejoin="round"/><polyline points="22,0 12,40 26,44 10,100" fill="none" stroke="#ffd23a" stroke-width="11" opacity=".35"/></svg>`}
function afterImg(w){const sp=$(w==="h"?"heroSprite":"foeSprite").querySelector("img");if(!sp)return;const p=fxPos(w);const d=fxEl("after",p.x,p.y,420,{});const c=sp.cloneNode();c.style.height=sp.getBoundingClientRect().height+"px";d.appendChild(c)}
const SKFX={
 golpe:()=>{const f=fxPos("f");slashAt(f,"#ffd9a0",-70);setTimeout(()=>{parts(f.x,f.y,12,"#ffb347",55,450);shk(6)},120)},
 grito:()=>{const h=fxPos("h");fxEl("ring",h.x,h.y,650,{"--c":"#ff5a4f"});setTimeout(()=>fxEl("ring",h.x,h.y,650,{"--c":"#ffb347"}),140);fxEl("aura",h.x,h.y,700,{"--c":"#ff5a4f"});shk(3)},
 fogo:()=>ball("#ff7a1a",320,()=>{const f=fxPos("f");fxEl("boom",f.x,f.y,460,{"--c":"#ff7a1a"});parts(f.x,f.y,16,"#ffb347",70,600,true);shk(6)}),
 escudo:()=>{const h=fxPos("h");fxEl("ring",h.x,h.y,700,{"--c":"#c08aff","--ms":".7s"});parts(h.x,h.y,10,"#c08aff",50,600,true)},
 rajada:()=>{for(let k=0;k<3;k++)setTimeout(()=>{const f=fxPos("f");fxEl("star",f.x+(Math.random()-.5)*36,f.y+(Math.random()-.5)*40,260,{"--c":k===2?"#ffd27a":"#fff"});shk(3)},k*110)},
 postura:()=>{const h=fxPos("h");fxEl("ring",h.x,h.y,600,{"--c":"#d8dde3"});parts(h.x,h.y+h.h*.3,10,"#d8dde3",40,600,true)},
 sombra:()=>{afterImg("h");const f=fxPos("f");setTimeout(()=>{slashAt(f,"#b08aff",-45);slashAt(f,"#b08aff",45);parts(f.x,f.y,10,"#6a4aaa",55,450);shk(7)},90)},
 lamina:()=>{const f=fxPos("f");slashAt(f,"#7dff8a",-60);setTimeout(()=>parts(f.x,f.y,14,"#5ad46a",50,700,true),100)},
 contra:()=>{const h=fxPos("h");slashAt(h,"#ffd27a",-45);slashAt(h,"#ffd27a",45);fxEl("ring",h.x,h.y,500,{"--c":"#ffd27a"})},
 medita:()=>{const h=fxPos("h");fxEl("aura",h.x,h.y,700,{"--c":"#5ad46a"});parts(h.x,h.y+h.h*.3,16,"#8aff9a",60,900,true)},
 fantasma:()=>{afterImg("h");setTimeout(()=>afterImg("h"),120);const h=fxPos("h");parts(h.x,h.y,8,"#9ad4f0",45,500)},
 bencao:()=>{const h=fxPos("h");fxEl("aura",h.x,h.y,700,{"--c":"#ffd27a"});parts(h.x,h.y-h.h*.2,18,"#ffe38a",60,900,true)},
 atordoa:()=>{const f=fxPos("f");boltAt(f);setTimeout(()=>{fxEl("boom",f.x,f.y,400,{"--c":"#ffd23a"});parts(f.x,f.y-f.h*.3,10,"#fff6a8",45,600);shk(8)},90)},
 furia:()=>{const h=fxPos("h");fxEl("aura",h.x,h.y,700,{"--c":"#ff7a1a"});setTimeout(()=>fxEl("aura",h.x,h.y,700,{"--c":"#ff5a4f"}),160);parts(h.x,h.y+h.h*.3,14,"#ff9a3a",55,800,true)}};
const BASEFX={
 guerreiro:c=>{const f=fxPos("f");slashAt(f,c?"#ffd27a":"#fff",-60);if(c)shk(5)},
 mago:c=>ball(c?"#ffd27a":"#7fd3ff",260,()=>{const f=fxPos("f");fxEl("boom",f.x,f.y,400,{"--c":c?"#ffd27a":"#7fd3ff"});if(c)shk(5)}),
 lutador:c=>{const f=fxPos("f");fxEl("star",f.x+(Math.random()-.5)*30,f.y+(Math.random()-.5)*30,260,{"--c":c?"#ffd27a":"#fff"});setTimeout(()=>fxEl("star",f.x+(Math.random()-.5)*30,f.y+(Math.random()-.5)*30,260,{"--c":"#fff"}),110);if(c)shk(5)},
 assassino:c=>{const f=fxPos("f");slashAt(f,c?"#ffd27a":"#cfe6ff",-30,c?2:1);if(c)shk(6)}};
function heroFx(id,crit){if(S.eco||!document.getElementById("arena").offsetParent)return;try{if(id&&SKFX[id])SKFX[id]();else if(BASEFX[S.cls])BASEFX[S.cls](crit)}catch(e){}}
function foeFx(o){if(S.eco||!document.getElementById("arena").offsetParent)return;try{const h=fxPos("h");
 if(o==="smash"){fxEl("boom",h.x,h.y,460,{"--c":"#ff5a4f"});parts(h.x,h.y,14,"#ff8a5a",70,550);shk(10)}
 else if(o==="charge"){const f=fxPos("f");fxEl("aura",f.x,f.y,700,{"--c":"#ff5a4f"})}
 else if(o==="bsk"){const f=fxPos("f");fxEl("ring",f.x,f.y,600,{"--c":"#ff8a5a"});shk(4)}
 else if(o==="dodge")afterImg("h");
 else if(o==="block"||o==="shield"){fxEl("ring",h.x,h.y,380,{"--c":o==="shield"?"#c08aff":"#d8dde3","--ms":".38s"})}
 else{slashAt({x:h.x+6,y:h.y},"#ff9a7a",120)}}catch(e){}}
function numAt(w,t,col,big){if(S.eco||!$("arena").offsetParent)return;try{const p=fxPos(w);const d=document.createElement("div");d.className="dmg"+(big?" big":"");d.textContent=t;d.style.color=col;d.style.left=(p.x+(Math.random()-.5)*26)+"px";d.style.top=(p.y-p.h*.35)+"px";$("arena").appendChild(d);setTimeout(()=>d.remove(),750)}catch(e){}}
function dieFx(){if(S.eco)return;const img=$("foeSprite").querySelector("img");if(!img||!$("arena").offsetParent)return;const a=$("arena").getBoundingClientRect(),r=img.getBoundingClientRect();const c=img.cloneNode();c.className="dying";c.style.left=(r.left-a.left)+"px";c.style.top=(r.top-a.top)+"px";c.style.height=r.height+"px";$("arena").appendChild(c);setTimeout(()=>c.remove(),520);parts(r.left-a.left+r.width/2,r.top-a.top+r.height*.6,10,"#ffd27a",50,500,true)}
const sprite=(k,tint,sw)=>{let r="";SPR[k].forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch===".")return;const col=ch==="C"?tint:(sw&&sw[ch])||PAL[ch];if(col)r+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${col}"/>`}));return `<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`};
const heroTint=()=>{const k=SKINS.find(x=>x.id===S.skin);return (k&&k.c)||(CLS[S.cls]||CLS.guerreiro).c};

/* ===== atributos e poder ===== */
const upF=it=>1+.1*(it.up||0);
function attrs(skipId){const c=CLS[S.cls]||CLS.guerreiro,a={...c.base};for(const k in S.al)a[k]+=S.al[k];Object.values(S.eq).forEach(id=>{if(id===skipId)return;const it=byId(id);if(it)it.aff.forEach(x=>{if(ATN[x.k])a[x.k]+=x.v})});return a}
const reqBase=(t,r)=>(4+7*(t-1))*(1+.08*r);
const reqOf=(rid,t,r)=>{const o={},q=RB[rid].req;for(const k in q)o[k]=Math.ceil(q[k]*reqBase(t,r));return o};
function canEquip(it){const cur=S.eq[it.slot],a=attrs(cur),q=reqOf(it.rid,it.t,it.r);for(const k in q)if(a[k]<q[k])return false;return true}
const reqTxt=(q,a)=>{const e=Object.entries(q);if(!e.length)return"sem requisito";return "Requer "+e.map(([k,v])=>`<span class="${a[k]>=v?"yes":"no"}">${ATN[k]} ${v}</span>`).join(", ")};
function setInfo(){const cnt={};Object.values(S.eq).forEach(id=>{const it=byId(id);if(it)cnt[it.t]=(cnt[it.t]||0)+1});let best=0,bt=0;for(const k in cnt)if(cnt[k]>best||(cnt[k]===best&&+k>bt)){best=cnt[k];bt=+k}const b=SETB.find(x=>best>=x[0]);return{n:best,t:bt,p:b?b[1]:0}}
function stats(){const c=CLS[S.cls]||CLS.guerreiro,a=attrs(),f=1+HLVB*(S.hlv-1);
 const t={atkP:0,hpP:0,defP:0,goldP:0,spdP:0,ls:c.ls||0,oreP:0,crit:c.crit};
 SLOTS.forEach(([sl])=>{const it=byId(S.eq[sl]);if(!it)return;sockOf(sl).slice(0,SOCK[it.r]).forEach(k=>{if(!k)return;const[c,L]=k.split(":");t[GEMS[c][0]]+=gemVal(c,+L)})});
 const g={atk:0,def:0,hp:0};
 Object.values(S.eq).forEach(id=>{const it=byId(id);if(!it)return;for(const k in it.st){if(k==="crit")t.crit+=it.st[k];else g[k]+=it.st[k]*upF(it)}it.aff.forEach(x=>{if(!ATN[x.k])t[x.k]+=x.v})});
 const sb=1+setInfo().p/100,w=byId(S.eq.arma),wq=w?Object.keys(RB[w.rid].req):["FOR"],main=wq.reduce((s,k)=>s+a[k],0)/wq.length;
 const pb=permB();t.goldP+=pb.gold;
 const atk=(1+pb.atk/100)*(c.atk*f+g.atk*sb)*(1+t.atkP/100)*(1+.015*main)*Math.pow(1.25,tl("dano"));
 const hp=(1+pb.hp/100)*(c.hp*f+g.hp*sb)*(1+t.hpP/100)*(1+.02*a.VIT)*Math.pow(1.25,tl("vida"));
 const def=(c.def*f+g.def*sb)*(1+t.defP/100)*(1+.004*(a.FOR+a.VIT))*Math.pow(1.25,tl("vida"))*(1+.05*alv("goro"));
 const bf=Date.now()<(S.buffUntil||0)?1.25:1;
 return{hp:Math.round(hp*bf),atk:Math.round(atk*bf),def:Math.round(def),crit:Math.min(75,Math.round(t.crit+a.AGI*.1)),critM:c.critM||1.8,goldP:t.goldP,spdP:Math.round(t.spdP+a.AGI*.2),ls:Math.min(40,t.ls),oreP:t.oreP,dodge:Math.min(35,Math.round((c.dodge||0)+a.AGI*.05)),cdr:Math.min(50,Math.round((c.cdr||0)+a.INT*.2)),a}}
const refI=()=>Math.max(1,S.reg*10-5);
function powerOf(st,i){i=i||refI();const c=CLS[S.cls]||CLS.guerreiro,cf=1+st.crit/100*(st.critM-1),cdm=1-st.cdr/100,sk=skillsEq().filter(Boolean);
 let dpt=1.3*(1+st.spdP/100)/c.rate*st.atk*c.dm*cf;sk.forEach(id=>{if(SK[id].v)dpt+=st.atk*cf*SK[id].v/Math.max(1,SK[id].cd*cdm)});
 if(alv("hana"))dpt+=st.atk*(.15+.1*alv("hana"));if(alv("goro"))dpt+=st.atk*(.06+.03*alv("goro"))/4;
 let dv=0;sk.forEach(id=>{dv+=(SK[id].dv||0)/Math.max(1,SK[id].cd*cdm)});if(alv("kaito"))dv+=.02+.01*alv("kaito");if(alv("goro"))dv+=.05+.02*alv("goro");
 const ehp=st.hp/mit(st.def,i)/(1-st.dodge/100)/(S.cls==="guerreiro"?.9:1)*(1+dv*4)*(1+st.ls/100*1.5);
 return Math.round(Math.sqrt(dpt*ehp))}
const TRM={veloz:1.5,espinhos:1.15,veneno:1.25,couraca:1.3,regen:1.3};
const recPower=(i,isBoss)=>{ensureReg(Math.ceil(i/10)+1);const tr=REG[Math.ceil(i/10)-1].trait;return Math.round(Math.sqrt(eHp(i)*(isBoss?6:1.1)*eAtk(i)*(isBoss?2.4:1)*(TRM[tr]||1)))};
function powerWith(it){const had=S.inv.includes(it);if(!had)S.inv.push(it);const prev=S.eq[it.slot];S.eq[it.slot]=it.id;const p=powerOf(stats());if(prev===undefined)delete S.eq[it.slot];else S.eq[it.slot]=prev;if(!had)S.inv.pop();return p}
function powerWithout(slot){const prev=S.eq[slot];delete S.eq[slot];const p=powerOf(stats());if(prev!==undefined)S.eq[slot]=prev;return p}
const itemPower=it=>{const s=it.st;let a=(s.atk||0)*upF(it),d=(s.def||0)*upF(it),h=(s.hp||0)*upF(it);let v=a*1.5+d*1.2+h*.25;const ref=(a+d+h)||1;it.aff.forEach(x=>{if(x.k==="atkP")v+=ref*.03*x.v/10*1.5;else if(ATN[x.k])v+=ref*.02*x.v/5;else v+=ref*.015*x.v/10});if(s.crit)v+=ref*.03*s.crit;return v*(RB[it.rid].sk?1.05:1)};
const score=itemPower;
const skillsEq=()=>{const w=byId(S.eq.arma),p=byId(S.eq.peitoral),m=byId(S.eq.amuleto);const ws=w?RB[w.rid].sk:[];return[ws[0]||null,ws[1]||null,p&&RB[p.rid].sk?RB[p.rid].sk[0]:null,m&&RB[m.rid].sk?RB[m.rid].sk[0]:null]};

/* ===== motor de combate (automático e turnos usam o mesmo) ===== */
function mkHero(st){return{hp:st.hp,max:st.hp,sh:0,atkT:0,dr:0,drT:0,critT:0,reflT:0,dodge:false,critNext:false,psnT:0}}
function heal(C,x){C.h.hp=Math.min(C.h.max,C.h.hp+x)}
function hHit(C,mult,o={}){const st=C.st,f=C.f,h=C.h;const cr=o.crit||h.critNext||Math.random()*100<st.crit+(h.critT?50:0);h.critNext=false;
 let d=st.atk*mult*(cr?st.critM:1)*(.9+Math.random()*.2)*(h.atkT?1.4:1);if(f.trait==="couraca"&&!o.sk)d*=.6;if(f.hardT)d*=.5;if(h.slowT)d*=.7;d=Math.max(1,Math.round(d));if(f.sh){const ab=Math.min(f.sh,d);f.sh-=ab;d-=ab}f.hp-=d;if(f.reflT)h.hp-=f.atk*.3*mit(st.def,f.i)*(S.cls==="lutador"?.5:1);
 const ls=st.ls+(o.ls||0);if(ls)heal(C,d*ls/100);if(f.trait==="espinhos"){h.hp-=f.atk*.25*mit(st.def,f.i)*(S.cls==="lutador"?.5:1)}C.lastCrit=cr;return d}
function cdOf(id,st){return Math.max(1,Math.round(SK[id].cd*(1-st.cdr/100)))}
function useSkill(C,id){SK[id].go(C);C.cd[id]=cdOf(id,C.st);if(!C.sim)mis("skill",1)}
function pickSkill(C,allowDef){const h=C.h,f=C.f,list=skillsEq().filter(id=>id&&!C.cd[id]);if(!list.length)return null;const low=h.hp<h.max*.55;
 const by=ty=>list.find(id=>SK[id].ty===ty);
 if(f.charge&&allowDef){const d=by("def");if(d)return d}
 if(low){const x=list.find(id=>id==="bencao"&&h.psnT)||by("heal")||(by("def")&&!h.sh&&!h.drT?by("def"):null);if(x)return x}
 const b=by("buff");if(b&&!h.atkT&&!h.critT)return b;
 const o=by("of");if(o)return o;
 if(h.hp<h.max*.8){const d=by("def");if(d&&d!=="atordoa")return d}
 return null}
function foeTurn(C,def){const f=C.f,h=C.h,st=C.st,out=[];C.turn++;
 if(f.burnT){f.hp-=f.burn;f.burnT--}if(f.psnT){f.hp-=f.psn;f.psnT--}
 if(f.trait==="regen"&&f.hp>0)f.hp=Math.min(f.max,f.hp+f.max*.02);
 if(h.psnT){h.hp-=h.max*(h.psnP||.03);h.psnT--;if(!h.psnT)h.psnP=.03}if(h.burnT){h.hp-=h.max*.04;h.burnT--}
 let dmg=0;
 if(f.hp>0){if(f.stun){f.stun=false;f.charge=false;out.push("stun")}
  else if(f.bk!==undefined&&C.turn%4===0&&!f.charge){const b=f.bk;out.push("bsk");
   if(b===0)f.hardT=2;else if(b===1)h.stun=true;else if(b===2)h.burnT=3;else if(b===3)f.hp=Math.min(f.max,f.hp+f.max*.06);else if(b===4)h.slowT=3;else if(b===5){h.psnT=3;h.psnP=.06}
   else if(b===6){h.sh=0;h.atkT=0;h.critT=0;h.drT=0;h.dr=0;f.hp=Math.min(f.max,f.hp+f.max*.05)}else if(b===7)f.sh=f.max*.15;else if(b===8)f.reflT=2;
   else if(b===9){let dd=f.atk*2;if(def)dd*=.4;if(h.drT)dd*=1-h.dr;if(alv("goro"))dd*=1-(.3+.1*alv("goro"));if(h.dodge){h.dodge=false;dd=0;out.push("dodge")}else if(Math.random()*100<st.dodge){dd=0;out.push("dodge")}dd=Math.round(dd);if(h.sh&&dd){const a=Math.min(h.sh,dd);h.sh-=a;dd-=a}h.hp-=dd;dmg=dd}}
  else{let m=1;if(f.charge){m=2.5;f.charge=false;out.push("smash")}
   dmg=f.atk*m*mit(st.def,f.i);if(m>1&&alv("goro"))dmg*=1-(.3+.1*alv("goro"));if(def)dmg*=.4;if(h.drT)dmg*=1-h.dr;
   if(h.dodge){h.dodge=false;dmg=0;out.push("dodge")}else if(Math.random()*100<st.dodge){dmg=0;out.push("dodge")}else if(S.cls==="guerreiro"&&Math.random()<.2){dmg*=.5;out.push("block")}
   dmg=Math.round(dmg);if(h.sh&&dmg){const a=Math.min(h.sh,dmg);h.sh-=a;dmg-=a;if(a)out.push("shield")}
   h.hp-=dmg;if(dmg>0&&f.trait==="veneno")h.psnT=3;if(h.reflT&&dmg>0){hHit(C,1.2,{sk:1});out.push("counter")}
   if(f.charger&&C.turn%3===2){f.charge=true;out.push("charge")}}}
 if(f.hp>0&&alv("hana")){let d=st.atk*(.15+.1*alv("hana"));if(f.trait==="couraca")d*=.6;f.hp-=Math.round(d);f.la=Math.round(d);out.push("arrow")}  if(f.hp>0&&alv("goro")&&C.turn%4===1){const d=Math.round(st.atk*(.06+.03*alv("goro")));f.hp-=d;f.lb=d;out.push("bash")}
 if(alv("kaito")&&h.hp>0){heal(C,h.max*(.02+.01*alv("kaito")));if(alv("kaito")>=3)h.psnT=0}
 C.lastDmg=dmg;["atkT","drT","critT","reflT","slowT"].forEach(k=>{if(h[k])h[k]--});["hardT","reflT"].forEach(k=>{if(f[k])f[k]--});if(!h.drT)h.dr=0;for(const k in C.cd)if(C.cd[k])C.cd[k]--;
 return out}

/* ===== batalha automática ===== */
let A=null,boss=false,killTimes=[],lastKill=performance.now(),paused=false;
function syncA(){if(!S.cls)return;if(S.autoPts)S.autoPts=false;const st=stats();if(!A){A={st,h:mkHero(st),cd:{},turn:0,ht:0,ft:0,f:null};return}const r=A.h.hp/A.h.max;A.st=st;A.h.max=st.hp;A.h.hp=Math.max(1,Math.min(st.hp,r*st.hp))}
function mkBoss(r){ensureReg(r+1);const R=REG[r-1],hp=Math.round(eHp(r*10)*6);return{n:R.boss,k:"golem",img:"boss_"+((r-1)%10+1),sw:R.sw,max:hp,hp,atk:eAtk(r*10)*1.6,boss:1,bk:(r-1)%10,i:r*10,charger:true,trait:R.trait,burn:0,burnT:0,psn:0,psnT:0,stun:false,charge:false}}
let wcC={};
function winChance(r,n){r=r||S.reg;n=n||40;const st=A?A.st:stats(),key=[r,powerOf(st),skillsEq().join(),JSON.stringify(S.allies)].join("|");if(wcC[key]!==undefined)return wcC[key];let w=0;const c=CLS[S.cls];
 for(let k=0;k<n;k++){const C={st,h:mkHero(st),f:mkBoss(r),cd:{},turn:0,sim:1};const hi=1000*c.rate/(1+st.spdP/100),fi=1300/(C.f.trait==="veloz"?1.5:1);let ht=hi,ft=fi*(S.cls==="mago"?2:1);
  while(ht<240000&&ft<240000){if(ht<=ft){autoAct(C);ht+=hi}else{foeTurn(C,false);ft+=fi}if(C.f.hp<=0){w++;break}if(C.h.hp<=0)break}}
 const p=w/n;if(Object.keys(wcC).length>200)wcC={};wcC[key]=p;return p}
function spawn(){ensureReg(S.reg+1);syncA();const R=REG[S.reg-1],i=idx();let f;
 if(boss)f=mkBoss(S.reg);
 else{const bj=ri(0,2),bf=BFOES[(S.reg-1)%10][bj],e=FK[bf[0]],el=(S.kills%10)===9,hp=Math.round(eHp(i)*e.h*(el?3:1)),lap=Math.floor((S.reg-1)/10);f={n:(el?"Elite: ":"")+bf[1]+(lap?" "+roman(lap+1):""),k:bf[0],img:`mob_${(S.reg-1)%10+1}_${bj}`,sw:R.sw,max:hp,hp,atk:eAtk(i)*e.a*(el?1.5:1),el,i}}
 if(!f.boss){f.trait=R.trait;Object.assign(f,{burn:0,burnT:0,psn:0,psnT:0,stun:false,charge:false})}A.f=f;A.turn=0;A.ft=S.cls==="mago"?-1300:0;
 const h=A.h;h.sh=0;h.atkT=h.drT=h.critT=h.reflT=0;h.dodge=false}
function floatTxt(txt,col,left,top,ic){if(S.eco)return;const d=document.createElement("div");d.className="float";d.textContent=txt;if(ic)d.insertAdjacentHTML("afterbegin",ic+" ");d.style.color=col;d.style.left=left;d.style.top=top||"30%";$("arena").appendChild(d);setTimeout(()=>d.remove(),800)}
let lastFoe=null;
function anim(el,cls){if(S.eco)return;const b=$(el);b.classList.remove(cls);void b.offsetWidth;b.classList.add(cls)}
function proj(ice){if(S.eco)return;const p=document.createElement("div");p.className="proj"+(ice?" ice":"");$("arena").appendChild(p);setTimeout(()=>p.remove(),320)}
function log(t){$("log").textContent=t}
function heroXp(n){S.hxp+=Math.round(n*Math.pow(1.2,tl("pressa")));let up=0;while(S.hxp>=hxpNeed()){S.hxp-=hxpNeed();S.hlv++;up++;gainPts(3)}if(up){floatTxt("NÍVEL "+S.hlv,"#7fa7c9","20%");syncA()}}
function gainPts(n){S.free+=n}
function autoDist(){const pat=CLS[S.cls].auto,seq=[];for(const k in pat)for(let j=0;j<pat[k];j++)seq.push(k);let i=0;while(S.free>0){S.al[seq[i%seq.length]]++;S.free--;i++}}
function autoAct(C){if(C.h.stun){C.h.stun=false;C.stunned=true;return null}C.stunned=false;const id=pickSkill(C,true);if(id)useSkill(C,id);else hHit(C,CLS[S.cls].dm);return id}
function heroAct(){const c=CLS[S.cls],fb=A.f.hp,hb=A.h.hp,id=autoAct(A);if(!S.eco){const d=fb-A.f.hp,hl=A.h.hp-hb;if(d>0)numAt("f",fmt(Math.round(d)),A.lastCrit?"#ffb347":"#fff",A.lastCrit);if(hl>=.5)numAt("h","+"+fmt(Math.round(hl)),"#7dff8a")}if(A.stunned){floatTxt("TONTO","#ffd27a","14%","26%");return}
 if(id){floatTxt(SK[id].n,"#7fd3ff","34%","18%",skIc(id));actAnim("h",/heal|buff|def/.test(SK[id].ty||"")?"cast":({mago:"cast",assassino:"dash",lutador:"jab"}[S.cls]||"atk"));heroFx(id);const el=document.querySelector(`[data-sk="${id}"]`);if(el){el.classList.remove("fire");void el.offsetWidth;el.classList.add("fire")}}
 else{actAnim("h",{mago:"cast",assassino:"dash",lutador:"jab"}[S.cls]||"atk");heroFx(null,A.lastCrit);if(A.lastCrit)floatTxt("CRÍTICO","#ffb347","62%")}
 if(!S.eco)setTimeout(()=>hurtAnim("f"),S.cls==="mago"?240:200)}
const OUTTXT={bsk:["",""],dodge:["ESQUIVA","#9ad4f0"],block:["BLOQUEIO","#d8dde3"],stun:["ATORDOADO","#ffd27a"],smash:["GOLPE ESMAGADOR","#ff5a4f"],shield:["ESCUDO","#c08aff"],counter:["REVIDE","#ffb347"],charge:["⚠ preparando golpe","#ff8a5a"]};
function tick(dt){if(paused&&!T&&!F&&$("modal").hidden)paused=false;if(!S.cls||!A||!A.f||paused)return;const sp=S.spd;A.ht+=dt*sp;A.ft+=dt*sp;const st=A.st;
 const hi=1000*CLS[S.cls].rate/(1+st.spdP/100),fi=1300/(A.f.trait==="veloz"?1.5:1);
 while(A.ht>=hi){A.ht-=hi;heroAct();if(A.f.hp<=0){onKill();return}if(A.h.hp<=0){onDeath();return}}
 while(A.ft>=fi){A.ft-=fi;const hp0=A.h.hp,out=foeTurn(A,false);if(!S.eco&&!out.includes("stun")){actAnim("f","atk");if(A.h.hp<hp0){setTimeout(()=>hurtAnim("h"),200);numAt("h",fmt(Math.round(hp0-A.h.hp)),"#ff6a5a");if(!out.includes("smash"))foeFx("hit")}}out.forEach(o=>foeFx(o));out.forEach((o,k)=>{if(o==="bsk"){floatTxt(BSK[A.f.bk][0].toUpperCase(),"#ff8a5a","56%","14%");return}if(o==="arrow"){allyFx("hana");return}if(o==="bash"){allyFx("goro");return}floatTxt(OUTTXT[o][0],OUTTXT[o][1],o==="charge"||o==="stun"?"60%":"14%",(22+k*10)+"%")});if(alv("kaito")&&$("al_kaito")&&A.h.hp<A.h.max*.995)allyFx("kaito");if(out.includes("smash")&&alv("goro"))allyFx("goroBlock");if(A.f.hp<=0){onKill();return}if(A.h.hp<=0){onDeath();return}}
 drawBars()}
function dropBase(R,n,t){const fo=(1+A.st.oreP/100)*Math.pow(1.2,tl("fortuna"));const got={};for(let k=0;k<n;k++){const m=Math.random()<.35?R.rich:BASEM[ri(0,2)];got[m]=(got[m]||0)+1}for(const m in got){const v=Math.max(1,Math.round(got[m]*fo));addMat(m,t,v);got[m]=v}return got}
function dropSpec(R,n,lv){const m=Math.random()<.7?R.sp[ri(0,R.sp.length-1)]:SPEC[ri(0,4)];addMat(m,lv||gemLv(S.reg),n);return[m,n]}
const gotTxt=(got,t)=>Object.entries(got).map(([m,v])=>`+${v} ${lf(MT[m].n)}`).join(", ");
function onKill(){dieFx();const i=idx(),now=performance.now(),R=REG[S.reg-1];killTimes.push((now-lastKill)*S.spd);if(killTimes.length>20)killTimes.shift();lastKill=now;
 heal(A,A.h.max*KILLHEAL);A.h.psnT=0;
 if(A.f.boss){bossReward();boss=!!S.bossFarm;S.kills=0;spawn();renderAll();return}
 const el=A.f.el,got=dropBase(R,el?3:(1+(Math.random()<.3?1:0)),S.reg);let msg=gotTxt(got);
 if(el||Math.random()<.03){const[m,n]=dropSpec(R,1);msg+=`, +1 ${lf(MT[m].n)} ${gemLv(S.reg)}`}
 const gold=Math.round((2+S.stage*.6)*eco(S.reg)*(el?2:1)*(1+A.st.goldP/100)*Math.pow(1.2,tl("fortuna")));S.gold+=gold;cx();S.st2.gold+=gold;S.st2.kills++;cxKill(A.f);festAdd(el?"elite":"kill");heroXp(4*Math.pow(1.06,i-1)*(el?3:1));
 if(el){if(Math.random()<.15){S.crystal++;msg+=", +1 cristal"}if(Math.random()<.05){S.frag++;msg+=", +1 fragmento"}}
 floatTxt("+"+fmt(gold)+" ouro","#ffd27a","70%");for(const k in S.allies)S.ak[k]=(S.ak[k]||0)+1;S.kills++;mis("kill",1);
 if(S.kills>=10){S.kills=0;if(S.stage<9){S.stage++;S.prog[S.reg]=S.stage;msg=`Fase ${S.reg}-${S.stage-1} concluída! Avançando para ${S.reg}-${S.stage}.`}else msg=`Fase ${S.reg}-9 dominada. O chefe ${R.boss} espera em ${S.reg}-10.`}
 log(msg);checkFrag();spawn();renderRes();renderStage()}
function checkFrag(){if(S.frag>=10&&!S.legRec){S.frag-=10;S.legRec=true;log("10 fragmentos juntados: receita lendária do Colar do Mestre liberada!")}}
function bossReward(){const r=S.reg,R=REG[r-1];mis("boss",1);cx();S.st2.boss++;cxBoss(r);festAdd("boss");S.crystal+=2;S.ess+=1;heroXp((S.bossWon[r]?15:60)*Math.pow(1.06,r*10-1));dropBase(R,6,r);dropSpec(R,2,gemLv(r));
 if(!S.bossWon[r]){S.bossWon[r]=true;S.ftier=r+1;for(const id in ALLY)if(ALLY[id].reg===r&&!S.rescued[id]){S.rescued[id]=now();S.rescDay[id]=dayIdx();S.pendRescue=id}S.gold+=Math.round(300*eco(r));S.frag+=3;S.maxReg=Math.max(S.maxReg,r+1);S.best=Math.max(S.best||1,r+1);ensureReg(S.maxReg+1);
  log(`${R.boss} derrotado! Região ${r+1}, ${REG[r].n}, liberada.`);setTimeout(()=>burst("👑",`Região ${r+1} liberada!`,REG[r].n),300)}
 else{S.gold+=Math.round(60*eco(r));log(`${R.boss} derrotado de novo: materiais, 2 cristais e 1 essência.`)}
 checkFrag()}
function onDeath(){const was=boss;boss=false;if(was)S.bossFarm=false;S.kills=0;A.h.hp=A.h.max;A.h.psnT=0;let back=false;if(!was&&S.stage>1){S.stage--;back=true}spawn();
 log(was?(buffLeft()||adDay().buff>=4?"O chefe venceu. Veja a chance de vitória, forje o conjunto da região, aprimore ou tente em turnos.":"O chefe venceu. Dica: a Bênção do Tetsu (na Forja) dá +25% de dano e vida por 10 minutos."):back?`Derrotado. O herói recua para a fase ${S.reg}-${S.stage} para juntar materiais. Forje e aprimore para voltar a avançar.`:"Derrotado. O herói se recupera e volta a lutar.");renderStage()}
function drawBars(){if(!A)return;if(!S.eco&&A.f){const fb=$("foeBox"),hb=$("heroBox");fb.classList.toggle("burning",A.f.burnT>0);fb.classList.toggle("poisoned",A.f.psnT>0);fb.classList.toggle("stunned",!!A.f.stun);hb.classList.toggle("shielded",A.h.sh>0);hb.classList.toggle("poisoned",A.h.psnT>0)}$("heroHp").style.width=Math.max(0,A.h.hp/A.h.max*100)+"%";if(A.f)$("foeHp").style.width=Math.max(0,A.f.hp/A.f.max*100)+"%";
 skillsEq().forEach((id,k)=>{const el=$("sk"+k);if(!el||!id)return;const cd=A.cd[id]||0,full=cdOf(id,A.st);el.classList.toggle("ready",!cd);el.querySelector("i").style.width=(cd?(1-cd/full)*100:100)+"%"});
 if(S.eco)$("ecoInfo").textContent=`Fase ${S.reg}-${S.stage} · ${fmt(S.gold)} ouro`}

/* ===== missões do mestre Tetsu ===== */
const eqCount=()=>Object.values(S.eq).filter(id=>byId(id)).length;
const QS=[
 {t:"Derrote 5 inimigos",sub:()=>`${Math.min(5,(S.stage-1)*10+S.kills)}/5 · o herói luta sozinho; os inimigos deixam materiais`,ck:()=>S.stage>1||S.kills>=5||S.forged>0,rw:{gold:30},
  say:["Bom. Agora preste atenção: os monstros voltaram, e você está de mãos vazias.","Você luta sozinho, mas quem decide se você vence é a forja. Eu ensino, você martela.","Primeiro, mostre que aguenta. Derrube alguns bichos e veja o que eles deixam cair."]},
 {t:"Forje a sua primeira arma",go:"forja",tour:1,ck:()=>S.forged>0,rw:{mats:{cou:4,min:4}},say:["Muito bem! Agora venha para a forja. A primeira arma é por minha conta: o material eu pago.","Acerte o centro dourado nas 3 marteladas: martelada perfeita aumenta a chance de sair um item raro."]},
 {t:"Equipe a arma",go:"equip",ck:()=>!!S.eq.arma,rw:{gold:40},say:["Bela peça. Equipe e veja o que muda.","Toda arma ensina 2 habilidades. Elas aparecem embaixo da arena, e o herói usa sozinho quando estão prontas."]},
 {t:"Chegue à fase 1-4",ck:()=>S.reg>1||S.stage>=4||S.bossWon[1],rw:{gold:60,mats:{cou:3}}},
 {t:"Encaixe uma gema na arma",go:"joalheiro",ck:()=>SLOTS.some(([sl])=>sockOf(sl).some(Boolean)),sub:()=>`gemas caem dos inimigos elite (o 10º de cada fase) · você tem ${SPEC.reduce((a,c)=>a+gemTot(c),0)}`,rw:{gold:80},say:["Viu as pedras coloridas que os bichos mais fortes deixam cair? São gemas.","Itens Raros ou melhores têm encaixes. Leve as gemas ao Joalheiro (botão Joalheiro na aba Equipamento): Rubi dá dano, Safira dá vida, Esmeralda dá crítico, Topázio dá velocidade, Ônix dá defesa.","Três gemas iguais se fundem numa só, mais forte. Nada se perde."]},
 {t:"Forje uma armadura de peito",go:"forja",ck:()=>!!S.eq.peitoral,rw:{gold:80,mats:{mad:3}},say:["Uma arma sozinha não segura ninguém. Forje uma armadura de peito: ela dá mais uma habilidade.","Repare no requisito: Força, Agilidade, Inteligência ou Vitalidade. Cada nível do herói dá 3 pontos, e a aba Herói mostra onde estão."]},
 {t:"Leve o herói ao nível 5",go:"heroi",ck:()=>S.hlv>=5,rw:{crystal:2}},
 {t:"Equipe 4 peças",go:"forja",ck:()=>eqCount()>=4,rw:{gold:100},say:["Peças do mesmo material formam um conjunto.","Com 2 peças iguais você ganha +10% em tudo, com 4 ganha +25%, e com 8 ganha +75%. Um item épico sozinho não vence um conjunto bem feito.","Um conselho de velho: guarde material para a arma e a armadura de peito. Gastar tudo em peças baratas deixa o herói fraco onde mais importa."]},
 {t:"Derrote o Golem da Mina (1-10)",ck:()=>!!S.bossWon[1],rw:{crystal:3,frag:1},say:["O Golem da Mina guarda a passagem.","Todo chefe prepara um GOLPE ESMAGADOR a cada 3 turnos. Em turnos, defenda ou use uma habilidade de defesa bem na hora. No automático, o herói tenta sozinho."]},
 {t:"Aprimore um item até +3",go:"equip",ck:()=>Object.values(S.eq).some(id=>{const i=byId(id);return i&&i.up>=3}),rw:{gold:150},say:["Você liberou Pets, Loja e a Torre. Mas não esqueça do básico:","um item aprimorado vale mais que um item novo jogado no baú. Cada aprimoramento dá +10%, e a raridade define até onde ele vai."]},
 {t:"Chegue à fase 2-5",ck:()=>S.reg>=3||(S.reg===2&&S.stage>=5)||S.bossWon[2],rw:{mats:{min:6}},say:["Cuidado no Desfiladeiro: os bichos de lá são Velozes e atacam muito mais rápido.","Cada região tem um traço assim. Leia embaixo do poder e prepare o equipamento certo."]},
 {t:"Forje um amuleto",go:"forja",ck:()=>S.inv.some(i=>i.slot==="amuleto"),rw:{crystal:2},say:["Amuletos dão a quarta habilidade.","O do Trovão atordoa e cancela o golpe esmagador dos chefes; o da Aurora cura; o do Dragão aumenta os críticos."]},
 {t:"Derrote o chefe da região 2",ck:()=>!!S.bossWon[2],rw:{gold:300,frag:1}},
 {t:"Adote um pet",go:"pets",ck:()=>Object.keys(S.pets).length>0,rw:{gold:200}},
 {t:"Suba 5 andares da Torre",ck:()=>S.tower>=5,rw:{crystal:3,frag:1},say:["A Torre de Ascensão é luta em turnos pura. Cada andar tem um traço diferente.","Ligue o automático se quiser, mas quem escolhe as habilidades na hora certa sobe mais alto."]},
 {t:"Derrote o chefe da região 3",ck:()=>!!S.bossWon[3],rw:{ess:2,frag:2}},
 {t:"Renasça uma vez",go:"legado",ck:()=>S.rebirths>0,rw:{crystal:5},say:["Agora você pode Renascer. O herói volta ao começo, mas o ferreiro guarda tudo o que aprendeu.","A Essência Ancestral compra talentos que multiplicam o seu poder. Quanto mais fundo você for antes, mais ganha. Eu fiz isso umas trezentas vezes."]}];
function allyProg(id){const q=ALLY[id].q[alv(id)-1];if(!q)return[0,0];if(q.ty==="give")return[Math.min(q.n,gemTot(q.m)),q.n];if(q.ty==="kill")return[Math.min(q.n,S.ak[id]||0),q.n];if(q.ty==="boss")return[(S.best||1)>q.n?1:0,1];return[Math.min(q.n,S.tb||0),q.n]}
function allyClaim(id,quiet){const lv=alv(id),q=ALLY[id].q[lv-1];if(!q)return;const p=allyProg(id);if(p[0]<p[1])return;if(q.ty==="give")takeGems(q.m,q.n);S.allies[id]=lv+1;S.ak[id]=0;syncA();const a=ALLY[id];if(quiet)return;say([[id,{kaito:"Obrigado. Isso significa muito para mim.",hana:"Valeu! Agora a gente é time de verdade.",goro:"Hmpf. Não foi nada mal."}[id]],["narr",`Amizade com ${a.n} subiu para ${lv+1}: ${a.d(lv+1)}.`]])}
function genQ(){const k=S.q-QS.length,ty=k%3,t=S.maxReg;if(ty===0)return{ty,n:t,t:`Derrote ${REG[t-1].boss}`};if(ty===1)return{ty,n:S.tower+5,t:`Suba até o andar ${S.tower+5} da Torre`};return{ty,n:6,tier:t,t:`Equipe 6 peças de ${lf(REG[t-1].tn)}`}}
function curQ(){if(S.q<QS.length)return QS[S.q];if(!S.gq)S.gq=genQ();const g=S.gq,R=Math.max(1,S.maxReg);
 return{t:g.t,ck:()=>g.ty===0?!!S.bossWon[g.n]:g.ty===1?S.tower>=g.n:Object.values(S.eq).filter(id=>{const i=byId(id);return i&&i.t>=g.tier}).length>=6,rw:{gold:Math.round(250*eco(R)),crystal:3,ess:1},go:g.ty===2?"forja":null}}
const rwTxt=rw=>{const p=[];if(rw.gold)p.push("🪙 "+fmt(rw.gold));if(rw.mats)for(const m in rw.mats)p.push(MT[m].ic+" "+rw.mats[m]);if(rw.crystal)p.push("🔷 "+rw.crystal);if(rw.frag)p.push("🧩 "+rw.frag);if(rw.ess)p.push("✨ "+rw.ess);return p.join(" · ")};
function claimQ(){const q=curQ();if(!q.ck())return;const rw=q.rw;if(rw.gold)S.gold+=rw.gold;if(rw.mats)for(const m in rw.mats)addMat(m,S.maxReg,rw.mats[m]*(MT[m].t?1:spA(S.maxReg)));if(rw.crystal)S.crystal+=rw.crystal;if(rw.frag)S.frag+=rw.frag;if(rw.ess)S.ess+=rw.ess;
 log(`Missão concluída: ${q.t}. Recompensa: ${rwTxt(rw)}.`);S.q++;S.gq=null;checkFrag();renderAll();sayQ()}
let sayQueue=null;

function resInfo(t){if(t==="Ouro")return"Paga as encomendas do Tetsu, os aprimoramentos e as compras. Cai de todo inimigo.";
 if(/^Minério/.test(t))return"Material de forja, principalmente de armas. Cada região tem o seu metal; os inimigos daqui deixam cair.";
 if(/^Couro/.test(t))return"Material de forja, principalmente de armaduras. Vem dos bichos desta região.";
 if(/^Madeira/.test(t))return"Material de forja, para cabos, arcos e cajados. Vem desta região.";
 if(t==="Gemas")return"Soma das suas gemas (rubi, safira, esmeralda, topázio, ônix). O Joalheiro encaixa nos equipamentos para dar bônus.";
 if(t==="Cristal")return"Usado para aprimorar equipamentos (+1, +2...) e em receitas raras. Vem de missões e chefes.";
 if(t==="Fragmentos")return S.legRec?"Pedaços de receitas antigas. A receita lendária já foi liberada.":"Pedaços de uma receita antiga. Junte 10 para liberar a receita lendária do Colar do Mestre.";
 if(/Ancestral/.test(t))return"Ganha ao renascer. Compra talentos permanentes no Legado.";return""}
function resPop(ch){const old=document.querySelector(".respop");if(old){const same=old._ch===ch;old.remove();if(same)return}
 const t=ch.getAttribute("aria-label"),d=document.createElement("div");d.className="respop";d._ch=ch;d.innerHTML=`<b>${esc(t)}</b><span>${esc(resInfo(t))}</span>`;document.body.appendChild(d);
 const r=ch.getBoundingClientRect(),w=Math.min(260,innerWidth-16);d.style.width=w+"px";d.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+"px";d.style.top=(r.bottom+8+scrollY)+"px";d.style.setProperty("--ax",(r.left+r.width/2-parseFloat(d.style.left))+"px");deEmo&&deEmo(d)}
document.addEventListener("click",e=>{const ch=e.target.closest&&e.target.closest("#res .chip");if(ch){resPop(ch);return}const p=document.querySelector(".respop");if(p&&!e.target.closest(".respop"))p.remove()},true);
function resTour(){const chips=[...document.querySelectorAll("#res .chip")].filter(c=>c.offsetParent);if(!chips.length)return;paused=true;
 const ov=document.createElement("div");ov.className="rtour";const res=$("res");res.classList.add("rhl");
 ov.innerHTML=`<div class="rtb"><b class="px">O que é cada coisa aqui em cima</b>${chips.map(c=>{const t=c.getAttribute("aria-label");return`<div class="rtr">${c.innerHTML.replace(/<\/?span[^>]*>/g,"").replace(/>\s*[\d.,/]+\s*$/,">")}<div><b>${esc(t)}</b><small>${esc(resInfo(t))}</small></div></div>`}).join("")}<p class="rtn">Esqueceu? Toque em qualquer item da barra para ver de novo.</p><button class="hot" id="rtOk">Entendi</button></div>`;
 document.body.appendChild(ov);const r=res.getBoundingClientRect();const bx=ov.querySelector(".rtb"),bw=Math.min(420,innerWidth-20),cx=Math.max(bw/2+10,Math.min(innerWidth-bw/2-10,r.left+r.width/2));bx.style.top=(r.bottom+10)+"px";bx.style.left=cx+"px";bx.style.setProperty("--ax",(r.left+r.width/2-cx+bw/2)+"px");
 ov.querySelector("#rtOk").onclick=()=>{ov.remove();res.classList.remove("rhl");S.resTour=1;save&&save();paused=false};$("rtOk").focus()}
const SKIMG=new Set(["golpe","grito","fogo","escudo","rajada","postura","sombra","lamina","contra","medita","fantasma","atordoa","bencao","furia"]);function skIc(id){return SKIMG.has(id)?`<img class="skimg" src="assets/sk_${id}.webp?v=${AV}" alt="">`:(SK[id]?SK[id].ic:"")}
function sayQ(){if(!S.cls||S.q>=QS.length||S.seen[S.q]||!$("modal").hidden)return;const q=QS[S.q];if(!q.say){S.seen[S.q]=1;return}S.seen[S.q]=1;say(q.say.slice(),q.tour&&!S.resTour?resTour:undefined)}
let sayEnd=null;
function say(lines,onEnd){paused=true;sayQueue=lines;if(onEnd)sayEnd=onEnd;let l=lines.shift();if(typeof l==="string")l=["tetsu",l];const who=l[0],txt=l[1],sp=SPK[who];
 $("mbox").innerHTML=who==="narr"?`<p style="font-size:18px;line-height:1.6;font-style:italic;margin:6px 0 14px">${esc(txt)}</p><button class="hot" id="sayNext">${lines.length?"Continuar":"Entendi"}</button><p style="font-size:12px;color:var(--mute);margin:8px 0 0">Toque em qualquer lugar para continuar</p>`
  :`<div class="npc">${por(sp[1],txt)}<div><b>${sp[0]}</b><p>${esc(txt)}</p></div></div><div style="margin-top:14px"><button class="hot" id="sayNext">${lines.length?"Continuar":"Entendi"}</button></div>`;
 $("modal").hidden=false;$("sayNext").focus()}
const allyReadyAt=id=>{const r=S.rescued[id];if(!r)return null;return {time:r+8*3600e3,day:(S.rescDay[id]??0)+1}};
// pronto quando passaram 8 h OU virou o dia, e só a partir do dia mínimo do aliado
function allyReady(id){const r=allyReadyAt(id);if(!r)return false;return (now()>=r.time||dayIdx()>=r.day)&&dayIdx()>=ALLY[id].minDay}
function allyWhen(id){const r=allyReadyAt(id),d=dayIdx(),md=ALLY[id].minDay;if(!r)return"";if(d<md)return md-d===1?"chega amanhã":`chega daqui a ${md-d} dias`;return `chega em ${hms(r.time-now())} ou amanhã, o que vier primeiro`}
function checkMeet(){if(!S.cls||!$("modal").hidden||F||T)return;
 if(S.pendRescue){const id=S.pendRescue;S.pendRescue=null;const a=ALLY[id];const L=MEET[id].slice();L.push(["narr",`${a.n} está fraco demais para lutar agora e vai se recuperar na vila do Tetsu. ${a.n} ${allyWhen(id)}.`]);say(L);save();return}
 for(const id in ALLY){const a=ALLY[id];if(!alv(id)&&S.rescued[id]&&allyReady(id)){S.allies[id]=1;S.ak[id]=0;syncA();const gift=SPEC[ri(0,4)];addMat(gift,gemLv(S.maxReg)+1,2);
  say([...ARRIVE[id],["narr",`${a.n}, ${a.t.toLowerCase()}, entrou no grupo: ${a.d(1)}. Presente: 2 ${MT[gift].n} nível ${gemLv(S.maxReg)+1}. Veja os pedidos de ${a.n} na aba Missões.`]]);return}}}
const ARRIVE={kaito:[["kaito","Bom dia! Dormi como uma pedra. Obrigado por me tirar das garras daquele Titã."],["kaito","A partir de hoje eu cuido das suas feridas. Tome, achei isto no vulcão."]],
 hana:[["hana","Pronto, estou de pé. A Hidra quase me engoliu inteira."],["hana","Devo a você. Minhas flechas são suas. E fique com isto."]],
 goro:[["goro","Hmpf. Três dias no gelo e você ainda veio me buscar."],["goro","Fico do seu lado. Ninguém passa do meu escudo. Toma, não preciso disso."]]};
const MEET={
 kaito:[["narr","Com o Titã caído, você ouve uma voz presa dentro da rocha derretida."],["kaito","Ei! Aqui! Ele me prendeu faz dias. Meu nome é Kaito."],["kaito","Esse equipamento com a marca do velho Tetsu... Você também caiu do céu, não foi? Eu caí faz anos."],["kaito","Nunca achei o caminho de volta. Mas aprendi a curar. Os bichos daqui machucam quem bate demais, então deixa que eu cuido de você."]],
 hana:[["narr","De dentro da Hidra derrotada sai uma garota coberta de lodo, ainda segurando o arco."],["hana","Obrigada... Sou Hana, caçadora."],["hana","A Hidra deste pântano destruiu a minha aldeia. Se você vai atrás dela, eu vou junto."],["hana","Só não fica na frente das minhas flechas."]],
 goro:[["narr","Atrás do Colosso derrubado, um homem enorme está congelado dentro do gelo, abraçado a um escudo rachado."],["goro","Hmpf. Mais um herói caído do céu. O último que eu vi durou três dias."],["goro","Eu era guarda da Cidadela até ela cair. Agora só sei segurar escudo."],["goro","Os chefes daqui para a frente batem forte. Quando prepararem o golpe esmagador, fica atrás de mim."]]};
const PROLOGUE=[["narr","Uma luz forte. Um trovão. E depois, silêncio."],["narr","Você abre os olhos deitado num monte de carvão, num mundo que não conhece."],["tetsu","Ei... ei! Acorda! Você caiu do céu bem em cima do meu carvão."],["tetsu","Pela roupa estranha, você não é daqui. De vez em quando alguém aparece assim, vindo de outro mundo... e quase nunca dura muito."],["tetsu","Eu sou Tetsu, o ferreiro desta vila. Não vou deixar você morrer de mãos vazias. Me diga: no seu mundo, que tipo de lutador você era?"]];

/* ===== interface ===== */
function renderRes(){const t=S.reg,list=[["🪙",fmt(S.gold),"Ouro"]];BASEM.forEach(m=>list.push([MT[m].ic,fmt(mat(m,t)),matN(m,t)]));
 {const gt=SPEC.reduce((a,m)=>a+gemTot(m),0);if(gt)list.push(["💎",gt,"Gemas","sp"])}
 list.push(["🔷",fmt(S.crystal),"Cristal"],["🧩",S.legRec?S.frag:S.frag+"/10","Fragmentos","sp"]);if(S.rebirths||S.bossWon[3])list.push(["🔥",fmt(S.ea),"Essência Ancestral","sp"]);
 $("res").innerHTML=list.map(r=>`<span class="chip ${r[3]||""}" title="${esc(r[2])}" aria-label="${esc(r[2])}">${r[0]} ${r[1]}</span>`).join("")}
function renderStage(){if(!S.cls)return;const R=REG[S.reg-1];renderGoal();$("towerBtn").hidden=!(S.bossWon[1]||S.rebirths);
 $("regs").hh=S.maxReg<=4?REG.slice(0,S.maxReg).map((r,i)=>`<button data-reg="${i+1}" class="${S.reg===i+1?"on":""}">${i+1}. ${esc(r.n)}</button>`).join("")+`<button disabled>${S.maxReg+1}. ???</button>`
  :`<label style="display:flex;gap:8px;align-items:center;font-size:14px">Região <select id="regSel">${REG.slice(0,S.maxReg).map((r,i)=>`<option value="${i+1}" ${S.reg===i+1?"selected":""}>${i+1}. ${esc(r.n)}</option>`).join("")}</select></label><span style="font-size:13px;color:var(--mute);align-self:center">Recorde: região ${S.best||S.maxReg}</span>`;
 $("stageName").textContent=R.n;$("stageNum").textContent=boss?`${S.reg}-10 CHEFE`:`Fase ${S.reg}-${S.stage}`;
 if(!$("arena").classList.contains("hasbg"))$("arena").style.background=`linear-gradient(${R.sky} 0,${R.sky} 55%,${R.gr} 55%,${R.gr} 100%)`;
 $("dots").hh=Array.from({length:10},(_,i)=>`<i class="${i<S.kills?"on":""}"></i>`).join("");
 const st=A.st,P=powerOf(st),rec=recPower(boss?S.reg*10:idx(),boss),recB=recPower(S.reg*10,true);
 $("power").style.display=!S.forged&&!S.rebirths?"none":"";$("power").hh=`<span>Seu poder <b>${fmt(P)}</b></span><span>Inimigos aqui <b class="${P>=rec?"ok":"bad"}">${fmt(rec)}</b></span><span>Chefe ${S.reg}-10: ${(()=>{const w=winChance(S.reg);return `<b class="${w>=.6?"ok":w>=.3?"":"bad"}">${Math.round(w*100)}% de vitória</b>`})()}</span>`;
 const tr=R.trait?TR[R.trait]:null;
 const bs=BSK[(S.reg-1)%10];$("trait").hh=(tr?`Traço daqui: <b>${tr.n}</b>, ${tr.d}. Dica: ${tr.tip}.<br>`:"")+(S.stage>=9||boss?`Chefe ${esc(R.boss)}: a cada 4 turnos usa <b>${bs[0]}</b> (${bs[1]}). Dica: ${bs[2]}.<br>`:"")+`Aqui caem mais: ${MT[R.rich].ic} ${MT[R.rich].n} · gema: ${R.sp.map(m=>MT[m].ic+" "+MT[m].n).join(", ")}`;
 if(A.f){if(A.f!==lastFoe||!$("foeSprite").firstChild){$("foeSprite").dataset.k=foeArt(A.f);$("foeSprite").innerHTML=pic(foeArt(A.f));prePose(foeArt(A.f));const fb=$("foeBox");fb.classList.toggle("boss",!!A.f.boss);fb.classList.toggle("elite",!!A.f.el);if(lastFoe)anim("foeBox","enter");lastFoe=A.f}{const ft=$("foeTag");ft.className="tag rib"+(A.f.boss?" boss":A.f.el?" elite":"");const nm=A.f.n.replace(/^Elite: /,"");ft.innerHTML=`<span class="nm">${A.f.boss?"<b>Chefe</b> ":A.f.el?"<b>Elite</b> ":""}${esc(nm)}</span>`}}
 {const b=(S.reg-1)%10+1,ar=$("arena");if(ar.dataset.bg!=b){ar.dataset.bg=b;ar.classList.add("hasbg");ar.style.background=`linear-gradient(${R.sky} 0,${R.sky} 55%,${R.gr} 55%,${R.gr} 100%)`;ar.style.setProperty("--bgi",`url(${ART("bg_"+b)})`);ar.style.setProperty("--bgy",({10:"100%",9:"25%"})[b]||"72%");preloadReg(S.reg);preloadReg(S.reg+1)}}
 const c=CLS[S.cls];{const ak=Object.keys(S.allies).join();if($("allyBox").dataset.k!==ak){$("allyBox").dataset.k=ak;Object.keys(S.allies).forEach(id=>prePose("ally_"+id));$("allyBox").innerHTML=Object.keys(S.allies).map(id=>`<div class="ally" id="al_${id}" data-k="ally_${id}" title="${ALLY[id].n}">${pic("ally_"+id)}</div>`).join("")}}{const hk=heroArt();if($("heroSprite").dataset.k!==hk){$("heroSprite").dataset.k=hk;$("heroSprite").innerHTML=pic(hk);prePose(hk)}}{const ht=$("heroTag");ht.classList.add("rib");ht.style.setProperty("--rc",c.c);ht.innerHTML=`<span class="lv" title="Nível"><i>${S.hlv}</i></span><span class="nm">${esc(c.n)}</span>`;}
 $("skbar").style.display=skillsEq().some(Boolean)?"":"none";$("skbar").hh=skillsEq().map((id,k)=>id?`<div class="sk" id="sk${k}" data-sk="${id}" title="${esc(SK[id].d)}"><span class="si">${skIc(id)}</span>${SK[id].n}<i></i></div>`:`<div class="sk empty" id="sk${k}"><span class="si">·</span>${["Arma","Arma","Peitoral","Amuleto"][k]}<i></i></div>`).join("");
 const early=S.q<3&&!S.rebirths;document.querySelectorAll("[data-spd]").forEach(b=>b.style.display=early?"none":"");$("ecoBtn").style.display=early?"none":"";
 const atBoss=S.stage>=9&&!boss;$("bossBtn").hidden=!atBoss;$("bossTB").hidden=!atBoss;
 $("farmBtn").hidden=!S.bossWon[S.reg];$("farmBtn").textContent=S.bossFarm?"Sala dos chefes: ligada":"Sala dos chefes";$("farmBtn").classList.toggle("on",!!S.bossFarm);
 document.querySelectorAll("[data-spd]").forEach(b=>b.classList.toggle("on",+b.dataset.spd===S.spd));$("spd3").textContent=S.passe?"3x":"3x 🔒";
 $("towerBtn").textContent=`Torre de Ascensão · andar ${S.tower+1}`;
 const sI=setInfo();
 $("stats").hh=[["Poder",fmt(P)],["Crítico",st.crit+"%"],["Esquiva",st.dodge+"%"],["Velocidade","+"+st.spdP+"%"],["Recarga","−"+st.cdr+"%"],["Roubo de vida",st.ls+"%"],["Conjunto",sI.p?`${sI.n} peças · +${sI.p}%`:"nenhum"]].map(x=>`<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join("");
 $("hlv").hh=`Herói nível ${S.hlv}${S.free?` · <b style="color:var(--ember2)">${S.free} pontos para distribuir</b>`:""} · cada nível dá 3 pontos de atributo<div class="meter"><i style="width:${S.hxp/hxpNeed()*100}%"></i></div>`;drawBars();relightArena();formation();rigUp();ambInit();dioInit();for(const k in ANIMDEF)if(/_atk$/.test(k))animImg(k.slice(0,-4),"atk")}
let tab="forja",mv="batalha";
const isMob=()=>window.innerWidth<=860;
function setMv(){document.body.classList.toggle("mv-batalha",mv==="batalha");document.body.classList.toggle("mv-oficina",mv!=="batalha");document.querySelectorAll("[data-nav]").forEach(b=>b.classList.toggle("on",mv==="batalha"?b.dataset.nav==="batalha":(b.dataset.nav===tab||(b.dataset.nav==="mais"&&["pets","ferreiro","legado","loja","mais"].includes(tab)))))}
function goNav(n){if(n==="batalha")mv="batalha";else{mv="oficina";tab=n}setMv();renderTab();window.scrollTo(0,0)}
function chances(lv,m,leg){const t=Math.min(1,(lv-1)/19*.6+((S.anv||1)-1)/9*.4);let c=BASE.map((b,i)=>b+(MAXC[i]-b)*t);if(!leg)c[5]=0;
 let add=0;for(let i=2;i<6;i++){const n=c[i]*m;add+=n-c[i];c[i]=n}c[0]=Math.max(0,c[0]-add);const sum=c.reduce((a,b)=>a+b,0);return c.map(x=>x/sum*100)}
const cost=(r,t)=>{const m={};for(const k in r.mat)m[k]=MT[k].t?r.mat[k]*2:r.mat[k]*spA(t);return{m,crystal:r.c||0,gold:Math.round(r.g*eco(t)*(1+(t-1)*.3))}};
const firstFree=r=>!S.forged&&!S.rebirths&&r.id===CLSW[S.cls];
const canPay=(r,t)=>{if((S.freeForge&&!r.leg)||firstFree(r))return true;const c=cost(r,t);for(const k in c.m)if(mat(k,t)<c.m[k])return false;return S.crystal>=c.crystal&&S.gold>=c.gold};
const costTxt=(r,t)=>{const c=cost(r,t);return Object.entries(c.m).map(([k,v])=>`<span class="${mat(k,t)>=v?"":"no"}">${MT[k].ic} ${mat(k,t)}/${v}</span>`).join(" · ")+(c.crystal?` · <span class="${S.crystal>=c.crystal?"":"no"}">🔷 ${c.crystal}</span>`:"")+` · <span class="${S.gold>=c.gold?"":"no"}">🪙 ${fmt(c.gold)}</span>`};
const pw=t=>(1+.1*(S.lv-1))*Math.pow(TM,t-1);
const iStat=(k,v,t,rar,foc)=>{if(k==="crit")return Math.round(v*(1+rar*.25)+(t-1)*.5+(S.rebirths||0));const F=FOCUS[foc||"eq"];const fm=k==="atk"?F.a:F.d2;return Math.max(1,Math.round(v*pw(t)*MULT[rar]*fm*rbF(S.rebirths)))};
const primMat=it=>Object.keys(RB[it.rid].mat).find(k=>MT[k].t);
const upCost=it=>{const u=it.up||0;return{gold:Math.round(25*eco(it.t)*Math.pow(u+1,1.5)*(1+it.r*.3)),m:primMat(it),n:2+u,crystal:(u+1)%5===0?1:0}};
const canUp=it=>{if((it.up||0)>=MAXUP[it.r])return false;const c=upCost(it);return S.gold>=c.gold&&mat(c.m,it.t)>=c.n&&S.crystal>=c.crystal};
const skTxt=rid=>(RB[rid].sk||[]).map(id=>`${skIc(id)} ${SK[id].n}`).join(", ");
function renderTab(){const rb=S.rebirths>0,unl={mais:true,joalheiro:S.forged>0||rb,equip:S.forged>0||rb,heroi:S.forged>0||rb,missoes:S.forged>0||rb,ferreiro:S.forged>=3||rb,pets:!!S.bossWon[1]||rb,loja:!!S.bossWon[1]||rb,legado:!!S.bossWon[3]||rb,forja:true};
 document.querySelectorAll("[data-tab]").forEach(b=>b.hidden=!unl[b.dataset.tab]);document.querySelectorAll("[data-nav]").forEach(b=>{if(b.dataset.nav!=="batalha")b.hidden=!unl[b.dataset.nav]});if(!unl[tab])tab="forja";
 if(tab==="mais"&&!isMob())tab="forja";
 document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));const B=$("tabBody");const t=Math.min(S.ftier,S.maxReg);const a=attrs();
 if(tab==="mais"){const it=[["joalheiro","💎","Joalheiro",unl.joalheiro],["pets","🐾","Pets",unl.pets],["ferreiro","🔨","Ferreiro",unl.ferreiro],["legado","🔥","Legado",unl.legado],["loja","🛒","Loja",unl.loja]];
  B.innerHTML=`<h3 class="px" style="margin:0 0 10px">Mais</h3><div class="maisgrid">${it.map(([k,ic,n,ok])=>`<button data-nav="${k}" ${ok?"":"disabled"}><span>${ic}</span>${n}${ok?"":"<small style='font-size:11px;color:var(--mute)'>bloqueado</small>"}</button>`).join("")}<button data-mtower="1" ${S.bossWon[1]||S.rebirths?"":"disabled"}><span>🗼</span>Torre · andar ${S.tower+1}</button><button data-nav="batalha"><span>⚔️</span>Voltar à batalha</button></div>
  <p style="font-size:12px;color:var(--mute);margin-top:14px">Protótipo de teste: valores e arte provisórios. O progresso fica salvo neste aparelho. </p><div class="tools" style="margin-top:10px"><b>🧪 Simular tempo (só no teste)</b><div class="ctrl"><button data-tool="offBtn">⏩ Simular 2 h fora</button><button data-tool="h8Btn">⏩ Avançar 8 h</button><button data-tool="dayBtn">📅 Simular o próximo dia</button></div></div>`;setMv();return}
 if(tab==="forja"){const c=chances(S.lv,1+.08*tl("maos"),false);const lo=Math.max(1,S.maxReg-3),P0=powerOf(A.st);
  const fakeOf=(r,tt)=>{const f={id:-1,rid:r.id,slot:r.slot,t:tt,r:0,st:{},aff:[],up:0};for(const k in r.st)f.st[k]=iStat(k,r.st[k],tt,0,S.focus);return f};
  const okReq=(r,tt)=>{const q=reqOf(r.id,tt,0),aa=attrs(S.eq[r.slot]);return Object.keys(q).every(k=>aa[k]>=q[k])};
  const rows=RECIPES.filter(r=>(!r.leg||S.legRec)&&r.cat===S.fcat).map(r=>({r,ok:okReq(r,t),dP:powerWith(fakeOf(r,t))-P0}));
  const list=S.showAll?rows:rows.filter(x=>x.ok);const hidden=rows.length-list.length;
  const rec=recommend();
  const sec=(k,title,body)=>`<details data-k="${k}" ${S.open&&S.open[k]?"open":""} style="background:var(--panel2);border-radius:12px;padding:8px 10px;margin-top:8px"><summary style="cursor:pointer;min-height:32px;font-weight:600">${title}</summary><div style="margin-top:8px">${body}</div></details>`;
  const miss=(r,tt)=>{const cc=cost(r,tt),m=[];for(const k in cc.m)if(mat(k,tt)<cc.m[k])m.push(`${MT[k].ic} ${cc.m[k]-mat(k,tt)}`);if(S.gold<cc.gold)m.push(`🪙 ${fmt(cc.gold-S.gold)}`);if(S.crystal<cc.crystal)m.push(`🔷 ${cc.crystal-S.crystal}`);return m.join(" · ")};
  B.innerHTML=`${orderCard()}${rec?`<div class="rec" style="grid-template-columns:44px minmax(0,1fr) auto;border:2px solid var(--ember);margin-bottom:10px"><div class="ic" aria-hidden="true">${rec.r.ic}</div><div><b>Recomendado: ${rec.r.n} de ${esc(lf(REG[rec.t-1].tn))}</b><small><span class="yes">+${fmt(rec.d)} de poder</span> mesmo se sair Comum${rec.r.sk?" · "+skTxt(rec.r.id):""}</small><small>${canPay(rec.r,rec.t)?"Você tem tudo.":"Falta: "+miss(rec.r,rec.t)}</small></div><div style="display:flex;flex-direction:column;gap:4px"><button class="hot pulse" data-forgeT="${rec.r.id}:${rec.t}" ${canPay(rec.r,rec.t)?"":"disabled"}>Forjar</button>${S.forged>=3?`<button data-fmany="${rec.r.id}:5:${rec.t}" ${canPay(rec.r,rec.t)?"":"disabled"} style="min-height:32px;font-size:12px">×5 rápido</button>`:""}</div></div>`:`<p style="font-size:13px;color:var(--mute);margin:0 0 8px">Nenhuma peça nova melhora o herói agora. Aprimore os itens equipados ou avance de região.</p>`}
  ${S.freeForge?`<p style="font-size:13px;margin:0 0 8px" class="yes">🎬 Sua próxima forja é grátis.</p>`:""}
  <div class="regs" style="align-items:center;margin-bottom:4px"><span style="font-size:13px;color:var(--mute)">Material:</span>${REG.slice(lo-1,S.maxReg).map((r,k)=>{const n=lo+k;return `<button data-ft="${n}" class="${t===n?"on":""}">${esc(r.tn)}</button>`}).join("")}</div>
  <div class="cats">${[["arma","Armas"],["arm","Armaduras"],["ace","Acessórios"]].map(([k,n])=>`<button data-fcat="${k}" class="${S.fcat===k?"on":""}">${n}</button>`).join("")}</div>
  <div class="recipes">${list.map(({r,ok,dP})=>{const q=reqOf(r.id,t,0);const mine=r.id===CLSW[S.cls];
   return `<div class="rec" style="${ok?"":"opacity:.6"}"><div class="ic" aria-hidden="true">${r.ic}</div><div><b>${r.n}</b>${mine?' <span class="tag">sua classe</span>':""}<small>${dP>0?`<span class="yes">+${fmt(dP)} de poder</span>`:`<span style="color:var(--mute)">não melhora o atual</span>`}${r.sk?" · "+skTxt(r.id):""}${ok?"":" · "+reqTxt(q,a)}</small><small>${firstFree(r)?"<span class='yes'>Grátis: o Tetsu paga a primeira arma</span>":costTxt(r,t)}</small></div><div style="display:flex;flex-direction:column;gap:4px"><button class="hot${!S.forged&&mine?" pulse":""}" data-forge="${r.id}" ${canPay(r,t)?"":"disabled"}>Forjar</button>${S.forged>=3?`<button data-fmany="${r.id}:5" ${canPay(r,t)?"":"disabled"} title="Forja até 5 de uma vez usando a média das suas marteladas" style="min-height:32px;font-size:12px">×5 rápido</button>`:""}</div></div>`}).join("")||`<p style="font-size:13px;color:var(--mute)">Nenhuma receita desta categoria serve no seu herói agora.</p>`}</div>
  ${hidden||S.showAll?`<button id="showAll" style="margin-top:8px;font-size:13px;min-height:34px">${S.showAll?"Mostrar só o que meu herói usa":`Mostrar mais ${hidden} receita${hidden>1?"s":""} de outras classes`}</button>`:""}
  ${S.legRec||S.fcat!=="ace"?"":`<p style="font-size:13px;color:var(--mute)">Receita lendária bloqueada: junte 10 fragmentos (elites, chefes e torre).</p>`}
  ${sec("mat",`🧺 Materiais e troca${oldMats().length?" · a Mei quer comprar":""}`,`<p class="matline" style="margin:0">De ${lf(REG[t-1].tn)}: ${BASEM.map(m=>`${MT[m].ic} ${mat(m,t)} <button data-conv="${m}" style="min-height:28px;padding:0 8px;font-size:12px" title="Troca 3 do material que mais sobra por 1 de ${MT[m].n}">+1</button>`).join(" ")}<br><span style="font-size:12px">O botão +1 troca 3 do material que mais sobra por 1 do que você precisa.</span><br>Gemas: ${SPEC.map(m=>`${MT[m].ic} ${gemTot(m)}`).join(" · ")} <button data-nav="joalheiro" style="min-height:28px;padding:0 8px;font-size:12px">Joalheiro</button></p>
   ${(()=>{const o=oldMats();if(!o.length)return"";const tot=o.reduce((x,y)=>x+y[2],0);return `<div style="margin-top:8px"><b>🧺 Mercadora Mei</b><p style="font-size:13px;color:var(--mute);margin:2px 0 6px">“Material velho encalhado? Eu compro!” Você tem ${fmt(tot)} de regiões antigas.</p><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="hot" id="tradeOld">Trocar 5 por 1 de ${esc(lf(REG[S.maxReg-1].tn))}</button><button id="sellOld">Vender por 🪙 ${fmt(oldGold())}</button></div></div>`})()}`)}
  ${sec("foco",`⚙️ Foco da forja: ${FOCUS[S.focus].n}`,`<div class="regs">${Object.entries(FOCUS).map(([k,f])=>`<button data-focus="${k}" class="${S.focus===k?"on":""}">${f.n}</button>`).join("")}</div><p style="font-size:13px;color:var(--mute);margin:0">${FOCUS[S.focus].d}. Vale para as próximas peças. Peças do mesmo material formam conjunto: 2/4/6/8 peças dão +10/25/45/75%.</p>`)}
  ${sec("ajuda",`🎬 Ajudas do dia${S.freeForge||buffLeft()?" · ativa":""}`,(()=>{const ad=adDay();return `<p style="font-size:13px;color:var(--mute);margin:0 0 6px">Anúncios opcionais. ${buffLeft()?`<span class='yes'>Bênção ativa por mais ${buffLeft()} min.</span>`:""}</p><div style="display:flex;gap:6px;flex-wrap:wrap"><button id="adForge" ${S.freeForge||ad.forge>=5?"disabled":""}>🎬 Forja grátis (${5-ad.forge}/5)</button><button id="adBuff" ${buffLeft()||ad.buff>=4?"disabled":""}>🎬 Bênção do Tetsu: +25% por ${BUFF_MIN} min (${4-ad.buff}/4)</button></div>`})())}
  ${sec("sorte",`🎲 Chances e garantias · Raro ${S.pR}/10 · Épico ${S.pE}/40`,`<div class="chances" aria-label="Chances atuais">${c.map((x,i)=>x>0?`<div><span style="color:${RAR[i].c}">${RAR[i].n}</span><i style="width:${Math.max(2,x)}%;background:${RAR[i].c}"></i><span>${x.toFixed(1)}%</span></div>`:"").join("")}</div><p style="font-size:13px;color:var(--mute)">A cada 10 forjas sem Raro, a próxima é Raro garantido; a cada 40 sem Épico, Épico garantido.</p><label style="display:flex;gap:8px;align-items:center;font-size:14px"><input type="checkbox" id="skip" ${S.skip?"checked":""} style="width:20px;height:20px;accent-color:var(--ember)"> Forja rápida: pular a cena e usar a média das suas marteladas (${avgTxt()})${S.forged<3?` · o botão "×5 rápido" aparece depois de ${3-S.forged} forja${3-S.forged>1?"s":""}`:""}</label>`)}`}
 else if(tab==="equip"){const eqIds=Object.values(S.eq);const loose=S.inv.filter(i=>!eqIds.includes(i.id)).sort((x,y)=>score(y)-score(x));const salvN=loose.filter(i=>!(S.keepEpic&&i.r>=3)).length;const sI=setInfo();
  const upTxt=it=>{if((it.up||0)>=MAXUP[it.r])return"<span class='tag'>máximo</span>";const c=upCost(it);return `<button class="hot" data-up="${it.id}" ${canUp(it)?"":"disabled"} title="Aprimorar: +10%">+${(it.up||0)+1} · 🪙 ${fmt(c.gold)} · ${MT[c.m].ic} ${c.n}${c.crystal?" · 💎 1":""}</button>`};
  const P0=powerOf(A.st);const row=(it,on)=>{const contrib=on?P0-powerWithout(it.slot):powerWith(it)-powerWithout(it.slot);const diff=on?0:powerWith(it)-P0;const ok=on||canEquip(it);
   return `<div class="item" style="border-color:${RAR[it.r].c}"><div><b style="color:${RAR[it.r].c}">${esc(it.n)}${it.up?" +"+it.up:""}</b> ${!on&&diff>0?`<span class="up">▲ +${fmt(diff)} de poder</span>`:""}<p>Vale ${fmt(contrib)} de poder${RB[it.rid].sk?" · "+skTxt(it.rid):""}${it.aff.length?" · "+it.aff.map(x=>"+"+x.v+x.l).join(", "):""}<br>${reqTxt(reqOf(it.rid,it.t,it.r),a)} · aprimoramento ${it.up||0}/${MAXUP[it.r]}</p></div><div class="acts" style="flex-wrap:wrap;justify-content:flex-end">${on?upTxt(it):`<button data-eq="${it.id}" ${ok?"":"disabled"}>${ok?"Equipar":"Falta atributo"}</button><button data-salv="${it.id}">Fundir</button>`}</div></div>`};
  B.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><h3 class="px" style="margin:0">Equipados</h3><div style="display:flex;gap:6px"><button data-nav="joalheiro">💎 Joalheiro</button><button id="autoEq">Equipar os melhores</button></div></div>
  <p style="font-size:13px;color:var(--mute);margin:6px 0 8px">Conjunto ativo: ${sI.p?`${sI.n} peças de ${esc(lf(REG[sI.t-1].tn))}, +${sI.p}%`:"nenhum (equipe 2 ou mais peças do mesmo material)"}.</p>
  <div class="slots">${SLOTS.map(([k,n])=>{const it=byId(S.eq[k]);return `<div class="slot" style="border-color:${it?RAR[it.r].c:"transparent"}"><b>${n}</b>${it?esc(it.n)+(it.up?" +"+it.up:""):"<span style='color:var(--mute)'>vazio</span>"}</div>`}).join("")}</div>
  <div class="inv" style="max-height:none">${eqIds.map(id=>byId(id)).filter(Boolean).map(it=>row(it,true)).join("")}</div>
  <h3 class="px" style="margin:14px 0 8px">Skins</h3><div class="regs">${SKINS.map(k=>{const own=S.skins.includes(k.id);return `<button data-skin="${k.id}" class="${S.skin===k.id?"on":""}"><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:${k.c||CLS[S.cls].c};margin-right:6px"></span>${k.n}${own?"":" · "+k.p}</button>`}).join("")}</div>${(()=>{const w=CLSW[S.cls],L=WSK[w];if(!L)return "";const cur=(S.wskin&&S.wskin[S.cls])||"base";return `<h3 class="px" style="margin:14px 0 8px">Aparência da arma</h3><div class="wsk">${L.map(x=>{const ok=x.ok();return `<button data-wsk="${x.id}" class="${cur===x.id?"on":""}" ${ok?"":"disabled"} title="${esc(x.d)}"><img src="assets/wsk_${w}_${x.id}.webp?v=${AV}" alt=""><b>${esc(x.n)}</b><small>${ok?(x.r||"Comum"):"🔒 "+esc(x.how)}</small></button>`}).join("")}</div>`})()}
  <h3 class="px" style="margin:14px 0 8px">Não equipados (${loose.length})</h3>
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px"><button class="hot" id="salvAll" ${salvN?"":"disabled"}>Fundir ${salvN} ite${salvN===1?"m":"ns"}</button><label style="display:flex;gap:6px;align-items:center;font-size:14px"><input type="checkbox" id="keepEpic" ${S.keepEpic?"checked":""} style="width:20px;height:20px;accent-color:var(--ember)"> Manter Épico ou melhor</label></div>
  <div class="inv">${loose.length?loose.map(it=>row(it,false)).join(""):"<p style='color:var(--mute)'>Nenhum item sobrando.</p>"}</div>`}
 else if(tab==="heroi"){const c=CLS[S.cls],st=A.st;
  B.innerHTML=`<h3 class="px" style="margin:0">${c.n} · nível ${S.hlv}</h3><p style="font-size:14px;color:var(--mute);margin:4px 0 10px">Passiva: ${c.pas}.</p>
  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><span>Pontos livres: <b class="bigP">${S.free}</b></span><span style="font-size:13px;color:var(--mute)">3 pontos por nível · você escolhe onde pôr</span></div><p style="font-size:13px;color:var(--mute);margin:6px 0 0">Qualquer classe usa qualquer arma ou armadura, desde que tenha os atributos que ela pede. A passiva da classe continua a mesma.</p>
  <div class="recipes" style="margin-top:10px">${Object.keys(ATN).map(k=>`<div class="attr"><div><b>${ATN[k]}</b><small>${ATD[k]}</small></div><b class="v">${st.a[k]}</b><span class="ptb"><button class="hot" data-pt="${k}" ${S.free?"":"disabled"} aria-label="Adicionar 1 ponto em ${ATN[k]}">+1</button><button data-pt5="${k}" ${S.free>=5?"":"disabled"} aria-label="Adicionar 5 pontos em ${ATN[k]}">+5</button></span></div>`).join("")}</div>
  <button id="respec" style="margin-top:10px">Redistribuir todos os pontos</button> <span style="font-size:12px;color:var(--mute)">(grátis no protótipo)</span>
  <h3 class="px" style="margin:16px 0 8px">Habilidades equipadas</h3><div class="recipes">${skillsEq().map((id,k)=>`<div class="rec" style="grid-template-columns:44px minmax(0,1fr)"><div class="ic" aria-hidden="true">${id?skIc(id):"·"}</div><div><b>${id?SK[id].n:"Vazio"}</b><small>${id?`${SK[id].d} · recarga ${cdOf(id,st)} turnos`:`Equipe ${["uma arma","uma arma","uma armadura de peito","um amuleto"][k]} que dê habilidade`}</small></div></div>`).join("")}</div>`}
 else if(tab==="missoes"){ensureDaily();const L=S.daily.list,all=L.every(m=>m.claimed),q=curQ(),done=q.ck();
  B.innerHTML=`<h3 class="px" style="margin:0 0 8px">Missão do Mestre Tetsu ${S.q<QS.length?`· ${S.q+1} de ${QS.length}`:"· infinitas"}</h3>
  <div class="rec" style="grid-template-columns:44px minmax(0,1fr) auto"><div aria-hidden="true">${por("tetsu","!")}</div><div><b>${esc(q.t)}</b><small>Recompensa: ${rwTxt(q.rw)}</small></div>${done?`<button class="hot" id="qClaim">Coletar</button>`:"<span class='tag'>em andamento</span>"}</div>
  <div class="rec" style="grid-template-columns:44px minmax(0,1fr) auto;margin-top:8px"><div class="ic" aria-hidden="true">📅</div><div><b>Entrada diária · dia ${S.login.streak||1} de 7</b><small>${S.login.pending?"Recompensa de hoje disponível":"Coletada hoje · amanhã: "+LOGIN[(S.login.streak||1)%7].t}</small></div><button ${S.login.pending?'class="hot"':""} id="loginView">${S.login.pending?"Coletar":"Ver"}</button></div>
  <h3 class="px" style="margin:16px 0 8px">Aliados</h3><div class="recipes">${Object.keys(ALLY).map(id=>{const a=ALLY[id],lv=alv(id);if(!lv)return `<div class="rec" style="grid-template-columns:44px minmax(0,1fr);opacity:.6"><div class="ic">❔</div><div><b>???</b><small>${S.rescued[id]?`Resgatado! Se recuperando na vila: ${allyWhen(id)}.`:`Preso pelo chefe da região ${a.reg}. Vença o chefe para resgatar.`}</small></div></div>`;const q=a.q[lv-1],pr=q?allyProg(id):null;
   return `<div class="rec" style="grid-template-columns:44px minmax(0,1fr) auto"><div aria-hidden="true">${por(id)}</div><div><b>${a.n}</b> · ${a.t} · amizade ${lv}/5<small>${a.d(lv)}</small>${q?`<small>Pedido: ${q.t} · ${pr[0]}/${pr[1]}</small><small style="font-style:italic">“${esc(q.line)}”</small>`:`<small>Amizade máxima.</small>`}</div>${q?`<button class="hot" data-ally="${id}" ${pr[0]>=pr[1]?"":"disabled"}>${q.ty==="give"?"Entregar":"Concluir"}</button>`:""}</div>`}).join("")}</div>
  <h3 class="px" style="margin:16px 0 8px">Missões de hoje</h3><div class="recipes">${L.map((m,i)=>`<div class="rec" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${m.t}</b><small>${m.prog}/${m.n} · recompensa: 🪙 ${fmt(misGold())} e 🔷 2</small><div class="meter"><i style="width:${m.prog/m.n*100}%"></i></div></div>${m.claimed?"<span class='tag'>coletada</span>":`<button class="hot" data-mclaim="${i}" ${m.prog>=m.n?"":"disabled"}>Coletar</button>`}</div>`).join("")}</div>
  <div class="rec" style="margin-top:8px;grid-template-columns:minmax(0,1fr) auto"><div><b>Bônus: complete as 3</b><small>📜 1 fragmento, ✨ 1 essência e materiais</small></div>${S.daily.bonus?"<span class='tag'>coletado</span>":`<button class="hot" id="bonusClaim" ${all?"":"disabled"}>Coletar</button>`}</div>
  <p style="font-size:13px;color:var(--mute)">Novas missões diárias amanhã. Sequência de entrada: dia ${S.login.streak||1} de 7.</p>`}
 else if(tab==="legado"){const g=eaGain();
  B.innerHTML=`<h3 class="px" style="margin:0">Legado · ${S.rebirths} renascimento${S.rebirths===1?"":"s"}</h3><p style="font-size:14px;color:var(--mute)">Ao renascer, o herói recomeça da região 1, mas o ferreiro guarda o que aprendeu. A Essência Ancestral compra talentos que multiplicam o seu poder. Quanto mais fundo você for antes, muito mais Essência ganha.</p>
  <div class="pity"><div>Essência Ancestral<b>🔥 ${fmt(S.ea)}</b></div><div>Renascer agora rende<b>+${fmt(g)}</b></div></div>
  <p style="font-size:13px;color:var(--mute)">${S.ea&&g<S.ea*.5?"Dica: vale renascer quando o ganho for pelo menos metade do que você já tem.":"Recorde de profundidade: região "+(S.best||S.maxReg)+"."}</p>
  <button class="hot" id="rbBtn" ${S.bossWon[3]?"":"disabled"}>Renascer</button>${S.bossWon[3]?"":`<p style="font-size:13px;color:var(--mute)">Vença o chefe da região 3 para poder renascer.</p>`}
  <h3 class="px" style="margin:16px 0 8px">Talentos</h3><div class="recipes">${TAL.map(x=>{const lv=tl(x.id),c=talCost(x.id);return `<div class="rec" style="grid-template-columns:minmax(0,1fr) auto"><div><b>${x.n}</b> · nível ${lv}<small>${x.d}</small></div><button class="hot" data-tal="${x.id}" ${S.ea>=c?"":"disabled"}>Subir 🔥 ${fmt(c)}</button></div>`}).join("")}</div>`}
 else if(tab==="pets"){B.innerHTML=`<p style="font-size:14px;color:var(--mute);margin-top:0">Pets trabalham fora da luta: mande-os em expedição e volte para buscar. A de 8 h rende mais que 8 de 1 h.${S.brasa?` · 🔥 ${S.brasa} brasa${S.brasa>1?"s":""} esperando a próxima forja`:""}</p><div class="recipes">${PETS.map(p=>{const lv=S.pets[p.id]||0,c=lv?petCost(p,lv):p.cost,e=S.pexp[p.id];
   const act=!lv?"":e?(now()>=e.end?`<button class="hot pulse" data-pget="${p.id}">Coletar</button>`:`<span class="tag">volta em ${hms(e.end-now())}</span>`):EXPH.map(h=>`<button data-pexp="${p.id}:${h}" title="${yTxt(petYield(p.id,h))}">${h} h</button>`).join("");
   return `<div class="rec"><div class="ic" aria-hidden="true"><img class="pic-ic" src="${ART("pet_"+p.id)}" alt=""></div><div><b>${p.n}</b> ${lv?"· nível "+lv:""}<small>${p.d}.${lv&&!e?" Em 8 h: "+yTxt(petYield(p.id,8)):""}</small></div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${act}${lv<10?`<button class="hot" data-pbuy="${p.id}" ${S.gold>=c?"":"disabled"}>${lv?"Melhorar":"Adotar"} 🪙 ${fmt(c)}</button>`:"<span class='tag'>máximo</span>"}</div></div>`}).join("")}</div>`}
 else if(tab==="joalheiro"){const owned=[];SPEC.forEach(c=>{Object.keys(S.mats).filter(k=>k.startsWith(c+":")&&S.mats[k]>0).sort().forEach(k=>owned.push([c,+k.split(":")[1],S.mats[k]]))});
  const fuseCost=L=>Math.round(40*eco(L*3));
  B.innerHTML=`<h3 class="px" style="margin:0">💎 Joalheiro</h3><p style="font-size:13px;color:var(--mute);margin:4px 0 10px">Itens Raros têm 1 encaixe, Épicos 2, Lendários 3. As gemas ficam no espaço do equipamento: trocar de item não perde nada.</p>
  <h3 class="px" style="margin:8px 0">Encaixes</h3><div class="recipes">${SLOTS.map(([sl,n])=>{const it=byId(S.eq[sl]);if(!it)return"";const ns=SOCK[it.r],sk=sockOf(sl);if(!ns&&!sk.some(Boolean))return `<div class="rec" style="grid-template-columns:minmax(0,1fr)"><div><b>${n}</b> · ${esc(it.n)}<small>sem encaixe (Raro ou melhor tem)</small></div></div>`;
   const cells=[];for(let i=0;i<Math.max(ns,sk.length);i++){const k=sk[i];const inact=i>=ns;
    cells.push(k?`<span style="display:inline-flex;gap:6px;align-items:center;margin:3px 6px 3px 0">${MT[k.split(":")[0]].ic} ${MT[k.split(":")[0]].n} ${k.split(":")[1]} <small style="color:var(--mute)">+${gemVal(k.split(":")[0],+k.split(":")[1])}${GEMS[k.split(":")[0]][2]}${inact?" · inativa":""}</small><button data-unsock="${sl}:${i}" style="min-height:30px;padding:0 8px;font-size:12px">Tirar</button></span>`
     :(inact?"":`<select data-sock="${sl}:${i}" style="margin:3px 6px 3px 0"><option value="">◇ Encaixar…</option>${owned.map(([c,L,q])=>`<option value="${c}:${L}">${MT[c].n} ${L} (+${gemVal(c,L)}${GEMS[c][2]}) ×${q}</option>`).join("")}</select>`))}
   return `<div class="rec" style="grid-template-columns:minmax(0,1fr)"><div><b>${n}</b> · ${esc(it.n)}<div>${cells.join("")}</div></div></div>`}).join("")}</div>
  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:14px 0 8px"><h3 class="px" style="margin:0">Suas gemas</h3>${owned.some(([c,L,q])=>q>=3)?`<button class="hot" id="fuseAll" title="Funde tudo o que der, subindo os níveis em cadeia">Fundir tudo</button>`:""}</div>${owned.length?`<div class="recipes">${owned.map(([c,L,q])=>`<div class="rec" style="grid-template-columns:44px minmax(0,1fr) auto"><div class="ic">${MT[c].ic}</div><div><b>${MT[c].n} ${L}</b> ×${q}<small>+${gemVal(c,L)}${GEMS[c][2]} cada · fundida vira +${gemVal(c,L+1)}${GEMS[c][2]}</small></div>${(()=>{const mx=Math.min(Math.floor(q/3),Math.floor(S.gold/fuseCost(L)));return `<span class="fz"><button class="hot" data-fuse="${c}:${L}:1" ${mx>=1?"":"disabled"}>Fundir 3 → 1 · 🪙 ${fmt(fuseCost(L))}</button>${mx>=5?`<button data-fuse="${c}:${L}:5">×5 · 🪙 ${fmt(fuseCost(L)*5)}</button>`:""}${mx>=2?`<button data-fuse="${c}:${L}:${mx}">Máx ×${mx} · 🪙 ${fmt(fuseCost(L)*mx)}</button>`:""}</span>`})()}</div>`).join("")}</div>`:`<p style="font-size:13px;color:var(--mute)">Nenhuma gema ainda. Elas caem dos inimigos elite, dos chefes, da Torre e das expedições do Corvo.</p>`}`;setMv();return}
 else if(tab==="ferreiro"){const need=xpNeed();const c=chances(S.lv,1+.08*tl("maos"),false);
  B.innerHTML=`<h3 class="px" style="margin:0">${S.lv<5?"Aprendiz":S.lv<10?"Artesão":S.lv<16?"Mestre":"Lenda"} · nível ${S.lv}</h3><div class="meter" style="height:10px"><i style="width:${S.xp/need*100}%"></i></div><p style="font-size:13px;color:var(--mute)">${fmt(S.xp)}/${fmt(need)} XP de ferreiro. Cada nível deixa os itens novos 10% mais fortes.</p>
  <p>Itens forjados: <b>${fmt(S.forged)}</b> · Aprimoramentos: <b>${fmt(S.ups||0)}</b> · Chance de Raro ou melhor: <b>${(c[2]+c[3]+c[4]).toFixed(1)}%</b></p>
  <div class="rec" style="margin:10px 0"><div class="ic" aria-hidden="true">⚒️</div><div><b>Bigorna nível ${S.anv}/10</b><small>Melhora as chances de raridade alta. ${S.anv<10?"Próximo nível: 🪙 "+fmt(anvCost()):"Nível máximo"}</small></div><button class="hot" id="anvUp" ${S.anv<10&&S.gold>=anvCost()?"":"disabled"}>Melhorar</button></div>
  <p style="font-size:14px;color:var(--mute)">Martelada perfeita: chances de Raro para cima ×1,25 (3 perfeitas), ×1,15 (2) ou ×1,05 (1). A raridade também define o limite de aprimoramento: Comum até +5, Mítico até +15.</p><button id="reset">Recomeçar o protótipo</button>`}
 else{B.innerHTML=`<p style="font-size:14px;color:var(--mute)">Loja simulada: nada é cobrado.</p><div class="shop">
  <label><input type="checkbox" data-buy="passe" ${S.passe?"checked":""}><span><b>Passe — R$ 19,99</b><br>Velocidade 3x, 12 h de progresso offline em vez de 8.</span></label>
  <label><input type="checkbox" data-buy="martelo" ${S.martelo?"checked":""}><span><b>Martelo dourado</b><br>Forja mais rápida e mais bonita. Não muda a qualidade nem as chances.</span></label>
  <label><input type="checkbox" data-buy="noAds" ${S.noAds?"checked":""}><span><b>Remover anúncios — R$ 23,99</b><br>Os anúncios somem e as recompensas dos anúncios viram instantâneas. Nada de anúncio forçado: no Tanren todo anúncio é opcional.</span></label></div>`}}

/* ===== diárias, entrada, objetivo, renascimento ===== */
const dkey=off=>{const d=new Date(now()+((S.dayOff||0)+off)*864e5);return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
function ensureDaily(){const td=dkey(0);
 if(!S.daily||S.daily.date!==td){const pool=MIS.filter(m=>(m.id!=="tower"&&m.id!=="boss")||S.bossWon[1]||S.rebirths).slice(),pick=[];while(pick.length<3&&pool.length)pick.push(pool.splice(ri(0,pool.length-1),1)[0]);S.daily={date:td,list:pick.map(m=>({id:m.id,t:m.t,n:m.n,prog:0,claimed:false})),bonus:false}}
 if(S.login.last!==td){S.login.streak=S.login.last===dkey(-1)?(S.login.streak%7)+1:1;S.login.last=td;S.login.pending=true}}
function mis(id,n){if(!S.daily)return;S.daily.list.forEach(m=>{if(m.id===id&&!m.claimed)m.prog=Math.min(m.n,m.prog+n)})}
const misGold=()=>Math.round(150*eco(S.maxReg));
const LOGIC=["🪙","🔷","🧺","🪙","🐦","💎","🔥"];
function lootSnap(){return{g:S.gold,c:S.crystal,f:S.frag,m:BASEM.reduce((a,m)=>a+mat(m,S.maxReg),0),e:SPEC.reduce((a,m)=>a+gemTot(m),0),p:JSON.stringify(S.pets),s:S.skins.length}}
function lootDiff(a,b){const o=[];if(b.g>a.g)o.push(`🪙 +${fmt(Math.round(b.g-a.g))} de ouro`);if(b.c>a.c)o.push(`🔷 +${b.c-a.c} cristais`);if(b.m>a.m)o.push(`🧺 +${b.m-a.m} materiais`);if(b.e>a.e)o.push(`💎 +${b.e-a.e} gemas`);if(b.f>a.f)o.push(`🧩 +${b.f-a.f} fragmentos`);if(b.p!==a.p)o.push("🐦 Corvo Brilhante");if(b.s>a.s)o.push("🔥 skin Brasa");return o}
function showLogin(view){if(!view&&(!S.login.pending||!S.cls||S.q<3||!$("modal").hidden))return;const d=S.login.streak,claim=!view&&S.login.pending;
 $("mbox").innerHTML=`<h3 class="px">Recompensa de entrada · dia ${d} de 7</h3><p style="color:var(--mute);margin:0">Entre todo dia para não perder a sequência. O dia 7 dá a skin Brasa.</p>
 <div class="days">${LOGIN.map((l,i)=>`<div class="${i+1<d||(!S.login.pending&&i+1===d)?"done":i+1===d?"now":""}"><span class="dn">Dia ${i+1}</span><span class="di">${LOGIC[i]}</span><span class="dt">${l.t}</span></div>`).join("")}</div>
 ${claim?`<button class="hot" id="loginClaim">Coletar: ${LOGIN[d-1].t}</button><p class="tapany">Toque em qualquer lugar para coletar</p>`:`<button id="closeM">Fechar</button><p class="tapany">${S.login.pending?"A recompensa de hoje está esperando: feche e toque em Coletar.":"Você já coletou a de hoje. Volte amanhã para o dia "+(d%7+1)+"."}</p>`}`;
 $("modal").hidden=false;if(!claim){$("closeM").onclick=closeModal;return}
 $("loginClaim").onclick=()=>{const a=lootSnap();LOGIN[d-1].f();S.login.pending=false;checkFrag();const got=lootDiff(a,lootSnap());log("Recompensa de entrada coletada: "+(got.join(", ")||LOGIN[d-1].t)+".");
  $("mbox").innerHTML=`<h3 class="px">Recebido!</h3><p style="margin:4px 0 2px">Dia ${d} de 7</p><div class="got">${(got.length?got:[LOGIN[d-1].t]).map(x=>`<div>${x}</div>`).join("")}</div><button class="hot" id="closeM">Continuar</button><p class="tapany">Você pode rever a sequência na aba Missões.</p>`;$("closeM").onclick=closeModal}}
const eaGain=()=>!S.bossWon[3]?0:Math.floor(5*Math.pow(1.5,S.maxReg-3)+S.hlv/3+S.tower/3);
const talCost=id=>2+2*tl(id);
function askRebirth(){const g=eaGain(),R=S.rebirths||0,pc=x=>Math.round(x*100)+"%";$("mbox").innerHTML=`<h3 class="px">Renascer?</h3><p>Você ganha <b>${fmt(g)} Essência Ancestral</b> para gastar em talentos permanentes.</p>
 <div class="rbx"><div class="rbc up"><b>Você mantém</b><ul><li><b>Todos os itens</b>, equipados e na mochila</li><li>Nível de ferreiro, bigorna, pets, talentos, receita lendária, gemas, recorde e compras</li></ul></div>
 <div class="rbc down"><b>Volta ao início</b><ul><li>Regiões (você recomeça na 1)</li><li>Nível e atributos do herói</li><li>Ouro, materiais comuns, cristais e a torre</li></ul></div></div>
 <div class="rbc chg"><b>O que muda no renascimento ${R+1}</b><ul><li>Inimigos e chefes: <b>+${pc(RBE*(R+1))}</b> de vida e ataque (hoje +${pc(RBE*R)})</li><li>Itens que você forjar daqui em diante: <b>+${pc(RBF*(R+1))}</b> nos atributos e uma estrela a mais (${"★".repeat(Math.min(5,R+1))})</li><li>Os itens que você já tem continuam iguais: no começo você atravessa tudo; mais fundo vai precisar forjar de novo.</li></ul></div>
 <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px"><button class="hot" id="rbYes">Renascer</button><button id="closeM">Agora não</button></div>`;$("modal").hidden=false;$("closeM").onclick=closeModal;$("rbYes").onclick=doRebirth}
function doRebirth(){const g=eaGain();S.ea+=g;S.rebirths++;const keep={};for(const k in S.mats)if(SPEC.includes(k.split(":")[0]))keep[k]=S.mats[k];
 Object.assign(S,{reg:1,maxReg:1,prog:{},stage:1,kills:0,gold:40,mats:Object.assign({"min:1":2,"cou:1":2,"mad:1":2},keep),crystal:0,hlv:1,hxp:0,al:{FOR:0,AGI:0,INT:0,VIT:0},free:0,bossWon:{},bossFarm:false,tower:0,ftier:1,pE:0,pL:0,pR:0,gq:null});
 if(tl("heranca")){S.hlv=1+3*tl("heranca");gainPts(3*(S.hlv-1))}
 boss=false;A=null;syncA();spawn();tab="legado";closeModal();log(`Renascimento ${S.rebirths}: +${fmt(g)} Essência Ancestral. Gaste em talentos e vá mais fundo que da última vez.`)}
function badges(){try{const q=curQ();const ally=Object.keys(S.allies||{}).some(id=>{const p=allyProg(id);return p[1]&&p[0]>=p[1]});const dl=S.daily&&S.daily.list.some(m=>m.prog>=m.n&&!m.claimed);
 const set=(id,on)=>{const e=$(id);if(e)e.classList.toggle("on",!!on)};set("bd_missoes",q.ck()||ally||dl);set("bd_heroi",S.free>0);const r=S.cls&&A?recommend():null;set("bd_forja",(r&&canPay(r.r,r.t))||S.freeForge||(S.order&&now()>=S.order.end));set("bd_mais",petsReady())}catch(e){}}
function renderGoal(){badges();let g,sub,act,claim=false;
 if(S.login.pending&&S.q>=3){g="Recompensa de entrada disponível";sub=`Dia ${S.login.streak} de 7`;act="login"}
 else{const q=curQ();claim=q.ck();g=q.t;sub=claim?"Concluída! Recompensa: "+rwTxt(q.rw):(typeof q.sub==="function"?q.sub():q.sub||"Recompensa: "+rwTxt(q.rw));act=claim?"claim":q.go||null;
  if(!claim&&S.free)sub+=` · você tem ${S.free} pontos de atributo`}
 const lbl={forja:"Forja",equip:"Equipar",heroi:"Herói",pets:"Pets",legado:"Legado",joalheiro:"Joalheiro",login:"Coletar",claim:"Coletar"};
 $("goal").hh=`<div><b>${claim?"✅":"🎯"} ${esc(g)}</b>${sub?`<small>${esc(sub)}</small>`:""}</div>${act?`<button class="hot${claim?" pulse":""}" data-goal="${act}">${lbl[act]||"Ir"}</button>`:""}`}
function goTab(n){tab=n;if(isMob()){mv="oficina";setMv();renderTab();window.scrollTo(0,0);return}renderTab();const el=document.querySelector('[aria-label="Oficina"]');if(el&&window.innerWidth<=860)el.scrollIntoView({behavior:"smooth",block:"start"})}
function renderAll(){ensureReg(Math.max(S.maxReg,S.reg)+1);if(S.cls)syncA();renderRes();renderStage();renderTab();setMv();save()}

/* ===== forja ===== */
function makeItem(r,t,rar,foc){const st={};for(const k in r.st)st[k]=iStat(k,r.st[k],t,rar,foc);
 const pool=AFF.slice(),aff=[];for(let i=0;i<NAFF[rar];i++){const x=pool.splice(ri(0,pool.length-1),1)[0];const v=ATN[x[0]]?Math.round(ri(x[2],x[3])*(1+.4*(t-1))*(1+rar*.15)):Math.round(ri(x[2],x[3])*(1+rar*.15));aff.push({k:x[0],l:x[1],v})}
 if(rar>=4)aff.push({k:"atkP",l:"% de dano (Fúria da forja)",v:15});
 return{id:S.uid++,rb:S.rebirths||0,n:`${r.n} de ${lf(REG[t-1].tn)}${S.rebirths?" "+"★".repeat(Math.min(5,S.rebirths)):""} · ${RAR[rar].n}`,rid:r.id,slot:r.slot,r:rar,t,st,aff,up:0}}
function roll(m,leg){const c=chances(S.lv,m,leg);let x=Math.random()*100,r=0;for(;r<5;r++){if(x<c[r])break;x-=c[r]}if(r===5&&!c[5])r=0;
 if(S.pL>=299&&r<4)r=4;else if(S.pE>=39&&r<3)r=3;else if(S.pR>=9&&r<2)r=2;S.pR=r>=2?0:S.pR+1;S.pE=r>=3?0:S.pE+1;S.pL=r>=4?0:S.pL+1;return r}
function conv(to,t){const from=BASEM.filter(m=>m!==to).sort((a,b)=>mat(b,t)-mat(a,t))[0];if(mat(from,t)<3)return false;addMat(from,t,-3);addMat(to,t,1);return from}
const avail=m=>REG.slice(0,S.maxReg).some(R=>R.sp.includes(m))||(m!=="som"&&S.maxReg>=2);
function recommend(){const P0=powerOf(A.st);let best=null;const tt=S.maxReg;
 RECIPES.forEach(r=>{if(r.leg&&!S.legRec)return;const q=reqOf(r.id,tt,0),aa=attrs(S.eq[r.slot]);if(!Object.keys(q).every(k=>aa[k]>=q[k]))return;
  const f={id:-1,rid:r.id,slot:r.slot,t:tt,r:0,st:{},aff:[],up:0};for(const k in r.st)f.st[k]=iStat(k,r.st[k],tt,0,S.focus);const d=powerWith(f)-P0;
  if(d<=P0*.01)return;const cc=cost(r,tt);let lack=0,blocked=false;for(const k in cc.m){const sh=Math.max(0,cc.m[k]-mat(k,tt));if(sh&&!MT[k].t&&!avail(k))blocked=true;lack+=sh*(MT[k].t?1:3)}if(blocked)return;const sc=canPay(r,tt)?d*1.5:d/(1+lack*.4);if(!best||sc>best.sc)best={r,t:tt,d,sc}});return best}
const orderOk=()=>(S.maxReg>=3||S.rebirths)&&!S.order&&S.orderDay!==dayIdx();
const orderCost=()=>Math.round(200*eco(S.maxReg));
function startOrder(){if(!orderOk()||S.gold<orderCost())return;const rr=recommend();const r=rr?rr.r:RB[CLSW[S.cls]];S.gold-=orderCost();S.order={end:now()+8*3600e3,rid:r.id,t:S.maxReg};S.orderDay=dayIdx();log(`Tetsu aceitou a encomenda: ${r.n} Épica de ${lf(REG[S.maxReg-1].tn)}, pronta em 8 h.`);renderAll()}
function collectOrder(){const o=S.order;if(!o||now()<o.end)return;S.order=null;const it=makeItem(RB[o.rid],o.t,3,S.focus);S.inv.push(it);const better=!byId(S.eq[it.slot])||powerWith(it)>powerOf(stats());
 $("mbox").innerHTML=`<h3 class="px">A encomenda chegou!</h3><div class="result" style="border-color:${RAR[3].c};box-shadow:0 0 36px ${RAR[3].c}"><div class="px" style="color:${RAR[3].c}">Épico</div><b>${esc(it.n)}</b><p style="margin:6px 0 0;font-size:14px;color:var(--mute)">${RB[it.rid].sk?"Habilidades: "+skTxt(it.rid)+"<br>":""}${it.aff.map(x=>"+"+x.v+x.l).join(", ")}<br>2 encaixes para gemas</p></div><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">${better&&canEquip(it)?`<button class="hot" id="eqNow">Equipar agora</button>`:""}<button id="closeM">Guardar</button></div>`;
 $("modal").hidden=false;if($("eqNow"))$("eqNow").onclick=()=>{S.eq[it.slot]=it.id;closeModal()};$("closeM").onclick=closeModal;renderAll()}
const orderCard=()=>{if(S.order){const ready=now()>=S.order.end;return `<div class="rec" style="grid-template-columns:44px minmax(0,1fr) auto;border:2px solid ${RAR[3].c};margin-bottom:10px"><div class="ic">📦</div><div><b>Encomenda do Tetsu</b><small>${RB[S.order.rid].n} Épica de ${lf(REG[S.order.t-1].tn)} · ${ready?"pronta!":"pronta em "+hms(S.order.end-now())}</small></div>${ready?`<button class="hot pulse" id="orderGet">Buscar</button>`:""}</div>`}
 if(!(S.maxReg>=3||S.rebirths))return"";if(!orderOk())return `<p style="font-size:12px;color:var(--mute);margin:0 0 8px">📦 Encomenda do Tetsu: nova encomenda amanhã.</p>`;
 return `<div class="rec" style="grid-template-columns:44px minmax(0,1fr) auto;margin-bottom:10px"><div class="ic">📦</div><div><b>Encomenda do Tetsu</b><small>Uma peça Épica garantida da região atual, pronta em 8 h reais. 1 por dia.</small></div><button class="hot" id="orderBtn" ${S.gold>=orderCost()?"":"disabled"}>Encomendar 🪙 ${fmt(orderCost())}</button></div>`};
function oldMats(){const o=[];for(const k in S.mats){const[id,tt]=k.split(":");if(tt&&BASEM.includes(id)&&+tt<S.maxReg-1&&S.mats[k]>0)o.push([id,+tt,S.mats[k]])}return o}
const oldGold=()=>oldMats().reduce((s,[id,t,n])=>s+n*3*eco(t),0);
function sellOld(){const g=Math.round(oldGold());oldMats().forEach(([id,t])=>delete S.mats[id+":"+t]);S.gold+=g;return g}
function tradeOld(){const tot={},got={};let g=0;oldMats().forEach(([id,t,n])=>{tot[id]=(tot[id]||0)+n;g+=0;delete S.mats[id+":"+t];tot[id+"g"]=(tot[id+"g"]||0)+n*3*eco(t)});
 BASEM.forEach(id=>{const n=tot[id]||0;if(!n)return;const q=Math.floor(n/5);if(q){addMat(id,S.maxReg,q);got[id]=q}const rest=n-q*5;g+=rest*(tot[id+"g"]/n)});S.gold+=Math.round(g);return{got,g:Math.round(g)}}
function pay(r,t){if(firstFree(r))return;if(S.freeForge&&!r.leg){S.freeForge=false;return}const c=cost(r,t);for(const k in c.m)addMat(k,t,-c.m[k]);S.crystal-=c.crystal;S.gold-=c.gold}
let F=null;
function startForge(id){const r=RB[id],t=Math.min(S.ftier,S.maxReg);if(!r||!canPay(r,t))return;pay(r,t);renderRes();
 if(S.skip){finishForge(r,t,avgP());return}
 const full=(S.forged||0)<5||S.cineAlways;
 F={r,t,hits:[],perfect:0,raf:0};const fast=S.martelo;
 $("mbox").innerHTML=`<h3 class="px">Forjando: ${esc(r.n)} de ${esc(lf(REG[t-1].tn))}</h3><p style="color:var(--mute);margin:0" id="fst">${full?"A pinça leva o metal até a fornalha…":"O metal já está em brasa!"}</p>
  <div class="scene" id="anv"><div class="furnace"></div><div class="anv2"></div><div id="carry" class="${full?"":"onAnvil"}"><div id="ingot2" class="${full?"":"hot2"}"></div><svg id="tongs" class="${full?"":"gone"}" viewBox="0 0 96 30" width="96" height="30" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M1 7.5 L13 7.5 Q17 8 19 15" stroke="#4b5158" stroke-width="3.2"/><path d="M1 22.5 L13 22.5 Q17 22 19 15" stroke="#4b5158" stroke-width="3.2"/><path d="M19 15 L70 6.5" stroke="#5b6168" stroke-width="3.4"/><path d="M19 15 L70 23.5" stroke="#5b6168" stroke-width="3.4"/><path d="M70 6.5 L94 3" stroke="#141414" stroke-width="5"/><path d="M70 23.5 L94 27" stroke="#141414" stroke-width="5"/></g><circle cx="19" cy="15" r="3.6" fill="#2a2e33" stroke="#8a9199" stroke-width="1.2"/></svg></div><div id="hmr" hidden>🔨</div></div>
  <div class="pips" id="pips"><i></i><i></i><i></i></div>
  <div class="track" id="trk" hidden><div class="marker" id="mk"></div></div><div class="fb" id="fb"></div>
  <button class="hot" id="hammer" hidden>${window.innerWidth>860?"Martelar (espaço)":"🔨 Martelar"}</button>
  ${full?`<p style="font-size:11px;color:var(--mute);margin:6px 0 0">Cena completa nas 5 primeiras forjas. Depois ela fica rápida.</p>`:""}`;
 $("modal").hidden=false;
 const go=()=>{if(!F)return;$("tongs").classList.add("gone");$("carry").classList.add("onAnvil");$("hmr").hidden=false;$("fst").textContent="Acerte o centro dourado: toque em qualquer lugar. 3 marteladas.";$("trk").hidden=false;$("hammer").hidden=false;$("hammer").focus();const t0=performance.now();
  const loop=tm=>{if(!F)return;F.pos=(Math.sin((tm-t0)/(fast?260:330))+1)/2;$("mk").style.left=`calc(${F.pos*100}% - 3px)`;F.raf=requestAnimationFrame(loop)};F.raf=requestAnimationFrame(loop)};
 if(!full){setTimeout(go,350);return}
 const ig=$("ingot2"),cr=$("carry");
 requestAnimationFrame(()=>requestAnimationFrame(()=>cr.classList.add("inFurnace")));
 setTimeout(()=>{if(!F)return;ig.classList.add("hot2");$("fst").textContent="Esquentando…"},800);
 setTimeout(()=>{if(!F)return;cr.classList.remove("inFurnace");cr.classList.add("onAnvil");$("fst").textContent="Para a bigorna!"},2300);
 setTimeout(go,3200)}
const QC={Fraco:{c:"#9aa0a6",n:6,lbl:"Fraco"},Bom:{c:"#4cd964",n:11,lbl:"Bom!"},"Perfeito!":{c:"#4aa8ff",n:16,lbl:"Perfeito!"}};
function strike(){if(!F||$("hammer").hidden||F.pos===undefined)return;const d=Math.abs(F.pos-.5);const q=d<.06?"Perfeito!":d<.16?"Bom":"Fraco";if(d<.06)F.perfect++;F.hits.push(q);
 const k=F.hits.length,qc=QC[q],triple=k===3&&F.perfect===3,boost=1+.5*(k-1);
 const fb=$("fb");fb.textContent=triple?"PERFEIÇÃO TRIPLA!":qc.lbl;fb.style.color=triple?"#c77dff":qc.c;fb.style.fontSize=(18+4*(k-1)+(triple?6:0))+"px";
 const pip=$("pips").children[k-1];if(pip){pip.style.background=triple?"#c77dff":qc.c;pip.title=qc.lbl}
 const hm=$("hmr");hm.classList.remove("swing");void hm.offsetWidth;hm.classList.add("swing");
 const anv=$("anv"),n=Math.round(qc.n*boost*(triple?2.2:1)*(S.martelo?1.4:1));
 for(let i=0;i<n;i++){const sp=document.createElement("i");sp.className="spark";sp.style.left="72%";sp.style.top="58%";const sz=4+2*(k-1)+(triple?3:0);sp.style.width=sp.style.height=sz+"px";
  sp.style.background=triple?(i%2?"#c77dff":"#ffd27a"):qc.c;sp.style.boxShadow=`0 0 ${4+3*k}px ${triple?"#c77dff":qc.c}`;
  sp.style.setProperty("--dx",ri(-110*boost,110*boost)+"px");sp.style.setProperty("--dy",ri(-90*boost,8)+"px");anv.appendChild(sp);setTimeout(()=>sp.remove(),650)}
 if(q!=="Fraco"||k===3){const mb=$("mbox");mb.style.setProperty("--sh",(q==="Perfeito!"?3:2)*k+(triple?6:0)+"px");mb.classList.remove("shake");void mb.offsetWidth;mb.classList.add("shake")}
 if(k>=3){cancelAnimationFrame(F.raf);$("hammer").hidden=true;const r=F.r,t=F.t,p=F.perfect;S.hHist=(S.hHist||[]).concat(p).slice(-10);setTimeout(()=>finishForge(r,t,p),triple?900:500)}}
function forgeCore(r,t,p){let m=[1,1.05,1.15,1.25][p]*(1+.08*tl("maos"));if(S.brasa>0){S.brasa--;m*=1.25}let rar=roll(m,!!r.leg);if(S.firstGuar){rar=Math.max(rar,2);S.firstGuar=false}mis("forge",1);if(p)mis("perfect",p);
 const it=makeItem(r,t,rar,S.focus);S.inv.push(it);S.forged++;cx();S.st2.perf+=p;if(p===3)S.st2.trip++;cxForge(it);festAdd("forge");if(p)festAdd("perf",p);
 S.xp+=10*(rar+1)*(rar>=3?2:1)*Math.min(t,10);while(S.xp>=xpNeed()){S.xp-=xpNeed();S.lv++}
 if(S.inv.length>80){const old=S.inv.findIndex(i=>!Object.values(S.eq).includes(i.id));if(old>=0)S.inv.splice(old,1)}
 return it}
const avgP=()=>{const a=S.hHist||[];return a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0};
const avgTxt=()=>{const a=S.hHist||[];return a.length?`${(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1)} perfeitas por forja (últimas ${a.length})`:"ainda sem marteladas"};
function forgeMany(id,n){const r=RB[id],t=Math.min(S.ftier,S.maxReg);if(!r)return;const got=[];const p=avgP();for(let i=0;i<n&&canPay(r,t);i++){pay(r,t);got.push(forgeCore(r,t,p))}if(!got.length)return;
 got.sort((a,b)=>b.r-a.r||score(b)-score(a));const best=got[0];const better=!byId(S.eq[best.slot])||powerWith(best)>powerOf(stats());
 const cnt={};got.forEach(it=>cnt[it.r]=(cnt[it.r]||0)+1);
 $("mbox").innerHTML=`<h3 class="px">${got.length} forjas rápidas</h3><p style="color:var(--mute);margin:0 0 8px">Usando a sua média: ${p} martelada${p===1?"":"s"} perfeita${p===1?"":"s"} por forja.</p>
  <p>${Object.keys(cnt).sort((a,b)=>b-a).map(k=>`<b style="color:${RAR[k].c}">${cnt[k]} ${RAR[k].n}</b>`).join(" · ")}</p>
  <div class="result" style="border-color:${RAR[best.r].c}"><div class="px" style="color:${RAR[best.r].c}">Melhor: ${RAR[best.r].n}</div><b>${esc(best.n)}</b></div>
  <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">${better&&canEquip(best)?`<button class="hot" id="eqNow">Equipar a melhor</button>`:""}<button id="closeM">Guardar tudo</button></div>`;
 $("modal").hidden=false;if($("eqNow"))$("eqNow").onclick=()=>{S.eq[best.slot]=best.id;closeModal()};$("closeM").onclick=closeModal;save();renderAll()}
function forgeDirect(id,t){const r=RB[id];if(!r||!canPay(r,t))return null;pay(r,t);return forgeCore(r,t,0)}
function finishForge(r,t,p){const it=forgeCore(r,t,p),rar=it.r;
 const cur=byId(S.eq[it.slot]),better=!cur||powerWith(it)>powerOf(stats()),ok=canEquip(it);
 $("mbox").innerHTML=`<h3 class="px">${p===3?"Três marteladas perfeitas!":p?p+" martelada(s) perfeita(s)":"Forja concluída"}</h3>
  <div class="result" style="border-color:${RAR[rar].c};box-shadow:0 0 ${rar*12}px ${RAR[rar].c}"><div class="px" style="color:${RAR[rar].c}">${RAR[rar].n}</div><b>${esc(it.n)}</b><p style="margin:6px 0 0;font-size:14px;color:var(--mute)">${(()=>{const d=powerWith(it)-powerOf(stats());return d>0?`<b class="yes">+${fmt(d)} de poder</b> se equipar`:"Não supera o item equipado"})()}${RB[it.rid].sk?"<br>Habilidades: "+skTxt(it.rid):""}${it.aff.length?"<br>"+it.aff.map(x=>"+"+x.v+x.l).join(", "):""}<br>${reqTxt(reqOf(it.rid,it.t,it.r),attrs())} · aprimoramento até +${MAXUP[rar]}</p></div>
  <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">${better&&ok?`<button class="hot" id="eqNow">Equipar agora</button>`:""}<button id="closeM">${better&&ok?"Guardar":"Fechar"}</button></div>${better&&!ok?`<p style="font-size:13px;color:var(--bad)">Seu herói ainda não tem os atributos para usar este item. Ele fica guardado.</p>`:""}`;
 $("modal").hidden=false;F=null;if($("eqNow"))$("eqNow").onclick=()=>{S.eq[it.slot]=it.id;closeModal()};$("closeM").onclick=closeModal;renderAll()}
function doUp(it){if(!canUp(it))return false;const c=upCost(it);S.gold-=c.gold;addMat(c.m,it.t,-c.n);S.crystal-=c.crystal;it.up=(it.up||0)+1;S.ups=(S.ups||0)+1;mis("up",1);return true}
function autoEquip(){for(let pass=0;pass<2;pass++)SLOTS.forEach(([k])=>{const cands=S.inv.filter(i=>i.slot===k&&canEquip(i));if(!cands.length)return;let best=null,bp=byId(S.eq[k])?powerOf(stats()):-1;cands.forEach(c=>{const p=powerWith(c);if(p>bp){bp=p;best=c}});if(best)S.eq[k]=best.id})}
function closeModal(){$("modal").hidden=true;if(F)cancelAnimationFrame(F.raf);F=null;paused=false;if(S.cls)renderAll();setTimeout(()=>{sayQ();checkMeet()},50)}

/* ===== turnos: torre e chefe ===== */
let T=null,autoT=false;
const TWT=[null,"veloz","espinhos","veneno","couraca","regen"];
function startTB(kind){const st=stats();let f;
 if(kind==="tower"){const fl=S.tower+1,i=Math.round(2+fl*1.5),g=fl%5===0;const hp=Math.round(eHp(i)*(g?7:3));f={n:g?`Guardião do andar ${fl}`:`Sentinela do andar ${fl}`,k:g?"golem":["slime","lobo","goblin"][fl%3],img:g?"boss_"+((fl/5-1)%10+1):`mob_${Math.floor((fl-1)/10)%10+1}_${fl%3}`,sw:BIOMES[Math.floor((fl-1)/10)%10][3],max:hp,hp,atk:eAtk(i)*(g?1.5:1.15),charger:g,fl,i,trait:TWT[fl%6],bk:g?(fl/5-1)%10:undefined}}
 else{const r=S.reg,hp=Math.round(eHp(r*10)*3.5);f={n:REG[r-1].boss,k:"golem",sw:REG[r-1].sw,max:hp,hp,atk:eAtk(r*10)*1.6,charger:true,bk:(r-1)%10,i:r*10,trait:REG[r-1].trait}}
 Object.assign(f,{burn:0,burnT:0,psn:0,psnT:0,stun:false,charge:false});
 T={kind,f,st,h:mkHero(st),cd:{},turn:0,log:[]};paused=true;drawTB()}
const policy=()=>{const id=pickSkill(T,true);if(id)return id;return T.f.charge?"def":"atk"};
setInterval(()=>{if(autoT&&T&&T.h.hp>0&&T.f.hp>0)tbAct(policy())},350);
function drawTB(){const c=CLS[S.cls],f=T.f,tr=f.trait?TR[f.trait]:null;
 $("mbox").innerHTML=`<div class="tb"><h3 class="px" style="margin:0">${T.kind==="tower"?"Torre de Ascensão · andar "+f.fl:"Chefe em turnos"}</h3>
  ${tr?`<p style="font-size:13px;color:var(--mute);margin:0">Traço: <b style="color:var(--ember2)">${tr.n}</b>, ${tr.d}.</p>`:""}${f.bk!==undefined?`<p style="font-size:13px;color:var(--mute);margin:0">A cada 4 turnos: <b style="color:var(--ember2)">${BSK[f.bk][0]}</b>, ${BSK[f.bk][1]}. Dica: ${BSK[f.bk][2]}.</p>`:""}
  <div class="tbArena"><div>${pic(heroArt())}<div class="tag">${c.n}${T.h.sh>0?" 🔮":""}${T.h.psnT?" 🧪":""}${T.h.burnT?" 🔥":""}${T.h.slowT?" ❄️":""}${T.h.stun?" 💫":""}</div><div class="bar"><b style="width:${Math.max(0,T.h.hp/T.h.max*100)}%"></b></div></div><div class="vs">VS</div>
  <div>${pic(foeArt(f))}<div class="tag">${esc(f.n)}${f.burnT?" 🔥":""}${f.psnT?" 🧪":""}${f.stun?" 💫":""}${f.hardT?" 🪨":""}${f.sh>0?" 🛡️":""}${f.reflT?" 🔁":""}</div><div class="bar"><b style="width:${Math.max(0,f.hp/f.max*100)}%;background:var(--bad)"></b></div></div></div>
  <div class="warn">${f.charge?"⚠ O inimigo está preparando um GOLPE ESMAGADOR! Defenda ou use uma habilidade de defesa.":""}</div>
  <div class="acts6"><button class="hot" data-tb="atk">⚔️ Atacar</button><button data-tb="def">🛡️ Defender</button>${skillsEq().map((id,k)=>id?`<button data-tb="${id}" ${T.cd[id]?"disabled":""} title="${esc(SK[id].d)}">${skIc(id)} ${SK[id].n}${T.cd[id]?` (${T.cd[id]})`:""}</button>`:`<button disabled>— ${["arma","arma","peitoral","amuleto"][k]} —</button>`).join("")}</div>
  <details style="text-align:left;font-size:13px;color:var(--mute)"><summary>O que cada habilidade faz</summary>${skillsEq().filter(Boolean).map(id=>`<p style="margin:4px 0">${skIc(id)} <b>${SK[id].n}</b>: ${SK[id].d} (recarga ${cdOf(id,T.st)})</p>`).join("")}<p style="margin:4px 0">🛡️ <b>Defender</b>: recebe 60% menos dano e cura 8% da vida.</p></details>
  ${T.kind==="tower"?`<button id="tbAuto" style="${autoT?"border-color:var(--ember);background:#3a2414":""}">${autoT?"Torre automática: ligada (sobe até perder)":"Ligar torre automática"}</button>`:""}
  <div class="tblog">${T.log.slice(-6).reverse().map((l,k)=>k?`<span style="opacity:.65">${esc(l)}</span>`:`<b style="color:var(--ink)">${esc(l)}</b>`).join("<br>")||"Sua vez."}</div><button id="tbQuit">Desistir</button></div>`;$("modal").hidden=false}
function tbAct(a){if(!T||T.h.hp<=0||T.f.hp<=0)return;const c=CLS[S.cls],f=T.f,b=f.hp;let def=false,msg;
 if(T.h.stun){T.h.stun=false;T.log.push("Você está tonto com o Tremor e perde a vez.");a="skip"}
 if(a==="skip"){msg=null}
 else if(a==="atk"){const n=S.cls==="lutador"?2:1;for(let k=0;k<n;k++)hHit(T,S.cls==="lutador"?c.dm:1);msg=`Você ataca${T.lastCrit?" (crítico)":""}: −${pctOf(b-f.hp,f.max)} da vida do inimigo.`}
 else if(a==="def"){def=true;heal(T,T.h.max*.08);msg="Você se defende e recupera 8% da vida."}
 else{if(!skillsEq().includes(a)||T.cd[a])return;const hb=T.h.hp;useSkill(T,a);msg=`${SK[a].ic} ${SK[a].n}`+(b>f.hp?`: −${pctOf(b-f.hp,f.max)} da vida do inimigo`:T.h.hp>hb?`: +${pctOf(T.h.hp-hb,T.h.max)} de vida`:"")+"."}
 if(msg)T.log.push(msg);
 if(f.hp<=0){tbWin();return}if(T.h.hp<=0){tbLose();return}
 const hb=T.h.hp,out=foeTurn(T,def),lost=hb-T.h.hp;
 if(out.includes("bsk")){const bs=BSK[f.bk];T.log.push(`${f.n} usa ${bs[0].toUpperCase()}: ${bs[1]}.`)}
 const what=out.includes("bsk")&&f.bk!==9?null:out.includes("stun")?`${f.n} está atordoado e perde a vez.`:out.includes("dodge")?`Você esquivou do golpe de ${f.n}!`:`${out.includes("smash")?"GOLPE ESMAGADOR! ":""}${f.n} ataca: −${lost>0?pctOf(lost,T.h.max):"0%"} da sua vida${out.includes("block")?" (bloqueado)":""}${out.includes("shield")?" (escudo absorveu)":""}${out.includes("counter")?", e você revida":""}.`;
 if(what)T.log.push(what);if(out.includes("arrow"))T.log.push("Hana atira uma flecha.");if(alv("kaito"))T.log.push("Kaito cura um pouco da sua vida.");if(out.includes("smash")&&alv("goro"))T.log.push("Goro segura parte do golpe esmagador.");if(out.includes("charge"))T.log.push("⚠ Ele está preparando um golpe esmagador!");
 if(f.hp<=0){tbWin();return}if(T.h.hp<=0){tbLose();return}
 drawTB()}
function tbLose(){const wasAuto=autoT&&T.kind==="tower";autoT=false;$("mbox").innerHTML=`<h3 class="px">${wasAuto?"A torre automática parou no andar "+T.f.fl:"Derrota"}</h3><p style="color:var(--mute)">${esc(T.f.n)} venceu. Dica: guarde a defesa para o golpe esmagador, e veja se o traço do inimigo pede outro equipamento.</p><button class="hot" id="closeM">Voltar</button>`;$("closeM").onclick=()=>{autoT=false;T=null;closeModal()}}
function tbWin(){let msg;
 if(T.kind==="tower"){const fl=T.f.fl;S.tower=fl;S.tb=Math.max(S.tb||0,fl);mis("tower",1);festAdd("tower");const g=fl%5===0;const gold=Math.round(25*fl*eco(Math.ceil(fl/10)));S.gold+=gold;S.crystal+=g?3:1;const sp=SPEC[ri(0,4)],n=g?2:1;addMat(sp,gemLv(Math.ceil(fl/10)),n);if(g){S.ess++;S.frag++}heroXp(20*Math.pow(1.06,fl+1));checkFrag();msg=`Andar ${fl} conquistado: +${fmt(gold)} ouro, +${g?3:1} cristal, +${n} ${lf(MT[sp].n)}${g?", 1 essência e 1 fragmento":""}.`}
 else{bossReward();msg=$("log").textContent;S.kills=0;S.stage=9;boss=false;spawn()}
 $("mbox").innerHTML=`<h3 class="px">Vitória!</h3><p>${esc(msg)}</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">${T.kind==="tower"?`<button class="hot" id="nextFl">Próximo andar</button>`:""}<button id="closeM">Voltar</button></div>`;
 if($("nextFl"))$("nextFl").onclick=()=>startTB("tower");if(autoT&&T.kind==="tower")setTimeout(()=>{if(autoT)startTB("tower")},500);$("closeM").onclick=()=>{autoT=false;T=null;closeModal()};renderRes();save()}

/* ===== offline ===== */
function mobTime(){const st=stats(),c=CLS[S.cls],i=idx(),R=REG[S.reg-1];let tt=0,w=0;const n=12;
 for(let k=0;k<n;k++){const e=FOES[k%3],el=k===n-1,hp=Math.round(eHp(i)*e.h*(el?3:1));const C={st,h:mkHero(st),f:{n:"",max:hp,hp,atk:eAtk(i)*e.a*(el?1.5:1),i,trait:R.trait,burn:0,burnT:0,psn:0,psnT:0,stun:false,charge:false},cd:{},turn:0,sim:1};
  const hi=1000*c.rate/(1+st.spdP/100),fi=1300/(R.trait==="veloz"?1.5:1);let ht=hi,ft=fi*(S.cls==="mago"?2:1);while(ht<120000&&ft<120000){if(ht<=ft){autoAct(C);ht+=hi}else{foeTurn(C,false);ft+=fi}if(C.f.hp<=0){w++;break}if(C.h.hp<=0)break}tt+=Math.min(ht,ft)}
 return{ms:tt/n,win:w/n}}
function offline(ms,test){const cap=(S.passe?12:8)*3600e3+Math.min(3,.5*(S.pets.tartaruga||0))*3600e3,eff=Math.min(ms,cap);if(eff<60e3||!S.cls||!S.forged)return;syncA();
 const m=mobTime(),kills=Math.floor(eff/(m.ms+600)*m.win*.5);if(kills<1)return;
 const i=idx(),R=REG[S.reg-1],fo=(1+A.st.oreP/100)*Math.pow(1.2,tl("fortuna"));
 const got={};for(let k=0;k<Math.round(kills*1.15);k++){const mm=Math.random()<.35?R.rich:BASEM[ri(0,2)];got[mm]=(got[mm]||0)+1}for(const mm in got)got[mm]=Math.max(1,Math.round(got[mm]*fo));
 const sp={};const ns=Math.max(1,Math.round(kills*.06));for(let k=0;k<ns;k++){const mm=Math.random()<.7?R.sp[ri(0,R.sp.length-1)]:SPEC[ri(0,4)];sp[mm]=(sp[mm]||0)+1}
 const gold=Math.round(kills*(2+S.stage*.6)*eco(S.reg)*1.1*(1+A.st.goldP/100)*Math.pow(1.2,tl("fortuna"))),xp=kills*4*Math.pow(1.06,i-1)*.6,cr=Math.floor(kills/10*.15);
 const give=mult=>{for(const mm in got)addMat(mm,S.reg,got[mm]*mult);for(const mm in sp)addMat(mm,gemLv(S.reg),sp[mm]*mult);S.gold+=gold*mult;S.crystal+=cr*mult;const lv0=S.hlv;heroXp(xp*mult);for(const k in S.allies)S.ak[k]=(S.ak[k]||0)+kills*mult;return S.hlv-lv0};
 const h=Math.floor(eff/3600e3),mi=Math.round(eff%3600e3/60e3),capped=ms>cap;
 $("mbox").innerHTML=`<h3 class="px">Bem-vindo de volta!</h3><p style="color:var(--mute);margin:0">Você ficou fora ${h?h+" h ":""}${mi} min${capped?` (o limite é ${cap/3600e3} h${S.passe?"":"; com o passe sobe para 12 h"})`:""}. O herói continuou lutando na fase ${S.reg}-${S.stage}.</p>
  <div class="stats" style="margin:14px 0"><div><span>Inimigos</span><b>${fmt(kills)}</b></div><div><span>Ouro</span><b>+${fmt(gold)}</b></div><div><span>Materiais</span><b style="font-size:15px">${Object.entries(got).map(([mm,v])=>MT[mm].ic+" "+fmt(v)).join(" ")}</b></div><div><span>Especiais</span><b style="font-size:15px">${Object.entries(sp).map(([mm,v])=>MT[mm].ic+" "+v).join(" ")}</b></div>${cr?`<div><span>Cristais</span><b>+${cr}</b></div>`:""}</div>
  <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="hot" id="offAd">🎬 Dobrar tudo${S.noAds?"":" (anúncio)"}</button><button id="offGet">Coletar</button></div>
  ${m.win<.7?`<p style="font-size:13px;color:var(--bad)">O herói perdeu algumas lutas nesta fase. Forje ou aprimore para render mais fora do jogo.</p>`:""}`;
 $("modal").hidden=false;paused=true;
 $("offGet").onclick=()=>{const l=give(1);log(`Progresso offline coletado${l?`: +${l} níveis do herói`:""}.`);closeModal()};
 $("offAd").onclick=()=>watchAd(()=>{const l=give(2);log(`Progresso offline dobrado${l?`: +${l} níveis do herói`:""}.`);closeModal()})}
function adDay(){const d=dkey(0);if(S.ads.d!==d)S.ads={d,forge:0,buff:0};return S.ads}
function watchAd(done){if(S.noAds){done();return}paused=true;let n=3;$("mbox").innerHTML=`<h3 class="px">📺 Anúncio simulado</h3><p style="color:var(--mute)">No jogo final, aqui passaria um vídeo de uns 30 segundos.</p><p class="bigP" id="adN">${n}</p>`;$("modal").hidden=false;
 const iv=setInterval(()=>{n--;if($("adN"))$("adN").textContent=n;if(n<=0){clearInterval(iv);done()}},1000)}
const BUFF_MIN=10;
function buffLeft(){return Math.max(0,Math.ceil(((S.buffUntil||0)-Date.now())/60e3))}
function pickClass(){$("mbox").innerHTML=`<h3 class="px">Escolha seu herói</h3><p style="color:var(--mute);margin:0">Cada classe luta de um jeito, tem atributos próprios e usa armas diferentes.</p>
 <div class="classes">${Object.entries(CLS).map(([k,c])=>`<button data-cls="${k}">${pic(heroArt(k))}<b>${c.n}</b><small>${c.d}</small></button>`).join("")}</div>`;$("modal").hidden=false}

/* ===== eventos ===== */
function travel(n){S.prog[S.reg]=S.stage;S.reg=n;S.stage=S.prog[S.reg]||1;S.kills=0;boss=false;S.bossFarm=false;A.h.hp=A.h.max;spawn();log(`Viajando para ${REG[S.reg-1].n}.`);renderAll()}
document.addEventListener("toggle",e=>{const k=e.target&&e.target.dataset&&e.target.dataset.k;if(k){S.open=S.open||{};S.open[k]=e.target.open}},true);
document.addEventListener("change",e=>{if(e.target.dataset&&e.target.dataset.sock!==undefined){const[sl,i]=e.target.dataset.sock.split(":"),k=e.target.value;if(k&&mat(k.split(":")[0],+k.split(":")[1])>0){addMat(k.split(":")[0],+k.split(":")[1],-1);sockOf(sl)[+i]=k;log(`${MT[k.split(":")[0]].n} ${k.split(":")[1]} encaixada.`)}renderAll();return}if(e.target.id==="regSel")travel(+e.target.value)});
document.addEventListener("click",e=>{const t=e.target.closest("button,input");if(!t)return;const d=t.dataset;
 if(d.cls){S.cls=d.cls;S.start=S.start||Date.now();A=null;syncA();spawn();$("modal").hidden=true;paused=false;renderAll();setTimeout(sayQ,300);return}
 if(t.id==="loginView"){if(S.login.pending&&S.q>=3)showLogin();else showLogin(true);return}
 if(t.id==="sayNext"){if(sayQueue&&sayQueue.length)say(sayQueue);else{sayQueue=null;const e=sayEnd;sayEnd=null;if(e){$("modal").hidden=true;paused=false;e()}else closeModal()}return}
 if(d.tb){tbAct(d.tb);return}
 if(t.id==="tbAuto"){autoT=!autoT;drawTB();return}
 if(t.id==="tbQuit"){autoT=false;T=null;closeModal();return}
 if(d.spd){const v=+d.spd;if(v===3&&!S.passe){log("A velocidade 3x faz parte do passe. Ative na aba Loja (simulada) para testar.");return}S.spd=v;renderStage();save();return}
 if(d.reg){travel(+d.reg);return}
 if(d.ft){S.ftier=+d.ft;renderTab();return}
 if(d.conv){const tt=Math.min(S.ftier,S.maxReg),f=conv(d.conv,tt);if(f)log(`Troca: 3 ${lf(MT[f].n)} viraram 1 ${lf(MT[d.conv].n)}.`);renderRes();renderTab();save();return}
 if(d.fcat){S.fcat=d.fcat;renderTab();return}
 if(d.focus){S.focus=d.focus;renderTab();save();return}
 if(d.nav){goNav(d.nav);return}
 if(d.mtower){startTB("tower");return}
 if(d.tab){tab=d.tab;renderTab();return}
 if(d.forge){startForge(d.forge);return}
 if(d.fmany){const[id,n,tt]=d.fmany.split(":");if(tt)S.ftier=+tt;forgeMany(id,+n);return}
 if(d.forget){const[id,tt]=d.forget.split(":");S.ftier=+tt;startForge(id);return}
 if(t.id==="showAll"){S.showAll=!S.showAll;renderTab();return}
 if(d.eq){const it=byId(+d.eq);if(it&&canEquip(it))S.eq[it.slot]=it.id;renderAll();return}
 if(d.up){const it=byId(+d.up);if(it&&doUp(it))log(`${it.n} aprimorado para +${it.up}.`);renderAll();return}
 if(d.pt){if(S.free>0){S.al[d.pt]++;S.free--}renderAll();return}
  if(d.pt5){const n=Math.min(5,S.free);S.al[d.pt5]+=n;S.free-=n;renderAll();return}
 if(t.id==="autoPts"){S.autoPts=t.checked;if(S.autoPts)autoDist();renderAll();return}
 if(t.id==="respec"){let n=0;for(const k in S.al){n+=S.al[k];S.al[k]=0}S.free+=n;SLOTS.forEach(([k])=>{const it=byId(S.eq[k]);if(it&&!canEquip(it))delete S.eq[k]});log("Pontos devolvidos. Distribua na aba Herói.");renderAll();return}
 if(t.id==="autoEq"){autoEquip();renderAll();return}
 if(d.salv){const i=S.inv.findIndex(x=>x.id===+d.salv);if(i>=0){const it=S.inv[i];addMat(primMat(it),it.t,1+it.r+(it.up||0));S.xp+=5;S.inv.splice(i,1);mis("salv",1);log("Item fundido: materiais recuperados.")}renderAll();return}
 if(d.buy){S[d.buy]=t.checked;if(!S.passe&&S.spd===3)S.spd=2;renderAll();return}
 if(d.pbuy){const p=PETS.find(x=>x.id===d.pbuy),lv=S.pets[p.id]||0,c=lv?petCost(p,lv):p.cost;if(S.gold>=c&&lv<10){S.gold-=c;S.pets[p.id]=lv+1}renderAll();return}
 if(d.wsk){S.wskin=S.wskin||{};S.wskin[S.cls]=d.wsk;prePose(heroArt());save();renderAll();return}
  if(d.skin){const k=SKINS.find(x=>x.id===d.skin);if(!S.skins.includes(k.id)){S.skins.push(k.id);log(`Skin ${k.n} comprada (simulação, nada foi cobrado).`)}S.skin=k.id;renderAll();return}
 if(t.id==="keepEpic"){S.keepEpic=t.checked;renderTab();save();return}
 if(t.id==="salvAll"){const eqIds=Object.values(S.eq);let n=0;const m={};S.inv=S.inv.filter(it=>{if(eqIds.includes(it.id)||(S.keepEpic&&it.r>=3))return true;const k=primMat(it)+":"+it.t;m[k]=(m[k]||0)+1+it.r+(it.up||0);S.xp+=5;n++;return false});for(const k in m){const[id,tt]=k.split(":");addMat(id,+tt,m[k])}mis("salv",n);while(S.xp>=xpNeed()){S.xp-=xpNeed();S.lv++}log(`${n} itens fundidos: materiais recuperados.`);renderAll();return}
 if(t.id==="qClaim"){claimQ();return}
 if(d.ally){allyClaim(d.ally);return}
 if(d.unsock){const[sl,i]=d.unsock.split(":"),k=sockOf(sl)[+i];if(k){addMat(k.split(":")[0],+k.split(":")[1],1);sockOf(sl).splice(+i,1)}renderAll();return}
 if(d.fuse){const[c,L,nn]=d.fuse.split(":"),cst=Math.round(40*eco(+L*3));let k=0;while(k<(+nn||1)&&mat(c,+L)>=3&&S.gold>=cst){addMat(c,+L,-3);addMat(c,+L+1,1);S.gold-=cst;k++}if(k){cx();S.st2.fuse+=k;festAdd("fuse",k)}if(k)log(`${3*k} ${MT[c].n} ${L} viraram ${k} ${MT[c].n} ${+L+1}.`);renderAll();return}
  if(t.id==="fuseAll"){let tot=0,changed=true;while(changed){changed=false;for(const c of SPEC)for(let L=1;L<40;L++){const cst=Math.round(40*eco(L*3));while(mat(c,L)>=3&&S.gold>=cst){addMat(c,L,-3);addMat(c,L+1,1);S.gold-=cst;tot++;changed=true}}}log(tot?`Joalheiro: ${tot} fusões feitas, subindo os níveis em cadeia.`:"Nada para fundir agora.");renderAll();return}
 if(d.pexp){const[id,h]=d.pexp.split(":");if(S.pets[id]&&!S.pexp[id]){S.pexp[id]={end:now()+(+h)*3600e3,h:+h};log(`${PETS.find(p=>p.id===id).n} saiu em expedição por ${h} h.`)}renderAll();return}
 if(d.pget){petCollect(d.pget);return}
 if(t.id==="orderBtn"){startOrder();return}
 if(t.id==="orderGet"){collectOrder();return}
 if(t.id==="h8Btn"||t.dataset.tool==="h8Btn"){S.tOff=(S.tOff||0)+8*3600e3;log("8 horas se passaram (simulação).");renderAll();return}
 if(t.id==="adForge"){const ad=adDay();if(ad.forge<5&&!S.freeForge)watchAd(()=>{ad.forge++;S.freeForge=true;log("Forja grátis liberada: a próxima peça não gasta nada.");closeModal()});return}
 if(t.id==="adBuff"){const ad=adDay();if(ad.buff<4&&!buffLeft())watchAd(()=>{ad.buff++;S.buffUntil=Date.now()+BUFF_MIN*60e3;syncA();log("Bênção do Tetsu: +25% de dano e vida por 10 minutos.");closeModal()});return}
 if(t.id==="tradeOld"){const r=tradeOld();log(`Mei trocou seus materiais velhos: ${Object.entries(r.got).map(([m,v])=>"+"+v+" "+lf(MT[m].n)).join(", ")||"nada inteiro"}${r.g?`, e pagou 🪙 ${fmt(r.g)} pelo resto`:""}.`);renderAll();return}
 if(t.id==="sellOld"){const g=sellOld();log(`Mei comprou seus materiais velhos por 🪙 ${fmt(g)}.`);renderAll();return}
 if(d.goal){const g=d.goal;if(g==="claim")claimQ();else if(g==="login")showLogin();else goTab(g);return}
 if(t.id==="fab"){goTab("forja");return}
 if(d.mclaim!==undefined){const m=S.daily.list[+d.mclaim];if(m&&m.prog>=m.n&&!m.claimed){m.claimed=true;S.gold+=misGold();S.crystal+=2;log(`Missão concluída: +${fmt(misGold())} ouro e 2 cristais.`)}renderAll();return}
 if(t.id==="bonusClaim"){if(S.daily.list.every(m=>m.claimed)&&!S.daily.bonus){S.daily.bonus=true;S.frag++;S.ess++;BASEM.forEach(m=>addMat(m,S.maxReg,5));checkFrag();log("Bônus diário coletado!")}renderAll();return}
 if(d.tal){const c=talCost(d.tal);if(S.ea>=c){S.ea-=c;S.tal[d.tal]=tl(d.tal)+1}renderAll();return}
 if(t.id==="rbBtn"){if(S.bossWon[3])askRebirth();return}
 if(t.id==="dayBtn"||t.dataset.tool==="dayBtn"){S.dayOff=(S.dayOff||0)+1;ensureDaily();renderAll();showLogin();log("Um dia se passou (simulação): novas missões e recompensa de entrada.");return}
 if(t.id==="skip"){S.skip=t.checked;save();return}
 if(t.id==="hammer"){strike();return}
 if(t.id==="anvUp"){if(S.anv<10&&S.gold>=anvCost()){S.gold-=anvCost();S.anv++}renderAll();return}
 if(t.id==="bossBtn"){boss=true;S.kills=0;A.h.hp=A.h.max;spawn();log(`${REG[S.reg-1].boss} desperta! Golpe esmagador a cada 3 ataques e ${BSK[(S.reg-1)%10][0]} a cada 4.`);renderStage();return}
 if(t.id==="bossTB"){startTB("boss");return}
 if(t.id==="towerBtn"){startTB("tower");return}
 if(t.id==="farmBtn"){S.bossFarm=!S.bossFarm;boss=S.bossFarm;S.kills=0;A.h.hp=A.h.max;spawn();log(S.bossFarm?"Sala dos chefes ligada: o herói enfrenta o chefe sem parar.":"Sala dos chefes desligada.");renderAll();return}
 if(t.id==="ecoBtn"){S.eco=true;$("eco").hidden=false;drawBars();return}
 if(t.id==="offBtn"||t.dataset.tool==="offBtn"){offline(2*3600e3,true);return}
 if(t.id==="reset"){S=fresh();boss=false;A=null;save();say(PROLOGUE.slice(),()=>{S.prologue=true;save();pickClass()});renderRes();return}});
$("eco").addEventListener("click",()=>{S.eco=false;$("eco").hidden=true;renderAll()});
const TAPIDS=["sayNext","hammer","loginClaim","offGet","eqNow","closeM"];
function tapAnywhere(){for(const id of TAPIDS){const el=$(id);if(el&&!el.hidden&&el.offsetParent!==null){el.click();return true}}return false}
$("modal").addEventListener("click",e=>{if(e.target.closest("button,input,label,details,summary,a,select,.classes"))return;tapAnywhere()});
document.addEventListener("keydown",e=>{if((e.code==="Enter"||e.code==="Space")&&!$("modal").hidden&&$("sayNext")){e.preventDefault();$("sayNext").click()}});
document.addEventListener("keydown",e=>{if(e.code==="Space"&&F&&!$("hammer").hidden){e.preventDefault();strike()}});

window.__tanren={autoAct,foeTurn,mkHero,CLS,FOES,eHp,eAtk,askRebirth,doRebirth,makeItem,heroFx,foeFx,dieFx,renderAll,SK,SLOTS,byId,eco,petCollect,petYield,startOrder,collectOrder,allyReady,dayIdx,gemTot,sockOf,GEMS,SOCK,goNav,get mv(){return mv},recommend,offline,mobTime,get paused(){return paused},get T(){return T},oldMats,tradeOld,sellOld,winChance,allyProg,allyClaim,ALLY,checkMeet,powerWith,conv,forgeDirect,doRebirth,eaGain,TAL,doUp,autoEquip,upCost,canUp,canEquip,attrs,reqOf,powerOf,recPower,setInfo,skillsEq,claimQ,curQ,QS,syncA,get S(){return S},get A(){return A},tick,stats,spawn,get boss(){return boss},set boss(v){boss=v},startTB,tbAct,RECIPES,RB,REG,idx,score,makeItem,roll,cost,canPay,talCost,mat,addMat,CLSW,travel};
let last=performance.now();setInterval(()=>{const n=performance.now();tick(Math.min(500,n-last));last=n},100);setInterval(save,5000);
S.eco=false;if(S.bossFarm&&S.bossWon[S.reg])boss=true;ensureDaily();let sig="";setInterval(()=>{if(!S.cls)return;ensureDaily();sayQ();checkMeet();showLogin();renderGoal();
 if(["forja","equip","pets","ferreiro","heroi","missoes"].includes(tab)&&$("modal").hidden){const n=JSON.stringify([S.mats,Math.floor(Math.log10(S.gold+1)*20),S.crystal,S.free,S.hlv,S.daily&&S.daily.list.map(m=>m.prog)]);if(n!==sig){sig=n;const y=window.scrollY;renderTab();window.scrollTo(0,y)}}},1500);
if(!S.cls){if(!S.prologue)say(PROLOGUE.slice(),()=>{S.prologue=true;save();pickClass()});else pickClass()}else{syncA();spawn()}
setMv();if(S.cls)renderAll();else renderRes();
try{const ofc=document.querySelector('[aria-label="Oficina"]');new IntersectionObserver(es=>es.forEach(en=>$("fab").style.visibility=en.isIntersecting?"hidden":"visible"),{threshold:.05}).observe(ofc)}catch(e){}
if(S.cls&&AWAY0>=60e3)setTimeout(()=>{if($("modal").hidden)offline(AWAY0)},600);
document.addEventListener("visibilitychange",()=>{if(document.hidden){S.lastSeen=Date.now();hiddenAt=Date.now();save()}else if(hiddenAt){const away=Date.now()-hiddenAt;hiddenAt=0;last=performance.now();if(away>=60e3&&$("modal").hidden&&!T&&!F)offline(away);save()}});
/* ===== ícones desenhados no lugar dos emojis ===== */
const EMO={"🧩":"fragment","🪙":"coin","💎":"gem","🔥":"fire","🛡":"shield","🧪":"potion","🎬":"clapper","⚔":"swords","✨":"sparkle","🔨":"hammer","📜":"scroll","⚠":"warning","⚒":"forge","📦":"crate","💫":"stun","🔮":"orb","🗡":"dagger","📿":"amulet","🔒":"lock","📅":"calendar","🧺":"basket","⛏":"ore","🟫":"leather","🪵":"wood","🔴":"ruby","🔵":"sapphire","🟢":"emerald","🟡":"topaz","⚫":"onyx","💥":"impact","📣":"horn","👊":"fist","🧘":"meditate","👻":"ghost","🐲":"dragon","🪄":"wand","🥊":"glove","🔪":"dagger","🧥":"coat","🦺":"coat","⛑":"helmet","🧤":"gauntlet","🥾":"boot","💍":"ring","⚡":"lightning","🌅":"sunrise","🐉":"dragon","🦡":"mole","🐦":"crow","🦝":"tanuki","🦎":"salamander","🐢":"turtle","🔷":"crystal","🐾":"paw","🛒":"cart","🗼":"tower","⚙":"gear","🎲":"dice","✅":"check","🎯":"target","❄":"snow","🪨":"rock","📺":"clapper","🧙":"magebook","☰":"chest","⏩":"","📅":"calendar","❔":"","🔁":""};
const ICOK=new Set(["coin", "gem", "fire", "shield", "potion", "clapper", "swords", "sparkle", "hammer", "scroll", "warning", "forge", "crate", "stun", "orb", "dagger", "amulet", "lock", "calendar", "basket", "ore", "leather", "wood", "ruby", "sapphire", "emerald", "topaz", "onyx", "impact", "horn", "fist", "meditate", "ghost", "dragon", "wand", "glove", "coat", "helmet", "gauntlet", "boot", "ring", "lightning", "sunrise", "crystal", "paw", "cart", "tower", "gear", "dice", "target", "snow", "rock", "mole", "crow", "tanuki", "salamander", "turtle", "magebook", "check", "essence", "ancient", "fragment", "chest", "star"]);
const EMSRC="("+Object.keys(EMO).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")\\ufe0f?",EMT=new RegExp(EMSRC);const EMRE=new RegExp("("+Object.keys(EMO).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")\\ufe0f?","g");
function deEmo(root){if(!root||S.eco===2)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentNode;return p&&!/^(SCRIPT|STYLE|TEXTAREA|TITLE)$/.test(p.nodeName)&&EMT.test(n.data)?1:2}});const L=[];let n;while(n=w.nextNode())L.push(n);
 for(const t of L){EMRE.lastIndex=0;const s=t.data,f=document.createDocumentFragment();let last=0,m;while(m=EMRE.exec(s)){f.appendChild(document.createTextNode(s.slice(last,m.index)));const k=EMO[m[1]];if(k&&ICOK.has(k)){const i=document.createElement("img");i.className="ico";i.alt="";i.src=`assets/ic_${k}.webp?v=${AV}`;f.appendChild(i)}else if(k!=="")f.appendChild(document.createTextNode(m[0]));last=m.index+m[0].length}f.appendChild(document.createTextNode(s.slice(last)));t.parentNode.replaceChild(f,t)}}
if(ICOK.size){deEmo(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData")deEmo(m.target.parentNode);else m.addedNodes.forEach(n=>{if(n.nodeType===1)deEmo(n);else if(n.nodeType===3&&n.parentNode)deEmo(n.parentNode)})}}).observe(document.body,{childList:true,subtree:true,characterData:true})}

}
</script>
</body>
</html>
