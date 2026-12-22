document.fonts&&document.fonts.load('800 20px "Saira Condensed"');
{
const CONFIG={gameId:'',sdkKey:''},PRODUCTS=[{"id":1,"name":"500 Gems","beans_cost":30,"rewards":{"gems":500}},{"id":2,"name":"2500 Gems","beans_cost":149,"rewards":{"gems":2500}},{"id":3,"name":"10 Shields","beans_cost":50,"rewards":{"shields":10}},{"id":4,"name":"Assassin Pack","beans_cost":99,"rewards":{"gems":1500,"shields":10}}];
// Browser platform layer + stand-in for HSGame (test ads, instant missions, sample packs)
const canvasEl=document.getElementById('c');let ac=null;
const ENV={canvas:canvasEl,font:'"Saira Condensed","Arial Narrow",sans-serif',vi:(navigator.language||'').startsWith('vi'),
  size(){const w=innerWidth,h=innerHeight,dpr=Math.min(devicePixelRatio||1,2);canvasEl.width=w*dpr;canvasEl.height=h*dpr;return{w,h,dpr}},
  offscreen(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c},
  top(){return parseFloat(getComputedStyle(document.body).paddingTop)||0},bottom(){return parseFloat(getComputedStyle(document.body).paddingBottom)||0},
  audio(){return ac},now:()=>performance.now(),raf:f=>requestAnimationFrame(f),
  onTap(f){canvasEl.addEventListener('pointerdown',e=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}f(e.clientX,e.clientY)})},
  onResize(f){addEventListener('resize',f)},onHide(f){document.addEventListener('visibilitychange',()=>{if(document.hidden)f()})},
  test:location.hash=='#test'?g=>{window.__g=g}:null};
const HSGame=(()=>{
  const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
  let v,D,st=read('shadow-web',{done:{},ads:{}});const ev={},subs=[];const emit=(n,...a)=>(ev[n]||[]).forEach(f=>f(...a)),put=()=>write('shadow-profile',v),day=()=>new Date().toDateString();
  const give=(k,it)=>{const o={};for(const i in it)if(i[0]!='$'){v[i]=(v[i]||0)+it[i];o[i]=it[i]}put();subs.forEach(f=>f(Object.keys(o),'given'));emit('given',o,k)};
  const claim=k=>{if(!api.available(k))return;st.done[k]=day();write('shadow-web',st);give(k,D.rewards[k])};
  const P=PRODUCTS;
  const api={platform:'web',profile(f){const old=read('shadow-save',null);v={...f,...read('shadow-profile',old?{level:old.lv||1,gems:old.gems||0,shields:old.sh??2,character:old.cur||0,...Object.fromEntries((old.own||[]).filter(Boolean).map(i=>['own_'+i,1]))}:{})};
      return{get:k=>v[k],set(k,x){v[k]=x;put()},add(k,n){v[k]=(v[k]||0)+n;put()},update(o){Object.assign(v,o);put()},on(k,f){subs.push(f)}}},
    start(o){D=o.defaults;return Promise.resolve()},on(n,f){(ev[n]=ev[n]||[]).push(f)},has:()=>true,item:k=>D.items[k],rewards:k=>D&&D.rewards[k],
    available(k){const r=D&&D.rewards[k];return !!r&&(r.$limit=='daily'?st.done[k]!=day():!st.done[k])},
    claim(k){if(D.rewards[k])give(k,D.rewards[k]);return Promise.resolve()},
    canShowAd:p=>Date.now()-(st.ads[p]||0)>(p.startsWith('rw_')?30000:90000),
    showAd(p){st.ads[p]=Date.now();write('shadow-web',st);emit('pause');const e=document.createElement('div');e.className='ad';e.textContent=(ENV.vi?'Quảng cáo thử: ':'Test ad: ')+p;document.body.append(e);return new Promise(r=>setTimeout(()=>{e.remove();emit('resume');if(D.rewards[p])give(p,D.rewards[p]);r({})},1500))},
    share(){claim('share');return Promise.resolve(true)},tiktokMission:{start(m){claim('tiktok_'+m);return Promise.resolve(true)},done:m=>!!st.done['tiktok_'+m]},
    shop:()=>P.map(p=>({product_id:p.id,name:p.name,beans_cost:p.beans_cost,items:p.rewards})),buy(id){give('shop',P.find(p=>p.id==id).rewards);return Promise.resolve({ok:true,delivered:true})},takeOver(){}};
  return api})();
// Shared game code. The build adds ENV (platform layer) and HSGame before it.
// ---------- text, characters, profile ----------
const L=ENV.vi?{skill:{star:'Phi tiêu: hạ 1 lính trong tầm nhìn',hide:'Tàng hình 4 giây',quake:'Đập đất: choáng lính gần 3 giây',dash:'Lướt nhanh, không trúng đòn',clone:'Phân thân: dụ lính 5 giây'},boss:['Tướng quân','Trưởng nhóm Ninja','Hỏa pháo sư'],bossHow:'Né đòn, đánh khi boss choáng hoặc từ phía sau',bonus:'Kho báu',bonusHow:'Nhặt hết kim cương trước khi hết giờ',help:'Boss gọi thêm lính!',noTarget:'Không có mục tiêu trong tầm',levels:'Chọn màn',c1:'Không bị lộ',c1b:'Hạ boss',c2:'Dưới',c3:'Không mất tim',cb:'Nhặt',chest:'Rương sao',fresh:'Mới',hard:'Màn khó',gotKey:'Đã có chìa khóa',needKey:'Cửa khóa: tìm chìa khóa trước',dark:'Đèn tắt: lính nhìn gần hơn một nửa',how:{bush:'Bụi cỏ: đứng trong đó, lính không thấy bạn',dog:'Chó đánh hơi: sủa gọi lính khi bạn lại gần',barrel:'Thùng thuốc nổ: chạm để châm ngòi rồi chạy xa',shield:'Lính khiên: chỉ hạ được từ phía sau',laser:'Bẫy lửa: chờ tắt rồi hãy đi qua',heavy:'Lính áo đỏ: nhìn xa và bắn nhanh',key:'Cửa khóa: nhặt chìa khóa để mở',alarm:'Lính tù và: thấy bạn là gọi cả nhóm',light:'Đèn lồng lớn: lại gần để thổi tắt, lính nhìn gần hơn',sniper:'Cung thủ: nhìn rất xa, trúng mất 2 tim'},title:'Kuro: Moonlit Ninja',play:'Chơi',lv:'Màn',tut:'Chạm vào lính gác để áp sát từ phía sau',tip:'Chạm sàn để di chuyển, tránh ánh đuốc',win:'Sạch bóng!',lose:'Bị hạ gục',get:'Màn tiếp',retry:'Chơi lại',cont:'Tiếp tục',pause:'Tạm dừng',home:'Màn hình chính',shop:'Cửa hàng',chars:'Nhân vật',packs:'Gói',close:'Đóng',use:'Chọn',used:'Đang dùng',spd:'Tốc độ',hp:'Tim',on:'Âm thanh: bật',off:'Âm thanh: tắt',share:'Chia sẻ',shortcut:'Thêm lối tắt',profile:'Mở từ hồ sơ',shareT:'Bạn qua được bao nhiêu màn?',got:'Nhận được',fail:'Chưa thực hiện được, thử lại sau',late:'Vật phẩm sẽ có ở lần mở game tới',other:'Game đang mở ở máy khác',here:'Chơi ở đây',empty:'Chưa có gói nào',revive:'Hồi sinh',x2:'Nhân đôi',free:'Quà miễn phí',noad:'Chưa xem hết quảng cáo nên chưa có thưởng'}
:{skill:{star:'Shuriken: takes out 1 guard in sight',hide:'Invisible for 4 seconds',quake:'Ground slam: stuns nearby guards 3 s',dash:'Dash: fast and untouchable',clone:'Decoy: lures guards for 5 s'},boss:['The General','Ninja Master','Bombardier'],bossHow:'Dodge, then strike while dizzy or from behind',bonus:'Treasure room',bonusHow:'Grab every gem before time runs out',help:'The boss calls for help!',noTarget:'No target in range',levels:'Levels',c1:'Unseen',c1b:'Boss beaten',c2:'Under',c3:'No heart lost',cb:'Collect',chest:'Star chest',fresh:'New',hard:'Hard level',gotKey:'You have the key',needKey:'Locked: find the key first',dark:'Lights out: guards see half as far',how:{bush:'Bushes: guards cannot see you inside',dog:'Guard dog: barks for help when you get close',barrel:'Barrel: tap to light it, then run',shield:'Shield guard: strike only from behind',laser:'Fire trap: wait until it dies down',heavy:'Red guard: sees farther, shoots faster',key:'Locked door: pick up the key to open it',alarm:'Horn blower: one look and everyone comes',light:'Big lantern: walk up to blow it out, guards see less',sniper:'Master archer: sees very far, costs 2 hearts'},title:'Kuro: Moonlit Ninja',play:'Play',lv:'Level',tut:'Tap the guard to sneak up from behind',tip:'Tap the floor to move, avoid the torchlight',win:'All clear!',lose:'You went down',get:'Next level',retry:'Try again',cont:'Resume',pause:'Paused',home:'Home',shop:'Shop',chars:'Characters',packs:'Packs',close:'Close',use:'Select',used:'Selected',spd:'Speed',hp:'Hearts',on:'Sound: on',off:'Sound: off',share:'Share',shortcut:'Add shortcut',profile:'Open from profile',shareT:'How many levels can you clear?',got:'You got',fail:'That did not work, try again later',late:'Your items arrive next time you open the game',other:'The game is open on another device',here:'Play here',empty:'No packs yet',revive:'Revive',x2:'Double it',free:'Free gems',noad:'The ad did not finish, so no reward this time'};
// c = cloak, d = darker cloak, a = scarf
const CH=[{n:'Kuro',c:'#4d5c8c',d:'#2a3357',a:'#e2402f',s:3.6,h:5,p:0,k:'star',cd:20},{n:'Mist',c:'#d9d6cb',d:'#9b978a',a:'#2c9c98',s:4,h:5,p:200,k:'hide',cd:18},{n:'Boulder',c:'#8a5a35',d:'#573619',a:'#ffc04d',s:3.5,h:8,p:450,k:'quake',cd:18},{n:'Viper',c:'#8f2f58',d:'#5a1936',a:'#d8f25a',s:4.6,h:5,p:900,k:'dash',cd:10},{n:'Phantom',c:'#ece9f5',d:'#5b4a86',a:'#ff8a3c',s:5,h:7,p:1800,k:'clone',cd:16}];
const DEFAULTS={rewards:{share:{gems:50,$limit:'daily'},tiktok_shortcut:{gems:100},tiktok_profile:{gems:100},rw_free_gems:{gems:100},rw_shield:{shields:1},star_chest:{gems:100}},
  items:{gems:{category:'currency',name:ENV.vi?'Kim cương':'Gems'},shields:{category:'booster',name:ENV.vi?'Khiên':'Shields'}}};
// own_1..own_4 are separate 0/1 numbers so that merging two devices keeps every character
const pf=HSGame.profile({level:1,gems:0,shields:2,own_1:0,own_2:0,own_3:0,own_4:0,character:0,free_day:0,free_count:0,stars:'',chests:0,mute:false},{save:'cloud',local:['mute'],merge:{level:'max',chests:'max',own_1:'max',own_2:'max',own_3:'max',own_4:'max'},summary:'level'});
const S={get lv(){return pf.get('level')||1},get gems(){return pf.get('gems')||0},get sh(){return pf.get('shields')||0},get cur(){const i=pf.get('character')||0;return CH[i]&&owns(i)?i:0},get mute(){return !!pf.get('mute')}};
function owns(i){return !i||!!pf.get('own_'+i)}
const AD_FREE_LEVELS=3,CHEST=15,SKILL_LEVEL=3,FREE_PER_DAY=5;
let revived=false,doubled=false;
let screen='home',tip='',frozen=false,away=false,busy=false,toast='',toastT=0,us=1,UW=390,UH=844,btns=[];
const FONT=ENV.font;
function rr(q,x,y,w,h,r){q.moveTo(x+r,y);q.arcTo(x+w,y,x+w,y+h,r);q.arcTo(x+w,y+h,x,y+h,r);q.arcTo(x,y+h,x,y,r);q.arcTo(x,y,x+w,y,r);q.closePath()}
function oval(q,x,y,a,b,rot){q.save();q.translate(x,y);q.rotate(rot||0);q.scale(a,b);q.arc(0,0,1,0,6.2832);q.restore()}
function dash(a){if(q.setLineDash)q.setLineDash(a)}

// ---------- level plan ----------
// What appears first on which level. Each new thing is guaranteed on its own level.
const INTRO={2:'bush',4:'dog',6:'barrel',7:'shield',8:'laser',11:'key',12:'heavy',13:'alarm',14:'light',16:'sniper'};
const FROM={};for(const k in INTRO)FROM[INTRO[k]]=+k;
const isBoss=n=>n%10==0,isBonus=n=>n%10==5;
const LAYOUTS=[0,1,3,5,2,4],hardLevel=n=>n>3&&n%5==4;
// rhythm of five: easy, normal, busy, hard, breather
const guardCount=n=>n==1?2:n<4?3:Math.min(n<7?4:12,Math.max(3,Math.round((2+10*(1-Math.exp(-n/20)))*[.85,.95,1.05,1.25,.7][(n-1)%5])));
// f: ground, path stones, tatami, path joints; w/wall2: roof tiles; e: roof edge; night: darkness over unlit places
const WORLDS=[
 {f:['#5f8a4e','#8f98a6','#c2bb7c','#4f5866'],trim:'#2f5a44',w:'#3c4c7a',wall2:'#33406a',e:'#7f95cf',plaster:'#d9cfb8',tree:'#2f6b4a',tree2:'#438558',leaf:'#f7b6cf',air:'petal',night:'rgba(10,18,62,.62)'},
 {f:['#6f8f5a','#8d9389','#b9b07a','#565b50'],trim:'#5a3a2a',w:'#4a5a52',wall2:'#3d4b45',e:'#8fae9c',plaster:'#cfc6ac',tree:'#28604f',tree2:'#3a7d62',leaf:'#a7c76a',air:'fly',night:'rgba(6,28,48,.64)'},
 {f:['#a7753f','#9c8f86','#cbb67a','#5f5048'],trim:'#7a2b22',w:'#6b3a3a',wall2:'#583031',e:'#c98a72',plaster:'#e0cfae',tree:'#b3472a',tree2:'#d96a34',leaf:'#ff8a4a',air:'petal',night:'rgba(28,14,58,.6)'},
 {f:['#dbe6f2','#a9b8c9','#c6bd8c','#77879b'],trim:'#34506e',w:'#46618a',wall2:'#3b5275',e:'#eaf4ff',plaster:'#e4dfd0',tree:'#5d8a92',tree2:'#e3eef7',leaf:'#ffffff',air:'snow',night:'rgba(14,30,86,.56)'},
 {f:['#7d6a9a','#9a8fae','#cdb487','#584d70'],trim:'#5b2a5e',w:'#5a3d7a',wall2:'#4a3266',e:'#c39be6',plaster:'#e6d3cf',tree:'#a84a7e',tree2:'#e07fae',leaf:'#ffb0dc',air:'petal',night:'rgba(26,10,66,.6)'}];
