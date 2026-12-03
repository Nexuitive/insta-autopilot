// Data-driven scenes: hook (0-4) + 3 moments (4-22) + recap/payoff (22-28) + logo end card (28-34).  D = window.DATA
const D=window.DATA;
const EV={hits:[4,10,16,22,28],clicks:[],pops:[],typing:[],whoosh:[],checks:[],rise:[26,27,27.5],land:[]};
const rotA=t=>t<26?0:120*(t-26)+700*(t-26)*(t-26);
const rich=s=>String(s).replace(/\*(.+?)\*/g,(m,x)=>'<span style="color:'+COL.pur+'">'+x+'</span>');
const plain=s=>String(s).replace(/\*/g,'');
const hsize=h=>Math.max(plain(h[0]).length,plain(h[1]).length)>18?88:104;
const bubble=(cam,x,y,w,h,text,bot,fs)=>E('div','position:absolute;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;border-radius:40px;padding:0 36px;display:flex;align-items:center;font:500 '+(fs||36)+'px/'+((fs||36)*1.3)+'px Inter;letter-spacing:-0.01em;clip-path:inset(0 100% 0 0);background:'+(bot?COL.ink:COL.fill)+';color:'+(bot?COL.paper:COL.ink),cam,text);
const rvB=(b,p,bot,r)=>{b.style.clipPath='inset(0 '+(bot?0:(1-p)*100)+'% 0 '+(bot?(1-p)*100:0)+'% round '+(r||40)+'px)';};
const applyCam=(cam,c)=>{cam.style.transform='translate('+(540-c.cx*c.s)+'px,'+(960-c.cy*c.s)+'px) scale('+c.s+')';};
const mixInk=f=>mixc(hexrgb(COL.ink),hexrgb(COL.paper),f);
const SC=[];
const FITS=[];
const fit=(el,maxW)=>{FITS.push([el,maxW]);return el;};
function runFits(){SC.forEach(s=>{s.sc.style.display='block';s.sc.style.visibility='hidden';});
 FITS.forEach(([el,maxW])=>{const cs=parseFloat(getComputedStyle(el).fontSize);const w=el.scrollWidth;if(w>maxW)el.style.fontSize=Math.max(cs*maxW/w,cs*0.55)+'px';});FITS.length=0;
 SC.forEach(s=>{s.sc.style.display='none';s.sc.style.visibility='visible';});}
const MLf=(parent,x,y,html,size,color,weight)=>{const o=ML(parent,x,y,html,size,color,weight);fit(o.el,1080-x-70);return o;};
const nextStart=idx=>SC[idx+1].startObj();
const chainRow=(cam,y,label)=>{const c=E('div','position:absolute;left:90px;top:'+y+'px;width:900px;height:108px;background:#fff;border:3px solid '+COL.gray+';border-radius:40px;overflow:hidden',cam);
 const fill=E('div','position:absolute;left:0;top:0;width:900px;height:108px;background:'+COL.ink+';transform-origin:0 50%;transform:scaleX(0)',c);
 const tt=fit(E('div','position:absolute;left:100px;top:0;height:102px;display:flex;align-items:center;font:700 40px Inter;letter-spacing:-0.02em;white-space:nowrap',c,label),680);
 const ck=E('div','position:absolute;left:812px;top:25px;width:52px;height:52px;transform:scale(0)',c,'<svg width="52" height="52" viewBox="0 0 52 52"><circle cx="26" cy="26" r="26" class="cc"/><path d="M14 27 L23 36 L39 17" fill="none" class="cp" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>');
 return{c,fill,tt,ck,cc:ck.querySelector('.cc'),cp:ck.querySelector('.cp'),
  set(f,pk){this.fill.style.transform='scaleX('+f+')';this.tt.style.color=mixInk(f);this.ck.style.transform='scale('+pk+')';this.cc.setAttribute('fill',mixInk(1-f));this.cp.setAttribute('stroke',mixInk(f));}};};

