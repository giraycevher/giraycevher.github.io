
(function(){
// ---- ters sarkaç + LQR ----
var M=1.0,m=0.3,l=0.5,g=9.81,FMAX=40;
var cv=document.getElementById('sahne'),gc=document.getElementById('grafik');

var ctx=cv.getContext('2d'),gx=gc.getContext('2d');
var aj=document.getElementById('ayarlar');
aj.innerHTML='<label style="display:flex;gap:8px;align-items:center;margin:4px 0">Q<sub>θ</sub> <input id="qt" type="range" min="0" max="4" step="0.1" value="2" style="flex:1"> <span id="qtv"></span></label>'+
'<label style="display:flex;gap:8px;align-items:center;margin:4px 0">R&nbsp; <input id="rr" type="range" min="-3" max="1" step="0.1" value="-1" style="flex:1"> <span id="rrv"></span></label>'+
'<div id="kv" style="margin-top:4px"></div>';
document.getElementById('ipucu').textContent='Sarkaca tıkla: dürtersin. Fareyi/parmağını yatay gezdir: araba seni takip eder. Ağırlıkları değiştir, kazancın nasıl değiştiğini gör.';

function mul(A,B){var n=A.length,p=B[0].length,k=B.length,C=[];for(var i=0;i<n;i++){C[i]=[];for(var j=0;j<p;j++){var s=0;for(var t=0;t<k;t++)s+=A[i][t]*B[t][j];C[i][j]=s;}}return C}
function T(A){return A[0].map(function(_,j){return A.map(function(r){return r[j]})})}
function add(A,B,s){return A.map(function(r,i){return r.map(function(v,j){return v+(s||1)*B[i][j]})})}
function lqr(qx,qth,r){
 var dt=0.01;
 var A=[[0,1,0,0],[0,0,-m*g/M,0],[0,0,0,1],[0,0,(M+m)*g/(M*l),0]],B=[[0],[1/M],[0],[-1/(M*l)]];
 var Ad=A.map(function(row,i){return row.map(function(v,j){return (i===j?1:0)+v*dt})}),Bd=B.map(function(r){return [r[0]*dt]});
 var Q=[[qx,0,0,0],[0,1,0,0],[0,0,qth,0],[0,0,0,1]],P=Q.map(function(r){return r.slice()}),K;
 var AdT=T(Ad),BdT=T(Bd);
 for(var it=0;it<1500;it++){
  var PB=mul(P,Bd),S=r+mul(BdT,PB)[0][0],BPA=mul(BdT,mul(P,Ad));
  K=BPA[0].map(function(v){return v/S});
  var Pn=add(add(Q,mul(AdT,mul(P,Ad))),mul(T(BPA),BPA).map(function(row){return row.map(function(v){return v/S})}),-1);
  var d=0,mx=0;for(var i=0;i<4;i++)for(var j=0;j<4;j++){d=Math.max(d,Math.abs(Pn[i][j]-P[i][j]));mx=Math.max(mx,Math.abs(Pn[i][j]));}P=Pn.map(function(row,i){return row.map(function(v,j){return (v+Pn[j][i])/2})});if(d<1e-10*mx)break;
 }
 return K;
}
var K=[0,0,0,0];
function yenile(){var q=Math.pow(10,+qt.value),r=Math.pow(10,+rr.value);K=lqr(10,q,r);
 qtv.textContent=q.toFixed(q<10?1:0);rrv.textContent=r<1?r.toFixed(3):r.toFixed(1);
 kv.textContent='K = ['+K.map(function(v){return v.toFixed(1)}).join(', ')+']';}
var qt=document.getElementById('qt'),rr=document.getElementById('rr'),qtv=document.getElementById('qtv'),rrv=document.getElementById('rrv'),kv=document.getElementById('kv');
qt.oninput=rr.oninput=yenile;yenile();

var s=[0,0,0.15,0],xref=0,F=0,dus=0,hist=[];
function f(st,u){var x=st[0],v=st[1],th=st[2],w=st[3],sn=Math.sin(th),cs=Math.cos(th);
 var xa=(u+m*l*w*w*sn-m*g*sn*cs)/(M+m*sn*sn);var ta=(g*sn-xa*cs)/l;
 return [v,xa-0.1*v,w,ta-0.05*w];}
function rk4(st,u,h){var k1=f(st,u),k2=f(st.map(function(v,i){return v+h/2*k1[i]}),u),k3=f(st.map(function(v,i){return v+h/2*k2[i]}),u),k4=f(st.map(function(v,i){return v+h*k3[i]}),u);
 return st.map(function(v,i){return v+h/6*(k1[i]+2*k2[i]+2*k3[i]+k4[i])});}
var W=cv.width,H=cv.height,SC=150,GY=H*0.78;
function px(x){return W/2+x*SC}
function olay(e){var r=cv.getBoundingClientRect();return (e.clientX-r.left)/r.width*W}
cv.addEventListener('pointermove',function(e){xref=Math.max(-1.3,Math.min(1.3,(olay(e)-W/2)/SC))});
cv.addEventListener('pointerdown',function(e){var X=olay(e);s[3]+=(X<px(s[0])?-1:1)*2.2;});
cv.addEventListener('pointerleave',function(){xref=0});

var PAL={'--ink':'#1e2a2f','--muted':'#606c71','--acc':'#e2561f','--acc2':'#155799','--line':'#dce6f0','--paper':'#ffffff'};function renk(n){return PAL[n]}
var son=performance.now(),acc=0;
function dongu(t){
 acc+=Math.min(0.05,(t-son)/1000);son=t;
 while(acc>=0.01){acc-=0.01;
  if(dus>0){dus-=0.01;if(dus<=0){s=[0,0,(Math.random()-.5)*0.4,0];xref=0;}}
  else{var e=[s[0]-xref,s[1],s[2],s[3]];F=-(K[0]*e[0]+K[1]*e[1]+K[2]*e[2]+K[3]*e[3]);F=Math.max(-FMAX,Math.min(FMAX,F));}
  for(var k=0;k<5;k++)s=rk4(s,dus>0?0:F,0.002);
  if(dus<=0&&(Math.abs(s[2])>1.0||Math.abs(s[0])>1.5)){dus=1.6;F=0;}
  if(dus>0){s[0]=Math.max(-1.5,Math.min(1.5,s[0]));}
  hist.push([s[2],F]);if(hist.length>500)hist.shift();
 }
 ciz();requestAnimationFrame(dongu);
}
function ciz(){
 var ink=renk('--ink'),mu=renk('--muted'),ac=renk('--acc'),ac2=renk('--acc2'),ln=renk('--line'),pp=renk('--paper');
 ctx.fillStyle=pp;ctx.fillRect(0,0,W,H);
 ctx.strokeStyle=ln;ctx.lineWidth=1;for(var i=-4;i<=4;i++){ctx.beginPath();ctx.moveTo(px(i*0.5),GY+18);ctx.lineTo(px(i*0.5),GY+28);ctx.stroke();}
 ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(px(-1.6),GY+12);ctx.lineTo(px(1.6),GY+12);ctx.stroke();
 // hedef
 ctx.setLineDash([6,6]);ctx.strokeStyle=ac2;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(px(xref),GY+30);ctx.lineTo(px(xref),40);ctx.stroke();ctx.setLineDash([]);
 var cx=px(s[0]),cw=120,ch=44;
 ctx.fillStyle=pp;ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.beginPath();ctx.rect(cx-cw/2,GY-ch-8,cw,ch);ctx.fill();ctx.stroke();
 [-34,34].forEach(function(o){ctx.beginPath();ctx.arc(cx+o,GY+2,9,0,7);ctx.fill();ctx.stroke();});
 // kuvvet oku
 if(Math.abs(F)>0.5){var L=F*3;ctx.strokeStyle=ac2;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(cx,GY-ch/2-8);ctx.lineTo(cx+L,GY-ch/2-8);ctx.stroke();
  ctx.beginPath();ctx.moveTo(cx+L,GY-ch/2-8);ctx.lineTo(cx+L-Math.sign(L)*12,GY-ch/2-16);ctx.lineTo(cx+L-Math.sign(L)*12,GY-ch/2);ctx.closePath();ctx.fillStyle=ac2;ctx.fill();}
 var py=GY-ch-8,len=l*2*SC,bx=cx+Math.sin(s[2])*len,by=py-Math.cos(s[2])*len;
 ctx.strokeStyle=ac;ctx.lineWidth=8;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx,py);ctx.lineTo(bx,by);ctx.stroke();
 ctx.fillStyle=ac;ctx.beginPath();ctx.arc(bx,by,16,0,7);ctx.fill();
 ctx.fillStyle=ink;ctx.beginPath();ctx.arc(cx,py,6,0,7);ctx.fill();
 ctx.font='22px ui-monospace,Menlo,monospace';ctx.fillStyle=mu;
 ctx.fillText('θ = '+(s[2]*180/Math.PI).toFixed(1)+'°',20,36);ctx.fillText('F = '+F.toFixed(1)+' N',20,66);
 if(dus>0){ctx.fillStyle=ac;ctx.fillText('devrildi, yeniden başlıyor…',W-360,36);}
 document.getElementById('durum').textContent=dus>0?'sıfırlanıyor':'u = −K·x  ·  dengede';
 // grafik
 var gw=gc.width,gh=gc.height;gx.fillStyle=pp;gx.fillRect(0,0,gw,gh);
 gx.strokeStyle=ln;gx.lineWidth=1;gx.beginPath();gx.moveTo(0,gh/2);gx.lineTo(gw,gh/2);gx.stroke();
 function seri(idx,sc,c){gx.strokeStyle=c;gx.lineWidth=2.5;gx.beginPath();hist.forEach(function(h,i){var X=i/500*gw,Y=gh/2-h[idx]*sc;Y=Math.max(2,Math.min(gh-2,Y));i?gx.lineTo(X,Y):gx.moveTo(X,Y);});gx.stroke();}
 seri(1,1.4,ac2);seri(0,180,ac);
 gx.font='20px ui-monospace,Menlo,monospace';gx.fillStyle=ac;gx.fillText('θ',12,26);gx.fillStyle=ac2;gx.fillText('F',44,26);gx.fillStyle=mu;gx.fillText('son 5 s',gw-100,26);
}
requestAnimationFrame(dongu);
})();