function rng(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const N4=[[1,0],[-1,0],[0,1],[0,-1]];
function flood(g,s){const d=g.map(r=>r.map(()=>-1)),q=[s];d[s.y][s.x]=0;for(const c of q)for(const[a,b]of N4){const x=c.x+a,y=c.y+b;if(g[y]?.[x]===0&&d[y][x]<0){d[y][x]=d[c.y][c.x]+1;q.push({x,y})}}return d}
function makeLevel(n){for(let t=0;;t++){const l=attempt(n,rng(n*7919+t*104729));if(l)return l}}
function attempt(n,r){
  const I=(a,b)=>a+Math.floor(r()*(b-a+1)),W=15,boss=isBoss(n),bonus=isBonus(n),z=n<4||bonus?1:n<14?2:3,kind=boss?6:LAYOUTS[(n-1)%6],top=kind==0&&n>7?6:0;
  const H=[9+z*6+top,9+z*6,7+z*8,11+z*5,15+z*4,8+z*8,18][kind];
  const grid=v=>Array.from({length:H},()=>Array(W).fill(v)),g=grid(0),f=grid(0),keep=grid(0),props=[],has=k=>n>=FROM[k]&&!bonus&&(!boss||k=='bush'||k=='barrel'),first=INTRO[n];
  const fill=(a,x,y,w,h,v)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(a[j]?.[i]!=null)a[j][i]=v};
  const door=(x,y,w,h)=>{fill(g,x,y,w||1,h||1,0);fill(keep,x,y,w||1,h||1,1)};
  const room=(x,y,w,h,fl)=>{fill(f,x,y,w,h,fl);fill(g,x,y,w,h,1);fill(g,x+1,y+1,w-2,h-2,0)};
  if(kind==0){ // mansion: corridor between two rows of rooms
    const yb=H-8,yt=top,cx=I(5,6);fill(f,1,yt,W-2,yb-yt+1,2);fill(f,cx,yt,3,yb-yt+1,1);
    for(let y=yt;y<=yb;y++)for(let x=1;x<W-1;x++)if((x<cx||x>cx+2)&&(y==yt||y==yb||x==cx-1||x==cx+3||(y-yt)%6==0))g[y][x]=1;
    for(let k=0;k<z;k++)for(const x of[cx-1,cx+3])door(x,yt+k*6+I(1,4),1,r()<.5?1:2);
    for(const x of[I(1,cx-2),I(cx+4,W-2)])if(r()<.6)door(x,yb);
    if(top)for(const x of[I(1,cx-2),I(cx+4,W-2)])if(r()<.6)door(x,yt);
    for(let i=1;i<z;i++)if(r()<.5)door(r()<.5?I(1,cx-2):I(cx+4,W-2),yt+i*6);
    for(let k=0;k<=z;k++)for(const x of[cx-1,cx+3])if(k<z)g[yt+k*6][x]=1;
  }else if(kind==1){ // village: huts on open ground
    fill(f,6,1,3,H-2,1);
    for(let k=0;k<z;k++)for(const s of[0,1]){if(z>1&&r()<.15)continue;const w=s?I(4,5):5,x=s?13-w:I(1,2),y=2+k*6,h=I(4,5);room(x,y,w,h,2);door(s?x:x+w-1,y+I(1,h-2));if(r()<.65)door(x+I(1,w-2),r()<.5?y:y+h-1)}
  }else if(kind==2){ // crossroads: blocks of rooms between streets
    fill(f,1,1,W-2,H-7,1);
    for(let k=0;k<z;k++)for(const s of[0,1]){const x=s?9:1,y=1+k*8,w=5,h=6;room(x,y,w,h,2);door(s?x:x+w-1,y+I(1,h-2));if(r()<.5)door(x+I(1,w-2),y+h-1)}
  }else if(kind==3){ // warehouse: shelves and long sight lines
    fill(f,1,1,W-2,H-2,1);fill(f,1,H-4,W-2,3,0);
    for(let y=3;y<H-5;y+=3){const v=r()<.3;for(const x of[2,5,8,11])if(r()<.85){const w=v?1:2,h=v?2:1;fill(g,x,y,w,h,2);props.push({x,y,w,h,k:r()<.25?3:0})}}
  }else if(kind==4){ // vault: guarded centre with a path all around
    fill(f,1,1,W-2,H-6,1);const y=4,h=H-11;room(4,y,7,h,2);
    door(r()<.5?4:10,y+I(1,h-2));if(r()<.6)door(I(5,9),r()<.5?y:y+h-1);
    if(h>9){const m=y+(h>>1);fill(g,5,m,5,1,1);door(I(5,9),m)}
  }else if(kind==6){ // arena: open court with pillars
    fill(f,2,2,W-4,H-5,1);for(const[x,y]of[[3,4],[11,4],[7,7],[3,11],[11,11]]){g[y][x]=2;props.push({x,y,w:1,h:1,k:2})}
  }else for(let k=0,y=H-6;y>2;y-=4,k++){ // zigzag bands
    const s=k%2;fill(f,1,y-3,W-2,3,k%3==0?2:k%3);fill(f,1,y,W-2,1,1);fill(g,s?4:1,y,W-5,1,1);if(r()<.6)door(I(5,9),y)}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!x||!y||x==W-1||y==H-1)g[y][x]=3;
  const start={x:I(6,8),y:H-2};if(g[start.y][start.x])return null;
  const cells=()=>g.flat().filter(v=>!v).length,reach=()=>flood(g,start).flat().filter(v=>v>=0).length;
  if(reach()!=cells())return null;
  // crates never block a doorway or cut the map in two
  const near=(x,y,d)=>Math.hypot(x-start.x,y-start.y)<d;
  const place=(x,y,w,h)=>{for(let j=0;j<h;j++)for(let k=0;k<w;k++){const X=x+k,Y=y+j;if(g[Y]?.[X]!==0||keep[Y][X]||near(X,Y,2.1)||N4.some(([a,b])=>keep[Y+b]?.[X+a]))return false}
    fill(g,x,y,w,h,2);if(reach()==cells())return true;fill(g,x,y,w,h,0);return false};
  const SZ=[[1,1],[1,1],[1,2],[2,1],[2,2],[2,1]];
  for(let i=0;i<W*H/(kind==6?40:kind==3?14:5);i++){const[w,h]=SZ[I(0,5)],x=I(1,W-1-w),y=I(1,H-3);if(place(x,y,w,h))props.push({x,y,w,h,k:w*h==1?I(0,3):0})}
  const l={n,W,H,g,f,props,start,world:WORLDS[Math.floor((n-1)/10)%WORLDS.length],bushes:[],barrels:[],lasers:[],key:null,door:null,sw:null};
  // locked room: one single door whose closing hides a small part of the map
  if(has('key')&&(first=='key'||r()<.4)){
    const all=cells(),c=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(keep[y][x]&&!g[y][x]&&((g[y][x-1]==1&&g[y][x+1]==1)||(g[y-1][x]==1&&g[y+1][x]==1))){g[y][x]=4;const hid=all-1-reach();g[y][x]=0;if(hid>5&&hid<all*.4)c.push({x,y})}
    if(c.length){l.door=c[I(0,c.length-1)];g[l.door.y][l.door.x]=4}else if(first=='key')return null}
  let d=flood(g,start);const open=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!g[y][x])open.push({x,y,d:d[y][x]});
  const pick=(a,ok)=>{for(let i=0;i<60;i++){const c=a[I(0,a.length-1)];if(c&&!c.used&&ok(c)){c.used=1;return c}}return null};
  if(l.door){l.key=pick(open,c=>c.d>5&&!keep[c.y][c.x]);if(!l.key)return null}
  if(has('light')&&(first=='light'||r()<.35)){l.sw=pick(open,c=>c.d>4&&!keep[c.y][c.x]&&g[c.y-1][c.x]==1);if(!l.sw&&first=='light')return null}
  if(has('bush'))for(let i=I(2,3)+z;i>0;i--){const c=pick(open,c=>f[c.y][c.x]!=2&&!near(c.x,c.y,2)&&!keep[c.y][c.x]);if(c)l.bushes.push(c)}
  if(has('barrel')&&(first=='barrel'||boss||r()<.6))for(let i=boss?3:I(1,1+z);i>0;i--){const c=pick(open,c=>!keep[c.y][c.x]&&c.d>3);if(c&&place(c.x,c.y,1,1))l.barrels.push({x:c.x,y:c.y,fuse:-1})}
  if(first=='bush'&&!l.bushes.length||first=='barrel'&&!l.barrels.length)return null;
  if(has('laser')&&(first=='laser'||r()<.45)){
    const c=[];for(let y=2;y<H-4;y++)for(let x=1;x<W-1;x++)for(const[a,b]of[[1,0],[0,1]]){if(!g[y][x]&&g[y-b][x-a]==1){let k=1;while(k<5&&!g[y+b*k][x+a*k])k++;if(k<5&&k>1&&[1,3].includes(g[y+b*k][x+a*k]))c.push({x,y,v:b,len:k,ph:r()*3})}}
    for(let i=I(1,2);i>0&&c.length;i--){const q=c.splice(I(0,c.length-1),1)[0];if(!l.lasers.some(o=>Math.hypot(o.x-q.x,o.y-q.y)<3))l.lasers.push(q)}
    if(first=='laser'&&!l.lasers.length)return null}
  l.boss=boss;l.bonus=bonus;if(bonus){l.guards=[];l.coins=[];for(let i=0;i<30;i++){const c=pick(open,c=>c.d>1&&!g[c.y][c.x]);if(c)l.coins.push({x:c.x,y:c.y})}return l.coins.length>23?l:null}
  // guards stay in the part of the map they start in
  d=flood(g,start);const free=open.filter(c=>!g[c.y][c.x]&&(d[c.y][c.x]<0||d[c.y][c.x]>(n==1?3:6))&&(n>1||c.y>H-8)),count=guardCount(n),guards=[];l.guards=guards;
  if(boss){const t=n/10-1,p=()=>free[I(0,free.length-1)];guards.push({route:[{x:7,y:3},p(),p()],kind:'boss',type:t%3,hp:3+Math.min(5,t)});return g[3][7]?null:l}
  const kinds=['heavy','shield','dog','alarm','sniper'].filter(has),share=Math.min(.5,.15+n*.012),sum=k=>guards.filter(g=>g.kind==k).length;
  for(let k=0;k<500&&guards.length<count;k++){
    let a=free[I(0,free.length-1)];if(!a)return null;
    if(l.door&&!guards.length){const h=free.filter(c=>d[c.y][c.x]<0);if(!h.length)return null;a=h[I(0,h.length-1)]}
    if(guards.some(q=>Math.hypot(q.route[0].x-a.x,q.route[0].y-a.y)<3))continue;
    let t=kinds.includes(first)&&!sum(first)?first:kinds.length&&r()<share?kinds[I(0,kinds.length-1)]:'guard';
    if(t=='alarm'&&sum(t)>0||t=='sniper'&&sum(t)>1||t=='dog'&&sum(t)>2)t='guard';
    if(t=='sniper'){let best=0,dir=0;for(let i=0;i<16;i++){const c=cast(l,a.x,a.y,i*.3927,9);if(c>best){best=c;dir=i*.3927}}if(best<5||near(a.x,a.y,9))continue;guards.push({route:[a],kind:t,dir});continue}
    const da=flood(g,a),near2=free.filter(c=>da[c.y][c.x]>2&&da[c.y][c.x]<9);if(!near2.length)continue;
    const route=[a,near2[I(0,near2.length-1)]];if(r()<.4)route.push(near2[I(0,near2.length-1)]);guards.push({route,kind:t})}
  return guards.length==count?l:null;
}
const solid=(l,x,y)=>{const r=l.g[Math.round(y)];return !r||r[Math.round(x)]!==0};
function cast(l,x,y,a,max){const c=Math.cos(a)*.07,s=Math.sin(a)*.07;let d=0;while(d<max){x+=c;y+=s;if(solid(l,x,y))return d;d+=.07}return max}
// ---------- map painting (once per level): a lit version and a moonlit night version ----------
const U=72;
function paintMap(l){
  const lit=ENV.offscreen(l.W*U,l.H*U),q=lit.getContext('2d'),r=rng(l.n*31+5),w0=l.world,W=(x,y)=>l.g[y]?.[x],lights=[];
  const box=(x,y,w,h,c)=>{q.fillStyle=c;q.fillRect(x,y,w,h)},disc=(x,y,a,c)=>{q.fillStyle=c;q.beginPath();q.arc(x,y,a,0,6.2832);q.fill()};
  for(let y=0;y<l.H;y++)for(let x=0;x<l.W;x++){const X=x*U,Y=y*U,t=l.f[y][x];
    if(t==0){box(X,Y,U,U,w0.f[0]);for(let i=0;i<46;i++)box(X+r()*U,Y+r()*U,1.5,3+r()*6,r()<.5?'#ffffff1c':'#00000024');
      if(r()<.5)for(let i=0;i<5;i++){q.save();q.translate(X+r()*U,Y+r()*U);q.rotate(r()*6);box(-3,-1.8,6,3.6,w0.leaf);q.restore()}}
    else if(t==1){box(X,Y,U,U,'#00000000');box(X,Y,U,U,w0.f[3]);for(let j=0;j<2;j++)for(let i=-1;i<2;i++){const bx=X+i*42+((y*2+j)%2?21:0),a=Math.max(X,bx+2),b=Math.min(X+U,bx+40);if(b>a){box(a,Y+j*36+2,b-a,32,w0.f[1]);box(a,Y+j*36+2,b-a,32,['#ffffff16','#0000000c','#ffffff08'][r()*3|0]);box(a,Y+j*36+2,b-a,2,'#ffffff22')}}}
    else{const v=(x+(y>>1))%2;box(X,Y,U,U,w0.f[2]);for(let i=0;i<24;i++)box(X,Y+i*3,U,1,i%2?'#ffffff10':'#0000000d'); // tatami mats, 1x2 cells
      box(X,Y,4,U,w0.trim);if(y%2==v%2)box(X,Y,U,4,w0.trim)}}
  // choose how each obstacle looks; round ones get round shadows
  const soft={};for(const p of l.props){const out=l.f[p.y][p.x]!=2,one=p.w*p.h==1;p.look=out&&one&&p.k==2?'lantern':out&&p.w==2&&p.h==2?'pine':out&&p.k!=1&&r()<.62?'rock':one&&p.k==3||out&&p.k==1?'cask':!out&&p.w*p.h==2&&r()<.5?'screen':'chest';
    if(/pine|rock|cask/.test(p.look))for(let j=0;j<p.h;j++)for(let i=0;i<p.w;i++)soft[(p.x+i)+','+(p.y+j)]=1}
  // moon shadows to the lower right
  const sc=ENV.offscreen(l.W*U,l.H*U),s=sc.getContext('2d');s.fillStyle='#050a24';
  for(let y=0;y<l.H;y++)for(let x=0;x<l.W;x++){const v=l.g[y][x];if(v&&v<4&&!soft[x+','+y]&&!l.barrels.some(b=>b.x==x&&b.y==y))for(let i=0;i<=(v==2?24:44);i+=2)s.fillRect(x*U+i,y*U+i,U,U)}
  for(const p of l.props)if(soft[p.x+','+p.y]){const big=p.look=='pine';for(let j=0;j<(big?1:p.h);j++)for(let i=0;i<(big?1:p.w);i++)for(let k=0;k<=(big?34:20);k+=2){s.beginPath();s.arc((p.x+i+(big?1:.5))*U+k,(p.y+j+(big?1:.5))*U+k,big?64:33,0,6.2832);s.fill()}}
  q.globalAlpha=.46;q.drawImage(sc,0,0);q.globalAlpha=1;sc.width=1;
  // roofed walls: tiles on top, plaster and glowing paper windows on the south face
  const tiles=(X,Y,w,h,c,vert)=>{box(X,Y,w,h,c);const m=vert?w/2:h/2;
    if(vert){for(let i=0;i<h;i+=12){box(X,Y+i,w,2.5,'#0000003a');box(X,Y+i+2.5,w,2,'#ffffff14')}box(X+m-6,Y,12,h,'#ffffff1c');box(X+m+6,Y,3,h,'#00000050')}
    else{for(let i=0;i<w;i+=12){box(X+i,Y,2.5,h,'#0000003a');box(X+i+2.5,Y,2,h,'#ffffff14')}box(X,Y+m-6,w,12,'#ffffff1c');box(X,Y+m+6,w,3,'#00000050')}};
  for(let y=0;y<l.H;y++)for(let x=0;x<l.W;x++){const v=l.g[y][x],X=x*U,Y=y*U;if(v!=1&&v!=3)continue;
    const same=(a,b)=>{const o=W(x+a,y+b);return o==1||o==3},face=!same(0,1)&&y<l.H-1,vert=(same(0,1)||same(0,-1))&&!(same(1,0)||same(-1,0)),h=face?46:U,c=v==3?w0.wall2:w0.w;
    tiles(X,Y,U,h,c,vert);
    if(!same(0,-1)&&y)box(X,Y,U,4,w0.e);if(!same(-1,0)&&x)box(X,Y,4,h,w0.e);if(!same(1,0)&&x<l.W-1)box(X+U-4,Y,4,h,'#0009');
    if(face){box(X,Y+h,U,U-h+6,'#241a1c');box(X,Y+h,U,4,'#0009');const win=v==1&&r()<.42;
      if(win){box(X+7,Y+h+5,U-14,U-h-7,'#ffdf97');box(X+7,Y+h+5,U-14,5,'#e8a64c');for(let i=1;i<4;i++)box(X+7+i*(U-14)/4-1,Y+h+5,2,U-h-7,'#5a3320');box(X+7,Y+h+15,U-14,2,'#5a3320');lights.push([x+.5,y+1.15,1.7,.55])}
      else{box(X+4,Y+h+4,U-8,U-h-5,w0.plaster);box(X+U/2-2,Y+h+4,4,U-h-5,'#3a2622')}
      box(X,Y+U+1,U,5,'#160f12')}}
  // round paper lanterns beside doorways and along the outer wall
  for(let y=1;y<l.H-1;y++)for(let x=1;x<l.W-1;x++){const beside=W(x,y)===0&&(W(x,y-1)==1||W(x,y-1)==3)&&((W(x-1,y-1)===0||W(x+1,y-1)===0)?r()<.8:r()<.09);if(!beside||lights.some(o=>o[4]&&Math.hypot(o[0]-x,o[1]-y)<3))continue;
    const X=x*U+U/2,Y=y*U+8;box(X-1,Y-18,2,10,'#111');disc(X,Y,12,'#d8402b');disc(X-1,Y,8.5,'#ff7a3d');disc(X-2,Y,4.5,'#ffe3a0');box(X-6,Y-13,12,3,'#1b1210');box(X-6,Y+10,12,3,'#1b1210');lights.push([x+.5,y+.45,2.6,.95,1])}
  for(const p of l.props){const X=p.x*U,Y=p.y*U,w=p.w*U,h=p.h*U,cx=X+w/2,cy=Y+h/2,one=p.w*p.h==1;
    if(p.look=='lantern'){ // stone lantern
      box(X+12,Y+14,48,50,'#262b33');box(X+12,Y+10,48,48,'#6d7682');box(X+18,Y+16,36,36,'#87919c');box(X+25,Y+23,22,22,'#ffdf97');box(X+34,Y+23,4,22,'#6d7682');box(X+25,Y+32,22,4,'#6d7682');lights.push([p.x+.5,p.y+.5,3.1,1,1])}
    else if(p.look=='pine'){ // pine tree
      disc(cx+6,cy+10,62,'#0b1a1c');for(let i=0;i<16;i++){const a=i*2.4,d=i<9?44:20;disc(cx+Math.cos(a)*d,cy+Math.sin(a)*d,24,[w0.tree,w0.tree2][i%2]);for(let k=0;k<7;k++){q.strokeStyle='#ffffff16';q.lineWidth=2;q.beginPath();q.moveTo(cx+Math.cos(a)*d,cy+Math.sin(a)*d);q.lineTo(cx+Math.cos(a)*d+Math.cos(k*.9)*20,cy+Math.sin(a)*d+Math.sin(k*.9)*20);q.stroke()}}disc(cx-8,cy-10,20,w0.tree2)}
    else if(p.look=='rock'){ // garden rocks
      const rock=(x,y,a,b)=>{for(const[o,c,k]of[[5,'#1f242c',1],[0,'#5d6670',1],[-4,'#7d8791',.72],[-8,'#98a2ab',.36]]){q.fillStyle=c;q.beginPath();for(let i=0;i<8;i++){const t=i*.785+.3,d=k*(1-.13*((i*7+p.x)%3));q[i?'lineTo':'moveTo'](x+Math.cos(t)*a*d+(k<1?-3:0),y+o+Math.sin(t)*b*d)}q.fill()}for(let i=0;i<4;i++)disc(x-a*.4+r()*a*.9,y+b*.35+r()*8,5+r()*5,w0.tree2)};
      if(one)rock(cx,cy,33,31);else if(w>h){rock(X+40,cy,40,32);rock(X+w-34,cy+3,33,27)}else{rock(cx,Y+40,33,38);rock(cx,Y+h-34,31,31)}}
    else if(p.look=='cask'){ // sake cask
      disc(cx+3,cy+5,34,'#1c1210');disc(cx,cy,33,'#8f6a3c');disc(cx,cy,29,'#ead9ae');disc(cx,cy,20,'#f6ecd0');q.strokeStyle='#b8873f';q.lineWidth=4;for(const a of[0,1.05,2.1]){q.beginPath();q.moveTo(cx+Math.cos(a)*31,cy+Math.sin(a)*31);q.lineTo(cx-Math.cos(a)*31,cy-Math.sin(a)*31);q.stroke()}disc(cx,cy,9,'#c93a28')}
    else if(p.look=='screen'){ // folding screen
      const hz=w>h,n=4;box(X+3,Y+5,w-6,h-4,'#1c1210');for(let i=0;i<n;i++){const a=(hz?w-8:h-12)/n,x=hz?X+4+i*a:X+4,y=hz?Y+4:Y+4+i*a,ww=hz?a:w-8,hh=hz?h-12:a;box(x,y,ww,hh,i%2?'#d9a93f':'#efc65e');q.strokeStyle='#5e1f1b';q.lineWidth=3;q.strokeRect(x+1.5,y+1.5,ww-3,hh-3);disc(x+ww*.5,y+hh*.5,6,'#b8402c');disc(x+ww*.62,y+hh*.36,4,'#2d5b4e')}}
    else{ // lacquered chest with metal corners
      box(X+3,Y+6,w-6,h-3,'#140d10');box(X+3,Y+3,w-6,h-12,'#7d3f2b');box(X+8,Y+8,w-16,h-22,'#985336');const hz=w>=h;for(let i=20;i<(hz?h-16:w-10);i+=16)hz?box(X+8,Y+i,w-16,2,'#5e2c20'):box(X+i,Y+8,2,h-22,'#5e2c20');box(X+3,Y+3,w-6,2,'#c98257');
      for(const a of[3,w-17])for(const b of[3,h-23])box(X+a,Y+b,14,14,'#2a2730');for(const a of[8,w-12])for(const b of[8,h-18])disc(X+a+2,Y+b+2,2.5,'#d9b25a');disc(cx,cy-4,8,'#2a2730');disc(cx,cy-4,4,'#d9b25a')}}
  // night: blue darkness with warm pools around the lanterns
  const night=ENV.offscreen(l.W*U,l.H*U),k=night.getContext('2d'),S=16,dk=ENV.offscreen(l.W*S,l.H*S),m=dk.getContext('2d');
  m.fillStyle=w0.night;m.fillRect(0,0,l.W*S,l.H*S);m.globalCompositeOperation='destination-out';
  for(const[x,y,a,p]of lights){const g=m.createRadialGradient(x*S,y*S,0,x*S,y*S,a*S);g.addColorStop(0,`rgba(0,0,0,${p})`);g.addColorStop(.45,`rgba(0,0,0,${p*.6})`);g.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=g;m.fillRect((x-a)*S,(y-a)*S,a*2*S,a*2*S)}
  k.drawImage(lit,0,0);k.drawImage(dk,0,0,l.W*U,l.H*U);k.globalCompositeOperation='lighter';
  for(const[x,y,a,p]of lights){const g=k.createRadialGradient(x*U,y*U,0,x*U,y*U,a*U);g.addColorStop(0,`rgba(255,140,50,${p*.34})`);g.addColorStop(1,'rgba(255,110,30,0)');k.fillStyle=g;k.fillRect((x-a)*U,(y-a)*U,a*2*U,a*2*U)}
  k.globalCompositeOperation='source-over';
  return{lit,night};
}

