{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
// 매체 정의: 이름, 색, 묶음
const M={tv:['지상파','#23408e','TV'],catv:['케이블','#6f94e3','TV'],jtbc:['종편','#b3c5f3','TV'],radio:['라디오','#2f9488','라디오'],news:['신문','#b98a2f','인쇄'],mag:['잡지','#e2c98c','인쇄'],banner:['배너','#f2a08d','디지털'],video:['동영상','#dc4a3a','디지털'],ott:['OTT','#8c2140','디지털']};
const MK=Object.keys(M);
let D,IDX,N,A,Y0;const S={};
const LS={get(k){try{return JSON.parse(localStorage.getItem('radar.'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('radar.'+k,JSON.stringify(v))}catch(e){}}};
const save=()=>LS.set(D.id,{adj:S.adj,kinds:[...S.kinds],off:[...S.off],ms:[...S.ms],f:S.f,t:S.t,sc:S.sc});
const Y=i=>Y0+Math.floor(i/12),Mo=i=>i%12+1,ym=i=>`${Y(i)}.${String(Mo(i)).padStart(2,'0')}`;
const fm=v=>v>=100?Math.round(v).toLocaleString():v>=.05?v.toFixed(1):v>0?'0.1 미만':'0';
const man=v=>Math.max(1,Math.round(v*1e4)).toLocaleString(),sm=v=>v>0&&v<.05;
const fe=v=>sm(v)?man(v)+'만':fm(v)+'억',won=v=>sm(v)?man(v)+'만 원':fm(v)+'억 원';
const tf=v=>!v?'-':v<.05?v.toFixed(2):fm(v);
const unit=()=>D.unit||'브랜드';
const pct=(ad,m)=>S.adj[ad]?.[m]??S.adj.all[m];

/* ---------- 집계 (억 원) ---------- */
let C={};const reset=()=>{C={}};
const use=r=>S.kinds.has(r.k)&&S.ms.has(r.m);
function agg(rows){const o={};for(const m of MK)o[m]=new Float64Array(N);for(const r of rows){if(!use(r))continue;const p=pct(r.a,r.m)/100;const a=o[r.m];for(const[i,v]of r.v)a[i]+=v*p/1e5}return o}
const ad=id=>C['a'+id]??=agg(D.R.filter(r=>r.a===id));
function camps(id){return C['c'+id]??=(()=>{const g={};for(const r of D.R)if(r.a===id&&use(r))(g[r.k+'|'+r.c]??=[]).push(r);return Object.entries(g).map(([k,rs])=>{const s=agg(rs);return{k,n:rs[0].c,kind:rs[0].k,a:id,s,t:tot(s)}}).filter(c=>c.t>0).sort((a,b)=>b.t-a.t)})()}
const sr=(a,f=S.f,t=S.t)=>{let s=0;for(let i=f;i<=t;i++)s+=a[i];return s};
const tot=(s,f=S.f,t=S.t)=>MK.reduce((q,m)=>q+sr(s[m],f,t),0);
const on=()=>A.filter(a=>!S.off.has(a.id));
const yrs=()=>{const o=[];for(let y=Y(S.f);y<=Y(S.t);y++)o.push([y,Math.max(S.f,(y-Y0)*12),Math.min(S.t,(y-Y0)*12+11)]);return o};
const yl=q=>q[2]-q[1]===11?`${q[0]}년`:q[1]===q[2]?`${q[0]}년 ${Mo(q[1])}월`:`${q[0]}년 ${Mo(q[1])}~${Mo(q[2])}월`;
function yoy(s){const f=Math.max(S.f,(Y(S.t)-Y0)*12);if(f<12)return'';const a=tot(s,f,S.t),b=tot(s,f-12,S.t-12),h=String(Y(S.t)).slice(2)+'년 ';if(!a)return h+'집행 없음';if(!b)return h+'신규 집행';const p=(a/b-1)*100;return`${h}전년 동기 ${p>=0?'▲':'▼'} ${Math.abs(p)>=1000?(a/b).toFixed(0)+'배':Math.abs(p).toFixed(0)+'%'}`}

/* ---------- 말풍선 ---------- */
const tip=$('#tip'),hide=()=>tip.style.opacity=0;
const show=(e,h)=>{tip.innerHTML=h;tip.style.opacity=1;const r=tip.getBoundingClientRect();tip.style.left=Math.min(innerWidth-r.width-8,e.clientX+14)+'px';tip.style.top=Math.max(8,e.clientY-r.height-10)+'px'};
const say=t=>{const m=$('#msg');m.textContent=t;m.style.opacity=1;clearTimeout(say.t);say.t=setTimeout(()=>m.style.opacity=0,3200)};
const line=(m,v)=>`<div><span><i class="s" style="background:${M[m][1]}"></i>${M[m][0]}</span><span>${fe(v)}</span></div>`;

/* ---------- 상단 조작 ---------- */
const opt=(a,b,v)=>Array.from({length:b-a+1},(_,k)=>`<option value="${a+k}" ${a+k===v?'selected':''}>${a+k}</option>`).join('');
function bar(){const all=MK.length===S.ms.size,na=on().length,y1=Y(N-1),adjd=Object.values(S.adj).some(o=>Object.values(o).some(v=>v!==100));
 const P=(id,label,body,r='')=>`<div class="pw"><button class="bt ${id==='dl'?'k':''}" data-p="${id}" aria-expanded="${S.pop===id}">${label}</button>${S.pop===id?`<div class="pop ${r}">${body()}</div>`:''}</div>`;
 $('#bar').innerHTML=`<div class="logo"><svg viewBox="0 0 22 22" aria-hidden="true"><rect x="1" y="11" width="5" height="10" fill="#23408e"/><rect x="8.5" y="5" width="5" height="16" fill="#b98a2f"/><rect x="16" y="1" width="5" height="20" fill="#dc4a3a"/></svg>광고비 레이더</div>`
 +P('an',`${esc(D.name)} <small>▾</small>`,()=>`<h3>저장된 분석</h3>${IDX.map(a=>`<button class="it" data-an="${a.id}" aria-pressed="${a.id===D.id}">${esc(a.name)}<small>${esc(a.desc)}</small></button>`).join('')}<button class="bt k" data-x="new" style="width:100%;justify-content:center;margin-top:6px">새 분석 만들기</button>`)
 +P('pe',`${ym(S.f)} ~ ${ym(S.t)}`,()=>`<h3>분석 기간</h3>${[['f','시작'],['t','종료']].map(([k,l])=>`<div class="row">${l}<select data-k="${k}y" aria-label="${l} 연도">${opt(Y0,y1,Y(S[k]))}</select>년<select data-k="${k}m" aria-label="${l} 월">${opt(1,12,Mo(S[k]))}</select>월</div>`).join('')}<div class="row" style="margin-top:12px;flex-wrap:wrap"><button class="ch" data-q="0,${N-1}">전체</button>${Array.from({length:y1-Y0+1},(_,k)=>y1-k).map(y=>`<button class="ch" data-q="${(y-Y0)*12},${Math.min(N-1,(y-Y0)*12+11)}">${y}년</button>`).join('')}<button class="ch" data-q="${N-12},${N-1}">최근 12개월</button></div>`)
 +P('ad',`${unit()} <small>${na===A.length?'전체 '+na:na+'개'}</small>`,()=>D.groups.map(g=>`<div class="g"><span>${esc(g.name)}</span>${g.id==='own'?'':`<button data-gt="${g.id}">모두 켜기/끄기</button>`}</div>`+A.filter(a=>a.g===g.id).map(a=>`<label><input type="checkbox" data-ad="${a.id}" ${S.off.has(a.id)?'':'checked'} ${a.g==='own'?'disabled':''}>${esc(a.n)} <span class="hint">${esc(a.co)}</span></label>`).join('')).join(''))
 +P('me',`매체 <small>${all?'전체':S.ms.size+'개'}</small>`,()=>['TV','라디오','인쇄','디지털'].map(c=>`<div class="g"><span>${c}</span></div>`+MK.filter(m=>M[m][2]===c).map(m=>`<label><input type="checkbox" data-m="${m}" ${S.ms.has(m)?'checked':''}><i class="s" style="background:${M[m][1]}"></i>${M[m][0]}</label>`).join('')).join(''))
 +(D.kinds.length<2?'':P('ki',`집계 범위 <small>${S.kinds.size===1?D.kinds[0].name+'만':'+'+(S.kinds.size-1)}</small>`,()=>`<h3>무엇까지 더할까요</h3>${D.kinds.map(k=>`<label style="align-items:start"><input type="checkbox" data-ki="${k.id}" ${S.kinds.has(k.id)?'checked':''} ${k.id==='b'?'disabled':''} style="margin-top:4px"><span><b>${esc(k.name)}</b><br><span class="hint">${esc(k.desc)}</span></span></label>`).join('')}`))
 +`<div class="sp"></div><button class="bt" data-x="adj">보정치 설정 <small>${adjd?'적용 중':'100%'}</small></button>`
 +P('dl','자료 받기',()=>`<h3>지금 보는 조건 그대로 받기</h3><button class="it" data-dl="xl">엑셀<small>연도·매체 요약, 월별, 캠페인, 원본</small></button><button class="it" data-dl="png">집행 보드 이미지<small>PPT에 넣을 PNG</small></button>`,'r')}

/* ---------- 집행 보드 ---------- */
function cols(s,W,H,max,o={}){const n=S.t-S.f+1,bw=W/n,pad=o.pad??18,g=Math.min(1.4,bw*.12);let h='',pk=0,pi=S.f,gr='';
 for(let i=S.f;i<=S.t;i++){if(Mo(i)===1&&i>S.f)gr+=`<line x1="${(i-S.f)*bw}" x2="${(i-S.f)*bw}" y1="0" y2="${H}" stroke="#d6d9dc"/>`;let y=H,T=0;for(const m of MK){const v=s[m][i];if(!v)continue;const hh=v/max*(H-pad);y-=hh;T+=v;h+=`<rect x="${((i-S.f)*bw+g).toFixed(1)}" y="${y.toFixed(2)}" width="${(bw-g*2).toFixed(1)}" height="${Math.max(.5,hh).toFixed(2)}" fill="${M[m][1]}"/>`}if(T>pk){pk=T;pi=i}}
 if(o.lab&&!pk)return gr+`<text x="${W/2}" y="${H/2+5}" text-anchor="middle" font-size="13" fill="#83888d">확인된 집행 없음</text>`;if(!o.lab)return gr+h;const px=(pi-S.f+.5)*bw,an=px<48?'start':px>W-48?'end':'middle';
 return gr+h+`<text x="${an==='start'?1:an==='end'?W-1:px}" y="${Math.max(12,H-pk/max*(H-pad)-5)}" text-anchor="${an}" font-size="13" font-weight="700" fill="#17181a" stroke="#fff" stroke-width="3" paint-order="stroke">${Mo(pi)}월 ${fe(pk)}</text>`}
const pkm=s=>{let q=0;for(let i=S.f;i<=S.t;i++)q=Math.max(q,MK.reduce((a,m)=>a+s[m][i],0));return q};
function lanes(){const L=[];for(const g of D.groups){const as=on().filter(a=>a.g===g.id).sort((a,b)=>tot(ad(b.id))-tot(ad(a.id)));if(!as.length)continue;if(g.id!=='own')L.push({h:g,as});
 for(const a of as){L.push({l:1,n:a.n,p:a.p,co:a.co,a:a.id,s:ad(a.id),own:g.id==='own',c:camps(a.id).length});if(S.open.has(a.id)){const cs=camps(a.id),k=S.full.has(a.id)?cs.length:8;for(const c of cs.slice(0,k))L.push({l:2,n:c.n,s:c.s});if(cs.length>8)L.push({more:a.id,k:cs.length-8,full:S.full.has(a.id)})}}}return L}
function render(){
 reset();bar();const L=lanes(),as=on(),T=as.reduce((q,a)=>q+tot(ad(a.id)),0),own=A.find(a=>a.g==='own'),rk=[...as].sort((a,b)=>tot(ad(b.id))-tot(ad(a.id))),me=rk.indexOf(own)+1,ot=tot(ad(own.id)),t1=rk[0]===own?rk[1]:rk[0];
 const few=as.filter(a=>tot(ad(a.id))>0).length<3,cmp=!t1||!ot?'':me===1?`2위 ${t1.n}의 ${(ot/tot(ad(t1.id))).toFixed(1)}배`:`1위 ${t1.n}의 ${(ot/tot(ad(t1.id))*100).toFixed(0)}%`;
 $('#m').innerHTML=`<div class="ah"><div><h1>${ot?`${esc(own.n)}, ${as.length}개 ${unit()} 중 ${me}위${cmp?', '+esc(cmp):''}`:`${esc(own.n)}${own.p?' '+esc(own.p):''}, 확인된 집행 없음`}</h1><p>${ym(S.f)} ~ ${ym(S.t)} ${ot?`합계 ${won(ot)}, 전체 ${won(T)}의 ${(ot/T*100||0).toFixed(1)}%.`:`${as.length}개 ${unit()} 합계 ${won(T)}.`} ${Object.values(S.adj).some(o=>Object.values(o).some(v=>v!==100))?'보정치 적용 금액입니다.':'보정 전 조사 금액입니다.'}</p>${D.note?`<p>${esc(D.note)}</p>`:''}</div></div>
 <div class="tool"><div class="lg">${MK.filter(m=>S.ms.has(m)).map(m=>`<span><i class="s" style="background:${M[m][1]}"></i>${M[m][0]}</span>`).join('')}</div><div class="seg" role="group" aria-label="세로 눈금"><button data-sc="same" aria-pressed="${S.sc==='same'}">같은 눈금으로 비교</button><button data-sc="each" aria-pressed="${S.sc==='each'}">${unit()}별 눈금</button></div></div>
 <div class="bdw"><div class="bd"><div class="ln hd"><div>${unit()}</div><div id="ax" style="padding:0!important;height:34px"></div><div style="padding-left:20px">매체 비중</div></div>
 ${L.map((r,i)=>{if(r.h){const g=r.as.reduce((q,a)=>q+tot(ad(a.id)),0);return`<div class="gh">${esc(r.h.name)} <small>${r.as.length}개 ${unit()}, ${won(g)} (${(g/T*100||0).toFixed(0)}%)</small></div>`}
  if(r.more)return`<div class="more"><button data-full="${r.more}">${r.full?'상위 8개만 보기':`나머지 ${r.k}개 캠페인 더 보기`}</button></div>`;
  const t=tot(r.s),mm=MK.map(m=>[m,sr(r.s[m])]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]),ex=S.open.has(r.a);
  return`<div class="ln s${r.l} ${r.own?'own':''}"><div>${r.l===1?`<button class="nm" data-o="${r.a}" aria-expanded="${ex}" title="${esc(r.co)} 캠페인 ${r.c}개">${esc(r.n)}${r.c?'<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>':''}</button>`:`<span class="nm">${esc(r.n)}</span>`}<span class="big">${sm(t)?man(t)+'<small>만 원</small>':fm(t)+'<small>억 원</small>'}</span>${r.l===1?`<span class="yo">${r.p?esc(r.p):yoy(r.s)}</span>`:''}</div><svg class="c" data-i="${i}" height="${r.l===1?86:46}" role="img" aria-label="${esc(r.n)} 월별 광고비"></svg><div class="mx">${r.l===1?mm.slice(0,4).map(([m,v])=>`<div class="mxr"><span>${M[m][0]}</span><i style="background:${M[m][1]};width:${v/mm[0][1]*100}%"></i><b>${(v/t*100).toFixed(0)}%</b></div>`).join('')||'<span class="hint">-</span>':`<div class="stk">${MK.map(m=>[m,sr(r.s[m])]).filter(x=>x[1]).map(([m,v])=>`<i style="background:${M[m][1]};flex:${v} 0 0" title="${M[m][0]} ${fe(v)}"></i>`).join('')}</div>`}</div></div>`}).join('')}</div></div>
 <div class="two" ${few?'style="grid-template-columns:minmax(0,1fr)"':''}>${few?'':'<section><div class="sh"><h2>연도별 순위 변화</h2></div><svg id="bump" width="100%"></svg></section>'}<section><div class="sh"><h2>캠페인 순위</h2><input class="srch" id="cq" type="search" placeholder="캠페인·현장·브랜드 검색" value="${esc(S.q)}" aria-label="캠페인 검색"></div><div id="cl"></div></section></div>
 <section class="t"><div class="sh"><h2>표로 보기 <small style="font-weight:500;color:var(--sub);font-size:14px">단위: 억 원</small></h2><div class="seg">${[['y','연도별'],['m','매체별'],['mo','월별']].map(([k,l])=>`<button data-tb="${k}" aria-pressed="${S.tb===k}">${l}</button>`).join('')}</div></div><div class="scroll" id="tb"></div></section>`;
 draw(L);bump();clist();table();$('#src').textContent=D.source}
function draw(L){const el=$('svg.c');if(!el)return;const W=el.clientWidth,n=S.t-S.f+1,max=S.sc==='same'?Math.max(...L.filter(r=>r.l===1).map(r=>pkm(r.s)))||1:0;
 $('#ax').innerHTML=`<svg width="100%" height="34">${yrs().map(q=>`<text x="${(q[1]-S.f)/n*W+5}" y="22" font-size="14" font-weight="700" fill="#17181a">${W/n*(q[2]-q[1]+1)>40?q[0]:''}</text>`).join('')}</svg>`;
 $$('svg.c').forEach(e=>{const r=L[+e.dataset.i],H=+e.getAttribute('height');e.innerHTML=cols(r.s,W,H,r.l===1&&max?max:pkm(r.s)||1,{lab:r.l===1,pad:r.l===1?19:7});
  e.onpointermove=v=>{const i=S.f+Math.min(n-1,Math.max(0,Math.floor((v.clientX-e.getBoundingClientRect().left)/W*n))),x=MK.map(m=>[m,r.s[m][i]]).filter(q=>q[1]>0);show(v,`<b>${esc(r.n)} ${Y(i)}년 ${Mo(i)}월</b>${x.map(q=>line(...q)).join('')||'<div>집행 없음</div>'}${x.length>1?`<div class="t"><span style="color:#fff">Total</span><span>${fe(x.reduce((a,q)=>a+q[1],0))}</span></div>`:''}`)};e.onpointerleave=hide})}

/* ---------- 순위 변화 ---------- */
function bump(){const e=$('#bump');if(!e)return;const W=e.clientWidth,as=on(),ys=yrs(),rh=40,H=34+as.length*rh+6;e.setAttribute('height',H);const R=ys.map(q=>[...as].map(a=>[a,tot(ad(a.id),q[1],q[2])]).sort((x,y)=>y[1]-x[1]));
 const X=k=>ys.length>1?16+k*(W-150)/(ys.length-1):16,YY=r=>48+r*rh;let h=ys.map((q,k)=>`<text x="${X(k)}" y="18" text-anchor="${k?'middle':'start'}" font-size="13" font-weight="700" fill="#5a5f64">${q[0]}${q[2]-q[1]<11?`(${Mo(q[1])}~${Mo(q[2])}월)`:''}</text>`).join('');
 for(const a of [...as].sort((x,y)=>(x.g==='own')-(y.g==='own'))){const P=R.map((r,k)=>[X(k),YY(r.findIndex(z=>z[0]===a)),r.find(z=>z[0]===a)[1]]),o=a.g==='own',c=o?'#dc4a3a':'#b4b9be';for(let k=1;k<P.length;k++){const[p,q]=[P[k-1],P[k]],m=(p[0]+q[0])/2;h+=`<path d="M${p[0]} ${p[1]}C${m} ${p[1]} ${m} ${q[1]} ${q[0]} ${q[1]}" fill="none" stroke="${c}" stroke-width="${o?4:2}" ${q[2]&&p[2]?'':'stroke-dasharray="3 4" opacity=".55"'}/>`}
  h+=P.map((p,k)=>`<g data-t="${esc(a.n)}|${yl(ys[k])}|${p[2]}"><circle cx="${p[0]}" cy="${p[1]}" r="11" fill="${p[2]?o?'#dc4a3a':'#5a6066':'#fff'}" stroke="${p[2]?'none':'#c6cace'}"/><text x="${p[0]}" y="${p[1]+4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="${p[2]?'#fff':'#9aa0a5'}">${p[2]?R[k].findIndex(z=>z[0]===a)+1:'-'}</text></g>`).join('');const z=P.at(-1);h+=`<text x="${z[0]+19}" y="${z[1]+5}" font-size="13.5" font-weight="${o?800:500}" fill="${o?'#c23a2b':'#2d3033'}">${esc(a.n)} <tspan fill="#83888d" font-weight="500">${fe(z[2])}</tspan></text>`}
 e.innerHTML=h;$$('g[data-t]',e).forEach(g=>{g.onpointermove=v=>{const[a,b,c]=g.dataset.t.split('|');show(v,`<b>${esc(a)}</b><div><span>${b}</span><span>${won(+c)}</span></div>`)};g.onpointerleave=hide})}

/* ---------- 캠페인 순위 ---------- */
const allc=()=>C.all??=on().flatMap(a=>camps(a.id).map(c=>({...c,an:a.n}))).sort((a,b)=>b.t-a.t);
function clist(){const q=S.q.replace(/\s/g,'').toLowerCase(),L=allc().filter(c=>!q||(c.n+c.an).replace(/\s/g,'').toLowerCase().includes(q)),mx=L[0]?.t||1,k=S.cn;
 $('#cl').innerHTML=L.slice(0,k).map((c,i)=>{let a=-1,b=0;for(let j=S.f;j<=S.t;j++)if(MK.some(m=>c.s[m][j]>0)){if(a<0)a=j;b=j}return`<div class="cp"><b>${i+1}</b><span><b>${esc(c.n)}</b><small>${esc(c.an)}, ${ym(a)}${a===b?'':' ~ '+ym(b)}</small></span><div style="width:${Math.max(3,c.t/mx*100)}%"><div class="stk">${MK.map(m=>[m,sr(c.s[m])]).filter(x=>x[1]).map(([m,v])=>`<i style="background:${M[m][1]};flex:${v} 0 0" title="${M[m][0]} ${fe(v)}"></i>`).join('')}</div></div><b>${fe(c.t)}</b></div>`}).join('')+(L.length?`<p class="hint" style="padding-top:10px">${L.length.toLocaleString()}개 중 ${Math.min(k,L.length)}개 표시 ${L.length>k?'<button data-cm="1" style="color:#2d59b8;font-weight:600;margin-left:8px">더 보기</button>':''}</p>`:'<p class="hint">찾는 캠페인이 없습니다. 기간이나 집계 범위를 넓혀 보세요.</p>')}

/* ---------- 표 ---------- */
function grid(kind){const as=on();let H,f;if(kind==='y'){const ys=yrs();H=ys.map(yl);f=s=>ys.map(q=>tot(s,q[1],q[2]))}else if(kind==='m'){const ms=MK.filter(m=>S.ms.has(m));H=ms.map(m=>M[m][0]);f=s=>ms.map(m=>sr(s[m]))}else{const is=Array.from({length:S.t-S.f+1},(_,k)=>S.f+k);H=is.map(i=>`${String(Y(i)).slice(2)}.${String(Mo(i)).padStart(2,'0')}`);f=s=>is.map(i=>MK.reduce((q,m)=>q+s[m][i],0))}
 return{H,G:D.groups.map(g=>({g,rows:as.filter(a=>a.g===g.id).map(a=>({a,v:f(ad(a.id)),t:tot(ad(a.id))})).sort((x,y)=>y.t-x.t)})).filter(x=>x.rows.length)}}
function table(){const{H,G}=grid(S.tb),all=G.flatMap(g=>g.rows),sm=H.map((_,i)=>all.reduce((q,r)=>q+r.v[i],0));
 $('#tb').innerHTML=`<table><thead><tr><th>${unit()}</th>${H.map(h=>`<th>${h}</th>`).join('')}<th>Total</th></tr></thead><tbody>${G.map(g=>(g.g.id==='own'?'':`<tr class="gr"><td>${esc(g.g.name)}</td><td colspan="${H.length+1}"></td></tr>`)+g.rows.map(r=>`<tr class="${g.g.id==='own'?'o':''}"><td>${esc(r.a.n)}</td>${r.v.map(v=>`<td>${tf(v)}</td>`).join('')}<td>${tf(r.t)}</td></tr>`).join('')).join('')}<tr class="t"><td>Total</td>${sm.map(v=>`<td>${tf(v)}</td>`).join('')}<td>${tf(sm.reduce((a,b)=>a+b,0))}</td></tr></tbody></table>`}

/* ---------- 보정치 ---------- */
function drawer(){const g=S.scope,cur=m=>g==='all'?S.adj.all[m]:pct(g,m),raw={};for(const m of MK)raw[m]=[];for(const r of D.R)if(S.kinds.has(r.k)&&(g==='all'?!S.off.has(r.a):r.a===g)){let q=0;for(const[i,v]of r.v)if(i>=S.f&&i<=S.t)q+=v/1e5;raw[r.m].push([r.a,q])}
 $('#ov').innerHTML=`<div class="dim" data-x="close"></div><aside class="dr" role="dialog" aria-modal="true" aria-label="보정치 설정"><div class="row" style="justify-content:space-between"><h2>보정치 설정</h2><button class="bt" data-x="close">닫기</button></div><p>조사 금액에 곱할 비율을 넣으면 화면과 내려받는 자료에 바로 반영됩니다. TV·라디오는 보너스 적용 전 제시단가 기준입니다. 원본은 바뀌지 않습니다.</p>
 <select id="sc" aria-label="적용 대상"><option value="all">모두 공통</option>${A.map(a=>`<option value="${a.id}" ${a.id===g?'selected':''}>${esc(a.n)}만 따로${S.adj[a.id]?' (설정됨)':''}</option>`).join('')}</select>
 <div class="sum"><span>조사 금액<br><b id="s0"></b></span><span style="text-align:right">보정 후<br><b id="s1"></b></span></div>
 ${MK.map(m=>`<div class="ar"><span><i class="s" style="background:${M[m][1]}"></i>${M[m][0]}</span><div><div class="ab"><i class="g" style="background:${M[m][1]}"></i><i style="background:${M[m][1]}"></i></div><small></small></div><div class="n"><input id="r-${m}" type="number" inputmode="decimal" min="0" max="500" step="any" value="${cur(m)}" data-r="${m}" aria-label="${M[m][0]} 보정치 퍼센트"></div></div>`).join('')}
 <div class="row" style="margin-top:16px"><button class="bt" data-x="reset">${g==='all'?'모두 100%로':'공통 값으로 되돌리기'}</button></div><p style="margin-top:14px;font-size:13px">설정은 이 브라우저에 저장됩니다.</p></aside>`;
 const up=()=>{const R=MK.map(m=>[raw[m].reduce((q,x)=>q+x[1],0),raw[m].reduce((q,x)=>q+x[1]*pct(x[0],m)/100,0)]),mx=Math.max(...R.flat())||1;$$('.ar').forEach((e,i)=>{const[a,b]=$$('.ab i',e);a.style.width=R[i][0]/mx*100+'%';b.style.width=R[i][1]/mx*100+'%';$('small',e).textContent=`${fe(R[i][0])} → ${fe(R[i][1])}`});$('#s0').textContent=fm(R.reduce((q,x)=>q+x[0],0))+'억 원';$('#s1').textContent=fm(R.reduce((q,x)=>q+x[1],0))+'억 원'};up();
 $('#sc').onchange=e=>{S.scope=e.target.value;drawer()};$$('[data-r]').forEach(i=>i.oninput=()=>{(S.adj[g]??={})[i.dataset.r]=Math.min(500,Math.max(0,+i.value||0));save();up();clearTimeout(drawer.t);drawer.t=setTimeout(render,120)})}

/* ---------- 새 분석 요청 ---------- */
function neu(){$('#ov').innerHTML=`<div class="dim" data-x="close"></div><section class="nw" role="dialog" aria-modal="true" aria-label="새 분석"><h2>새 분석 만들기</h2><p class="hint" style="margin-top:6px">아덱스와 리서치애드는 로그인한 회사 PC에서만 열려 사이트가 직접 수집할 수 없습니다. 조건을 채우면 Claude 대화에 붙여 넣을 요청문이 만들어지고, 수집이 끝나면 이 분석이 목록에 추가됩니다.</p><dl>
 <dt>분석 이름</dt><dd><input id="n1" placeholder="예: 커피 프랜차이즈 경쟁PT"></dd><dt>기준 광고주</dt><dd><input id="n2" placeholder="광고주 또는 브랜드 이름"></dd><dt>경쟁사</dt><dd><input id="n3" placeholder="쉼표로 구분해 입력"></dd>
 <dt>분석 단위</dt><dd class="one" id="n4">${['광고주','브랜드','캠페인까지'].map((x,i)=>`<button class="ch ${i===2?'on':''}">${x}</button>`).join('')}</dd>
 <dt>기간</dt><dd><input id="n5" value="${Y(N-1)-2}.01 ~ 최근 마감 월"></dd><dt>매체</dt><dd id="n6">${MK.map(m=>`<button class="ch on tg">${M[m][0]}</button>`).join('')}</dd></dl>
 <textarea id="n7" readonly aria-label="요청문"></textarea><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="bt" data-x="close">닫기</button><button class="bt k" id="n8">요청문 복사</button></div></section>`;
 const mk=()=>{const v=i=>$('#'+i).value.trim();$('#n7').value=`광고비 레이더에 새 분석을 추가해 주세요.\n- 분석 이름: ${v('n1')||'(미정)'}\n- 기준 광고주: ${v('n2')||'(미정)'}\n- 경쟁사: ${v('n3')||'(미정)'}\n- 분석 단위: ${$('#n4 .on').textContent}\n- 기간: ${v('n5')}\n- 매체: ${$$('#n6 .on').map(b=>b.textContent).join(', ')}\n- 기준: 아덱스 제시단가(보너스 적용 전), 디지털은 리서치애드, 마감된 달까지`};mk();
 $$('.nw input').forEach(i=>i.oninput=mk);$$('#n4 .ch').forEach(b=>b.onclick=()=>{$$('#n4 .ch').forEach(z=>z.classList.toggle('on',z===b));mk()});$$('.tg').forEach(b=>b.onclick=()=>{b.classList.toggle('on');mk()});
 $('#n8').onclick=async()=>{try{await navigator.clipboard.writeText($('#n7').value);say('요청문을 복사했습니다. Claude 대화에 붙여 넣으세요.')}catch(e){$('#n7').select();say('요청문을 선택했습니다. Ctrl+C로 복사하세요.')}}}

/* ---------- 내려받기 ---------- */
const dlc=window.claude?.use?window.claude.use('downloads').catch(()=>null):Promise.resolve(null);
async function out(name,blob){const d=await Promise.race([dlc,new Promise(r=>setTimeout(()=>r(null),4000))]);if(d){try{await d.save({filename:name,data:blob});say(name+' 저장을 요청했습니다.')}catch(e){say('저장이 취소되었습니다.')}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000);say(name+' 파일을 내려받습니다.')}
const fn=x=>`${D.name}_${ym(S.f)}-${ym(S.t)}_${x}`.replace(/[^\p{L}\p{N} ._-]/gu,'').replace(/\s+/g,'_');
const lib=()=>window.ExcelJS?Promise.resolve():new Promise((r,j)=>{const s=document.createElement('script');s.src='lib/exceljs.min.js';s.onload=r;s.onerror=j;document.head.append(s)});
async function xl(){say('엑셀을 만드는 중입니다.');await lib();const wb=new ExcelJS.Workbook(),thin={style:'thin',color:{argb:'FFE3E5E7'}},F={name:'맑은 고딕',size:10};
 const head=(r)=>r.eachCell(c=>{c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF43474B'}};c.font={...F,bold:true,color:{argb:'FFFFFFFF'}};c.alignment={horizontal:'center',vertical:'middle',wrapText:true}});
 const cells=(r,b,fill)=>r.eachCell({includeEmpty:true},c=>{c.font={...F,bold:!!b,color:{argb:fill==='FF2B2E31'?'FFFFFFFF':'FF17181A'}};c.border={bottom:thin};if(fill)c.fill={type:'pattern',pattern:'solid',fgColor:{argb:fill}}});
 const L=i=>{let s='';for(i++;i;i=Math.floor((i-1)/26))s=String.fromCharCode(65+(i-1)%26)+s;return s};
 const top=(ws,t,u)=>{ws.addRow([t]).font={...F,size:14,bold:true};ws.addRow([`기간 ${ym(S.f)} ~ ${ym(S.t)} / 단위 ${u} / 집계 범위: ${D.kinds.filter(k=>S.kinds.has(k.id)).map(k=>k.name).join(', ')}`]).font={...F,color:{argb:'FF5A5F64'}};ws.addRow([])};
 for(const[k,t]of[['y','연도별 요약'],['m','매체별 요약'],['mo','월별 합계']]){const ws=wb.addWorksheet(t,{views:[{state:'frozen',xSplit:3,ySplit:4,showGridLines:false}]}),{H,G}=grid(k);top(ws,`${D.name} ${t}`,'억 원');head(ws.addRow(['구분',unit(),D.unit?'상품':'회사',...H,'Total']));const a=5;for(const g of G)for(const r of g.rows){const n=ws.rowCount+1,x=ws.addRow([g.g.name,r.a.n,r.a.co,...r.v.map(v=>+v.toFixed(4)),{formula:`SUM(D${n}:${L(H.length+2)}${n})`,result:r.t}]);cells(x,g.g.id==='own',g.g.id==='own'?'FFF3F3F4':0)}
  const e=ws.rowCount,x=ws.addRow(['Total','','',...[...H,0].map((_,i)=>({formula:`SUM(${L(i+3)}${a}:${L(i+3)}${e})`}))]);cells(x,1,'FF2B2E31');ws.getColumn(1).width=13;ws.getColumn(2).width=13;ws.getColumn(3).width=24;for(let i=4;i<=H.length+4;i++){ws.getColumn(i).width=k==='mo'?8.5:14;ws.getColumn(i).numFmt='#,##0.0;-#,##0.0;"-"'}}
 {const ws=wb.addWorksheet('브랜드x매체x월',{views:[{state:'frozen',xSplit:2,ySplit:4,showGridLines:false}]}),is=Array.from({length:S.t-S.f+1},(_,k)=>S.f+k);top(ws,`${D.name} 브랜드 x 매체 x 월`,'억 원');head(ws.addRow(['브랜드','매체',...is.map(ym),'Total']));for(const a of on()){const s=ad(a.id);for(const m of MK)if(sr(s[m])>0){const n=ws.rowCount+1;cells(ws.addRow([a.n,M[m][0],...is.map(i=>+s[m][i].toFixed(4)),{formula:`SUM(C${n}:${L(is.length+1)}${n})`,result:sr(s[m])}]))}const n=ws.rowCount+1;cells(ws.addRow([a.n,'Total',...is.map(i=>+MK.reduce((q,m)=>q+s[m][i],0).toFixed(4)),{formula:`SUM(C${n}:${L(is.length+1)}${n})`,result:tot(s)}]),1,'FFF1F2F2')}ws.getColumn(1).width=13;ws.getColumn(2).width=10;for(let i=3;i<=is.length+3;i++){ws.getColumn(i).width=9;ws.getColumn(i).numFmt='#,##0.0;-#,##0.0;"-"'}}
 {const ws=wb.addWorksheet('캠페인',{views:[{state:'frozen',ySplit:4,showGridLines:false}]});top(ws,`${D.name} 캠페인별`,'억 원');head(ws.addRow(['순위','브랜드','캠페인(상품·현장)','집계 구분','첫 집행','마지막 집행',...MK.map(m=>M[m][0]),'Total']));allc().forEach((c,i)=>{let a=-1,b=0;for(let j=S.f;j<=S.t;j++)if(MK.some(m=>c.s[m][j]>0)){if(a<0)a=j;b=j}const n=ws.rowCount+1;cells(ws.addRow([i+1,c.an,c.n,D.kinds.find(k=>k.id===c.kind).name,ym(a),ym(b),...MK.map(m=>+sr(c.s[m]).toFixed(4)),{formula:`SUM(G${n}:O${n})`,result:c.t}]))});[6,12,40,22,10,11].forEach((w,i)=>ws.getColumn(i+1).width=w);for(let i=7;i<=16;i++){ws.getColumn(i).width=10;ws.getColumn(i).numFmt='#,##0.00;-#,##0.00;"-"'}ws.autoFilter={from:'A4',to:'P4'}}
 {const ws=wb.addWorksheet('raw data',{views:[{state:'frozen',ySplit:4}]}),is=Array.from({length:S.t-S.f+1},(_,k)=>S.f+k);top(ws,'보정 전 조사 금액','천원');head(ws.addRow(['출처','브랜드','집계 구분','캠페인(상품·현장)','매체','현재 보정치(%)',...is.map(ym),'Total']));for(const r of D.R)if(use(r)&&!S.off.has(r.a)){const o=new Map(r.v),v=is.map(i=>o.get(i)||0),t=v.reduce((a,b)=>a+b,0);if(t)ws.addRow([['banner','video','ott'].includes(r.m)?'리서치애드':'아덱스',A.find(a=>a.id===r.a).n,D.kinds.find(k=>k.id===r.k).name,r.c,M[r.m][0],pct(r.a,r.m),...v,t])}[11,12,20,38,9,14].forEach((w,i)=>ws.getColumn(i+1).width=w);for(let i=7;i<=is.length+7;i++){ws.getColumn(i).width=11;ws.getColumn(i).numFmt='#,##0;-#,##0;"-"'}ws.autoFilter={from:'A4',to:{row:4,column:is.length+7}}}
 await out(fn('광고비')+'.xlsx',new Blob([await wb.xlsx.writeBuffer()],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}))}
async function png(){const L=lanes().filter(r=>r.l===1),W=1600,lx=210,cw=1180,H0=112,rh=74,H=H0+L.length*rh+46,n=S.t-S.f+1,mx=S.sc==='same'?Math.max(...L.map(r=>pkm(r.s)))||1:0;let x=0,b=`<rect width="${W}" height="${H}" fill="#fff"/><text x="24" y="42" font-size="26" font-weight="800">${esc(D.name)}</text><text x="24" y="66" font-size="14" fill="#5a5f64">${ym(S.f)} ~ ${ym(S.t)}, 단위 억 원${mx?'':', 브랜드별 눈금'}</text>`;
 for(const m of MK.filter(m=>S.ms.has(m))){b+=`<rect x="${1000+x}" y="31" width="12" height="12" rx="3" fill="${M[m][1]}"/><text x="${1017+x}" y="42" font-size="13" fill="#5a5f64">${M[m][0]}</text>`;x+=62}
 b+=yrs().map(q=>`<text x="${lx+(q[1]-S.f)/n*cw+4}" y="${H0-10}" font-size="14" font-weight="700">${q[0]}</text>`).join('')+`<rect x="24" y="${H0-2}" width="${W-48}" height="2.5"/>`;
 L.forEach((r,i)=>{const y=H0+i*rh,t=tot(r.s);let q=0;b+=`${r.own?`<rect x="24" y="${y+1}" width="${W-48}" height="${rh-1}" fill="#f3f3f4"/>`:''}<text x="34" y="${y+28}" font-size="16" font-weight="750">${esc(r.n)}</text><text x="34" y="${y+54}" font-size="20" font-weight="750">${sm(t)?man(t):fm(t)}<tspan font-size="13" dx="3">${sm(t)?'만 원':'억 원'}</tspan></text><g transform="translate(${lx},${y+4})">${cols(r.s,cw,rh-4,mx||pkm(r.s)||1,{lab:1})}</g>`;for(const m of MK){const v=t?sr(r.s[m])/t*160:0;if(v){b+=`<rect x="${1412+q}" y="${y+30}" width="${Math.max(.5,v-.8)}" height="14" fill="${M[m][1]}"/>`;q+=v}}b+=`<line x1="24" x2="${W-24}" y1="${y+rh}" y2="${y+rh}" stroke="#e3e5e7"/>`});
 b+=`<text x="24" y="${H-16}" font-size="12" fill="#83888d">자료: Nielsen ADEX, 리서치애드</text>`;
 const u='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" font-family="'Pretendard Variable',Pretendard,'Malgun Gothic','Noto Sans KR',sans-serif" fill="#17181a">${b}</svg>`),im=new Image;await new Promise((r,j)=>{im.onload=r;im.onerror=j;im.src=u});const c=document.createElement('canvas');c.width=W*2;c.height=H*2;const g=c.getContext('2d');g.scale(2,2);g.drawImage(im,0,0);await out(fn('집행보드')+'.png',await new Promise(r=>c.toBlob(r,'image/png')))}

/* ---------- 이벤트 ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-x]');if(!b){if(S.pop&&!e.target.closest('.pop')){S.pop=null;bar()}return}const d=b.dataset;
 if(d.p){S.pop=S.pop===d.p?null:d.p;bar();return}
 if(d.x){S.pop=null;bar();if(d.x==='adj')drawer();else if(d.x==='new')neu();else if(d.x==='close')$('#ov').innerHTML='';else if(d.x==='reset'){if(S.scope==='all')MK.forEach(m=>S.adj.all[m]=100);else delete S.adj[S.scope];save();render();drawer()}return}
 if(d.an){S.pop=null;if(d.an!==D.id){try{history.replaceState(null,'','#'+d.an)}catch(x){}load(d.an)}else bar();return}
 if(d.q){[S.f,S.t]=d.q.split(',').map(Number);save();render();return}
 if(d.gt){const as=A.filter(a=>a.g===d.gt),any=as.some(a=>!S.off.has(a.id));as.forEach(a=>any?S.off.add(a.id):S.off.delete(a.id));save();render();return}
 if(d.sc){S.sc=d.sc;save();render();return}if(d.tb){S.tb=d.tb;$$('[data-tb]').forEach(z=>z.setAttribute('aria-pressed',z===b));table();return}
 if(d.o){S.open.has(d.o)?S.open.delete(d.o):S.open.add(d.o);render();return}if(d.full){S.full.has(d.full)?S.full.delete(d.full):S.full.add(d.full);render();return}
 if(d.cm){S.cn+=30;clist();return}
 if(d.dl){S.pop=null;bar();(d.dl==='xl'?xl():png()).catch(x=>{console.error(x);say('파일을 만들지 못했습니다. 새로고침 후 다시 시도해 주세요.')})}});
document.addEventListener('change',e=>{const d=e.target.dataset;if(d.m){e.target.checked?S.ms.add(d.m):S.ms.size>1&&S.ms.delete(d.m)}else if(d.ad)e.target.checked?S.off.delete(d.ad):S.off.add(d.ad);else if(d.ki)e.target.checked?S.kinds.add(d.ki):S.kinds.delete(d.ki);else if(d.k){const k=d.k[0];S[k]=Math.min(N-1,(+$(`[data-k=${k}y]`).value-Y0)*12+ +$(`[data-k=${k}m]`).value-1);if(S.f>S.t)k==='f'?S.t=S.f:S.f=S.t}else return;save();render()});
document.addEventListener('input',e=>{if(e.target.id==='cq'){S.q=e.target.value;S.cn=12;clist()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#ov').innerHTML='';S.pop=null;bar()}});
addEventListener('scroll',()=>$('header').classList.toggle('st',scrollY>4),{passive:true});
let rz,rw=innerWidth;addEventListener('resize',()=>{if(innerWidth===rw)return;rw=innerWidth;clearTimeout(rz);rz=setTimeout(render,150)});

async function load(id){const j=await(await fetch(`data/${id}.json`)).json();D=j;N=j.n;Y0=j.start;A=j.ads;D.R=j.rows.map(r=>({a:r[0],k:r[1],c:r[2],m:r[3],v:r[4]}));const v=LS.get(id)||{};
 Object.assign(S,{f:Math.min(v.f??0,N-1),t:v.t>=0?Math.min(v.t,N-1):N-1,ms:new Set(v.ms||MK),kinds:new Set(v.kinds||['b']),off:new Set(v.off||[]),adj:v.adj||{all:Object.fromEntries(MK.map(m=>[m,100]))},sc:v.sc||'same',open:new Set,full:new Set,q:'',cn:12,tb:'y',pop:null,scope:'all'});render()}
(async()=>{try{IDX=await(await fetch('data/index.json')).json();const h=location.hash.slice(1);await load((IDX.find(a=>a.id===h)||IDX[0]).id);document.fonts?.ready.then(render)}catch(e){console.error(e);$('#m').innerHTML='<p style="padding:60px 0">데이터를 불러오지 못했습니다. 새로고침해 주세요.</p>'}})();
window.__radar={S,render,drawer,neu,xl,png};
}