// ---------------- hook ----------------
function makeHook(idx){const {sc,cam}=sceneBase();const L=D.hook.lines;const mx=Math.max(...L.map(s=>s.length));const size=mx<=8?200:(mx<=10?176:(mx<=12?140:118));const lh=size*1.1,top=420;
 const ml=L.slice(0,2).map((s,i)=>MLf(cam,90,top+i*lh,s,size));
 const L3w=E('div','position:absolute;left:90px;top:'+(top+2*lh)+'px;height:'+(lh*1.06)+'px;overflow:hidden;white-space:nowrap',cam);
 const L3i=E('div','font:800 '+size+'px/'+(lh*1.06)+'px Inter;letter-spacing:-0.035em;color:'+COL.ink+';transform:translateY(110%);display:flex;align-items:flex-end',L3w,'<span>'+L[2]+'</span>');
 const dot=E('div','display:inline-block;width:'+(size*0.23)+'px;height:'+(size*0.23)+'px;margin-left:'+(size*0.05)+'px;margin-bottom:'+(size*0.25)+'px;border-radius:50%',L3i);
 const sub=MLf(cam,90,top+3*lh+60,D.hook.sub,76,COL.mute,600);
 const camf=t=>({cx:540,cy:940,s:1+0.04*P(t,0,4)});
 function update(t){const c=camf(t);applyCam(cam,c);
  ml[0].set(expo(P(t,0.0,0.4)));ml[1].set(expo(P(t,0.5,0.9)));L3i.style.transform='translateY('+((1-expo(P(t,1.0,1.4)))*110)+'%)';sub.set(expo(P(t,1.9,2.3)));
  const r=dot.getBoundingClientRect();const ax=r.left+r.width/2,ay=r.top+r.height/2;const R0=r.width/2;let x=ax,y=ay,R=R0;
  if(t>=2.4){const k=clamp(spr(t-2.4),0,1.05);x=lerp(ax,540,k);y=lerp(ay,800,k);R=lerp(R0,74,k);}
  if(t>=3.1){const k=Math.pow(P(t,3.1,4.0),2.4);R=lerp(74,1500,k);}
  return{cam:c,obj:{vis:t>=1.35,kind:'dot',x,y,R,scaleIn:expo(P(t,1.35,1.6))},cursor:null};}
 return{sc,t0:0,t1:4,update,camf,startObj:()=>({x:540,y:800,R:1500})};}