// ---------- top-down people, facing +x, 1 unit = 1 cell ----------
function ell(q,x,y,a,b,c,rot=0){q.fillStyle=c;q.beginPath();oval(q,x,y,a,b,rot);q.fill();q.stroke()}
function limb(q,pts,w,c){q.lineCap=q.lineJoin='round';const k=q.strokeStyle,o=q.lineWidth;const p=()=>{q.beginPath();pts.forEach((a,i)=>i?q.lineTo(...a):q.moveTo(...a));q.stroke()};q.lineWidth=w+o*2;p();q.strokeStyle=c;q.lineWidth=w;p();q.strokeStyle=k;q.lineWidth=o}
function hero(q,c,ph,mv,sl){q.strokeStyle='#0a0d18';q.lineWidth=.028;const s=mv?Math.sin(ph)*.2:.04;
  limb(q,[[0,-.13],[s,-.14]],.12,c.d);limb(q,[[0,.13],[-s,.14]],.12,c.d);
  for(const k of[-.06,.06]){const w=Math.sin(ph*.7+k*20)*.07;q.fillStyle=c.a;q.beginPath();q.moveTo(-.08,k-.05);q.quadraticCurveTo(-.34,k*2-.06+w,-.66,k*3-w);q.lineTo(-.6,k*3+.09-w);q.quadraticCurveTo(-.3,k*2+.07+w,-.08,k+.05);q.closePath();q.fill();q.stroke()}
  ell(q,-.03,0,.19,.31,c.c);q.fillStyle=c.a;q.fillRect(-.12,-.06,.2,.12);
  limb(q,[[-.2,-.26],[.02,.2]],.055,'#1c1412');limb(q,[[-.27,-.4],[-.21,-.28]],.05,c.a); // sheath on the back
  const r=sl>0?1.3-sl*9:0,hx=.3*Math.cos(r)+.02,hy=.26+.22*Math.sin(r)-(sl>0?.2:0);
  limb(q,[[0,-.25],[.2,-.2]],.12,c.c);limb(q,[[0,.25],[hx-.05,hy]],.12,c.c);
  q.save();q.translate(hx,hy);q.rotate(sl>0?r-.4:-.35);q.fillStyle='#1c1412';q.fillRect(-.1,-.025,.12,.05);q.fillStyle='#f4c65a';q.fillRect(0,-.06,.03,.12);q.fillStyle='#f3f8ff';q.beginPath();q.moveTo(.03,-.03);q.quadraticCurveTo(.3,-.05,.5,.04);q.quadraticCurveTo(.28,.03,.03,.03);q.closePath();q.fill();q.stroke();q.restore();
  ell(q,.03,0,.18,.17,c.c);q.fillStyle='#f0c9a0';q.fillRect(.13,-.08,.045,.16);q.fillStyle=c.a;q.fillRect(.075,-.14,.05,.28);ell(q,-.02,0,.07,.1,c.d);
  if(sl>0){const a=Math.min(1,sl*5);for(const[R,w,c]of[[.72,.2,`rgba(150,210,255,${a*.4})`],[.76,.07,`rgba(255,255,255,${a})`]]){q.strokeStyle=c;q.lineWidth=w;q.lineCap='round';q.beginPath();q.arc(.05,0,R,-1.35,1.35);q.stroke()}}}
// straw hat seen from above
function hat(q,x,a,c,d,top){ell(q,x,0,a,a,c);q.lineWidth=.014;q.strokeStyle=d;for(let i=0;i<12;i++){q.beginPath();q.moveTo(x,0);q.lineTo(x+Math.cos(i*.5236)*a*.93,Math.sin(i*.5236)*a*.93);q.stroke()}q.beginPath();q.arc(x,0,a*.58,0,6.2832);q.stroke();q.strokeStyle='#120d10';q.lineWidth=.022;ell(q,x-.01,0,a*.2,a*.2,top)}
function samurai(q,g){const k=g.kind,mv=g.mv,ph=g.ph;q.strokeStyle='#120d10';q.lineWidth=.026;const s=mv?Math.sin(ph)*.18:.03;
  const C={guard:['#3f6fa8','#28476f'],heavy:['#b8322a','#6d1a18'],shield:['#5b7f56','#33502f'],alarm:['#e0b23c','#8c6716'],sniper:['#6b4f9a','#3f2c63']}[k]||['#3f6fa8','#28476f'];
  limb(q,[[0,-.13],[s,-.13]],.13,'#2b2430');limb(q,[[0,.13],[-s,.13]],.13,'#2b2430');
  ell(q,-.02,0,.2,.3,C[1]);for(const y of[-.27,.27]){ell(q,-.01,y,.14,.1,C[0]);q.fillStyle='#0004';q.fillRect(-.12,y-.015,.22,.03)}
  if(k=='shield'){limb(q,[[.05,-.24],[.27,-.12]],.1,C[0]);limb(q,[[.05,.24],[.27,.12]],.1,C[0]);q.fillStyle='#5b3420';q.beginPath();rr(q,.3,-.4,.13,.8,.04);q.fill();q.stroke();q.fillStyle='#d9b25a';q.fillRect(.32,-.37,.08,.04);q.fillRect(.32,.33,.08,.04);ell(q,.37,0,.055,.09,'#d9b25a')}
  else if(k=='alarm'){limb(q,[[0,-.25],[.2,-.12],[.3,0]],.1,C[0]);limb(q,[[0,.25],[.22,.14]],.1,C[0]);ell(q,.42,0,.15,.1,'#f3ead2');ell(q,.52,0,.05,.075,'#c98257')}
  else{const L=k=='sniper'?.52:.4,x=.3;limb(q,[[0,-.25],[.18,-.14],[.12,0]],.1,C[0]);limb(q,[[0,.25],[.2,.1],[x+.08,0]],.1,C[0]); // bow with an arrow ready
    q.strokeStyle='#efe6cf';q.lineWidth=.014;q.beginPath();q.moveTo(x,-L);q.lineTo(.12,0);q.lineTo(x,L);q.stroke();q.strokeStyle='#120d10';q.lineWidth=.085;q.beginPath();q.moveTo(x,-L);q.quadraticCurveTo(x+.27,0,x,L);q.stroke();q.strokeStyle=k=='heavy'?'#e2402f':'#a8683a';q.lineWidth=.045;q.beginPath();q.moveTo(x,-L);q.quadraticCurveTo(x+.27,0,x,L);q.stroke();q.strokeStyle='#efe6cf';q.lineWidth=.03;q.beginPath();q.moveTo(.12,0);q.lineTo(.6,0);q.stroke();q.fillStyle='#dfe8f2';q.beginPath();q.moveTo(.68,0);q.lineTo(.57,-.045);q.lineTo(.57,.045);q.fill();q.strokeStyle='#120d10';q.lineWidth=.026}
  if(k=='heavy'){ell(q,.02,0,.2,.2,'#5a1512');q.fillStyle='#f4c65a';q.beginPath();q.moveTo(.1,0);q.quadraticCurveTo(.14,-.2,.3,-.26);q.quadraticCurveTo(.2,-.08,.2,0);q.quadraticCurveTo(.2,.08,.3,.26);q.quadraticCurveTo(.14,.2,.1,0);q.fill();q.stroke();ell(q,0,0,.1,.1,'#8f231d')}
  else if(k=='sniper')hat(q,.02,.25,'#3b2a52','#1d1230','#f4c65a');else if(k=='alarm')hat(q,.02,.22,'#f3ead2','#b8873f','#d8402b');else hat(q,.02,.26,k=='shield'?'#b99a5e':'#e6c880','#8f6a34',k=='shield'?'#33502f':'#d8402b')}
function dogBody(q,ph,mv){q.strokeStyle='#160f0c';q.lineWidth=.025;const s=mv?Math.sin(ph*1.4)*.1:0,c='#d98a45';
  for(const[x,y,k]of[[.17,.12,1],[.17,-.12,-1],[-.17,.12,-1],[-.17,-.12,1]])limb(q,[[x,y],[x+s*k+.04,y*1.3]],.07,'#f3e2c8');
  ell(q,-.02,0,.3,.15,c);ell(q,-.32,Math.sin(time*14)*.05,.11,.09,'#f3e2c8');q.fillStyle='#d8402b';q.fillRect(.16,-.12,.06,.24);
  ell(q,.31,0,.14,.13,c);ell(q,.43,0,.08,.06,'#f3e2c8');q.fillStyle='#160f0c';q.beginPath();q.arc(.5,0,.025,0,6.2832);q.fill();ell(q,.24,-.1,.055,.04,'#a85f28',.5);ell(q,.24,.1,.055,.04,'#a85f28',-.5)}
function person(q,g){g.kind=='dog'?dogBody(q,g.ph,g.mv):samurai(q,g)}

// ---------- petals, leaves, snow or fireflies over the scene ----------
function drift(){const t=lvl.world.air;for(let i=0;i<18;i++){const a=i*137.5,sp=18+i%5*9,x=((a*3.1+time*sp*(t=='fly'?.3:.7)+Math.sin(time+i)*22)%(vw+40)+vw+40)%(vw+40)-20,y=((a*5.7+time*sp*(t=='fly'?-.3:1))%(vh+40)+vh+40)%(vh+40)-20;
  if(t=='fly'){const u=.5+.5*Math.sin(time*2+i*2);q.fillStyle=`rgba(190,255,120,${u*.22})`;q.beginPath();q.arc(x,y,8,0,6.2832);q.fill();q.fillStyle=`rgba(235,255,170,${u*.9})`;q.beginPath();q.arc(x,y,2,0,6.2832);q.fill();continue}
  if(t=='snow'){q.fillStyle='rgba(255,255,255,.75)';q.beginPath();q.arc(x,y,1.5+i%3*.8,0,6.2832);q.fill();continue}
  q.save();q.translate(x,y);q.rotate(time*1.3+i);q.scale(1,.45+.5*Math.abs(Math.sin(time*1.7+i)));q.fillStyle=lvl.world.leaf;q.beginPath();q.moveTo(-5,0);q.quadraticCurveTo(0,-5,6,0);q.quadraticCurveTo(0,5,-5,0);q.fill();q.restore()}}

