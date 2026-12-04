import sys,json
from playwright.sync_api import sync_playwright
bot=open('/tmp/bot4.js').read()
cls=sys.argv[1];opts=json.loads(sys.argv[2]);runs=int(sys.argv[3]) if len(sys.argv)>3 else 1
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto("file:///home/claude/tanren/index.html");pg.evaluate("localStorage.clear()");pg.reload();pg.wait_for_timeout(200)
    n=0
    while pg.is_visible("#sayNext") and n<12: pg.click("#sayNext");n+=1;pg.wait_for_timeout(50)
    pg.click(f"[data-cls={cls}]");pg.evaluate("()=>{window.__tanren.S.seen=Object.fromEntries([...Array(40).keys()].map(k=>[k,1]))}")
    pg.wait_for_timeout(600)
    n=0
    while pg.is_visible("#sayNext") and n<12: pg.click("#sayNext");n+=1;pg.wait_for_timeout(50)
    for run in range(1,runs+1):
        r=pg.evaluate(bot,opts)
        g=pg.evaluate("window.__tanren.eaGain()")
        f=lambda x:f"{x:.3g}"
        print(f"[{cls} {opts.get('tag','')}] volta {run}: regiao {r['maxReg']} | chefes(min) {r['bosses']} | heroi {r['hlv']} {r['attrs']} | ferreiro {r['lv']} | poder {f(r['P'])} vs chefe {f(r['rec'])} | conj {r['set']['n']}+{r['set']['p']}% | aprim {r['ups']} | parado {r['stuckMin']}min | bloqueio req {r['reqBlock']} mat {r['matBlock']} | missao {r['q']} | renascer {g}")
        print("     aliados ao vencer chefe:",r.get('ratio'));print("     hab:",r['skills'],"|",r['gear'][:300])
        if runs>1:
            if g<=0: break
            pg.evaluate("""()=>{const G=window.__tanren;G.doRebirth();const S=G.S;let spent=true;while(spent){spent=false;for(const t of ["dano","vida","heranca","pressa","fortuna","maos"]){const c=G.talCost(t);if(S.ea>=c){S.ea-=c;S.tal[t]=(S.tal[t]||0)+1;spent=true}}}}""")
    if errs: print("ERR",errs[:3])
    b.close()