// ---------------- moment: chat + board ----------------
function makeChat(m,t0,idx){const {sc,cam}=sceneBase();const a=x=>t0+x;const hs=hsize(m.headline);
 const h1=MLf(cam,90,235,rich(m.headline[0]),hs),h2=MLf(cam,90,347,rich(m.headline[1]),hs);
 E('div','position:absolute;left:90px;top:560px;width:900px;height:600px;background:#fff;border:3px solid '+COL.gray+';border-radius:48px',cam);
 E('div','position:absolute;left:138px;top:596px;font:700 46px/52px Inter;letter-spacing:-0.02em',cam,m.title);
 E('div','position:absolute;left:138px;top:652px;font:500 28px/32px Inter;color:'+COL.mute,cam,m.subtitle);
 E('div','position:absolute;left:380px;top:620px;width:340px;text-align:right;font:600 34px/40px Inter;letter-spacing:-0.01em;white-space:nowrap',cam,m.toggle);
 const tr=E('div','position:absolute;left:742px;top:588px;width:200px;height:104px;border-radius:52px;background:'+COL.fill+';border:4px solid '+COL.ink+';overflow:hidden',cam);
 const fillOn=E('div','position:absolute;left:0;top:0;width:200px;height:104px;background:'+COL.ink+';transform-origin:0 0;transform:scaleX(0)',tr);
 const offT=E('div','position:absolute;left:96px;top:0;width:90px;height:96px;display:flex;align-items:center;justify-content:center;font:700 30px Inter;letter-spacing:.08em',tr,'OFF');
 const onT=E('div','position:absolute;left:8px;top:0;width:90px;height:96px;display:flex;align-items:center;justify-content:center;font:700 30px Inter;letter-spacing:.08em;color:'+COL.paper+';transform:translateX(-120px)',tr,'ON');
 E('div','position:absolute;left:138px;top:720px;width:804px;height:3px;background:'+COL.gray,cam);
 const m1=bubble(cam,138,750,700,92,m.msg_in,0),m2=bubble(cam,302,862,640,138,m.msg_bot,1),m3=bubble(cam,462,1032,480,92,m.msg_done,1);
 const ty=E('div','position:absolute;left:772px;top:880px;width:170px;height:84px;border-radius:42px;background:'+COL.ink+';clip-path:inset(0 0 0 100%)',cam);const tyd=[0,1,2].map(i=>E('div','position:absolute;top:34px;left:'+(42+i*34)+'px;width:16px;height:16px;border-radius:8px;background:'+COL.paper,ty));
 E('div','position:absolute;left:90px;top:1210px;width:900px;height:290px;background:#fff;border:3px solid '+COL.gray+';border-radius:44px',cam);
 E('div','position:absolute;left:138px;top:1232px;font:700 30px/34px Inter;letter-spacing:-0.01em',cam,m.board);
 m.cols.forEach((s,i)=>E('div','position:absolute;left:'+(138+i*272)+'px;top:1284px;font:600 22px/26px Inter;letter-spacing:.14em;color:'+COL.mute+';text-transform:uppercase',cam,s));
 [395,667].forEach(x=>E('div','position:absolute;left:'+x+'px;top:1280px;width:2px;height:190px;background:'+COL.gray,cam));
 const tk=E('div','position:absolute;left:138px;top:1325px;width:250px;height:130px;border-radius:28px;background:'+COL.ink+';clip-path:inset(0 100% 0 0)',cam,'<div style="position:absolute;left:62px;top:24px;font:700 28px/34px Inter;color:'+COL.paper+';white-space:nowrap">'+m.ticket[0]+'</div><div style="position:absolute;left:62px;top:74px;font:500 24px/28px Inter;color:#AEB1D2;white-space:nowrap">'+m.ticket[1]+'</div>');
 const ckw=E('div','position:absolute;left:204px;top:20px;width:36px;height:36px;transform:scale(0)',tk,'<svg width="36" height="36" viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="'+COL.paper+'"/><path d="M12 23 L19 30 L32 15" fill="none" stroke="'+COL.ink+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>');
 const knobX=t=>794+96*spr(t-a(1.02));
 const tx=t=>t<a(4.0)?138:(t<a(4.6)?138+272*clamp(spr(t-a(4.0)),0,1.05):(410+272*clamp(spr(t-a(4.6)),0,1.05)));
 const camf=t=>{if(t<a(1.4))return{cx:842,cy:640,s:4.2+0.1*P(t,a(0),a(1.4))};const k=expo(P(t,a(1.4),a(2.4)));const b={cx:lerp(842,540,k),cy:lerp(640,940,k),s:lerp(4.3,1,k)};b.s*=1+0.04*P(t,a(2.4),a(6));return b;};
 const dotW=t=>[tx(t)+32,1325+34];
 function startObj(){const c=camf(a(0));const [x,y]=w2s(c,794,640);return{x,y,R:42*c.s};}
 EV.clicks.push(a(1.0));EV.pops.push(a(2.3),a(2.7),a(3.05),a(3.4),a(4.0),a(4.6),a(5.0));EV.checks.push(a(4.6));EV.whoosh.push(a(1.4),a(3.0),a(5.4));
 function update(t){const c=camf(t);applyCam(cam,c);
  const kk=clamp(spr(t-a(1.02)),0,1.05);fillOn.style.transform='scaleX('+clamp(kk,0,1)+')';offT.style.transform='translateX('+(kk*130)+'px)';onT.style.transform='translateX('+(-120+kk*120)+'px)';
  h1.set(expo(P(t,a(2.1),a(2.5))));h2.set(expo(P(t,a(2.25),a(2.65))));
  rvB(m1,expo(P(t,a(2.3),a(2.65))),0);
  ty.style.clipPath=(t>=a(2.7)&&t<a(3.05))?'inset(0 0 0 '+((1-expo(P(t,a(2.7),a(2.9))))*100)+'% round 42px)':'inset(0 0 0 100%)';tyd.forEach((d,i)=>{d.style.opacity=.35+.65*(0.5+0.5*Math.sin(t*14-i*1.2));});
  rvB(m2,expo(P(t,a(3.05),a(3.4))),1);rvB(m3,expo(P(t,a(5.0),a(5.35))),1);
  tk.style.clipPath='inset(0 '+((1-expo(P(t,a(3.4),a(3.75))))*100)+'% 0 0 round 28px)';tk.style.left=tx(t)+'px';
  ckw.style.transform='scale('+(t>=a(4.6)?clamp(spr(t-a(4.6)),0,1.06):0)+')';
  let obj;const kw=knobX(t);const [sx,sy]=w2s(c,kw,640);
  if(t<a(3.0))obj={vis:true,kind:'dot',x:sx,y:sy,R:42*c.s};
  else if(t<a(5.4)){const c7=camf(a(3.0));const [fx,fy]=w2s(c7,890,640);const [dx,dy]=dotW(t);const [tx2,ty2]=w2s(c,dx,dy);const k=expo(P(t,a(3.0),a(3.45)));
   obj={vis:true,kind:'dot',x:lerp(fx,tx2,k),y:lerp(fy,ty2,k),R:lerp(42*c7.s,14*c.s,k)};}
  else{const c0=camf(a(5.4));const [dx,dy]=dotW(a(5.4));const [fx,fy]=w2s(c0,dx,dy);const st=nextStart(idx);const k=expo(P(t,a(5.4),a(6)));obj={vis:true,kind:'dot',x:lerp(fx,st.x,k),y:lerp(fy,st.y,k),R:lerp(14*c0.s,st.R,k)};}
  let cursor=null;
  if(t>a(0.4)&&t<a(1.8)){let wx,wy;if(t<a(1.0)){const k=expo(P(t,a(0.4),a(1.0)));wx=lerp(1250,842,k);wy=lerp(900,640,k);}else{const k=sm(P(t,a(1.14),a(1.75)));wx=lerp(842,1250,k);wy=lerp(640,920,k);}
   const q=w2s(c,wx,wy);cursor={x:q[0],y:q[1],press:(t>=a(1.0)&&t<a(1.14))?0.84:1};}
  return{cam:c,obj,cursor};}
 return{sc,t0,t1:t0+6,update,camf,startObj};}

// ---------------- moment: table alert + action chain ----------------
function makeStock(m,t0,idx){const {sc,cam}=sceneBase();const a=x=>t0+x;const hs=hsize(m.headline);
 const h1=MLf(cam,90,235,rich(m.headline[0]),hs),h2=MLf(cam,90,347,rich(m.headline[1]),hs);
 E('div','position:absolute;left:90px;top:560px;width:900px;height:470px;background:#fff;border:3px solid '+COL.gray+';border-radius:48px',cam);
 E('div','position:absolute;left:138px;top:596px;font:700 40px/46px Inter;letter-spacing:-0.02em',cam,m.panel);
 const lv=[.9,.7,.8];lv[m.alert]=.7;const bars=[],chips=[];
 m.items.forEach((it,i)=>{const y=690+i*100;
  fit(E('div','position:absolute;left:170px;top:'+(y+10)+'px;font:600 34px/52px Inter;letter-spacing:-0.01em;white-space:nowrap',cam,it),310);
  E('div','position:absolute;left:500px;top:'+(y+25)+'px;width:290px;height:22px;border-radius:11px;background:'+COL.fill,cam);
  bars.push(E('div','position:absolute;left:500px;top:'+(y+25)+'px;width:'+(290*lv[i])+'px;height:22px;border-radius:11px;background:'+COL.ink,cam));
  const chip=E('div','position:absolute;left:816px;top:'+(y+10)+'px;width:126px;height:52px;border-radius:26px;border:3px solid '+COL.ink+';overflow:hidden',cam);
  const f=E('div','position:absolute;left:0;top:0;width:126px;height:52px;background:'+COL.ink+';transform-origin:0 0;transform:scaleX(0)',chip);
  const tx=E('div','position:absolute;left:0;top:0;width:120px;height:46px;display:flex;align-items:center;justify-content:center;font:700 22px Inter;letter-spacing:.02em;white-space:nowrap',chip,m.ok);chips.push({f,tx});});
 const rows=m.chain.map((s,i)=>chainRow(cam,1080+i*130,s));
 const ai=m.alert,ay=690+ai*100+36;const base=lv[ai];
 const vT=t=>t<a(4.2)?lerp(base,.12,expo(P(t,a(0.2),a(0.9)))):lerp(.12,.9,expo(P(t,a(4.2),a(4.8))));
 const camf=t=>{if(t<a(0.9))return{cx:330,cy:ay,s:2.2+0.1*P(t,a(0),a(0.9))};const k=expo(P(t,a(0.9),a(1.8)));const b={cx:lerp(330,540,k),cy:lerp(ay,940,k),s:lerp(2.3,1,k)};b.s*=1+0.04*P(t,a(1.8),a(6));return b;};
 const tIn=[a(2.0),a(2.9),a(3.7)];
 const objW=t=>{const stops=[[128,ay],[140,1134],[140,1264],[140,1394]];const mv=[[a(1.7),a(2.0)],[a(2.6),a(2.9)],[a(3.4),a(3.7)]];let x=stops[0][0],y=stops[0][1];
  for(let i=0;i<3;i++){const k=clamp(spr(t-mv[i][0],16,.85),0,1.04);if(t>=mv[i][0]){x=lerp(stops[i][0],stops[i+1][0],k);y=lerp(stops[i][1],stops[i+1][1],k);}}return[x,y];};
 function startObj(){const c=camf(a(0));const [x,y]=w2s(c,128,ay);return{x,y,R:14*c.s};}
 EV.pops.push(a(0.7),a(2.0),a(2.9),a(3.7),a(4.2));EV.checks.push(a(2.3),a(3.2),a(4.0));EV.whoosh.push(a(0.9),a(5.4));
 function update(t){const c=camf(t);applyCam(cam,c);
  h1.set(expo(P(t,a(1.4),a(1.8))));h2.set(expo(P(t,a(1.55),a(1.95))));
  bars[ai].style.width=(290*vT(t))+'px';
  const low=t<a(4.6)?expo(P(t,a(0.6),a(0.9))):1-expo(P(t,a(4.6),a(4.9)));
  chips.forEach((ch,i)=>{if(i===ai){ch.f.style.transform='scaleX('+low+')';ch.tx.textContent=(t>=a(0.75)&&t<a(4.75))?m.low:m.ok;ch.tx.style.color=mixInk(low>0.5?1:0);}else ch.tx.style.color=COL.ink;});
  rows.forEach((r,i)=>{const f=t>=tIn[i]?expo(P(t,tIn[i],tIn[i]+0.3)):0;const pk=t>=tIn[i]+0.3?clamp(spr(t-tIn[i]-0.3),0,1.06):0;r.set(f,pk);});
  const [ow,oh]=objW(t);const [sx,sy]=w2s(c,ow,oh);const pulse=1+0.35*(t>=a(0.7)?clamp(spr(t-a(0.7),14,.5),0,1)*Math.max(0,1-P(t,a(0.7),a(1.3))):0);
  let obj={vis:true,kind:'dot',x:sx,y:sy,R:14*c.s*pulse};
  if(t>a(5.4)){const st=nextStart(idx);const c0=camf(a(5.4));const [px,py]=objW(a(5.4));const [fx,fy]=w2s(c0,px,py);const k=expo(P(t,a(5.4),a(6)));obj={vis:true,kind:'dot',x:lerp(fx,st.x,k),y:lerp(fy,st.y,k),R:lerp(14*c0.s,st.R,k)};}
  return{cam:c,obj,cursor:null};}
 return{sc,t0,t1:t0+6,update,camf,startObj};}

// ---------------- moment: calendar booking + chain ----------------
function makeBook(m,t0,idx){const {sc,cam}=sceneBase();const a=x=>t0+x;const hs=hsize(m.headline);
 const h1=MLf(cam,90,235,rich(m.headline[0]),hs),h2=MLf(cam,90,347,rich(m.headline[1]),hs);
 E('div','position:absolute;left:90px;top:560px;width:900px;height:520px;background:#fff;border:3px solid '+COL.gray+';border-radius:48px',cam);
 E('div','position:absolute;left:138px;top:596px;font:700 40px/46px Inter;letter-spacing:-0.02em',cam,m.panel);
 ['MON','TUE','WED','THU','FRI'].forEach((d,i)=>E('div','position:absolute;left:'+(138+i*166)+'px;top:662px;width:150px;text-align:center;font:600 22px/26px Inter;letter-spacing:.14em;color:'+COL.mute,cam,d));
 const booked=[[0,0],[2,1],[4,2],[1,2],[3,0]];
 for(let r=0;r<3;r++)for(let c=0;c<5;c++){const isB=booked.some(b=>b[0]===c&&b[1]===r);E('div','position:absolute;left:'+(138+c*166)+'px;top:'+(710+r*100)+'px;width:150px;height:84px;border-radius:24px;background:'+(isB?COL.ink:COL.fill),cam);}
 const nx=138+3*166,ny=810;
 const nc=E('div','position:absolute;left:'+nx+'px;top:'+ny+'px;width:150px;height:84px;border-radius:24px;overflow:hidden',cam);
 const ncF=E('div','position:absolute;left:0;top:0;width:150px;height:84px;background:'+COL.ink+';transform-origin:0 0;transform:scaleX(0)',nc);
 const ncT=E('div','position:absolute;left:0;top:0;width:150px;height:84px;display:flex;align-items:center;justify-content:center;font:700 26px Inter;color:'+COL.paper+';transform:translateY(110%);white-space:nowrap',nc,m.booked);
 const rows=m.chain.map((s,i)=>chainRow(cam,1130+i*130,s));
 const tIn=[a(2.5),a(3.7)];
 const camf=t=>{if(t<a(1.4))return{cx:nx+75,cy:ny+42,s:2.4+0.1*P(t,a(0),a(1.4))};const k=expo(P(t,a(1.4),a(2.3)));const b={cx:lerp(nx+75,540,k),cy:lerp(ny+42,940,k),s:lerp(2.5,1,k)};b.s*=1+0.04*P(t,a(2.3),a(6));return b;};
 const objW=t=>{const st=[[nx+24,ny+24],[140,1184],[140,1314]];const mv=[[a(2.2),a(2.5)],[a(3.4),a(3.7)]];let x=st[0][0],y=st[0][1];
  for(let i=0;i<2;i++){const k=clamp(spr(t-mv[i][0],16,.85),0,1.04);if(t>=mv[i][0]){x=lerp(st[i][0],st[i+1][0],k);y=lerp(st[i][1],st[i+1][1],k);}}return[x,y];};
 function startObj(){const c=camf(a(0));const [x,y]=w2s(c,nx+24,ny+24);return{x,y,R:12*c.s};}
 EV.clicks.push(a(0.8));EV.pops.push(a(0.8),a(2.5),a(3.7));EV.checks.push(a(2.8),a(4.0));EV.whoosh.push(a(1.4),a(5.4));
 function update(t){const c=camf(t);applyCam(cam,c);
  h1.set(expo(P(t,a(1.9),a(2.3))));h2.set(expo(P(t,a(2.05),a(2.45))));
  const f=t>=a(0.8)?expo(P(t,a(0.8),a(1.1))):0;ncF.style.transform='scaleX('+f+')';ncT.style.transform='translateY('+((1-expo(P(t,a(0.95),a(1.3))))*110)+'%)';
  rows.forEach((r,i)=>{const ff=t>=tIn[i]?expo(P(t,tIn[i],tIn[i]+0.3)):0;const pk=t>=tIn[i]+0.3?clamp(spr(t-tIn[i]-0.3),0,1.06):0;r.set(ff,pk);});
  const [ow,oh]=objW(t);const [sx,sy]=w2s(c,ow,oh);let obj={vis:true,kind:'dot',x:sx,y:sy,R:12*c.s};
  if(t>a(5.4)){const st=nextStart(idx);const c0=camf(a(5.4));const [px,py]=objW(a(5.4));const [fx,fy]=w2s(c0,px,py);const k=expo(P(t,a(5.4),a(6)));obj={vis:true,kind:'dot',x:lerp(fx,st.x,k),y:lerp(fy,st.y,k),R:lerp(12*c0.s,st.R,k)};}
  let cursor=null;
  if(t>a(0.2)&&t<a(1.7)){let wx,wy;if(t<a(0.8)){const k=expo(P(t,a(0.2),a(0.8)));wx=lerp(1200,nx+75,k);wy=lerp(1000,ny+42,k);}else{const k=sm(P(t,a(0.95),a(1.6)));wx=lerp(nx+75,1250,k);wy=lerp(ny+42,1000,k);}
   const q=w2s(c,wx,wy);cursor={x:q[0],y:q[1],press:(t>=a(0.8)&&t<a(0.94))?0.84:1};}
  return{cam:c,obj,cursor};}
 return{sc,t0,t1:t0+6,update,camf,startObj};}

// ---------------- moment: workflow (drag a wire through four steps, then it runs itself) ----------------
function makeFlow(m,t0,idx){const {sc,cam}=sceneBase();const a=x=>t0+x*1.2;const hs=hsize(m.headline);
 const h1=MLf(cam,90,235,rich(m.headline[0]),hs),h2=MLf(cam,90,347,rich(m.headline[1]),hs);
 const route='M305 770 C305 805 775 805 775 840 L775 1010 C775 1045 305 1045 305 1080 L305 1250 C305 1295 775 1295 775 1340';
 const wire=E('div','position:absolute;left:0;top:0;width:1080px;height:1920px',cam,'<svg width="1080" height="1920"><path d="'+route+'" fill="none" stroke="'+COL.ink+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>');
 const wpath=wire.querySelector('path');const Ltot=wpath.getTotalLength();wpath.style.strokeDasharray=Ltot;wpath.style.strokeDashoffset=Ltot;
 const prefix=s=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',s);return p.getTotalLength();};
 const uB=prefix('M305 770 C305 805 775 805 775 840'),uC=prefix('M305 770 C305 805 775 805 775 840 L775 1010 C775 1045 305 1045 305 1080'),uD=Ltot;
 const pos=[[90,600],[560,840],[90,1080],[560,1340]];
 const cards=m.nodes.map((t,i)=>{const d={x:pos[i][0],y:pos[i][1]};const c=E('div','position:absolute;left:'+d.x+'px;top:'+d.y+'px;width:430px;height:170px;background:#fff;border:3px solid '+COL.gray+';border-radius:44px;overflow:hidden',cam);
  const fill=E('div','position:absolute;left:0;top:0;width:430px;height:170px;background:'+COL.ink+';transform-origin:0 100%;transform:scaleY(0)',c);
  const n=E('div','position:absolute;left:40px;top:34px;font:600 26px/30px Inter;letter-spacing:.1em;color:'+COL.mute,c,'0'+(i+1));
  const tt=fit(E('div','position:absolute;left:40px;top:76px;font:700 42px/50px Inter;letter-spacing:-0.02em;color:'+COL.ink+';white-space:nowrap',c,t),340);
  const ck=E('div','position:absolute;left:340px;top:30px;width:54px;height:54px;transform:scale(0)',c,'<svg width="54" height="54" viewBox="0 0 54 54"><circle cx="27" cy="27" r="27" class="cc"/><path d="M15 28 L24 37 L40 18" fill="none" class="cp" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  return{c,fill,n,tt,ck,cc:ck.querySelector('.cc'),cp:ck.querySelector('.cp')};});
 const tcheck=[a(0.5),a(1.05),a(1.6),a(2.15)];const uc=[0,uB,uC,uD];const tRun=i=>a(2.9)+1.2*1.5*(uc[i]/uD);
 function uAt(t){ if(t<a(0.55))return 0; if(t<a(1.05))return uB*sm(P(t,a(0.55),a(1.05))); if(t<a(1.1))return uB; if(t<a(1.6))return lerp(uB,uC,sm(P(t,a(1.1),a(1.6)))); if(t<a(1.65))return uC; if(t<a(2.15))return lerp(uC,uD,sm(P(t,a(1.65),a(2.15))));
  if(t<a(2.45))return uD; if(t<a(2.8))return uD*(1-sm(P(t,a(2.45),a(2.8)))); if(t<a(2.9))return 0; if(t<a(4.4))return uD*P(t,a(2.9),a(4.4)); return uD;}
 const posAt=t=>{const p=wpath.getPointAtLength(clamp(uAt(t),0,Ltot));return[p.x,p.y];};
 const camf=t=>{const tt=Math.min(t,a(2.0));const [px,py]=posAt(Math.max(a(0),tt-0.12));let c;
  if(t<a(2.0))c={cx:px,cy:py,s:2.3+0.12*P(t,a(0),a(2.0))};else{const k=expo(P(t,a(2.0),a(2.9)));const [qx,qy]=posAt(a(1.9));c={cx:lerp(qx,540,k),cy:lerp(qy,940,k),s:lerp(2.42,1,k)};c.s*=1+0.04*P(t,a(2.9),t0+6);}return c;};
 function startObj(){const c=camf(a(0));const [x,y]=w2s(c,305,770);return{x,y,R:34*c.s};}
 EV.clicks.push(a(0.5),a(2.15));EV.pops.push(a(4.4));EV.checks.push(a(1.05),a(1.6),a(2.15));EV.whoosh.push(a(2.0),a(4.45));
 function update(t){const c=camf(t);applyCam(cam,c);
  h1.set(expo(P(t,a(2.15),a(2.55))));h2.set(expo(P(t,a(2.3),a(2.7))));
  const u=uAt(t);wpath.style.strokeDashoffset=Ltot-(t<a(2.45)?u:uD);
  cards.forEach((k,i)=>{const pk=t>=tcheck[i]?spr(t-tcheck[i]):0;k.ck.style.transform='scale('+clamp(pk,0,1.06)+')';
   const f=t>=tRun(i)?expo(P(t,tRun(i),tRun(i)+0.25)):0;k.fill.style.transform='scaleY('+f+')';
   k.tt.style.color=mixInk(f);k.n.style.color=mixc(hexrgb(COL.mute),hexrgb(COL.paper),f);
   k.cc.setAttribute('fill',mixInk(1-f));k.cp.setAttribute('stroke',mixInk(f));});
  const [wx,wy]=posAt(t);let [sx,sy]=w2s(c,wx,wy);
  const grab=1+0.15*(t>=a(0.5)&&t<a(2.15)?clamp(spr(t-a(0.5)),0,1):(t>=a(2.15)?(1-clamp(spr(t-a(2.15)),0,1)):0));
  let obj={vis:true,kind:'dot',x:sx,y:sy,R:34*c.s*grab};
  if(t>a(4.45)){const st=nextStart(idx);const c0=camf(a(4.45));const [px,py]=posAt(a(4.45));const [fx,fy]=w2s(c0,px,py);const k=expo(P(t,a(4.45),t0+6));obj={vis:true,kind:'dot',x:lerp(fx,st.x,k),y:lerp(fy,st.y,k),R:lerp(34*c0.s,st.R,k)};}
  let cursor=null;
  if(t>a(0)&&t<a(2.65)){let cx2,cy2;if(t<a(0.45)){const k=expo(P(t,a(0),a(0.45)));const q=w2s(c,lerp(720,305,k),lerp(470,770,k));cx2=q[0];cy2=q[1];}
   else if(t<a(2.15)){cx2=sx;cy2=sy;}else{const k=sm(P(t,a(2.2),a(2.65)));const q=w2s(c,lerp(wx,1250,k),lerp(wy,520,k));cx2=q[0];cy2=q[1];}
   cursor={x:cx2,y:cy2,press:(t>=a(0.5)&&t<a(2.15))?0.86:1};}
  return{cam:c,obj,cursor};}
 return{sc,t0,t1:t0+6,update,camf,startObj};}

// ---------------- recap + payoff ----------------
function makeRecap(t0,idx){const {sc,cam}=sceneBase();
 const grp=E('div','position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:620px 1090px',cam);
 const hs=hsize(D.recap.headline);
 const h1=MLf(grp,90,235,rich(D.recap.headline[0]),hs),h2=MLf(grp,90,347,rich(D.recap.headline[1]),hs);
 const names=D.recap.chips;
 const pos=names.map((n,i)=>({x:i%2?560:90,y:640+Math.floor(i/2)*190}));
 const chips=names.map((n,i)=>{const p=pos[i];const c=E('div','position:absolute;left:'+p.x+'px;top:'+p.y+'px;width:430px;height:140px;border-radius:70px;background:#fff;border:3px solid '+COL.gray+';overflow:hidden',grp);
  const fill=E('div','position:absolute;left:0;top:0;width:430px;height:140px;background:'+COL.ink+';transform-origin:0 50%;transform:scaleX(0)',c);
  const tt=fit(E('div','position:absolute;left:96px;top:0;height:134px;display:flex;align-items:center;font:700 38px Inter;letter-spacing:-0.02em;white-space:nowrap',c,n),310);return{c,fill,tt};});
 const slot=i=>[pos[i].x+60,pos[i].y+70];const hop=k=>22.5+0.5*k;const NC=names.length;
 const camf=t=>{if(t<22.0+0.0001)return{cx:540,cy:940,s:1.0};let cx=540,cy=940,s=1.0+0.06*P(t,22,26);
  if(t>=26){const e=expo(P(t,26,26.8));cx=lerp(540,620,e);cy=lerp(940,1090,e);s=lerp(1.06,2.7,e)+0.1*P(t,26.8,28);}return{cx,cy,s};};
 function objW(t){let x=slot(0)[0],y=slot(0)[1];
  for(let k=1;k<NC;k++){const k1=hop(k);const q=clamp(spr(t-(k1-0.15),16,.85),0,1.04);if(t>=k1-0.15){x=lerp(slot(k-1)[0],slot(k)[0],q);y=lerp(slot(k-1)[1],slot(k)[1],q)-Math.sin(Math.PI*clamp(q,0,1))*38;}}return[x,y];}
 function startObj(){const c=camf(22.0);const [x,y]=w2s(c,slot(0)[0],slot(0)[1]);return{x,y,R:18*c.s};}
 for(let k=0;k<NC;k++)EV.pops.push(22.5+0.5*k);
 function update(t){const c=camf(t);applyCam(cam,c);
  h1.set(expo(P(t,22.1,22.5)));h2.set(expo(P(t,22.25,22.65)));
  chips.forEach((k,i)=>{const f=i===0?expo(P(t,22.3,22.6)):(t>=hop(i)-0.05?expo(P(t,hop(i)-0.05,hop(i)+0.25)):0);k.fill.style.transform='scaleX('+f+')';k.tt.style.color=mixInk(f);});
  const cs=t<26?0:expo(P(t,26.0,26.8));grp.style.transform='scale('+Math.max(1-cs,0.0001)+')';
  const [ow,oh]=objW(t);const [sx,sy]=w2s(c,ow,oh);let obj;const r=lerp(18,50,sm(P(t,25.4,26.0)));let R=r*c.s;
  if(t>=26.0){const Rb=50*c.s;let mm;if(t<27.0)mm=1;else if(t<27.5)mm=1+spr(t-27.0);else mm=2+2*spr(t-27.5);R=Rb*mm;
   if(t>=27.7)R=lerp(Rb*4,1800,Math.pow(P(t,27.7,28.0),2.4));
   obj={vis:true,kind:'gear',x:sx,y:sy,R,h:expo(P(t,26.0,26.4)),hole:.5*expo(P(t,26.2,26.6)),rot:rotA(t)};}
  else obj={vis:true,kind:'dot',x:sx,y:sy,R};
  return{cam:c,obj,cursor:null};}
 return{sc,t0:22,t1:28,update,camf,startObj};}