// ---------- poster on the home screen ----------
function poster(){
  const g=q.createLinearGradient(0,0,0,UH);g.addColorStop(0,'#0b1030');g.addColorStop(.45,'#27336f');g.addColorStop(.75,'#5b4a86');g.addColorStop(1,'#1a1430');q.fillStyle=g;q.fillRect(0,0,UW,UH);
  q.fillStyle='#fff';for(let i=0;i<46;i++){q.globalAlpha=.3+.5*Math.abs(Math.sin(time*.8+i));q.fillRect(i*97.3%UW,i*61.7%(UH*.5),1.6,1.6)}q.globalAlpha=1;
  const mx=UW*.5,my=UH*.3,R=Math.min(118,UH*.16);for(const[k,a]of[[1.9,.07],[1.5,.1],[1.2,.16]]){q.fillStyle=`rgba(255,236,190,${a})`;q.beginPath();q.arc(mx,my,R*k,0,6.2832);q.fill()}q.fillStyle='#fff1cf';q.beginPath();q.arc(mx,my,R,0,6.2832);q.fill();q.fillStyle='#ecd6a4';for(const[a,b,c]of[[-.4,-.3,.2],[.35,-.45,.13],[.45,.2,.22],[-.15,.4,.12]]){q.beginPath();q.arc(mx+a*R,my+b*R,c*R,0,6.2832);q.fill()}
  // far pagodas
  const roof=(x,y,w,c)=>{q.fillStyle=c;q.beginPath();q.moveTo(x-w,y);q.quadraticCurveTo(x-w*.55,y-w*.12,x-w*.32,y-w*.36);q.lineTo(x+w*.32,y-w*.36);q.quadraticCurveTo(x+w*.55,y-w*.12,x+w,y);q.quadraticCurveTo(x,y-w*.1,x-w,y);q.fill()};
  const pag=(x,y,w,c)=>{for(let i=0;i<4;i++){const k=w*(1-i*.17);q.fillStyle=c;q.fillRect(x-k*.5,y-i*w*.55-w*.5,k,w*.55);q.fillStyle='#ffcf7a';for(const o of[-.28,0,.28])q.fillRect(x+o*k-3,y-i*w*.55-w*.12,6,w*.13);roof(x,y-i*w*.55-w*.2,k,c)}q.fillStyle=c;q.fillRect(x-1.5,y-w*2.75,3,w*.6)};
  pag(UW*.12,UH*.56,46,'#2b2a5c');pag(UW*.9,UH*.6,54,'#23224f');
  // near roof with the ninja crouching on the ridge
  const ry=my+R*1.12;q.fillStyle='#0e1026';q.beginPath();q.moveTo(-20,ry+120);q.quadraticCurveTo(UW*.12,ry+70,UW*.2,ry);q.lineTo(UW*.8,ry);q.quadraticCurveTo(UW*.88,ry+70,UW+20,ry+120);q.lineTo(UW+20,UH);q.lineTo(-20,UH);q.fill();q.fillStyle='#1d2148';q.fillRect(UW*.18,ry-7,UW*.64,11);for(let i=0;i<22;i++){const u=i/21;q.strokeStyle='#1d2148';q.lineWidth=2;q.beginPath();q.moveTo(UW*(.2+.6*u),ry+5);q.lineTo(UW*(-.05+1.1*u),ry+118);q.stroke()}
  q.save();q.translate(mx,ry-6);q.scale(R/88,R/88);const c=CH[S.cur],w=Math.sin(time*2.4);
  q.fillStyle=c.a;for(const o of[0,9]){q.beginPath();q.moveTo(-4,-62+o);q.bezierCurveTo(-36,-76+o+w*7,-62,-52+o-w*9,-104,-70+o*2+w*9);q.lineTo(-100,-60+o*2+w*9);q.bezierCurveTo(-62,-40+o-w*9,-36,-62+o+w*7,-4,-52+o);q.fill()}
  q.strokeStyle='#c9d4ea';q.lineWidth=3;q.beginPath();q.moveTo(-42,-76);q.lineTo(20,-22);q.stroke();q.strokeStyle='#0a0c1c';q.lineWidth=5;q.beginPath();q.moveTo(-42,-76);q.lineTo(-26,-62);q.stroke();
  q.fillStyle='#0a0c1c';q.beginPath();q.moveTo(-34,0);q.quadraticCurveTo(-46,-22,-20,-30);q.quadraticCurveTo(-24,-56,0,-60);q.quadraticCurveTo(24,-56,22,-32);q.quadraticCurveTo(44,-34,44,-14);q.lineTo(40,0);q.lineTo(22,0);q.lineTo(20,-14);q.lineTo(-6,-10);q.lineTo(-10,0);q.fill();q.beginPath();q.arc(8,-70,17,0,6.2832);q.fill();q.lineWidth=9;q.lineCap='round';q.strokeStyle='#0a0c1c';q.beginPath();q.moveTo(14,-48);q.lineTo(34,-30);q.lineTo(30,-4);q.stroke();
  q.fillStyle=c.a;q.fillRect(-8,-79,33,6);q.fillStyle='#fff';q.beginPath();q.moveTo(12,-70);q.lineTo(23,-72);q.lineTo(21,-67);q.fill();q.restore();
}
const sees=(l,a,b)=>{const d=Math.hypot(b.x-a.x,b.y-a.y);return cast(l,a.x,a.y,Math.atan2(b.y-a.y,b.x-a.x),d)>=d};
function clear(l,a,b){const d=Math.hypot(b.x-a.x,b.y-a.y)||1,nx=-(b.y-a.y)/d*.3,ny=(b.x-a.x)/d*.3;return[-1,1].every(s=>sees(l,{x:a.x+nx*s,y:a.y+ny*s},{x:b.x+nx*s,y:b.y+ny*s}))}
function nearestFree(l,x,y){let b=null,m=1e9;for(let j=1;j<l.H-1;j++)for(let i=1;i<l.W-1;i++)if(!l.g[j][i]){const d=Math.hypot(i-x,j-y);if(d<m){m=d;b={x:i,y:j}}}return b}
function findPath(l,from,to){
  const s=nearestFree(l,from.x,from.y),d=flood(l.g,nearestFree(l,to.x,to.y)),p=[s];let c=s;
  while(d[c.y][c.x]>0){for(const[a,b]of N4)if(d[c.y+b]?.[c.x+a]===d[c.y][c.x]-1){c={x:c.x+a,y:c.y+b};break}p.push(c)}
  const out=[];let cur={x:from.x,y:from.y},i=0;
  while(i<p.length){let j=p.length-1;while(j>i&&!clear(l,cur,p[j]))j--;out.push(p[j]);cur=p[j];i=j+1}
  return out;
}

// ---------- game state ----------
const cv=ENV.canvas,q=cv.getContext('2d');let E=[],K=[],slow=0,lvl,map,P,G,B,D,F,X,state,time=0,shake=0,earned=0,intro=0,tut=false,locT=0,darkT=0,introMax=1,hasKey=false,camX,camY,C=40,vw,vh,dpr,tm,revealed=0;
function load(n){clearTimeout(tm);tm=0;revived=doubled=false;lvl=makeLevel(n);if(map){map.lit.width=map.night.width=1}map=paintMap(lvl);state='play';earned=0;B=[];D=[];F=[];X=[];E=[];K=[];slow=0;locT=0;darkT=0;hasKey=false;intro=introMax=INTRO[n]||lvl.boss||lvl.bonus?3:1.4;tut=n==1;camX=null;
  const c=CH[S.cur];P={...lvl.start,a:-1.57,path:[],hp:c.h,max:c.h,s:c.s,target:null,slash:0,hit:0,inv:0,use:null,cool:0,dash:0,fade:0,shield:0,ph:0};
  G=lvl.guards.map(newGuard);if(tut)G[0].a=0;Z=[];run=lost=taken=0;spotted=false;decoy=null;left=22;first=n>=S.lv;
  // tutorial: the nearest guard is the target and looks away from the player
  if(tut)G.sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));
  if(tut)G[0].a=Math.atan2(G[0].y-P.y,G[0].x-P.x);
  tip=n==1?L.tut:lvl.boss?L.bossHow:lvl.bonus?L.bonusHow:INTRO[n]?L.how[INTRO[n]]:n<4?L.tip:''}
const adiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const turn=(o,a,m)=>{const d=adiff(a,o.a);o.a+=Math.sign(d)*Math.min(Math.abs(d),m)};
function walk(o,sp,dt){let m=sp*dt,mv=false;while(o.path.length&&m>0){const p=o.path[0],d=Math.hypot(p.x-o.x,p.y-o.y);if(d>.01){turn(o,Math.atan2(p.y-o.y,p.x-o.x),dt*13);mv=true}if(d<=m){o.x=p.x;o.y=p.y;o.path.shift();m-=d}else{o.x+=(p.x-o.x)/d*m;o.y+=(p.y-o.y)/d*m;m=0}}o.mv=mv;if(mv)o.ph+=dt*sp*3.4}
function snd(f,t,type='square',v=.05,to=.4){const AC=ENV.audio();if(!AC||S.mute||frozen)return;try{const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f*to,n+t);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+t);o.connect(g).connect(AC.destination);o.start();o.stop(n+t)}catch(e){}}
function alertTo(g,p){g.st='alert';g.path=findPath(lvl,g,p);g.t=2}
const REWARD={heavy:25,shield:25,sniper:25,alarm:20,dog:10,boss:120};
function kill(g,blast){g.dead=true;if(!blast){P.slash=.24;P.a=Math.atan2(g.y-P.y,g.x-P.x)}shake=.16;snd(900,.13,'sawtooth');snd(1200,.25,'sine',.06,1.6);
  const v=Math.ceil((REWARD[g.kind]||15)/(first?1:5));pf.add('gems',v);earned+=v;X.push({x:g.x,y:g.y,a:g.a,k:g.kind});slow=.28;K.push({x:g.x,y:g.y,a:P.a,t:0,blast});F.push({x:g.x+.5,y:g.y,s:'+'+v,gem:1,t:0},{x:g.x,y:g.y-1.1,s:'+1',skull:1,t:0});
  for(let i=0;i<6;i++){const a=i*1.05+.3;D.push({x:g.x,y:g.y,vx:Math.cos(a)*3.4,vy:Math.sin(a)*3.4,t:0})}
  if(P.target==g){P.target=null;P.path=[]}
  noise(g,3.5);
  if(G.every(o=>o.dead))win()}
function noise(p,r,to){for(const o of G)if(!o.dead&&o!=p&&o.st!='shoot'&&Math.hypot(o.x-p.x,o.y-p.y)<r)alertTo(o,to||p)}
function hurt(n){if(state!='play'||P.dash)return;if(P.shield){snd(1500,.08,'triangle');return}P.hp-=n;lost+=n;P.hit=.18;shake=.12;snd(150,.14);if(P.hp<=0){P.hp=0;state='lose';P.path=[];P.target=null;P.use=null;later()}}
const inBush=p=>lvl.bushes.some(b=>Math.hypot(b.x-p.x,b.y-p.y)<.55);
const laserOn=o=>(time+o.ph)%3<1.6;
// a barrel hurts everyone in sight of it, the player too
function boom(b){b.dead=true;lvl.g[b.y][b.x]=0;shake=.3;snd(90,.5,'sawtooth',.14,.3);E.push({x:b.x,y:b.y,t:0});const hit=o=>{const d=Math.hypot(o.x-b.x,o.y-b.y);return d<2.3&&sees(lvl,b,o)};
  if(hit(P))hurt(2);for(const g of[...G])if(!g.dead&&hit(g)){if(g.kind=='boss'){const x=P.x,y=P.y;g.inv=0;bossHit(g,2);P.x=x;P.y=y;P.slash=0}else kill(g,true)}for(const o of lvl.barrels)if(!o.dead&&o.fuse<0&&hit2(o,b))o.fuse=.18;noise(b,6)}
const hit2=(o,b)=>Math.hypot(o.x-b.x,o.y-b.y)<2.3;
function later(){clearTimeout(tm);tm=setTimeout(()=>{screen='end'},1000)}
function objects(dt){
  darkT=Math.max(0,darkT-dt);const near=(o,r)=>Math.hypot(o.x-P.x,o.y-P.y)<r;
  if(state=='play'){
    if(P.use&&near(P.use,1.2)){if(P.use.fuse<0&&!P.use.dead){P.use.fuse=1.6;snd(700,.3,'triangle',.05,2)}P.use=null;P.path=[]}
    if(lvl.key&&!hasKey&&near(lvl.key,.55)){hasKey=true;snd(900,.25,'sine',.08,1.7);say(L.gotKey)}
    if(lvl.door&&!lvl.door.open&&hasKey&&near(lvl.door,1.25)){lvl.door.open=true;lvl.g[lvl.door.y][lvl.door.x]=0;snd(240,.25);if(P.want){const w=P.want;P.want=null;w.route?chase(w):go(w.x,w.y)}}
    if(lvl.sw&&!lvl.sw.off&&near(lvl.sw,.55)){lvl.sw.off=true;darkT=12;snd(200,.4,'sine',.1,.3);say(L.dark)}
    for(const o of lvl.lasers)if(laserOn(o)&&!P.inv){const u=o.v?P.y-o.y:P.x-o.x,v=o.v?P.x-o.x:P.y-o.y;if(Math.abs(v)<.28&&u>-.5&&u<o.len-.5){P.inv=1;hurt(1);noise(P,6)}}}
  for(const b of lvl.barrels)if(!b.dead&&b.fuse>=0&&(b.fuse-=dt)<=0)boom(b);
  for(const e of E)e.t+=dt;E=E.filter(e=>e.t<.5);for(const k of K)k.t+=dt;K=K.filter(k=>k.t<.6)}
function step(dt){
  time+=dt;for(const k of['slash','hit','shield','inv'])P[k]=Math.max(0,P[k]-dt);locT=Math.max(0,locT-dt);
  if(state=='play'){if(P.target&&(P.rt=(P.rt||0)-dt)<=0){P.rt=.15;P.path=findPath(lvl,P,P.target);if(sees(lvl,P,P.target)&&clear(lvl,P,P.target))P.path=[{x:P.target.x,y:P.target.y}]}walk(P,P.s*(P.dash?2.3:1),dt)}else P.mv=false;
  objects(dt);extras(dt);const bush=inBush(P);P.hid=bush||P.fade>0;
  for(const g of[...G]){if(g.dead)continue;
    const k=g.kind,d=Math.hypot(P.x-g.x,P.y-g.y),to=Math.atan2(P.y-g.y,P.x-g.x),los=sees(lvl,g,P),off=Math.abs(adiff(to,g.a));g.bump=Math.max(0,(g.bump||0)-dt);g.inv=Math.max(0,g.inv-dt);
    const lure=P.fade>0||decoy&&Math.hypot(decoy.x-g.x,decoy.y-g.y)<d+1;
    if(k=='boss'){bossStep(g,dt,d,to,los,off,lure||bush&&d>1.25);g.bang=Math.max(0,(g.bang||0)-dt);continue}
    if(state=='play'&&d<.95&&los){
      if(k!='shield'||off>1.3||g.stun>0){kill(g);continue}
      // the shield stops a frontal attack and throws the player back
      if(!g.bump)bash(g,to)}
    if(g.stun>0){g.stun-=dt;g.mv=false;continue}
    const range=g.range*(darkT&&k!='dog'?.5:1),hid=lure||bush&&k!='dog'&&d>1.25&&!(g.st=='shoot'&&g.seen>.2);
    if(state=='play'&&los&&!hid&&d<range&&off<g.fov){if(g.st!='shoot'){g.bang=.7;snd(520,.14,'triangle',.08,1.5)}g.st='shoot';g.mv=false;g.seen+=dt;g.last={x:P.x,y:P.y};turn(g,to,dt*(k=='shield'?2:k=='sniper'?1.1:5));g.cd-=dt;
      if(g.seen>g.react)spotted=true;
      if(g.seen>g.react&&g.cd<=0){
        if(k=='dog'){g.cd=1.3;g.wave=.6;snd(380,.12,'sawtooth',.09,.6);noise(g,7,g.last)}
        else if(k=='alarm'){g.cd=4;g.wave=.9;snd(1400,.5,'square',.06,1.3);noise(g,99,g.last)}
        else{g.cd=g.gap;const a=to+(Math.random()-.5)*(k=='sniper'?.05:.18),v=k=='sniper'?15:9;B.push({x:g.x+Math.cos(a)*.6,y:g.y+Math.sin(a)*.6,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,n:k=='sniper'?2:1});snd(620,.1,'triangle',.07,.3)}}}
    else{g.seen=Math.max(0,g.seen-dt);if(g.st=='shoot')k=='sniper'?g.st='patrol':alertTo(g,g.last||P);
      if(k=='sniper'){g.st='patrol';g.path=[];g.mv=false;g.a+=adiff(g.dir+Math.sin(time*.55+g.route[0].x)*.75,g.a)*Math.min(1,dt*2)}
      else if(g.path.length)walk(g,(g.st=='alert'?2.3:1.25)*(k=='dog'?1.35:1),dt);
      else{g.mv=false;g.t-=dt;if(!tut)g.a+=Math.sin(time*1.8+g.route[0].x)*dt*(g.st=='alert'?1.8:.7);
        if(g.t<=0&&!tut){g.st='patrol';g.i=(g.i+1)%g.route.length;g.path=findPath(lvl,g,g.route[g.i]);g.t=1+Math.random()*1.5}}}
    for(const w of['bang','flash','wave'])g[w]=Math.max(0,(g[w]||0)-dt)}
  for(const b of B){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(solid(lvl,b.x,b.y)){b.t=9;const o=lvl.barrels.find(o=>!o.dead&&o.x==Math.round(b.x)&&o.y==Math.round(b.y));if(o&&o.fuse<0)o.fuse=.1}
    else if(state=='play'&&Math.hypot(b.x-P.x,b.y-P.y)<.3){b.t=9;hurt(b.n)}}
  B=B.filter(b=>b.t<2);
  for(const o of D){o.t+=dt;if(o.t<.35){o.x+=o.vx*dt*(1-o.t*2.5);o.y+=o.vy*dt*(1-o.t*2.5)}else if(o.t>.6){o.x+=(P.x-o.x)*dt*14;o.y+=(P.y-o.y)*dt*14}}D=D.filter(o=>o.t<.95);
  for(const o of F)o.t+=dt;F=F.filter(o=>o.t<1.2);
}

