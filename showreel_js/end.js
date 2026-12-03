// ---------------- end card: the user's real logo assembled layer by layer ----------------
const SQ=__SQ__;
function makeEnd(idx){const B=28;const {sc,cam}=sceneBase();
 const cont=E('div','position:absolute;left:60px;top:240px;width:1254px;height:1254px;transform-origin:0 0;transform:scale(0.765)',cam);
 const LG={cx:843.17,cy:225.07,R:122};
 const gsv=E('div','position:absolute;left:0;top:0;width:1254px;height:1254px;opacity:0',cont,'<svg width="1254" height="1254" style="position:absolute;left:0;top:0"><path fill="'+COL.pur+'" fill-rule="evenodd" d="'+gearPath(LG.cx,LG.cy,LG.R,1,.5,0)+'"/></svg>');
 const gp=gsv.querySelector('path');
 const im=n=>{const i=E('img','position:absolute;left:0;top:0;width:1254px;height:1254px',cont);i.src='logo/'+n+'.png';return i;};
 const iSA=im('SA'),iSw=im('swoosh');
 const iPx=SQ.map(s=>{const i=im('pixels');i.style.clipPath='inset('+s.y+'px '+(1254-s.x-s.w)+'px '+(1254-s.y-s.h)+'px '+s.x+'px)';i.style.transformOrigin=(s.x+s.w/2)+'px '+(s.y+s.h/2)+'px';i.style.transform='scale(0)';return i;});
 const iSy=im('syed'),iAu=im('automation'),iTg=im('tagline');
 const bands=[[95,335],[335,633],[633,920],[920,1180]];
 const iSv=bands.map(b=>{const i=im('services');i.dataset.l=b[0];i.dataset.r=b[1];i.style.clipPath='inset(100% '+(1254-b[1])+'px 0 '+b[0]+'px)';return i;});
 const MC=(y,html,size,wt)=>{const wr=E('div','position:absolute;left:0;top:'+y+'px;width:1080px;height:'+(size*1.16)+'px;overflow:hidden;text-align:center;white-space:nowrap',cam);const inn=E('div','font:'+(wt||800)+' '+size+'px/'+(size*1.16)+'px Inter;letter-spacing:-0.035em;transform:translateY(110%)',wr,html);return{set:p=>{inn.style.transform='translateY('+((1-p)*110)+'%)';}};};
 const c1=MC(1160,'<span style="color:'+COL.pur+'">'+D.cta[0]+'</span>',120),c2=MC(1305,D.cta[1],88),c3=MC(1405,D.cta[2],88);
 const camf=t=>({cx:540,cy:930,s:1.04+0.31*(1-expo(P(t,B,B+1.2)))+0.04*P(t,B+1.2,B+6)});
 const gearW=[60+LG.cx*0.765,240+LG.cy*0.765];const rotEnd=36*Math.ceil((rotA(B)+90)/36);
 EV.land=[B+0.8,B+1.2,B+1.7,B+1.9,B+2.1,B+3.3];
 function update(t){const c=camf(t);applyCam(cam,c);
  gsv.style.opacity=t>=B+0.8?1:0;
  let rot=0;if(t>=B+3.0){const b=Math.floor((t-B-3.0)/0.5),fr=(t-B-3.0)%0.5;rot=18*(b+clamp(spr(fr),0,1.04));}
  gp.setAttribute('d',gearPath(LG.cx,LG.cy,LG.R,1,.5,rot));
  const rise=(img,p)=>{img.style.clipPath='inset('+((1-p)*100)+'% 0 0 0)';img.style.transform='translateY('+((1-p)*26)+'px)';};
  rise(iSA,expo(P(t,B+0.85,B+1.4)));iSw.style.clipPath='inset(0 '+((1-expo(P(t,B+1.2,B+1.9)))*100)+'% 0 0)';
  iPx.forEach((i,k)=>{const s0=B+1.7+k*0.08;i.style.transform='scale('+(t>=s0?clamp(spr(t-s0),0,1.06):0)+')';});
  rise(iSy,expo(P(t,B+1.9,B+2.35)));iAu.style.clipPath='inset(0 '+((1-expo(P(t,B+2.1,B+2.65)))*100)+'% 0 0)';
  const tg=(1-expo(P(t,B+2.5,B+2.95)))*50;iTg.style.clipPath='inset(0 '+tg+'% 0 '+tg+'%)';
  iSv.forEach((i,k)=>{const p=expo(P(t,B+2.8+k*0.1,B+3.2+k*0.1));i.style.clipPath='inset('+((1-p)*100)+'% '+(1254-i.dataset.r)+'px 0 '+i.dataset.l+'px)';});
  c1.set(expo(P(t,B+3.3,B+3.7)));c2.set(expo(P(t,B+3.45,B+3.85)));c3.set(expo(P(t,B+3.6,B+4.0)));
  let obj={vis:false};
  if(t<B+0.8){const [gx,gy]=w2s(c,gearW[0],gearW[1]);const k=expo(P(t,B,B+0.8));
   obj={vis:true,kind:'gear',x:lerp(540,gx,k),y:lerp(960,gy,k),R:lerp(1800,LG.R*0.765*c.s,k),h:1,hole:.5,rot:lerp(rotA(B),rotEnd,k)};}
  return{cam:c,obj,cursor:null};}
 return{sc,t0:28,t1:34.01,update,camf,startObj:()=>({x:540,y:960,R:1800})};}

