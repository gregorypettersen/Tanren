(opts)=>{const G=window.__tanren;let S=G.S;S.eco=true;S.spd=opts.spd||2;S.skip=true;
 const PLAN={guerreiro:["espada","pesada","elmo","luvas","botas","anel","colar","amuOsso"],mago:["cajado","manto","elmo","luvas","botas","anel","colar","amuAmbar"],lutador:["manoplas","pesada","elmo","luvas","botas","anel","colar","amuOsso"],assassino:["adagas","couraca","elmo","luvas","botas","anel","colar","amuEscama"]};
 const plan=opts.plan||PLAN[S.cls];
 const ev={bosses:{},reqBlock:0,matBlock:{},deaths:0,quests:[]};let t=0,lastBoss=-1e9,stuckSince=0,lastMax=S.maxReg,lastTower=-1e9;
 let saving=false;const forgePass=()=>{const tr=S.maxReg;S.ftier=tr;saving=false;
   for(const id of plan){const r=G.RB[id];if(opts.only&&!opts.only.includes(id))continue;
     const cur=S.inv.find(i=>i.id===S.eq[r.slot]);
     if(cur&&cur.t>=tr&&cur.r>=(opts.minR??2))continue;
     if(opts.sword&&S.forged>0)return;
     if(!G.canPay(r,tr)&&!opts.noConv){const c=G.cost(r,tr),B=["min","cou","mad","tec"];const ex=k=>G.mat(k,tr)-(c.m[k]||0);let def=0;B.forEach(k=>{if(ex(k)<0)def-=ex(k)});const sur=B.reduce((s,k)=>s+Math.max(0,ex(k)),0);let spOk=true;for(const k in c.m)if(!B.includes(k)&&G.mat(k,tr)<c.m[k])spOk=false;
       if(def&&spOk&&sur>=def*3){B.forEach(k=>{let g=0;while(ex(k)<0&&g++<200){const f=B.filter(x=>x!==k).sort((a,b)=>ex(b)-ex(a))[0];if(ex(f)<3)break;G.addMat(f,tr,-3);G.addMat(k,tr,1)}})}}
     if(!G.canPay(r,tr)){const c=G.cost(r,tr);let spec=false;for(const k in c.m){if(G.mat(k,tr)<c.m[k]){ev.matBlock[k]=(ev.matBlock[k]||0)+1;if(!["min","cou","mad","tec"].includes(k))spec=true}}if(!spec&&!opts.greedy&&(!cur||cur.t<tr-1)){saving=true;return}continue}
     // não forjar se não puder equipar um comum deste tier
     const q=G.reqOf(id,tr,0),a=G.attrs(S.eq[r.slot]);let ok=true;for(const k in q)if(a[k]<q[k])ok=false;if(!ok){ev.reqBlock++;continue}
     const it=G.forgeDirect(id,tr);if(!it)continue;
     if(G.canEquip(it)&&(!cur||G.powerWith(it)>G.powerOf(G.stats())))S.eq[it.slot]=it.id}
   if(S.inv.length>40)S.inv=S.inv.filter(i=>Object.values(S.eq).includes(i.id))};
 const upPass=()=>{if(opts.noUp||saving)return;let guard=0;while(guard++<60){const eq=Object.values(S.eq).map(id=>S.inv.find(i=>i.id===id)).filter(Boolean).filter(i=>G.canUp(i)&&i.t>=S.maxReg-1);if(!eq.length)break;eq.sort((a,b)=>G.upCost(a).gold-G.upCost(b).gold);if(!G.doUp(eq[0]))break}};
 const step=500;let deathsSeen=0;
 while(t<opts.minutes*60000){
  S=G.S;
  if(!opts.noQuest){let g=0;while(G.curQ().ck()&&g++<5){ev.quests.push([G.curQ().t,+(t/60000).toFixed(1)]);G.claimQ()}}
  if(!opts.noAlly){G.checkMeet&&0;for(const id in G.ALLY){if(!S.allies[id]&&S.reg>=G.ALLY[id].reg){S.allies[id]=1;S.ak[id]=0}if(S.allies[id]){const p=G.allyProg(id);if(p[1]&&p[0]>=p[1])G.allyClaim(id,true)}}}else{S.allies={}}
  if(G.oldMats().length>8)G.tradeOld();
  if(!opts.sword||S.forged===0)forgePass();
  if(!opts.sword)upPass();
  G.syncA();
  if(S.anv<10&&S.gold>400*Math.pow(2,S.anv-1)*3){S.gold-=Math.round(400*Math.pow(2,S.anv-1));S.anv++}
  if(opts.pet&&S.bossWon[1]){const p="tartaruga",lv=S.pets[p]||0,c=lv?Math.round(300*.5*Math.pow(1.45,lv)):300;if(S.gold>c*4&&lv<20){S.gold-=c;S.pets[p]=lv+1;S.pet=p}}
  if(S.maxReg>S.reg&&!G.boss){G.travel(S.maxReg)}
  if(S.stage>=9&&!G.boss&&!S.bossWon[S.reg]){const wc=G.winChance(S.reg,20);if(t-lastBoss>3*60000||wc>=.6){lastBoss=t;G.boss=true;S.kills=0;G.A.h.hp=G.A.h.max;G.spawn()}}
  const hp0=G.A.h.hp;G.tick(step);t+=step*S.spd;
  for(const r in S.bossWon)if(!ev.bosses[r]){ev.bosses[r]=+(t/60000).toFixed(1);ev.ratio=(ev.ratio||[]);ev.ratio.push(Object.keys(S.allies).length)}
  if(S.maxReg!==lastMax){lastMax=S.maxReg;stuckSince=t}
 }
 const st=G.A.st,si=G.setInfo();
 return{ratio:ev.ratio,bosses:ev.bosses,maxReg:S.maxReg,hlv:S.hlv,lv:S.lv,attrs:st.a,P:G.powerOf(st),rec:G.recPower(S.maxReg*10,true),set:si,ups:S.ups,stuckMin:+((t-stuckSince)/60000).toFixed(1),reqBlock:ev.reqBlock,matBlock:ev.matBlock,q:S.q,quests:ev.quests.slice(-4),
  skills:G.skillsEq().join(","),gear:Object.values(S.eq).map(id=>{const i=S.inv.find(x=>x.id===id);return i?`${i.n}+${i.up}`:""}).join(" | ")}}