// ---------- drawing ----------
function resize(){({w:vw,h:vh,dpr}=ENV.size());C=Math.max(34,Math.min(vw/9,vh/12));us=Math.min(vw/390,vh/620,1.7);UW=vw/us;UH=vh/us}
const at=(x,y,a,fn,k=1.12)=>{q.save();q.translate(x+.5,y+.5);q.rotate(a);q.scale(k,k);fn();q.restore()};
function draw(dt){
  const fx=tut?(P.x+G[0].x)/2:P.x; // keep the tutorial target on screen
  const tx=lvl.W*C<=vw?(lvl.W*C-vw)/2:Math.max(0,Math.min(lvl.W*C-vw,(fx+.5)*C-vw/2)),pad=86*us+ENV.top();
  const ty=lvl.H*C+pad<=vh?(lvl.H*C-vh)/2:Math.max(-pad,Math.min(lvl.H*C+pad-vh,(P.y+.5)*C-vh*.55));
  if(camX==null){camX=tx;camY=ty}camX+=(tx-camX)*Math.min(1,dt*5);camY+=(ty-camY)*Math.min(1,dt*5);shake=Math.max(0,shake-dt);
  q.setTransform(1,0,0,1,0,0);q.fillStyle='#0a0e22';q.fillRect(0,0,cv.width,cv.height);
  const k=C*dpr,s=shake*40;q.setTransform(k,0,0,k,-camX*dpr+(Math.random()-.5)*s,-camY*dpr+(Math.random()-.5)*s);
  q.drawImage(map.night,0,0,lvl.W,lvl.H);
  for(const m of X)at(m.x,m.y,m.a,()=>{q.fillStyle='#0a0c1cb0';q.beginPath();q.arc(0,0,.27,0,7);q.arc(.26,.15,.11,0,7);q.arc(-.27,-.14,.13,0,7);q.arc(.05,-.3,.07,0,7);q.fill();q.globalAlpha=.8;if(m.k=='dog')ell(q,0,0,.12,.1,'#d98a45');else{q.strokeStyle='#120d10';q.lineWidth=.022;hat(q,.1,.2,'#cbb27a','#8f6a34','#8a7048')}q.globalAlpha=1});
  drawObjects();
  // flashlight cones
  bossMarks();
  for(const g of G){if(g.dead||g.stun>0||g.mode=='tired'||g.mode=='act')continue;const x=g.x+.5,y=g.y+.5,c=g.st=='shoot'?'255,70,45':g.st=='alert'?'255,170,60':'255,205,110',R=g.range*(darkT&&g.kind!='dog'?.5:1),fv=g.fov,gr=q.createRadialGradient(x,y,.2,x,y,R);gr.addColorStop(0,`rgba(${c},.5)`);gr.addColorStop(.7,`rgba(${c},.24)`);gr.addColorStop(1,`rgba(${c},.06)`);
    q.fillStyle=gr;q.beginPath();q.moveTo(x,y);for(let i=0;i<=28;i++){const a=g.a-fv+2*fv*i/28,r=cast(lvl,g.x,g.y,a,R);q.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}q.closePath();
    q.save();q.clip();const X0=Math.max(0,x-R),Y0=Math.max(0,y-R),X1=Math.min(lvl.W,x+R),Y1=Math.min(lvl.H,y+R);q.globalAlpha=g.kind=='dog'?.35:.9;q.drawImage(map.lit,X0*U,Y0*U,(X1-X0)*U,(Y1-Y0)*U,X0,Y0,X1-X0,Y1-Y0);q.globalAlpha=1;q.restore();q.fill();q.lineWidth=.045;q.strokeStyle=`rgba(${c},.75)`;q.stroke()}
  if(darkT){q.fillStyle=`rgba(6,10,30,${Math.min(.45,darkT*.4)})`;q.fillRect(-9,-9,lvl.W+18,lvl.H+18)}
  // dotted path
  if(P.path.length&&state=='play'){let x=P.x,y=P.y,rest=.45,la=0;q.fillStyle='#ff8a1f';for(const p of P.path){const d=Math.hypot(p.x-x,p.y-y),a=Math.atan2(p.y-y,p.x-x);if(d>.05)la=a;let u=rest;for(;u<d;u+=.2){q.beginPath();q.arc(x+Math.cos(a)*u+.5,y+Math.sin(a)*u+.5,.045,0,7);q.fill()}rest=u-d;x=p.x;y=p.y}
    if(!P.target)at(x,y,la,()=>{q.beginPath();q.moveTo(.16,0);q.lineTo(-.1,-.13);q.lineTo(-.1,.13);q.fill()})}
  if(P.target){q.strokeStyle='#ff8a1f';q.lineWidth=.06;dash([.25,.14]);q.lineDashOffset=-time;q.beginPath();q.arc(P.target.x+.5,P.target.y+.5,.56,0,7);q.stroke();dash([])}
  {const x=P.x+.5,y=P.y+.5,g=q.createRadialGradient(x,y,.1,x,y,1.5);g.addColorStop(0,'rgba(150,190,255,.42)');g.addColorStop(1,'rgba(150,190,255,0)');q.fillStyle=g;q.fillRect(x-1.5,y-1.5,3,3)}
  for(const o of[...G.filter(g=>!g.dead),P]){q.fillStyle='#0005';q.beginPath();oval(q,o.x+.6,o.y+.62,.36,.3,.6);q.fill()}
  for(const g of G){if(g.dead)continue;at(g.x,g.y,g.a,()=>{if(g.kind=='boss')bossBody(q,g);else person(q,g)},g.kind=='boss'?1.95:g.heavy?1.3:1.12)}dizzy();
  at(P.x,P.y,P.a,()=>{if(state=='lose')q.globalAlpha=.55;else if(P.fade)q.globalAlpha=.35;else if(P.hid)q.globalAlpha=.7;if(P.dash){q.fillStyle='rgba(150,220,255,.35)';for(const o of[.35,.7,1.05]){q.beginPath();oval(q,-o,0,.22,.3-o*.12);q.fill()}}hero(q,CH[S.cur],P.mv?P.ph:time*3,P.mv,P.slash);if(P.hit){q.globalAlpha=P.hit*3;q.fillStyle='#ff3a28';q.beginPath();q.arc(0,0,.36,0,7);q.fill()}});q.globalAlpha=1;
  if(P.shield){q.strokeStyle='#9beeff';q.fillStyle='#7fd6e833';q.lineWidth=.06;q.globalAlpha=P.shield<1.2?.4+.6*Math.abs(Math.sin(time*12)):1;q.beginPath();q.arc(P.x+.5,P.y+.5,.62,0,7);q.fill();q.stroke();q.globalAlpha=1}
  // bushes cover whoever stands in them
  for(const b of lvl.bushes){const inn=P.hid&&Math.hypot(b.x-P.x,b.y-P.y)<.6;q.globalAlpha=inn?.62:1;q.strokeStyle='#1c3314';q.lineWidth=.04;for(let i=0;i<7;i++){const a=i*.9+b.x,w=Math.sin(time*2+i+b.y)*.015;q.fillStyle=i%2?'#4f8a35':'#3f7429';q.beginPath();q.arc(b.x+.5+Math.cos(a)*.27+w,b.y+.5+Math.sin(a)*.27,.23,0,6.2832);q.fill();q.stroke()}q.fillStyle='#69a844';q.beginPath();q.arc(b.x+.45,b.y+.42,.24,0,6.2832);q.fill();q.globalAlpha=1}
  for(const g of G)if(!g.dead&&g.wave){q.strokeStyle=g.kind=='dog'?'#ffb43c':'#ff3a28';q.lineWidth=.07;for(const o of[0,.35]){const u=1-g.wave+o;q.globalAlpha=Math.max(0,1-u);q.beginPath();q.arc(g.x+.5,g.y+.5,.4+u*2,0,6.2832);q.stroke()}q.globalAlpha=1}
  for(const k of K){const u=k.t/.6,x=k.x+.5,y=k.y+.5;for(let i=0;i<7;i++){const a=i*.9+k.x,d=.25+u*.75;q.fillStyle=`rgba(205,215,240,${(1-u)*.5})`;q.beginPath();q.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,.26*(1-u*.4),0,6.2832);q.fill()}
    if(!k.blast&&u<.5){const v=1-u*2;q.save();q.translate(x,y);q.rotate(k.a+.8);for(const[w,c]of[[.2*v,'#9ed4ff88'],[.08*v,'#fff']]){q.fillStyle=c;q.beginPath();q.moveTo(-1.7,0);q.quadraticCurveTo(0,-w*2,1.7,0);q.quadraticCurveTo(0,w*2,-1.7,0);q.fill()}q.restore()}}
  for(const e of E)if(e.quake){const u=e.t/.5;q.strokeStyle=`rgba(255,210,120,${1-u})`;q.lineWidth=.16;for(const k of[1,.65]){q.beginPath();q.arc(e.x+.5,e.y+.5,3.6*u*k,0,6.2832);q.stroke()}}
  for(const e of E){if(e.quake)continue;const u=e.t/.5;q.globalAlpha=1-u;for(const[c,k]of[['#ff5a1f',2.3],['#ffc23c',1.6],['#fff3c4',.9]]){q.fillStyle=c;q.beginPath();q.arc(e.x+.5,e.y+.5,k*(e.s||1)*(.35+.65*Math.sqrt(u)),0,6.2832);q.fill()}q.globalAlpha=1}
  for(const b of B){const a=Math.atan2(b.vy,b.vx);q.save();q.translate(b.x+.5,b.y+.5);if(b.star){q.rotate(time*18);q.strokeStyle='#120d10';q.lineWidth=.025;shuriken(q,.24);q.restore();continue}q.rotate(a);q.strokeStyle='#ffffff55';q.lineWidth=.03;q.beginPath();q.moveTo(-1,0);q.lineTo(-.4,0);q.stroke();q.strokeStyle='#ffe7b8';q.lineWidth=.045;q.beginPath();q.moveTo(-.42,0);q.lineTo(.02,0);q.stroke();q.fillStyle='#fff';q.beginPath();q.moveTo(.13,0);q.lineTo(-.02,-.07);q.lineTo(-.02,.07);q.fill();q.fillStyle='#e2402f';q.fillRect(-.46,-.06,.13,.12);q.restore()}
  for(const o of D)gem(o.x+.5,o.y+.5,.2);
  for(const o of F)if(o.shot&&o.t<.3){const u=o.t/.3;q.save();q.translate(o.x+(o.tx-o.x)*u+.5,o.y+(o.ty-o.y)*u+.5);q.rotate(o.t*40);q.strokeStyle='#120d10';q.lineWidth=.025;shuriken(q,.24);q.restore()}
  q.textAlign='left';q.textBaseline='middle';
  const txt=(s,x,y,z,c)=>{q.font=`800 ${z}px ${FONT}`;q.lineWidth=z*.18;q.lineJoin='round';q.strokeStyle='#0b1415';q.strokeText(s,x,y);q.fillStyle=c;q.fillText(s,x,y)};
  // text is drawn in screen pixels: sub-pixel font sizes are unreliable
  q.setTransform(dpr,0,0,dpr,0,0);drift();const sx=x=>(x+.5)*C-camX,sy=y=>(y+.5)*C-camY;
  for(const o of F){if(o.shot)continue;q.globalAlpha=Math.min(1,(1.2-o.t)*3);const x=sx(o.x),y=sy(o.y-o.t*.6);if(o.red)txt(o.s,x-10,y,30,'#ff5a48');else if(o.gem){q.save();q.translate(x-12,y);gem(0,0,11);q.restore();txt(o.s,x+4,y,24,'#7fe6ff')}else{q.fillStyle='#fff';q.strokeStyle='#0b1415';q.lineWidth=2;q.beginPath();q.arc(x-13,y-2,9,0,7);q.rect(x-18,y+4,10,6);q.stroke();q.fill();q.fillStyle='#0b1415';q.beginPath();q.arc(x-17,y-1,2.6,0,7);q.arc(x-9,y-1,2.6,0,7);q.fill();txt(o.s,x+2,y,24,'#fff')}}q.globalAlpha=1;
  q.textAlign='center';for(const g of G)if(!g.dead&&g.bang)txt('!',sx(g.x),sy(g.y-.95),C*.95,'#ff3a28');
  // locator: arrows at the screen edge
  if(locT)for(const g of G){if(g.dead)continue;const x=sx(g.x),y=sy(g.y),ex=Math.max(30,Math.min(vw-30,x)),ey=Math.max(140*us,Math.min(vh-110,y)),off=ex!=x||ey!=y;q.save();q.translate(ex,ey);q.strokeStyle='#241305';q.lineWidth=2;q.fillStyle='#ff9b3d';if(off){q.rotate(Math.atan2(y-ey,x-ex));q.beginPath();q.moveTo(16,0);q.lineTo(-10,-12);q.lineTo(-4,0);q.lineTo(-10,12);q.closePath()}else{q.beginPath();q.moveTo(0,-C*.6);q.lineTo(-9,-C*.6-14);q.lineTo(9,-C*.6-14);q.closePath()}q.fill();q.stroke();q.restore()}
  if(tut&&screen=='game'&&state=='play'&&!P.target){const x=sx(G[0].x),y=sy(G[0].y),u=(time*1.2)%1;q.fillStyle='#0b0d0d99';q.beginPath();q.rect(0,0,vw,vh);q.arc(x,y,C*.95,0,7,true);q.fill();q.strokeStyle=`rgba(255,255,255,${1-u})`;q.lineWidth=3;q.beginPath();q.arc(x,y,C*(.4+u*.8),0,7);q.stroke();const h=y+10+Math.sin(time*5)*5;
    q.save();q.translate(x+4,h);q.rotate(-.35);q.fillStyle='#ffe3c4';q.strokeStyle='#3a2010';q.lineWidth=2.5;q.beginPath();rr(q,-7,0,14,40,7);rr(q,-9,28,40,34,10);q.stroke();q.fill();q.fillStyle='#e2402f';q.beginPath();rr(q,-7,60,36,14,4);q.fill();q.stroke();q.restore()}
}
function drawObjects(){
  if(lvl.door&&!lvl.door.open){const{x,y}=lvl.door;q.fillStyle='#4a2a12';q.fillRect(x,y,1,1);q.fillStyle='#a3672c';q.fillRect(x+.07,y+.07,.86,.82);q.fillStyle='#4a2a12';q.fillRect(x+.48,y+.07,.04,.82);q.fillStyle='#f4c21d';q.beginPath();rr(q,x+.33,y+.36,.34,.3,.05);q.fill();q.strokeStyle='#f4c21d';q.lineWidth=.07;q.beginPath();q.arc(x+.5,y+.36,.11,3.1416,6.2832);q.stroke()}
  if(lvl.key&&!hasKey){const x=lvl.key.x+.5,y=lvl.key.y+.5+Math.sin(time*4)*.05;q.fillStyle='#fff3';q.beginPath();q.arc(x,y,.42,0,6.2832);q.fill();for(const[c,w]of[['#5a3b05',.2],['#ffd23c',.11]]){q.strokeStyle=c;q.lineWidth=w;q.lineCap='round';q.beginPath();q.arc(x-.16,y,.12,0,6.2832);q.moveTo(x-.04,y);q.lineTo(x+.28,y);q.lineTo(x+.28,y+.12);q.moveTo(x+.16,y);q.lineTo(x+.16,y+.1);q.stroke()}}
  if(lvl.sw){const{x,y,off}=lvl.sw,cx=x+.5,cy=y+.18;if(!off){const g=q.createRadialGradient(cx,cy,.1,cx,cy,1.3);g.addColorStop(0,'rgba(255,190,90,.55)');g.addColorStop(1,'rgba(255,150,50,0)');q.fillStyle=g;q.fillRect(cx-1.3,cy-1.3,2.6,2.6);q.strokeStyle=`rgba(255,220,130,${.5+.3*Math.sin(time*5)})`;q.lineWidth=.05;q.beginPath();q.arc(cx,y+.5,.44,0,6.2832);q.stroke()}
    q.fillStyle='#120d10';q.fillRect(cx-.16,cy-.36,.32,.72);q.fillStyle=off?'#4a4650':'#ffb545';q.beginPath();oval(q,cx,cy,.27,.3);q.fill();q.strokeStyle=off?'#2a2730':'#b8501f';q.lineWidth=.025;for(const o of[-.15,0,.15]){q.beginPath();q.moveTo(cx-.25,cy+o);q.lineTo(cx+.25,cy+o);q.stroke()}}
  for(const b of lvl.barrels){if(b.dead)continue;const x=b.x+.5,y=b.y+.5,hot=b.fuse>=0&&Math.sin(b.fuse*30)>0;q.fillStyle='#0006';q.beginPath();q.arc(x+.13,y+.15,.4,0,6.2832);q.fill();if(b.fuse>=0){q.strokeStyle='#ff5a1f99';q.lineWidth=.05;dash([.2,.15]);q.beginPath();q.arc(x,y,2.3,0,6.2832);q.stroke();dash([])}
    q.strokeStyle='#3a0c08';q.lineWidth=.05;q.fillStyle=hot?'#fff':'#c6321f';q.beginPath();q.arc(x,y,.4,0,6.2832);q.fill();q.stroke();q.fillStyle=hot?'#ffd23c':'#8f2114';q.beginPath();q.arc(x,y,.28,0,6.2832);q.fill();q.fillStyle='#ffd23c';q.beginPath();q.moveTo(x+.02,y-.2);q.quadraticCurveTo(x+.2,y+.02,x+.08,y+.17);q.lineTo(x-.08,y+.17);q.quadraticCurveTo(x-.18,y,x+.02,y-.2);q.fill()}
  for(const o of lvl.lasers){const x=o.x+(o.v?.5:0),y=o.y+(o.v?0:.5),X=x+(o.v?0:o.len),Y=y+(o.v?o.len:0),p=(time+o.ph)%3,on=p<1.6,soon=p>2.45;
    q.strokeStyle='#ff7a3d55';q.lineWidth=.05;dash([.12,.16]);q.beginPath();q.moveTo(x,y);q.lineTo(X,Y);q.stroke();dash([]);
    if(on||soon){const n=o.len*5;for(const[c,k]of on?[['#ff4a1fbb',.25],['#ffa12e',.17],['#fff0b0',.08]]:[['#ff7a3d88',.07]])for(let i=0;i<=n;i++){const u=i/n,w=Math.sin(time*17+i*1.9)*.07;q.fillStyle=c;q.beginPath();q.arc(x+(X-x)*u+(o.v?w:0),y+(Y-y)*u+(o.v?0:w),k*(.75+.35*Math.sin(time*23+i*2.7)),0,6.2832);q.fill()}}
    for(const[a,b]of[[x,y],[X,Y]]){q.fillStyle='#2a2730';q.beginPath();q.arc(a,b,.22,0,6.2832);q.fill();q.fillStyle='#d9b25a';q.beginPath();q.arc(a,b,.15,0,6.2832);q.fill();q.fillStyle=on?'#ff4a1f':'#3a1512';q.beginPath();q.arc(a,b,.08,0,6.2832);q.fill()}}
}
function gem(x,y,r){q.save();q.translate(x,y);q.scale(r,r);q.lineWidth=.14;q.strokeStyle='#0b4d6b';q.fillStyle='#36b8ea';q.beginPath();q.moveTo(-.6,-.8);q.lineTo(.6,-.8);q.lineTo(1,-.2);q.lineTo(0,1);q.lineTo(-1,-.2);q.closePath();q.stroke();q.fill();q.fillStyle='#b8f0ff';q.beginPath();q.moveTo(-.6,-.8);q.lineTo(.1,-.8);q.lineTo(-.3,-.2);q.lineTo(-1,-.2);q.fill();q.restore()}

