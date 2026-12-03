const W=1080,H=1920;
const COL={paper:'#F5F4FA',ink:'#0B1030',gray:'#D8D7E6',fill:'#ECEBF4',mute:'#6A6D8C',pur:'#5A1FD0',white:'#FFFFFF'};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const P=(t,a,b)=>clamp((t-a)/(b-a));
const sm=x=>x*x*(3-2*x);
const expo=x=>x>=1?1:(x<=0?0:1-Math.pow(2,-10*x));
const lerp=(a,b,k)=>a+(b-a)*k;
const spr=(dt,w=18,z=.8)=>{if(dt<=0)return 0;const wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*dt)*(Math.cos(wd*dt)+(z*w/wd)*Math.sin(wd*dt));};
const stage=document.getElementById('stage');
function E(tag,css,parent,html){const e=document.createElement(tag);if(css)e.style.cssText=css;if(html!==undefined)e.innerHTML=html;if(parent)parent.appendChild(e);return e;}
const mixc=(a,b,k)=>{const pa=a.match(/\w\w/g).map(x=>parseInt(x,16)),pb=b.match(/\w\w/g).map(x=>parseInt(x,16));return 'rgb('+pa.map((v,i)=>Math.round(lerp(v,pb[i],k))).join(',')+')';};
const hexrgb=h=>h.replace('#','');
// masked headline line (word block rises out of a mask)
function ML(parent,x,y,html,size,color,weight){const wr=E('div','position:absolute;left:'+x+'px;top:'+y+'px;height:'+(size*1.16)+'px;overflow:hidden;white-space:nowrap',parent);
 const inn=E('div','font:'+(weight||800)+' '+size+'px/'+(size*1.16)+'px Inter;letter-spacing:-0.035em;color:'+(color||COL.ink)+';transform:translateY(110%)',wr,html);
 return {set:p=>{inn.style.transform='translateY('+((1-p)*110)+'%)';},el:inn};}
const accent=w=>'<span style="color:'+COL.pur+'">'+w+'</span>';
function sceneBase(bg){const sc=E('div','position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden;display:none;background:'+(bg||COL.paper),stage);
 const cam=E('div','position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:0 0',sc);return{sc,cam};}
const w2s=(c,x,y)=>[540+(x-c.cx)*c.s,960+(y-c.cy)*c.s];
function gearPath(cx,cy,R,h,hole,rot){const N=10,root=R*(1-h*(1-96/122)),flat=.32,ramp=.16,steps=N*20,pts=[];
 for(let i=0;i<steps;i++){const th=i/steps*360;const ph=((((th-rot-1)%36)+36)%36)/36;const d=Math.abs(ph-.5);const tr=clamp((flat/2+ramp-d)/ramp);const r=root+(R-root)*tr;const a=th*Math.PI/180;pts.push((cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1));}
 let d='M'+pts.join('L')+'Z';if(hole>0){const hr=hole*R;d+='M'+(cx+hr).toFixed(1)+' '+cy.toFixed(1)+'A'+hr.toFixed(1)+' '+hr.toFixed(1)+' 0 1 0 '+(cx-hr).toFixed(1)+' '+cy.toFixed(1)+'A'+hr.toFixed(1)+' '+hr.toFixed(1)+' 0 1 0 '+(cx+hr).toFixed(1)+' '+cy.toFixed(1)+'Z';}return d;}

