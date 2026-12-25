'use strict';
const $ = id => document.getElementById(id);
const icon = name => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
const perPerson = 23882 * 1e8 / (140489 * 1e4);
const price = value => value.toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
const url = 'https://jiayin-merry-debt-3333.luminousnylon512.chatgpt.site/';
let people = 1, escapes = 0, accepted = false, current = [0,3], cancelGame, toastTimer;
const balance = () => price(people*perPerson);
const copy = [
 ['勒紧皮带','别人勒紧皮带过日子，许老板把皮带勒成了热搜。'],
 ['一人一瓶','一处水源供全球，一张账单分全家。'],
 ['六车齐发','恒驰一口气发了六款车。坐哪辆都行，账单坐副驾。'],
 ['保交债！','楼还在排期，债已经交到你手里了。'],
 ['全家首发','凑齐十一口人，就能组一支广州恒大队。'],
 ['一路向下','股价可以跌，许叔对你的牵挂只增不减。'],
 ['见者有份','没买恒大的房，也能体验恒大的月供。'],
 ['拒收驳回','拒收按钮已烂尾，收下厚礼按钮正常交付。'],
 ['圣诞保交礼','圣诞老人走烟囱，许叔的烟囱还在施工。'],
 ['再算一遍','别急，计算器没坏。这个数是除完以后的。'],
 ['买买买！','许老板负责买买买，咱们负责还还还。'],
 ['钥匙先给你','交钥匙和交房，原来是两个项目。'],
 ['查完余额的我','刚才点得有多快，现在就有多安静。'],
 ['许老板的座驾','恒驰 5 停在交付中心。我的余额，已经开走了。'],
 ['许老板的山景房','云台山恒大养生谷。看了这张账单，确实该养生了。']
];
const photos=['xu.webp','memes/auto.webp','memes/home.webp'];
const references={
 0:['皮带哥小跑','https://m.huxiu.com/article/383357.html'],
 1:['恒大冰泉','https://finance.cnr.cn/gundong/201311/t20131111_514098272.shtml'],
 2:['恒驰六车亮相','https://www.chinanews.com.cn/auto/2020/08-04/9255591.shtml'],
 3:['保交楼专题会','https://www.nbd.com.cn/articles/2022-12-02/2579154.html'],
 4:['广州恒大夺冠','https://finance.cnr.cn/gundong/201311/t20131111_514098272.shtml'],
 10:['造车三字诀','https://www.nbd.com.cn/articles/2019-11-12/1385737.html'],
 12:['中新社 · CC BY 4.0','https://commons.wikimedia.org/wiki/File:Xu_Jiayin_in_Aug,_2026.jpg'],
 13:['Windmemories · CC BY-SA 4.0','https://commons.wikimedia.org/wiki/File:20230113_Hengchi_5_at_delivery_center.jpg'],
 14:['Windmemories · CC BY-SA 4.0','https://commons.wikimedia.org/wiki/File:20250719_Yuntaishan_Evergrande_Healthy_Land_01.jpg']
};
const groups = [[0,3],[1,6],[10,9],[8,11],[2,5],[2,10],[4,0],[9,1],[5,11],[10,6],[4,3]];
const quips = [
 '孩子，别人的礼物会过期，我的会生息。',
 '一处水源供全球，一张账单分两口。',
 '三口之家，买买买归我，还还还归你们。',
 '四口之家，户型没定，月供先定了。',
 '五口之家坐不下？许叔还有恒驰。',
 '六口人，正好一人一款恒驰。'
];
function sticker(i,extra=''){
 const pos = (i%2?'99.6%':'0.4%')+' '+(i%4>1?'99.6%':'0.4%');
 const style = i>=12?'background:url('+photos[i-12]+') center 24% / cover':'background-image:url(memes/'+Math.floor(i/4)+'.webp);background-position:'+pos;
 return '<span class="sticker" style="'+style+'"></span><strong>'+copy[i][0]+extra+'</strong>';
}
function setPair(a,b){
 current=[a,b]; $('leftPhoto').innerHTML=sticker(a); $('rightPhoto').innerHTML=sticker(b);
}
function say(str){$('quip').textContent='“'+str+'”'}
function family(n){
 people=Math.min(99,Math.max(1,n));
 $('count').textContent=people+' 人';
 $('count').setAttribute('aria-label','选择领取人数，当前 '+people+' 人');
 $('minus').disabled=people<=1; $('plus').disabled=people>=99;
 $('total').value=balance();
 document.querySelector('.details').classList.toggle('long',people>=6);
 setPair(...groups[(people-1)%groups.length]);
 say(quips[people-1] || (people===11?'十一口人，正好凑齐广州恒大首发。':people+' 口人，恭喜升级为恒大业主群。'));
}
$('minus').onclick=()=>family(people-1);
$('plus').onclick=()=>family(people+1);
$('count').onclick=()=>{
 popup('几口人领这份厚礼？','<form id="group">'+Array.from({length:12},(_,j)=>'<button type="button" class="'+(j+1===people?'active':'')+'" data-n="'+(j+1)+'">'+(j+1)+' 人</button>').join('')+
 '<input type="number" required min="1" max="99" step="1" inputmode="numeric" aria-label="自定义人数" placeholder="自定义人数（1 至 99 人）"><button style="grid-column:1/-1" class="primary">确定人数</button></form>');
 $('group').onclick=e=>{if(e.target.dataset.n){family(+e.target.dataset.n);closePanel()}};
 $('group').onsubmit=e=>{e.preventDefault();family(Number($('group').querySelector('input').value));closePanel()};
};
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced){
 for(let i=0;i<48;i++){
  const dot=document.createElement('i');
  const size=1+Math.random()*2.6;
  dot.style.cssText='width:'+size+'px;height:'+size+'px;left:'+Math.random()*100+'%;opacity:'+(Math.random()*.56+.12)+';animation-duration:'+(12+Math.random()*17)+'s;animation-delay:-'+Math.random()*29+'s';
  $('snow').append(dot);
 }
}
const bgm=$('bells');
bgm.volume=.32;
function toggleMusic(play){
 if(play)bgm.play().catch(()=>notify('点右上角的音符即可播放音乐'));
 else bgm.pause();
}
function reflect(){
 const name=bgm.paused?'播放铃儿响叮当':'暂停铃儿响叮当';
 $('sound').setAttribute('aria-pressed',String(!bgm.paused)); $('sound').title=name; $('sound').setAttribute('aria-label',name);
}
bgm.onplay=bgm.onpause=reflect;
$('sound').onclick=()=>toggleMusic(bgm.paused);
document.addEventListener('click',e=>{if(!e.target.closest('#sound'))toggleMusic(true)},{capture:true,once:true});
function notify(msg){
 const t=$('toast');
 ($('popup').open?$('popup'):document.body).append(t);
 t.textContent=msg;clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>t.textContent='',2000);
}
function stop(){if(cancelGame)cancelGame();cancelGame=null}
function closePanel(){$('popup').close();stop()}
function popup(title,body,wide=false){
 stop();
 $('toast').textContent='';
 $('popup').classList.toggle('wide',wide);
 $('panel').innerHTML='<h2 id="dialogTitle">'+title+'</h2>'+body;
 if(!$('popup').open)$('popup').showModal();
 $('popup').scrollTop=0;
}
$('close').onclick=closePanel;
$('popup').onclose=stop;
$('popup').onclick=e=>{if(e.target===$('popup')){
 const r=e.target.getBoundingClientRect();
 if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)closePanel()
}};
$('ticket').onclick=()=>{
 const back=$('letter').hidden;
 $('letter').hidden=!back;document.querySelector('.note').hidden=back;
 $('ticket').setAttribute('aria-pressed',String(back));
 $('ticket').setAttribute('aria-label',back?'翻回债务凭证':'翻看凭证背面的来信');
};
function gallery(){
 popup('许老板梗图册','<p class="caption">12 张许老板漫画，3 张实拍梗图。点开看段子。</p><div class="wall">'+
 copy.map((m,i)=>'<button class="mini" data-id="'+i+'">'+sticker(i)+'</button>').join('')+'</div>',true);
 document.querySelector('.wall').onclick=e=>{
  const tile=e.target.closest('button');
  if(tile)showMeme(+tile.dataset.id);
 }
}
function showMeme(i){
 const next=(i+1)%copy.length;
 const ref=references[i];
 const info=ref?'<p class="caption"><a target="_blank" rel="noopener" href="'+ref[1]+'">'+(i<12?'看梗的出处 · ':'照片来源 · ')+ref[0]+'</a></p>':'';
 popup('许老板梗图册','<div class="mini big">'+sticker(i)+'</div><p>'+copy[i][1]+'</p><p class="caption">'+(i>=12?'公开照片 · 配文为戏仿':'AI 戏仿漫画 · 非本人言论')+'　'+(i+1)+' / '+copy.length+'</p>'+info+'<div class="pair"><button class="secondary" id="allMemes">全部梗图</button><button class="primary" id="nextMeme">下一张</button></div>');
 $('nextMeme').onclick=()=>showMeme(next);$('allMemes').onclick=gallery;
}
$('memes').onclick=gallery;
$('leftPhoto').onclick=()=>showMeme(current[0]);$('rightPhoto').onclick=()=>showMeme(current[1]);
$('leftPhoto').setAttribute('aria-label','查看左边的许家印梗图');
$('rightPhoto').setAttribute('aria-label','查看右边的许家印梗图');
function data(){
 popup('这笔账怎么算？','<div class="ledger"><span>中国恒大集团总负债</span><b>23,882 亿元</b><span>全国人口</span><b>140,489 万人</b><span>人均模拟面值</span><b>¥'+price(perPerson)+'</b><span>'+people+' 人合计</span><b>¥'+balance()+'</b></div><div class="source">'+
 '<p>总负债 ÷ 全国人口 × 领取人数。按未取整的人均数计算，最后四舍五入到分。</p>'+
 '<p>总负债取自 <a href="https://www1.hkexnews.hk/listedco/listconews/sehk/2023/0827/2023082700150_c.pdf" target="_blank" rel="noopener">中国恒大 2023 年中期业绩公告</a>，截至 2023 年 6 月 30 日，含合约负债。人口取自 <a href="https://www.stats.gov.cn/sj/zxfbhjd/202601/t20260119_1962330.html" target="_blank" rel="noopener">国家统计局 2025 年末数据</a>。</p>'+
 '<p>两个不同年份的数据仅用于游戏换算。没有真实债务、付款、注册或个人信息提交。本站与许家印及恒大无关，所有段子均为戏仿。</p>'+
 '<p class="caption">创意参考 <a href="https://github.com/pokerface4am/3333" target="_blank" rel="noopener">家印账户</a>。凭证与漫画为 AI 创作。许家印照片来自<a href="https://commons.wikimedia.org/wiki/File:Xu_Jiayin_in_Aug,_2026.jpg" target="_blank" rel="noopener">中新社</a>，调整尺寸、格式和展示范围，按 <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> 使用。恒驰 5 和云台山恒大养生谷照片由 Windmemories 拍摄，调整尺寸、格式及展示范围，图片及其改编版本按 <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="noopener" target="_blank">CC BY-SA 4.0</a> 提供。各图出处见梗图册。音乐按<a href="https://hymnary.org/hymn/SoS1918/139" target="_blank" rel="noopener">《铃儿响叮当》1918 年版</a>副歌旋律制作。<a href="OFL.txt" target="_blank" rel="noopener">字体许可</a></p></div>');
}
$('about').onclick=$('source').onclick=data;
function actions(){
 const both=escapes>=3;
 [$('slotA'),$('slotB')].forEach((el,i)=>{
  const ok=both || (i===escapes%2);
  el.dataset.refuse=ok?'no':'yes';el.className=ok?'primary':'secondary';
  el.innerHTML=ok?icon('gift')+(both&&i===0?'含泪收下':'收下厚礼'):icon('x')+'拒收';
 });
}
function dodge(el){
 if(accepted||el.dataset.refuse!=='yes')return;
 escapes++;actions();
 setPair(...[[0,3],[7,3],[0,9],[6,7]][escapes]);
 say(['','拒收按钮还没交付，先用这个。','皮带都跑松了，你还在找拒收？','退订通道已烂尾，只剩收下了。'][escapes]);
}
function sign(){
 if(accepted)return;
 accepted=true;
 const fooled=escapes>0;
 if(fooled)say('拒收申请已转为签收申请，审批通过。');
 setTimeout(()=>{
  const i=fooled?7:6;
  popup('厚礼已签收','<div class="mini big">'+sticker(i)+'</div><p>'+(fooled?'拒收通道已烂尾，系统帮你收下了。':'恭喜！你家成了许老板的合伙人。')+'</p><p class="caption">全家 '+people+' 人 · 虚构债务</p><div class="ticketTotal">¥'+balance()+'</div><p>12 秒抢金币，看看能抵掉多少？</p><button class="primary" id="play">'+icon('coin')+'挑战 12 秒还清</button><button class="secondary" id="pass">'+icon('share')+'送好友同款</button>');
  $('play').onclick=intro; $('pass').onclick=share;
  accepted=false;escapes=0;actions();family(people);
 },fooled?520:120);
}
for(const slot of [$('slotA'),$('slotB')]){
 slot.onpointerenter=e=>{if(e.pointerType==='mouse')dodge(slot)};
 slot.onpointerdown=()=>dodge(slot);
 slot.onclick=()=>{dodge(slot);sign()};
}
function intro(){
 popup('12 秒还债挑战','<div class="mini big">'+sticker(9)+'</div><p>点金色「¥」抵一成，误点红色「债」加一成。净攒 10 枚金币就能清零！</p><p class="caption">电脑也可以按 1、2、3、4 对应四列。</p><button class="primary" id="start">开始挑战</button>');
 $('start').onclick=game;
}
function game(){
 popup('抢金币，躲债券','<div class="meter"><span id="timer">12.0 秒</span><span id="score">0 / 10 枚</span></div><div class="board" id="board"></div><progress id="timebar" value="12" max="12" aria-label="剩余时间"></progress><p id="left">待抵 ¥'+balance()+'</p><p class="caption">点金币抵债，别点红色债券。</p>');
 const board=$('board');
 let points=0,frame,wave=-1,last=0,started=performance.now();
 function hit(b){
  if(!b||b.disabled)return;
  points+=b.classList.contains('debt')?-1:1;
  b.disabled=true;b.style.visibility='hidden';
  $('score').textContent=points+' / 10 枚';
  $('left').textContent='待抵 ¥'+price(people*perPerson*(10-points)/10);
  if(!reduced) $('left').animate([{color:b.classList.contains('debt')?'#ff907c':'#ffda67',transform:'scale(1.12)'},{transform:'scale(1)'}],280);
  if(points===10)finish();
 }
 function key(e){if(!e.repeat && /^[1-4]$/.test(e.key))hit(board.children[+e.key-1])}
 function finish(){
  const win=points>=10;
  popup(win?'无债一身轻！':'时间到，账单来了','<div class="mini big">'+sticker(win?4:points<0?5:12)+'</div><p>'+(win?'楼还没交，你先把账还完了！':points<0?'你这手速，许老板要聘你当财务总监。':'还剩这点，许叔说可以分三十年。')+'</p><div class="ticketTotal">¥'+price(people*perPerson*(10-points)/10)+'</div><p class="caption">'+people+' 人模拟余额 · 净攒 '+points+' 枚</p><div class="pair"><button class="secondary" id="again">再玩一次</button><button class="primary" id="send">分享厚礼</button></div>');
  $('again').onclick=game; $('send').onclick=share;
 }
 function step(now){
  const t=now-started;
  if(t>=12000){finish();return}
  $('timer').textContent=((12000-t)/1000).toFixed(1)+' 秒';
  $('timebar').value=12-t/1000;
  const next=Math.floor(t/1000);
  if(next!==wave){
   wave=next;board.replaceChildren();
   const a=(last+1+Math.floor(Math.random()*3))%4;
   const b=(a+1+Math.floor(Math.random()*3))%4;
   last=a;
   for(let col=0;col<4;col++){
    const token=document.createElement('button'),good=col===a||col===b;
    token.className=good?'money':'debt';token.textContent=good?'¥':'债';
    token.setAttribute('aria-label',(col+1)+' 列'+(good?'金币':'债券'));
    token.style.left='calc('+(12.5+col*25)+'% - 29px)';
    token.style.top=(8+Math.random()*58)+'%';
    token.onclick=()=>hit(token);
    board.append(token);
   }
  }
  frame=requestAnimationFrame(step);
 }
 document.addEventListener('keydown',key);
 cancelGame=()=>{cancelAnimationFrame(frame);document.removeEventListener('keydown',key)};
 frame=requestAnimationFrame(step);
}
function share(){
 popup('送朋友一份厚礼','<img id="poster" alt="许家印的圣诞厚礼分享卡，含游戏二维码"><p id="status">扫码打开游戏，或把链接发给好友</p><div class="pair"><button class="secondary" id="save">保存贺卡</button><button class="primary" id="link">复制链接</button></div>');
 const poster=$('poster'),save=$('save');
 save.disabled=true;
 $('link').onclick=async()=>{
  try{await navigator.clipboard.writeText(url);$('status').textContent='链接已复制，可以发给好友了';}
  catch{$('status').innerHTML='<input readonly aria-label="游戏链接" style="width:100%;padding:8px;font-size:16px" value="'+url+'">';$('status').firstChild.select()}
 };
 const qr=new Image(),img=document.querySelector('.note');
 qr.src='qr.svg';
 Promise.all([qr.decode(),img.decode(),document.fonts.ready]).then(()=>{
  const c=document.createElement('canvas'),p=c.getContext('2d');
  c.width=800;c.height=1000;
  p.fillStyle='#073324';p.fillRect(0,0,800,1000);
  p.strokeStyle='#cfb77d';p.lineWidth=2;p.strokeRect(20,20,760,960);
  p.textAlign='center';p.fillStyle='#f8d693';
  p.font='bold 22px Georgia';p.fillText('M E R R Y   C H R I S T M A S',400,85);
  p.font='800 49px GiftSong,serif';p.fillText('许家印送你一份圣诞厚礼',400,163);
  p.drawImage(img,54,217,692,322);
  p.font='bold 42px GiftSong,serif';p.fillText('人均 ¥1,699.92 · 全家有份',400,620);
  p.drawImage(qr,277,669,246,246);
  p.fillStyle='#f5ecd7';p.font='24px sans-serif';p.fillText('扫码领礼物 · 纯属恶搞',400,951);
  poster.src=c.toDataURL('image/png');
  save.disabled=false;
  save.onclick=()=>{
   const a=document.createElement('a');a.download='家印圣诞厚礼.png';a.href=poster.src;a.click();
   $('status').textContent='如未开始下载，可长按上方贺卡保存';
  };
 }).catch(()=>{$('status').textContent='贺卡生成失败，可复制链接分享';poster.hidden=true});
}
$('shareButton').onclick=share;
family(1);actions();