// ---------- bosses, skills, stars ----------
let Z=[],run=0,spotted=false,lost=0,first=true,decoy=null,gotStars=0,taken=0,left=0;
const parTime=()=>lvl.boss?60:Math.round(8+lvl.guards.length*4+lvl.H*.5);
// stars are kept per level as a digit 0-7: 1 unseen (boss: beaten), 2 fast, 4 no heart lost
const starsOf=n=>+((pf.get('stars')||'')[n-1]||0),bits=v=>(v&1)+(v>>1&1)+(v>>2&1),allStars=()=>[...(pf.get('stars')||'')].reduce((a,c)=>a+bits(+c),0);
function win(){if(state!='play')return;state='win';P.path=[];P.target=null;B=[];Z=[];
  const n=lvl.n,b=lvl.bonus?(taken*3>=lvl.coins.length?1:0)|(taken*3>=lvl.coins.length*2?2:0)|(taken==lvl.coins.length?4:0):(lvl.boss||!spotted?1:0)|(run<=parTime()?2:0)|(lost?0:4);gotStars=b;
  const s=(pf.get('stars')||'').padEnd(n,'0');pf.set('stars',s.slice(0,n-1)+(+s[n-1]|b)+s.slice(n));
  if(first){pf.set('level',Math.max(S.lv,n+1));if(n%3==2)pf.add('shields',1)}later()}
function newGuard(k){const q1=Math.min(1,lvl.n/40),boss=k.kind=='boss';
  return{...k.route[0],a:k.dir!=null?k.dir:Math.random()*6,dir:k.dir,route:k.route,kind:k.kind,heavy:k.kind=='heavy',i:0,path:[],st:'patrol',t:1+Math.random(),cd:0,seen:0,ph:0,stun:0,inv:0,bump:0,
    react:(k.kind=='sniper'?.85:.45)-q1*.13,gap:{heavy:.4,shield:1,sniper:1.7}[k.kind]||.6-q1*.1,range:{heavy:4.6,sniper:8.5,dog:2.3,boss:5.5}[k.kind]||3.9+q1*.5,fov:{sniper:.14,dog:3.15,boss:.9}[k.kind]||.6,
    ...(boss?{type:k.type,hp:k.hp,max:k.hp,mode:'idle',mt:0}:{})}}
function bash(g,to){g.bump=1.1;hurt(1);snd(260,.15,'square',.08);P.path=[];P.target=null;push(to,1.1);g.st='shoot'}
function push(to,k){const m=Math.min(k,Math.max(0,cast(lvl,P.x,P.y,to,k+.1)-.35));P.x+=Math.cos(to)*m;P.y+=Math.sin(to)*m}
// Bosses can be hurt from behind, or from any side while they catch their breath after an attack.
function bossHit(g,n){if(g.inv>0)return;g.hp-=n;P.slash=.24;const to=Math.atan2(P.y-g.y,P.x-g.x);P.a=to+Math.PI;K.push({x:g.x,y:g.y,a:P.a,t:0});shake=.2;slow=.2;snd(500,.25,'sawtooth',.09);
  if(g.hp<=0){for(const o of lvl.barrels)o.fuse=-1;return kill(g)}
  F.push({x:g.x,y:g.y-1.3,s:'-'+n,red:1,t:0});g.inv=1.3;g.stun=0;g.mode='idle';g.cd=1.1;P.path=[];P.target=null;push(to,1.5);
  const far=()=>{for(let i=0;i<200;i++){const x=1+Math.floor(Math.random()*(lvl.W-2)),y=1+Math.floor(Math.random()*(lvl.H-2));if(lvl.g[y][x]===0&&Math.hypot(x-P.x,y-P.y)>5&&canReach({x,y}))return{x,y}}return{...lvl.guards[0].route[0]}};
  if(g.type==1){K.push({x:g.x,y:g.y,a:0,t:0,blast:1});Object.assign(g,far());g.path=[];K.push({x:g.x,y:g.y,a:0,t:0,blast:1})}
  if(!g.called&&g.hp<=g.max/2){g.called=true;say(L.help);snd(1400,.5,'square',.06,1.3);for(let i=0;i<2;i++){const a=far(),q=newGuard({route:[a,far()],kind:'guard'});G.push(q);K.push({x:a.x,y:a.y,a:0,t:0,blast:1});alertTo(q,P)}}
  alertTo(g,P)}
function bossStep(g,dt,d,to,los,off,hid){
  g.cd-=dt;g.mt-=dt;const speed=1+Math.min(.4,lvl.n/100);
  if(state=='play'&&d<1.25&&los&&g.inv<=0){if(g.mode=='tired'||g.stun>0||(off>1.3&&g.mode!='act'))return bossHit(g,1);if(!g.bump)bash(g,to)}
  if(g.stun>0){g.stun-=dt;g.mv=false;return}
  const rest=t=>{g.mode='tired';g.mt=t};
  if(g.mode=='wind'){g.mv=false;if(!hid&&g.mt>.3)turn(g,to,dt*4);g.aim=g.a;
    if(g.mt<=0){g.mode='act';snd(200,.35,'sawtooth',.1,.5);
      if(g.type==1){for(let i=0;i<8;i++){const a=g.a+i*.7854;B.push({x:g.x+Math.cos(a)*.7,y:g.y+Math.sin(a)*.7,vx:Math.cos(a)*5.5,vy:Math.sin(a)*5.5,t:0,n:1,star:1})}rest(1.7)}
      else if(g.type==2){const p=g.last||P;for(const[a,b]of[[0,0],[1.9,.9],[-1.8,-.9]])Z.push({x:p.x+a,y:p.y+b,t:1.3});rest(2.2)}
      else g.run=9}}
  else if(g.mode=='act'){const m=10*dt;g.mv=true;g.ph+=dt*30;const nx=g.x+Math.cos(g.aim)*m,ny=g.y+Math.sin(g.aim)*m;g.run-=m;
    const wall=cast(lvl,g.x,g.y,g.aim,.75)<.7;if(wall||g.run<=0){if(wall){shake=.25;snd(80,.4,'sawtooth',.12)}rest(wall?2.3:1.3)}else{g.x=nx;g.y=ny}}
  else if(g.mode=='tired'){g.mv=false;if(g.mt<=0){g.mode='idle';g.cd=.5;g.path=[]}}
  else{const see=state=='play'&&los&&!hid&&d<g.range+(g.st=='shoot'?2:0)&&(off<g.fov||g.st=='shoot');
    if(see){if(g.st!='shoot')g.bang=.7;g.st='shoot';g.last={x:P.x,y:P.y};g.mv=false;turn(g,to,dt*3);if(g.cd<=0&&off<.6){g.mode='wind';g.mt=.95/speed;snd(300,.5,'triangle',.08,2)}}
    else{if(g.st=='shoot')alertTo(g,g.last||P);if(g.path.length)walk(g,g.st=='alert'?2.2:1.3,dt);else{g.mv=false;g.t-=dt;g.a+=Math.sin(time*1.6)*dt;if(g.t<=0){g.st='patrol';g.i=(g.i+1)%g.route.length;g.path=findPath(lvl,g,g.route[g.i]);g.t=1.2}}}}
}
function extras(dt){if(state!='play')return;run+=dt;P.cool=Math.max(0,P.cool-dt);P.dash=Math.max(0,P.dash-dt);P.fade=Math.max(0,P.fade-dt);if(decoy&&(decoy.t-=dt)<=0)decoy=null;
  for(const z of Z){z.t-=dt;if(z.t<=0){E.push({x:z.x,y:z.y,t:0,s:.55});snd(110,.25,'sawtooth',.08,.4);if(Math.hypot(z.x-P.x,z.y-P.y)<1.05)hurt(1)}}Z=Z.filter(z=>z.t>0);
  if(lvl.bonus){left-=dt;for(const c of lvl.coins)if(!c.got&&Math.hypot(c.x-P.x,c.y-P.y)<.6){c.got=true;taken++;const v=first?3:1;pf.add('gems',v);earned+=v;snd(800+taken*25,.12,'sine',.06,1.4)}if(left<=0||taken==lvl.coins.length)win()}}
// skills: one per character
const canHit=g=>{if(g.dead)return false;const off=Math.abs(adiff(Math.atan2(P.y-g.y,P.x-g.x),g.a));return g.kind=='boss'?g.inv<=0&&(g.mode=='tired'||g.stun>0||off>1.3):g.kind!='shield'||off>1.3||g.stun>0};
function useSkill(){const c=CH[S.cur];if(state!='play'||P.cool>0||lvl.bonus&&c.k!='dash')return;
  if(c.k=='star'){const t=G.filter(g=>canHit(g)&&Math.hypot(g.x-P.x,g.y-P.y)<5.5&&sees(lvl,P,g)).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0];if(!t)return say(L.noTarget);
    P.a=Math.atan2(t.y-P.y,t.x-P.x);F.push({x:P.x,y:P.y,tx:t.x,ty:t.y,shot:1,t:0});snd(1100,.12,'triangle',.08);if(t.kind=='boss'){const x=P.x,y=P.y;bossHit(t,1);P.x=x;P.y=y}else kill(t,true)}
  else if(c.k=='hide'){P.fade=4;K.push({x:P.x,y:P.y,a:0,t:0,blast:1});snd(400,.4,'sine',.08,2)}
  else if(c.k=='quake'){shake=.3;E.push({x:P.x,y:P.y,t:0,quake:1});snd(70,.5,'sawtooth',.14,.4);for(const g of G)if(!g.dead&&Math.hypot(g.x-P.x,g.y-P.y)<3.6){g.stun=3;g.seen=0;g.st='patrol';if(g.kind=='boss')g.mode='idle'}}
  else if(c.k=='dash'){P.dash=1.6;snd(500,.25,'sine',.08,2)}
  else{decoy={x:P.x,y:P.y,a:P.a,t:5};K.push({x:P.x,y:P.y,a:0,t:0,blast:1});snd(600,.3,'sine',.08,.5);P.fade=.8;noise(decoy,8)}
  P.cool=c.cd}
// drawing
function bossBody(q,g){const C=[['#a82a26','#5a1512','#f4c65a'],['#3a3560','#1c1936','#b06cff'],['#7a5a2c','#44301a','#ff8a3c']][g.type],s=g.mv?Math.sin(g.ph)*.18:.03;q.strokeStyle='#0d0a12';q.lineWidth=.024;
  limb(q,[[0,-.14],[s,-.14]],.14,'#2b2430');limb(q,[[0,.14],[-s,.14]],.14,'#2b2430');q.fillStyle=C[1];q.beginPath();q.moveTo(.02,-.26);q.lineTo(-.42,-.3+Math.sin(time*3)*.03);q.lineTo(-.42,.3+Math.sin(time*3+1)*.03);q.lineTo(.02,.26);q.closePath();q.fill();q.stroke();
  ell(q,-.02,0,.22,.32,C[0]);for(const y of[-.3,.3]){ell(q,0,y,.18,.13,C[0]);q.fillStyle=C[2];q.fillRect(-.14,y-.012,.28,.024)}
  limb(q,[[0,.28],[.24,.24]],.11,C[1]);limb(q,[[0,-.28],[.24,-.2]],.11,C[1]);
  if(g.type==0){const r=g.mode=='wind'?-1:g.mode=='tired'?.9:-.2;q.save();q.translate(.26,.24);q.rotate(r);q.fillStyle='#eef4ff';q.beginPath();q.moveTo(0,-.04);q.quadraticCurveTo(.4,-.08,.72,.05);q.quadraticCurveTo(.35,.05,0,.04);q.closePath();q.fill();q.stroke();q.restore()}
  else if(g.type==1)for(const y of[-.2,.24]){q.save();q.translate(.32,y);q.rotate(time*4);shuriken(q,.14);q.restore()}
  else ell(q,.34,.12,.14,.14,'#222'),ell(q,.42,.02,.035,.035,'#ffb545');
  ell(q,.02,0,.2,.2,C[1]);q.fillStyle=C[2];q.beginPath();q.moveTo(.1,0);q.quadraticCurveTo(.12,-.24,.36,-.34);q.quadraticCurveTo(.22,-.1,.22,0);q.quadraticCurveTo(.22,.1,.36,.34);q.quadraticCurveTo(.12,.24,.1,0);q.fill();q.stroke();ell(q,0,0,.09,.09,C[2])}
