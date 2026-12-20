;(()=>{
const panel=document.getElementById('lens29'),row=document.getElementById('pick29')
if(!panel||!row||row.children.length!==5)return
const style=document.createElement('style')
style.textContent=`
#gear30{display:none}
#lens29.diagram29:before{display:none}
#lens29.diagram29 #gear30{position:absolute;inset:2% 3% 19%;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr auto;align-content:center;gap:4px}
#lens29.diagram29 #offline29{inset:auto 0 2%;font:10px/1.2 Verdana}
#lens29.diagram29 #offline29 a{padding:4px}
#gear30 small{grid-column:1/-1;color:#e3cda9;text-align:center;font:10px Verdana;text-transform:none;letter-spacing:0}
#inspect29 #gear30 button,#gear30 .rose30{position:relative;display:grid;place-items:center;min-width:0;min-height:0;padding:0;background:radial-gradient(#414756,#141821);box-shadow:inset 1px 1px #797573,inset -2px -2px #151319,0 0 0 1px #08080c}
#gear30 button canvas,#gear30 .rose30 canvas{position:absolute;width:91%;height:91%;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(2px 3px 1px #08051199)}
#inspect29 #gear30 button:is([aria-pressed=true],:hover){background:radial-gradient(#886342,#30241c);box-shadow:inset 0 0 0 2px #ffcd66,0 0 6px #fa95174d}
#gear30 .rose30{background:#24232a;opacity:.7}
#inspect29 #gear30 button:focus-visible{outline:2px solid #fff;outline-offset:0}
`
document.head.append(style)
const rack=document.createElement('div')
rack.id='gear30'
panel.append(rack)
const paint=(c,i)=>{
const g=c.getContext('2d')
const r=(x,y,w,h,t)=>{g.fillStyle=t;g.fillRect(x,y,w,h)}
const line=(x,y,a,b,w,t)=>{
const n=Math.max(Math.abs(x-a),Math.abs(y-b),1)
for(let k=0;k<=n;k++)r(Math.round(x+(a-x)*k/n)-Math.floor(w/2),Math.round(y+(b-y)*k/n)-Math.floor(w/2),w,w,t)
}
const D='#201523',L='#fff6b8',G='#e79732',B='#854025',H='#c47035',W='#dbfaff',S='#7ea6bd',N='#38506c',T='#3ab8b2'
if(i===0){
line(7,4,10,20,1,L);line(10,20,27,24,1,L)
line(5,26,23,8,6,D);line(5,26,23,8,4,B);line(4,25,22,7,1,G)
line(11,20,25,6,2,S);line(10,20,24,6,1,W)
for(const [a,b,x,y] of [[7,4,17,5],[17,5,26,14],[26,14,27,24]]){
line(a,b,x,y,4,D);line(a,b,x,y,2,S);line(a,b-1,x,y-1,1,W)}
line(7,21,10,24,2,G);line(18,9,22,13,2,G);r(19,10,2,2,L)
}else if(i===1){
for(let j=0;j<3;j++){
const x=17+j*5,y=4+j*3
line(x,y+3,x-11,y+17,3,D);line(x,y+3,x-11,y+17,1,G)
for(let k=0;k<6;k++)r(x-Math.floor(k*.8),y+k,k+1,1,k<4?W:S)
line(x-9,y+15,x-13,y+20,4,'#96253c');line(x-9,y+15,x-13,y+20,1,'#ff8366')}
line(10,13,21,20,3,B);line(10,12,21,19,1,L)
}else if(i===2){
r(11,2,10,6,D);r(12,3,8,3,G);r(14,4,4,3,D)
r(5,8,22,20,D);r(7,6,18,23,D);r(3,15,26,11,D)
r(4,16,24,8,H);r(7,10,18,17,B);r(9,8,14,19,H)
r(7,8,18,8,D);r(8,7,16,7,H);r(9,7,13,2,G)
for(const x of [10,20]){r(x,8,3,17,B);r(x,14,3,4,G);r(x,14,2,1,L)}
r(13,19,7,7,D);r(14,20,5,5,B);r(14,20,5,2,G)
}else if(i===3){
for(let y=0;y<14;y++){
const w=Math.min(11,3+Math.round(Math.sqrt(y)*3))
r(16-w,y+6,w*2,1,N);r(16-w,y+6,w,1,S);r(17-w,y+6,2,1,W)}
r(14,4,4,13,G);r(15,4,1,13,L);r(5,15,22,4,D)
r(4,13,24,2,G);r(6,13,12,1,L)
for(const x of [6,21]){r(x,18,5,8,S);r(x,19,2,6,W);r(x,25,4,2,N)}
r(14,15,4,10,G);r(15,16,1,8,L);r(14,12,4,4,T);r(15,12,2,2,W)
}else if(i===4){
for(const [x,y] of [[4,5],[15,9]]){
r(x,y,11,16,D);r(x-3,y+11,14,7,D);r(x+1,y+2,9,13,B)
r(x+2,y,7,3,H);r(x,y,11,1,G);r(x+1,y+6,9,2,G);r(x+6,y+6,2,2,L)
r(x-2,y+12,10,4,H);r(x-1,y+12,4,1,G);r(x-2,y+15,12,1,B)}
}else{
for(let a=0;a<128;a++){let v=a*Math.PI/64;r(Math.round(15+11*Math.cos(v)),Math.round(15+11*Math.sin(v)),1,1,G)}
for(let j=-12;j<=12;j++){const w=3-Math.floor(Math.abs(j)/4);r(15-w,15+j,2*w+1,1,j<0?L:T);r(15+j,15-w,1,2*w+1,G)}
r(14,14,3,3,L)}
}
for(const i of [0,3,2,1,4,5]){
const el=document.createElement(i===5?'span':'button')
if(i===5)el.className='rose30'
else{
const item=row.children[i]
el.type='button';el.setAttribute('aria-label',item.textContent);el.title=item.textContent
el.onclick=e=>{e.stopPropagation();item.click()}}
const c=document.createElement('canvas');c.width=c.height=32;c.setAttribute('aria-hidden','true')
paint(c,i);el.append(c);rack.append(el)}
rack.insertAdjacentHTML('beforeend','<small>Eigene Illustration</small>')
function sync(){for(const b of rack.querySelectorAll('button'))b.setAttribute('aria-pressed',String(panel.dataset.label===b.title))}
new MutationObserver(sync).observe(panel,{attributes:true,attributeFilter:['data-label']});sync()
})()