// ---------------- assemble ----------------
SC.push(makeHook(0));
const FACT={chat:makeChat,stock:makeStock,book:makeBook,flow:makeFlow};
D.moments.forEach((m,i)=>{SC.push(FACT[m.type](m,4+6*i,SC.length));});
SC.push(makeRecap(22,SC.length));
SC.push(makeEnd(SC.length));
const objDiv=E('div','position:absolute;background:'+COL.pur+';display:none',stage);
const gsvg=E('div','position:absolute;left:0;top:0;width:1080px;height:1920px;display:none',stage,'<svg width="1080" height="1920" style="position:absolute;left:0;top:0"><path fill="'+COL.pur+'" fill-rule="evenodd"/></svg>');const gpath=gsvg.querySelector('path');
function drawObj(o){if(!o||!o.vis){objDiv.style.display='none';gsvg.style.display='none';return;}
 if(o.kind==='gear'){objDiv.style.display='none';gsvg.style.display='block';gpath.setAttribute('d',gearPath(o.x,o.y,o.R,o.h,o.hole,o.rot));return;}
 gsvg.style.display='none';objDiv.style.display='block';const R=o.R*(o.scaleIn===undefined?1:o.scaleIn);const w=2*R;
 objDiv.style.left=(o.x-R)+'px';objDiv.style.top=(o.y-R)+'px';objDiv.style.width=w+'px';objDiv.style.height=w+'px';objDiv.style.borderRadius=R+'px';}
const cur=E('div','position:absolute;left:0;top:0;width:60px;height:80px;display:none;transform-origin:0 0',stage,'<svg width="60" height="80" viewBox="0 0 60 80"><path d="M2 2 L2 62 L18 48 L30 76 L42 70 L30 44 L52 44 Z" fill="'+COL.ink+'" stroke="'+COL.paper+'" stroke-width="5" stroke-linejoin="round"/></svg>');
function drawCursor(c){if(!c){cur.style.display='none';return;}cur.style.display='block';cur.style.transform='translate('+c.x+'px,'+c.y+'px) scale('+(c.press*0.95)+')';}
window.seek=function(t){if(!window._fitDone){runFits();window._fitDone=1;}let idx=SC.findIndex(s=>t>=s.t0&&t<s.t1);if(idx<0)idx=SC.length-1;
 SC.forEach((s,i)=>{s.sc.style.display=i===idx?'block':'none';});
 const r=SC[idx].update(t);
 if(idx===1&&t<SC[1].t0+0.6){const st=SC[1].startObj();r.obj={vis:true,kind:'dot',x:st.x,y:st.y,R:lerp(1500,st.R,expo(P(t,SC[1].t0,SC[1].t0+0.6)))};}
 drawObj(r.obj);drawCursor(r.cursor);};
window.READY=document.fonts.load('800 100px Inter').then(()=>Promise.all([document.fonts.load('500 50px Inter'),document.fonts.load('600 30px Inter'),document.fonts.load('700 30px Inter')])).then(()=>document.fonts.ready);