function shuriken(q,r){q.fillStyle='#dfe8f2';q.beginPath();for(let i=0;i<8;i++){const a=i*.7854,d=i%2?r*.35:r;q[i?'lineTo':'moveTo'](Math.cos(a)*d,Math.sin(a)*d)}q.closePath();q.fill();q.stroke()}
function bossMarks(){for(const g of G){if(g.dead||g.kind!='boss')continue;const x=g.x+.5,y=g.y+.5;
    if(g.mode=='wind'){const u=1-Math.max(0,g.mt);q.fillStyle=`rgba(255,50,30,${.2+.25*u})`;if(g.type==0){q.save();q.translate(x,y);q.rotate(g.a);q.fillRect(0,-.55,cast(lvl,g.x,g.y,g.a,9),1.1);q.restore()}else{q.beginPath();q.arc(x,y,g.type==1?.8+2.2*u:.8+.5*u,0,6.2832);q.fill()}}
    if(g.inv>0){q.strokeStyle='#ffffff99';q.lineWidth=.05;q.beginPath();q.arc(x,y,.95,0,6.2832);q.stroke()}}
  for(const z of Z){const u=1-z.t/1.3;q.strokeStyle='#ff4a1f';q.lineWidth=.06;q.fillStyle='rgba(255,60,20,.25)';q.beginPath();q.arc(z.x+.5,z.y+.5,1.05,0,6.2832);q.stroke();q.beginPath();q.arc(z.x+.5,z.y+.5,1.05*u,0,6.2832);q.fill();q.strokeStyle='#000';q.lineWidth=.03;ell(q,z.x+.5,z.y+.5-(1-u)*1.6,.17,.17,'#26222c')}
  if(lvl.coins)for(const c of lvl.coins)if(!c.got){const s=.24*(1+.1*Math.sin(time*4+c.x));q.fillStyle='rgba(120,220,255,.2)';q.beginPath();q.arc(c.x+.5,c.y+.5,.38,0,6.2832);q.fill();gem(c.x+.5,c.y+.5,s)}
  if(decoy){q.globalAlpha=.75;at(decoy.x,decoy.y,decoy.a+time*2,()=>hero(q,CH[S.cur],time*3,false,0));q.globalAlpha=1}}
function dizzy(){for(const g of G)if(!g.dead&&(g.stun>0||g.mode=='tired'))for(let i=0;i<3;i++){const a=time*4+i*2.094,k=g.kind=='boss'?.75:.42;star(q,g.x+.5+Math.cos(a)*k,g.y+.2+Math.sin(a)*k*.45,.13,'#ffd23c','#6d3b05',.03)}}
function star(q,x,y,r,c,edge,w){q.beginPath();for(let i=0;i<10;i++){const a=-1.5708+i*.6283,d=i%2?r*.45:r;q[i?'lineTo':'moveTo'](x+Math.cos(a)*d,y+Math.sin(a)*d)}q.closePath();q.fillStyle=c;q.fill();if(edge){q.lineJoin='round';q.lineWidth=w;q.strokeStyle=edge;q.stroke()}}
// ---------- canvas interface (units: 390 wide phone pixels) ----------
function label(s,x,y,z,c,al,max){q.textAlign=al||'center';q.textBaseline='middle';q.font=`800 ${z}px ${FONT}`;const w=q.measureText(s).width;if(max&&w>max)q.font=`800 ${z*max/w}px ${FONT}`;q.fillStyle=c||'#f5f1e6';q.fillText(s,x,y)}
function plate(x,y,w,h,r,fill,edge,lw){q.beginPath();rr(q,x,y,w,h,r);q.fillStyle=fill;q.fill();if(edge){q.lineWidth=lw||2;q.strokeStyle=edge;q.stroke()}}
// kind: 1 main, 0 plain, -1 disabled
function btn(x,y,w,h,s,fn,kind,z){const off=kind==-1;plate(x,y,w,h,8,kind==1?'#d8402b':off?'#2a2f4a':'#303b70',kind==1?'#6d1713':'#121735');if(kind==1){q.fillStyle='#ff8a5e';q.fillRect(x+8,y+3,w-16,2)}label(s,x+w/2,y+h/2+1,z||20,kind==1?'#fff':off?'#c9cdca':'#fff','center',w-14);if(!off)btns.push({x,y,w,h,fn})}
function heart(x,y,r,c){q.fillStyle=c;q.strokeStyle='#3a0d0a';q.lineWidth=1.5;q.beginPath();q.moveTo(x,y+r);q.bezierCurveTo(x-r*1.9,y-r*.2,x-r*.9,y-r*1.5,x,y-r*.4);q.bezierCurveTo(x+r*.9,y-r*1.5,x+r*1.9,y-r*.2,x,y+r);q.fill();q.stroke()}
function shieldIcon(x,y,r){q.fillStyle='#7fd6e8';q.strokeStyle='#fff';q.lineWidth=1.8;q.beginPath();q.moveTo(x,y-r);q.lineTo(x+r*.8,y-r*.65);q.lineTo(x+r*.8,y);q.quadraticCurveTo(x+r*.7,y+r*.75,x,y+r);q.quadraticCurveTo(x-r*.7,y+r*.75,x-r*.8,y);q.lineTo(x-r*.8,y-r*.65);q.closePath();q.fill();q.stroke()}
function round(x,y,r,fn){q.beginPath();q.arc(x,y,r,0,6.2832);q.fillStyle='#1b2248';q.fill();q.lineWidth=3;q.strokeStyle='#c9a24a';q.stroke();if(fn)btns.push({x:x-r,y:y-r,w:r*2,h:r*2,fn})}
function film(x,y,c){q.fillStyle=c;q.beginPath();rr(q,x-11,y-8,22,16,3);q.fill();q.fillStyle='#fff';q.beginPath();q.moveTo(x-3,y-5);q.lineTo(x+5,y);q.lineTo(x-3,y+5);q.closePath();q.fill()}
function adBtn(x,y,w,h,s,fn){btn(x,y,w,h,'',fn,1);q.font=`800 22px ${FONT}`;const t=q.measureText(s).width;film(x+w/2-t/2-8,y+h/2,'#7d1a12');label(s,x+w/2+10,y+h/2+1,22,'#fff')}
function money(cx,y,n,z){q.font=`800 ${z}px ${FONT}`;const w=q.measureText(''+n).width+z*1.15,x=cx-w/2;gem(x+z*.42,y,z*.42);label(''+n,x+z*1.15,y+1,z,'#fff','left')}
function portrait(i,x,y,s){plate(x,y,s,s,8,'#3a4a86');q.save();q.translate(x+s/2,y+s*.52);q.rotate(-1.5708);q.scale(s*.82,s*.82);hero(q,CH[i],0,false,0);q.restore()}
function veil(a){btns=[];q.fillStyle=`rgba(6,9,28,${a})`;q.fillRect(0,0,UW,UH)}
function box(h){const w=Math.min(350,UW-24),x=(UW-w)/2,y=Math.max(ENV.top()/us+6,(UH-h)/2);plate(x,y,w,h,12,'#1b2248','#c9a24a',3);return{x,y,w,h}}
let tab='chars',from='home';
function ui(){
  btns=[];q.setTransform(dpr*us,0,0,dpr*us,0,0);const T=ENV.top()/us+10,B=ENV.bottom()/us;
  if(screen=='home')return home(T,B),over();if(screen=='levels')return levels(),over();
  // status bar
  plate(12,T,112,50,8,'#141a3ae0','#c9a24a');q.strokeStyle='#ff9b3d';q.lineWidth=3;q.beginPath();q.arc(37,T+25,9,0,6.2832);for(const[a,b]of N4){q.moveTo(37+a*5,T+25+b*5);q.lineTo(37+a*15,T+25+b*15)}q.stroke();
  label(lvl.bonus?taken+' / '+lvl.coins.length:G.filter(g=>g.dead).length+' / '+G.length,59,T+19,25,'#fff','left',60);label(L.lv+' '+lvl.n,59,T+39,14,'#fff','left',60);
  const px=UW-58;plate(px,T,46,46,8,'#141a3ae0','#c9a24a');q.fillStyle='#fff';q.fillRect(px+14,T+12,7,22);q.fillRect(px+25,T+12,7,22);btns.push({x:px,y:T,w:46,h:46,fn:()=>{if(state=='play')screen='pause'}});
  for(let i=0;i<P.max;i++)heart(px-16-(P.max-1-i)*21,T+13,8,i<P.hp?'#f0463c':'#0008');
  q.font=`800 18px ${FONT}`;const gw=q.measureText(''+S.gems).width;label(''+S.gems,px-6,T+36,18,'#fff','right');gem(px-18-gw,T+35,8);
  const bs=G.find(g=>g.kind=='boss'&&!g.dead);if(bs){const w=Math.min(230,UW-150),x=(UW-w)/2,y=T+74;label(L.boss[bs.type],UW/2,y-9,18,'#ffd98a');plate(x,y+4,w,14,7,'#0a0e22','#c9a24a');const n=bs.max,k=(w-6)/n;for(let i=0;i<Math.max(0,bs.hp);i++){q.fillStyle='#d8402b';q.fillRect(x+3+i*k+1,y+7,k-2,8)}}
  if(lvl.bonus){plate(UW/2-44,T+62,88,42,8,'#141a3ae0','#c9a24a');label(Math.max(0,left).toFixed(1),UW/2,T+84,28,left<5?'#ff8a78':'#fff')}
  if(!lvl.bonus&&(locT||HSGame.canShowAd('rw_locator'))){round(37,T+88,25,locT?null:adLocator);q.fillStyle='#ff9b3d';q.beginPath();q.moveTo(48,T+77);q.lineTo(26,T+87);q.lineTo(36,T+89);q.lineTo(38,T+99);q.closePath();q.fill();if(locT)label(''+Math.ceil(locT),57,T+107,16,'#fff');else film(55,T+107,'#e2402f')}
  const sx=UW-46,sy=UH-54-B;const ck=CH[S.cur];if(lvl.n>=SKILL_LEVEL&&(!lvl.bonus||ck.k=='dash')){const kx=sx,ky=sy-78;q.globalAlpha=P.cool?.6:1;round(kx,ky,30,useSkill);skillIcon(ck.k,kx,ky);if(P.cool){q.fillStyle='rgba(6,9,28,.72)';q.beginPath();q.moveTo(kx,ky);q.arc(kx,ky,28,-1.5708,-1.5708+6.2832*P.cool/ck.cd);q.closePath();q.fill();q.globalAlpha=1;label(''+Math.ceil(P.cool),kx,ky+1,24,'#fff')}q.globalAlpha=1}
  const sad=!S.sh&&HSGame.canShowAd('rw_shield');q.globalAlpha=S.sh||sad?1:.5;round(sx,sy,30,sad?adShield:useShield);shieldIcon(sx,sy,15);q.globalAlpha=1;if(sad)film(sx+20,sy+23,'#e2402f');else{q.beginPath();q.arc(sx+22,sy+22,12,0,6.2832);q.fillStyle='#ee8b24';q.fill();label(''+S.sh,sx+22,sy+23,16,'#241305')}
  if(tip){q.lineWidth=4;q.strokeStyle='#0b0d0d';q.textAlign='left';q.textBaseline='middle';q.font=`800 18px ${FONT}`;const w=q.measureText(tip).width,m=UW-120,z=w>m?18*m/w:18;q.font=`800 ${z}px ${FONT}`;q.strokeText(tip,16,sy);q.fillStyle='#fff';q.fillText(tip,16,sy)}
  if(intro>0&&screen=='game'){const sp=lvl.boss?'BOSS · '+L.boss[lvl.guards[0].type]:lvl.bonus?L.bonus:'',k=INTRO[lvl.n]||sp,hd=!sp&&hardLevel(lvl.n),y=UH*.42,h=k||hd?62:38;q.globalAlpha=Math.min(1,intro*3);q.fillStyle='#141a3af2';q.fillRect(0,y-h,UW,h*2);q.fillStyle=hd||lvl.boss?'#d5281e':'#ee8b24';q.fillRect(0,y-h-4,UW,4);q.fillRect(0,y+h,UW,4);label(sp||L.lv+' '+lvl.n,UW/2,k||hd?y-26:y+2,40,lvl.boss?'#ff8a78':'#fff','center',UW-30);if(k)label(lvl.boss?L.bossHow:lvl.bonus?L.bonusHow:L.fresh+' · '+L.how[k],UW/2,y+24,20,'#ffd98a','center',UW-30);else if(hd)label(L.hard,UW/2,y+22,24,'#ff8a78');q.globalAlpha=1}
  if(screen=='pause'||screen=='end'){veil(.75);const win=state=='win',pz=screen=='pause',rv=!pz&&!win&&!revived&&HSGame.canShowAd('rw_revive'),dbl=!pz&&win&&!doubled&&HSGame.canShowAd('rw_win_x2'),b=box((pz?324:310)+(rv||dbl?60:0)+(!pz&&win?64:0)),x=b.x+20,w=b.w-40;let y=b.y+44;
    label(pz?L.pause:win?L.win:L.lose,UW/2,y,36,'#fff','center',w);y+=pz?36:42;if(!pz){money(UW/2,y,earned,32);y+=30}
    if(!pz&&win){const T3=lvl.bonus?[1/3,2/3,1].map(k=>L.cb+' '+Math.ceil(lvl.coins.length*k)):[lvl.boss?L.c1b:L.c1,L.c2+' '+parTime()+'s',L.c3];T3.forEach((s,i)=>{const on=gotStars>>i&1,x0=UW/2+(i-1)*(w/3);star(q,x0,y+8,19,on?'#ffd23c':'#0a0e22',on?'#8a5200':'#4a5488',2.5);label(s,x0,y+40,14,on?'#ffe9a8':'#9aa3cc','center',w/3-8)});y+=64}
    if(rv){adBtn(x,y,w,50,L.revive,adRevive);y+=60}if(dbl){adBtn(x,y,w,50,L.x2,adDouble);y+=60}
    btn(x,y,w,50,pz?L.cont:win?L.get:L.retry,pz?()=>{screen='game'}:nextLevel,rv||dbl?0:1,22);y+=60;btn(x,y,w,46,L.shop,openShop);y+=56;
    if(pz){btn(x,y,w,46,S.mute?L.off:L.on,()=>pf.set('mute',!S.mute));y+=56}btn(x,y,w,46,L.home,()=>goHome())}
  if(screen=='shop')shop();
  over();
}
// rows below the two top buttons
const M0=()=>(freeLeft()?1:0)+(HSGame.has('tiktok_missions')?2:0)+(HSGame.has('share')?1:0);
function home(T,B){
  poster();btns=[];money(UW-60,T+20,S.gems,22);const top=T+66;
  q.lineJoin='round';q.lineWidth=9;q.strokeStyle='#0b1030';q.textAlign='center';q.textBaseline='middle';q.font=`800 46px ${FONT}`;const tw=q.measureText(L.title).width,tz=Math.min(46,46*(UW-40)/tw);q.font=`800 ${tz}px ${FONT}`;q.strokeText(L.title,UW/2,top);label(L.title,UW/2,top,46,'#fff','center',UW-40);
  const w=Math.min(290,UW-60),x=(UW-w)/2;let y=Math.min(UH-B-(M0()*54+142),UH*.3+Math.min(118,UH*.16)*1.12+34);
  btn(x,y,w,58,L.play+' · '+L.lv+' '+S.lv,()=>{screen='game';load(S.lv)},1,26);y+=70;
  btn(x,y,(w-10)/2,46,L.shop,openShop);btn(x+(w+10)/2,y,(w-10)/2,46,L.levels,()=>{page=Math.floor((S.lv-1)/20);screen='levels'});soundIcon(34,T+20);if(chestReady()){q.beginPath();q.arc(x+w-4,y+4,11,0,6.2832);q.fillStyle='#e2402f';q.fill();label('!',x+w-4,y+5,17,'#fff')}y+=58;
  // TikTok missions and sharing
  const M=[];
  if(freeLeft()&&HSGame.canShowAd('rw_free_gems'))M.push([L.free+' ('+freeLeft()+')','rw_free_gems',adFree]);
  if(HSGame.has('tiktok_missions')){
    if(!HSGame.tiktokMission.done('profile'))M.push([L.profile,'tiktok_profile',()=>mission(HSGame.tiktokMission.start('profile'))]);
    if(!HSGame.tiktokMission.done('shortcut'))M.push([L.shortcut,'tiktok_shortcut',()=>mission(HSGame.tiktokMission.start('shortcut'))])}
  if(HSGame.has('share'))M.push([L.share,'share',()=>mission(HSGame.share({title:L.title,subtitle:L.shareT}))]);
  const st=Math.min(54,(UH-B-8-y)/Math.max(1,M.length)),h=st-8;
  for(const[s,k,fn]of M){const ad=fn==adFree;btn(x,y,w,h,'',fn);if(ad)film(x+27,y+h/2,'#e2402f');label(s,x+(ad?46:16),y+h/2+1,19,'#fff','left',w-(ad?140:110));
    if(ad||HSGame.available(k)){const g=(HSGame.rewards(k)||{}).gems;if(g){gem(x+w-68,y+h/2,9);label('+'+g,x+w-54,y+h/2+1,19,'#7fe6ff','left')}if(!ad){q.beginPath();q.arc(x+w-4,y+4,11,0,6.2832);q.fillStyle='#e2402f';q.fill();label('!',x+w-4,y+5,17,'#fff')}}y+=st}
}
function shop(){
  veil(.8);const packs=HSGame.has('shop'),b=box(Math.min(560,UH-ENV.top()/us-20)),x=b.x+16,w=b.w-32;if(!packs)tab='chars';
  label(L.shop,x,b.y+32,30,'#fff','left',w-120);money(x+w-44,b.y+32,S.gems,20);let y=b.y+58;
  if(packs){btn(x,y,(w-8)/2,42,L.chars,()=>{tab='chars'},tab=='chars'?1:0,18);btn(x+(w+8)/2,y,(w-8)/2,42,L.packs,()=>{tab='packs'},tab=='packs'?1:0,18);y+=54}
  const end=b.y+b.h-62,rows=tab=='chars'?CH.length:Math.max(1,HSGame.shop().length),rh=Math.min(72,(end-y)/rows),ph=Math.min(56,rh-6);
  if(tab=='chars')CH.forEach((c,i)=>{const own=owns(i),cur=S.cur==i,by=y+rh/2-21;portrait(i,x,y+(rh-ph)/2,ph);label(c.n,x+ph+12,y+rh/2-20,19,'#fff','left');label(L.spd+' '+c.s+' · '+L.hp+' '+c.h,x+ph+12,y+rh/2,14,'#d5dad5','left',w-ph-116);{const t=L.skill[c.k].split(':');label(t[0],x+ph+12,y+rh/2+18,14,'#ffd98a','left',w-ph-116)}
    if(own)btn(x+w-96,by,96,42,cur?L.used:L.use,()=>pick(i),cur?-1:0,17);else{const can=S.gems>=c.p;btn(x+w-96,by,96,42,'',()=>{if(S.gems<c.p)return;pf.add('gems',-c.p);pf.set('own_'+i,1);pick(i)},can?1:-1);gem(x+w-74,by+21,8);label(''+c.p,x+w-60,by+22,18,can?'#fff':'#c9cdca','left')}y+=rh});
  else{const l=HSGame.shop();if(!l.length)label(L.empty,UW/2,y+50,20);l.forEach(p=>{const by=y+rh/2-21,it=p.items||{},d=p.description||(it.gems&&it.shields?it.gems+' '+itemName('gems')+' + '+it.shields+' '+itemName('shields'):'');plate(x,y+(rh-ph)/2,ph,ph,8,'#121735');if(it.shields&&!it.gems)shieldIcon(x+ph/2,y+rh/2,ph*.3);else gem(x+ph/2,y+rh/2,ph*.27);
    label(p.name,x+ph+12,y+rh/2-(d?10:0),19,'#fff','left',w-ph-120);if(d)label(d,x+ph+12,y+rh/2+11,14,'#d5dad5','left',w-ph-120);btn(x+w-100,by,100,42,p.price||p.beans_cost+' Beans',()=>purchase(p),busy?-1:1,17);y+=rh})}
  btn(x,b.y+b.h-56,w,44,L.close,()=>{screen=from},0);
}
function soundIcon(x,y){round(x,y,20,()=>pf.set('mute',!S.mute));q.fillStyle='#fff';q.beginPath();q.moveTo(x-10,y-4);q.lineTo(x-5,y-4);q.lineTo(x+1,y-9);q.lineTo(x+1,y+9);q.lineTo(x-5,y+4);q.lineTo(x-10,y+4);q.closePath();q.fill();q.lineWidth=2.4;q.lineCap='round';if(S.mute){q.strokeStyle='#ff5a48';q.beginPath();q.moveTo(x+4,y-5);q.lineTo(x+12,y+5);q.moveTo(x+12,y-5);q.lineTo(x+4,y+5);q.stroke()}else{q.strokeStyle='#fff';for(const r of[5,10]){q.beginPath();q.arc(x+1,y,r,-.8,.8);q.stroke()}}}
function skillIcon(k,x,y){q.save();q.translate(x,y);q.strokeStyle='#fff';q.fillStyle='#fff';q.lineWidth=2.6;q.lineCap='round';
  if(k=='star'){q.rotate(.4);q.lineWidth=1;shuriken(q,18)}else if(k=='hide'){dash([4,4]);q.beginPath();q.arc(0,-7,7,0,6.2832);q.moveTo(12,15);q.arc(0,15,12,0,-3.1416,true);q.stroke();dash([])}
  else if(k=='quake'){for(const r of[6,12,18]){q.beginPath();oval(q,0,5,r,r*.5);q.stroke()}q.beginPath();q.moveTo(0,-17);q.lineTo(0,2);q.moveTo(-5,-4);q.lineTo(0,3);q.lineTo(5,-4);q.stroke()}
  else if(k=='dash'){for(const o of[-9,0,9]){q.beginPath();q.moveTo(o-4,-10);q.lineTo(o+6,0);q.lineTo(o-4,10);q.stroke()}}
  else for(const[o,a]of[[-7,.5],[6,1]]){q.globalAlpha*=a;q.beginPath();q.arc(o,-7,6,0,6.2832);q.fill();q.beginPath();q.arc(o,14,10,-3.1416,0);q.fill();q.globalAlpha/=a}q.restore()}
