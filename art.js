const $=id=>document.getElementById(id)
function scene(){
 const c=$('sky'),g=c.getContext('2d'),w=c.width=Math.round(innerWidth/3),h=c.height=Math.round(innerHeight/3)
 let seed=48
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 function r(x,y,a,b,color){g.fillStyle=color;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(a),Math.ceil(b))}
 const grad=g.createLinearGradient(0,0,0,h)
 ;['#24173e','#693562','#d75b70','#ffab70','#9d4566','#391f4b','#15122a'].forEach((s,i)=>grad.addColorStop(i/6,s))
 r(0,0,w,h,grad)
 for(let i=0;i<90;i++)r(rand()*w,rand()*h*.29,1,1,'#ffe5b988')
 const R=Math.floor(h*.094)
 for(let y=-R;y<=R;y++){let dx=Math.round(Math.sqrt(R*R-y*y));r(w*.165-dx,h*.295+y,dx*2,1,'#ffe5a2')}
 for(let i=0;i<44;i++){
 let x=rand()*w,y=(.15+rand()*.36)*h
 for(let j=0;j<5;j++)r(x+rand()*32,y+rand()*6,rand()*40,1+rand()*2,'#ff968546')
 }
 for(let i=0;i<4;i++){
 let d=0
 for(let x=0;x<w;x++){d=d*.94+rand()*3-1.5
 let y=h*(.48+i*.11+.055*Math.sin(x*.04+i*4)+.018*Math.cos(x*.09))+d
 r(x,y,1,h,['#a64462','#73345a','#45254c','#251933'][i])}}
 function temple(x,y,n,s){
 const ink='#301c40'
 r(x-1,y-14*s,2,19*s,ink)
 for(let i=0;i<n;i++){
 let a=(12+i*2)*s
 r(x-a*.58,y,a*1.16,14*s,ink)
 for(let j=-2;j<=2;j++)r(x+j*2.5*s,y+3*s,s,2*s,'#ff9162')
 for(let j=-a;j<a;j++){
 let t=Math.abs(j/a)
 r(x+j,y-s*(7*(1-t)**2+Math.max(0,t-.78)*12),1,3*s,ink)}
 y+=10*s}
 r(x-aSafe(s),y,32*s,h,ink)
 }
 function aSafe(s){return 16*s}
 temple(w*.868,h*.29,5,h/240)
 temple(w*.055,h*.46,3,h/310)
 for(const side of [0,1]){
 for(let i=0;i<48;i++){
 const x=(side?1-rand()*.32:rand()*.32)*w,y=h*(.76+rand()*.23)
 for(let j=0;j<45;j++){let a=1+j%12+j*.16;r(x-a,y+j,2*a,1,'#171329')}}
 for(let i=0;i<75;i++){
 let x=rand()**2*w*.23,y=rand()*h*.17-x*.25
 for(let j=0;j<8;j++)r((side?w-x:x)+rand()*12-6,y+rand()*9,3+rand()*6,3,['#301735','#511d45','#812751'][j%3])}}
 for(let i=0;i<100;i++){let x=rand()*w,y=rand()*h;r(x,y,2,1,'#ff789999');r(x+1,y-1,2,1,'#ff96a688')}
}
scene();addEventListener('resize',scene)
const glyphs={S:[31,16,16,31,1,1,31],H:[17,17,17,31,17,17,17],A:[14,17,17,31,17,17,17],D:[30,17,17,17,17,17,30],O:[14,17,17,17,17,17,14],W:[17,17,17,21,21,21,10],C:[15,16,16,16,16,16,15],L:[16,16,16,16,16,16,31]}
const logo=$('logo'),lg=logo.getContext('2d')
logo.width=154;logo.height=17
for(let k=1;k>=0;k--)Array.from('SHADOW CLASH').forEach((s,i)=>glyphs[s]?.forEach((row,y)=>{
 for(let x=0;x<5;x++)if(row&16>>x){lg.fillStyle=k?'#992f46':y<4?'#fff6cf':'#ffcb77';lg.fillRect(i*13+x*2,y*2+k*2,3,2)}
}))
const icons=[
['..www..','.wgggw.','wgggggw','wggggdw','wgddedw','.wwwww.'],
['.wwww..','.wbbww.','.wbbbww','.wdddbw','.wbbbbw','.wdddbw','.wwwwww'],
['w.....w','ww...ww','.ww.ww.','...y...','.yy.yy.','y.y.y.y','.y...y.'],
['y......','yyyyy..','y.yyyyy','y.yyyy.','y...yy.','y......','y......'],
['....yy.','...w..y','..www..','.wgggw.','wgggggw','wgggdgw','.wwwww.'],
['.wwwww.','ww...ww','....ww.','...ww..','...w...','.......','...w...']]
function sprite(team,type){
 const c=document.createElement('canvas'),g=c.getContext('2d');c.width=c.height=32
 const pal={k:'#100e20',d:'#454163',e:'#29233e',g:'#a99ab6',w:'#fff5dd',b:'#87dfff',y:'#ffca45',r:'#ff484b',m:'#a42040',o:'#ff9461',a:'#51fff9',t:'#039abf',f:'#ffbd89'}
 function box(x,y,w,h,col){g.fillStyle=pal[col]||col;g.fillRect(x,y,w,h)}
 function draw(rows,x,y){rows.forEach((row,j)=>[...row].forEach((v,i)=>{if(v!=='.')box(x+i,y+j,1,1,v)}))}
 box(6,27,20,2,'#130e2688');box(9,29,14,1,'#130e2655')
 for(let i=0;i<15;i++){box(14+i,21-i,3,4,'k');box(15+i,21-i,1,2,'w')}
 box(8,19,16,7,'k');box(10,24,5,4,'k');box(17,24,5,4,'k')
 box(11,25,4,1,'d');box(17,25,4,1,'d')
 box(10,20,12,4,team?'m':'e');box(11,22,10,1,team?'y':'t')
 for(let x of [6,21]){box(x,18,5,6,'k');box(x+1,19,3,3,team?'r':'d')}
 if(!team){
 draw(['......kkkkkkkkk.....','....kkdddddddddkk...','...kddddeeeeeeedek..','..kddeeeeeeeeeeeeek.','..kdeeeeeeeeeeekkek.','.kdeeeeeeeeeeeekkkk.','.kttaaaaaaaaaaaaaak.','.katttttttttttttttk.','.kkkkkkkkkkkkkkkkkk.','.kekfffffkkfffffkkk.','.kekkkwwfkkfwwkkkkk.','.kekkkwaakk aawkkkkk.'.replace(' ',''),'..kekkkkkkkkkkkkkk..','..kkeeeedddddeekkk..','...kkkeeeeeeeekkk...','.....kttaaaaaatk....','......ktttttttk.....'],6,4)
 draw(['aa.......','.aaa..aa.','..ttaaaaa','....ttttt','..taaat..','.ttt.....'],0,10)
 }else{
 draw(['.......kkkkkk.......','.....kkrrrrrrkk.....','....krrrommorr rk....'.replace(' ',''),'...krrommmmmmmmrk...','..krrmmmmmmmmmmrrk..','..krmmmeeeeeeeemmk..','.krommmmmmmmmmmmmrk.','.krrrrrrrrrrrrrrrrk.','kkkkkkkkkkkkkkkkkkkk','krmkkwwwkkkkwwwkkmrk','kmmkkkryykk yyrkkkmmk'.replace(' ',''),'krrkkkeekkkkeekkkrrk','kmmkkeyyeyyeyyekkmmk','krrkkemmmmmmmmekkrrk','kkkkkkrkrkrkrkkkkkkk','.....kkkkkkkkkk.....'],6,5)
 for(let i=0;i<7;i++)for(let x of [6+i,23-i]){box(x,2+i,3,i<3?4:3,'y');box(x,2+i,1,2,'w')}
 box(14,7,4,5,'y');box(15,8,2,2,'w')
 }
 if(type!=null){box(20,20,11,11,'k');box(21,19,9,13,'k');box(21,21,9,9,'#302942');draw(icons[type],22,22)}
 return c
}
