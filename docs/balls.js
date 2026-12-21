const ctx=document.querySelector('canvas').getContext('2d'),colors=['#ffda6e','#ff7089','#aa81ff','#45ddd7','#8ecaff'];
let balls,bricks,paused=false,last=performance.now(),left=0;
const pauseBtn=document.querySelector('#pause');
function resetGame(){
 bricks=[];balls=[];paused=false;pauseBtn.textContent='Pause';
 ['    33','  3323',' 32221','32111 ','2112  ','12    ','2112  ','32221 ',' 3223 ','  33  '].forEach((row,i)=>{
 let y=155+i*33;bricks.push({x:470,y,w:20,h:3});
 [...row].forEach((n,j)=>{if(+n)for(let x of [496+j*58,412-j*58])bricks.push({x,y,w:52,h:+n})})});
 for(let i=0;i<10;i++){let a=(35+Math.floor(Math.random()*111))*Math.PI/180;balls.push({x:96+i%5*192,y:i<5?74:566,u:245*Math.cos(a),v:(i<5?245:-245)*Math.sin(a),c:i%5})}
}
function step(){
 for(let a of balls){
 a.x+=a.u/240;a.y+=a.v/240;
 if(a.x<10||a.x>950){a.x=(a.x<10?20:1900)-a.x;a.u*=-1}
 if(a.y<10||a.y>630){a.y=(a.y<10?20:1260)-a.y;a.v*=-1}
 for(let b of bricks){
 if(!b.h)continue;
 let x=a.x-Math.max(b.x,Math.min(b.x+b.w,a.x)),y=a.y-Math.max(b.y,Math.min(b.y+27,a.y)),d=Math.sqrt(x*x+y*y);
 if(!d||d>=10)continue;
 x/=d;y/=d;a.x+=x*(10-d);a.y+=y*(10-d);
 let v=a.u*x+a.v*y;if(v<0){a.u-=2*v*x;a.v-=2*v*y;b.h--}
 }}
 for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){
 let a=balls[i],b=balls[j],x=b.x-a.x,y=b.y-a.y,d=Math.hypot(x,y);
 if(d>=20)continue;
 x=d?x/d:1;y=d?y/d:0;let o=10-d/2;
 a.x-=x*o;a.y-=y*o;b.x+=x*o;b.y+=y*o;
 let v=(a.u-b.u)*x+(a.v-b.v)*y;
 if(v>0){a.u-=v*x;a.v-=v*y;b.u+=v*x;b.v+=v*y;a.c=(a.c+1)%5;b.c=(b.c+1)%5}
 }
 if(!bricks.some(b=>b.h))resetGame()
}
function frame(now){
 if(!paused)left+=Math.min(50,now-last);last=now;
 while(left>=1000/240){step();left-=1000/240}
 ctx.fillStyle='#0a0f24';ctx.fillRect(0,0,960,640);ctx.fillStyle='#242e49';
 for(let x=16;x<960;x+=32)for(let y=16;y<640;y+=32)ctx.fillRect(x,y,2,2);
 for(let b of bricks)if(b.h){
 ctx.fillStyle=colors[b.h];ctx.beginPath();ctx.roundRect(b.x,b.y,b.w-1,26,4);ctx.fill();
 ctx.fillStyle='#1e1f41';for(let i=0;i<b.h;i++)ctx.fillRect(b.x+b.w/2+5*i-(b.h-1)*2.5-1,b.y+12,3,3)}
 for(let b of balls)for(let [r,o,c] of [[10,0,colors[b.c]],[2.5,-3,'white']]){
 ctx.fillStyle=c;ctx.beginPath();ctx.arc(b.x+o,b.y+o,r,0,Math.PI*2);ctx.fill()}
 requestAnimationFrame(frame)
}
pauseBtn.onclick=()=>{paused=!paused;pauseBtn.textContent=paused?'Resume':'Pause'};
document.querySelector('#reset').onclick=resetGame;
onkeydown=e=>{if(e.code==='Space'){e.preventDefault();pauseBtn.click()}if(e.code==='KeyR')resetGame()};
resetGame();requestAnimationFrame(frame);