let page=0;const chestReady=()=>Math.floor(allStars()/CHEST)>(pf.get('chests')||0);
function levels(){
  poster();veil(.6);const b=box(Math.min(600,UH-ENV.top()/us-20)),x=b.x+14,w=b.w-28,all=allStars(),n0=(pf.get('chests')||0),goal=(n0+1)*CHEST;let y=b.y+32;
  label(L.levels,x,y,28,'#fff','left',150);star(q,x+w-62,y-1,11,'#ffd23c','#8a5200',2);label(''+all,x+w-46,y,22,'#fff','left');y+=30;
  const rdy=chestReady();btn(x,y,w,40,'',()=>{if(!chestReady())return;pf.set('chests',n0+1);HSGame.claim('star_chest')},rdy?1:0);label(L.chest+' '+Math.min(all,goal)+' / '+goal,x+14,y+21,18,'#fff','left',w-110);gem(x+w-68,y+20,9);label('+100',x+w-54,y+21,18,'#7fe6ff','left');y+=52;
  const cw=w/4,ch=Math.min(76,(b.y+b.h-60-y)/5);for(let i=0;i<20;i++){const n=page*20+i+1,cx=x+i%4*cw+3,cy=y+Math.floor(i/4)*ch,open=n<=S.lv,v=starsOf(n),c=cx+(cw-6)/2,h=ch-7,sp=isBoss(n)?'#ff5a48':isBonus(n)?'#7fe6ff':'';
    plate(cx,cy,cw-6,h,8,open?isBoss(n)?'#6d1f2c':isBonus(n)?'#1f5878':'#303b70':'#151a38',n==S.lv?'#ffd23c':'#121735',n==S.lv?3:2);if(open)btns.push({x:cx,y:cy,w:cw-6,h,fn:()=>{load(n);screen='game'}});
    if(isBonus(n))gem(c+20,cy+h*.36,7);label(''+n,c,cy+h*.37,22,open?'#fff':'#565f8e');if(isBoss(n))label('BOSS',c,cy+h*.76,14,open?'#ffb0a0':'#6d3b48');if(open&&!isBoss(n)||v)for(let k=0;k<3;k++)star(q,c+(k-1)*15,cy+h*(isBoss(n)?.1:.76),6.5,k<bits(v)?'#ffd23c':'#0a0e22')}
  const by=b.y+b.h-54,last=Math.floor(S.lv/20)+1;btn(x,by,52,42,'<',()=>{page--},page>0?0:-1,24);btn(x+60,by,w-120,42,L.close,()=>{screen='home'});btn(x+w-52,by,52,42,'>',()=>{page++},page<last?0:-1,24)}
function over(){
  if(toastT>0){q.globalAlpha=Math.min(1,toastT*2);const w=Math.min(UW-30,340);plate((UW-w)/2,UH*.76,w,46,10,'#0b0d0dee','#ee8b24');label(toast,UW/2,UH*.76+24,18,'#fff','center',w-20);q.globalAlpha=1}
  if(away){veil(.85);const b=box(170);label(L.other,UW/2,b.y+48,22,'#fff','center',b.w-30);btn(b.x+20,b.y+92,b.w-40,50,L.here,()=>{HSGame.takeOver();away=false},1,22)}
}

// ---------- actions ----------
const itemName=k=>(HSGame.item(k)||{}).name||k;
const say=s=>{toast=s;toastT=2.6};
function pick(i){pf.set('character',i);refit()}
function refit(){const c=CH[S.cur];if(state=='play'){P.hp=Math.max(1,Math.min(c.h,P.hp+Math.max(0,c.h-P.max)));P.max=c.h;P.s=c.s}}
function useShield(){if(state!='play'||P.shield||!S.sh)return;pf.add('shields',-1);P.shield=6;snd(500,.3,'sine',.08,2)}
function openShop(){from=screen;screen='shop'}
function goHome(){load(S.lv);screen='home'}
const canReach=p=>{const t=nearestFree(lvl,p.x,p.y),s=nearestFree(lvl,P.x,P.y);return flood(lvl.g,t)[s.y][s.x]>=0};
// behind the locked door: walk to the door, then on to the goal once it opens
function locked(p){if(canReach(p)||!lvl.door||lvl.door.open)return false;P.target=null;if(!hasKey)say(L.needKey);else{P.want=p;const d=lvl.door;P.path=findPath(lvl,P,N4.map(([a,b])=>({x:d.x+a,y:d.y+b})).find(c=>lvl.g[c.y][c.x]===0&&canReach(c))||P)}return true}
function light(b){P.target=P.want=null;P.use=b;const c=N4.map(([a,z])=>({x:b.x+a,y:b.y+z})).filter(c=>lvl.g[c.y][c.x]===0&&canReach(c)).sort((a,c)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(c.x-P.x,c.y-P.y))[0];if(c)P.path=findPath(lvl,P,c);else P.use=null}
function chase(g){P.use=P.want=null;if(locked(g))return;P.target=g;P.rt=0;tut=false;if(!INTRO[lvl.n])tip=lvl.n<4?L.tip:''}
function go(x,y){P.use=P.want=null;if(locked({x,y}))return;P.target=null;P.path=findPath(lvl,P,{x,y})}
// After every Next / Retry tap the game continues, whatever the ad did.
function nextLevel(){if(busy)return;const to=state=='win'?Math.min(S.lv,lvl.n+1):lvl.n,next=()=>{busy=false;load(to);screen='game'};
  if(lvl.n<=AD_FREE_LEVELS)return next();busy=true;
  if(state=='win'&&HSGame.canShowAd('in_next_level'))HSGame.showAd('in_next_level').then(next,next);
  else if(state!='win'&&HSGame.canShowAd('in_retry_level'))HSGame.showAd('in_retry_level').then(next,next);
  else next()}
// Rewarded ads: null = no ad or closed early. The game stands still while busy.
function watch(p,done){busy=true;p.then(r=>{busy=false;if(r)done();else say(L.noad)},()=>{busy=false;say(L.fail)})}
function adLocator(){if(!busy&&state=='play')watch(HSGame.showAd('rw_locator'),()=>{locT=12})}
function adShield(){if(!busy&&state=='play')watch(HSGame.showAd('rw_shield'),()=>{})}
function adRevive(){if(!busy&&state=='lose'&&!revived)watch(HSGame.showAd('rw_revive'),()=>{revived=true;state='play';P.hp=P.max;P.shield=3;B=[];screen='game'})}
function adDouble(){if(!busy&&state=='win'&&!doubled)watch(HSGame.showAd('rw_win_x2'),()=>{doubled=true;pf.add('gems',earned);earned*=2})}
const today=()=>Math.floor(Date.now()/864e5);
function freeLeft(){return pf.get('free_day')==today()?Math.max(0,FREE_PER_DAY-pf.get('free_count')):FREE_PER_DAY}
function adFree(){if(!busy&&freeLeft())watch(HSGame.showAd('rw_free_gems'),()=>{const n=FREE_PER_DAY-freeLeft()+1;pf.update({free_day:today(),free_count:n})})}
function mission(p){if(busy)return;busy=true;const end=()=>{busy=false};Promise.resolve(p).then(end,()=>{end();say(L.fail)})}
function purchase(p){if(busy)return;busy=true;HSGame.buy(p.product_id).then(r=>{busy=false;if(r&&r.ok){if(r.delivered===false)say(L.late)}else if(r&&r.error&&!/cancel/i.test(r.error))say(L.fail)},()=>{busy=false;say(L.fail)})}
function tap(px,py){if(frozen)return;const x=px/us,y=py/us;
  for(let i=btns.length-1;i>=0;i--){const b=btns[i];if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){snd(420,.05,'triangle',.05,1.3);b.fn();return}}
  if(screen!='game'||away||state!='play')return;if(intro>0){intro=0;return}
  const wx=(px+camX)/C-.5,wy=(py+camY)/C-.5;let b=null,m=.85;for(const g of G)if(!g.dead){const d=Math.hypot(g.x-wx,g.y-wy);if(d<m){m=d;b=g}}
  const br=lvl.barrels.find(o=>!o.dead&&o.fuse<0&&Math.hypot(o.x-wx,o.y-wy)<.6);
  if(b&&!(br&&Math.hypot(br.x-wx,br.y-wy)<m))chase(b);else if(!tut)br?light(br):go(wx,wy)}

// ---------- start ----------
resize();load(S.lv);
HSGame.on('pause',()=>{frozen=true});HSGame.on('resume',()=>{frozen=false});
HSGame.on('given',items=>say(L.got+' '+Object.keys(items||{}).map(k=>'+'+items[k]+' '+itemName(k)).join(', ')));
HSGame.on('otherDevice',()=>{away=true});
// Cloud progress can arrive after the first frame
pf.on('*',(fired,source)=>{if(source=='game')return;if(screen=='home'&&lvl.n!=S.lv)load(S.lv);refit()});
HSGame.start({gameId:CONFIG.gameId,sdkKey:CONFIG.sdkKey,defaults:DEFAULTS}).catch(()=>{});
ENV.onTap(tap);ENV.onResize(resize);ENV.onHide(()=>{if(screen=='game'&&state=='play')screen='pause'});
let last=0;
function frame(){const t=ENV.now(),dt=Math.min(.05,Math.max(0,(t-last)/1000));last=t;
  if(!frozen){toastT-=dt;if(!away){if(screen=='game'){if(busy);else if(intro>0)intro-=dt;else{if(slow>0)slow-=dt;step(slow>0&&state!='lose'?dt*.35:dt)}}else time+=dt}}
  draw(dt);ui();ENV.raf(frame)}
ENV.raf(frame);
if(ENV.test)ENV.test({get s(){return{decoy,Z,run,spotted,lost,taken,left,first,gotStars,hasKey,darkT,state,P,G,S,lvl,screen,btns,us,pf,sx:x=>(x+.5)*C-camX,sy:y=>(y+.5)*C-camY}},go,step,load(n){load(n);screen='game'},sees,chase,light,useSkill,allStars});
}
