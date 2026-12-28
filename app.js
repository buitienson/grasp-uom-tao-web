(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NS='http://www.w3.org/2000/svg';
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const kep=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const kho={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const LA='M0 0C10-28 46-38 78-14C54 12 22 16 0 0Z',GAN='M4-1C26-8 48-13 68-13';

/* Mục lục trên màn nhỏ */
const nav=$('#nav'),menu=$('.menu');
menu.addEventListener('click',()=>{const m=nav.classList.toggle('mo');menu.setAttribute('aria-expanded',m)});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('mo');menu.setAttribute('aria-expanded','false')}});

/* Cây trong nhà ươm. dat(p): p từ 0 đến 5, p=n nghĩa là xong bước n */
function trongCay(svg){
  el('path',{d:'M50 520V200L300 30l250 170v320z',class:'g-kinh'},svg);
  const mt=el('g',{},svg),tia=el('g',{class:'g-tia'},mt);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;el('line',{x1:Math.cos(a)*42,y1:Math.sin(a)*42,x2:Math.cos(a)*55,y2:Math.sin(a)*55},tia)}
  el('circle',{r:30,class:'g-sun'},mt);
  el('path',{d:'M50 520V200L300 30l250 170v320M50 200h500M175 115v85M425 115v85',class:'g-kh'},svg);
  el('path',{d:'M110 512h380l-26 118H136z',class:'g-chau'},svg);el('path',{d:'M128 524h344l-20 92H148z',class:'g-dat'},svg);
  const re=['M300 548C300 566 296 584 300 604','M300 556C280 566 250 566 226 590','M300 556C322 566 350 564 376 588','M298 574C280 584 268 592 262 606','M302 574C320 584 332 594 340 606'].map(d=>{const p=el('path',{d,class:'g-re',pathLength:1,'stroke-dasharray':'1 1'},svg);return p});
  const hat=el('ellipse',{cx:300,cy:548,rx:15,ry:10,class:'g-hat'},svg);
  el('line',{x1:352,y1:520,x2:352,y2:128,class:'g-coc'},svg);
  const nuoc=el('g',{},svg);for(let i=0;i<7;i++)el('path',{d:`M${210+i*30} 400q-7 12 0 18q7-6 0-18`,class:'g-nuoc',style:`animation-delay:${-i*.37}s`},nuoc);
  const than=el('path',{d:'M300 545C300 480 284 440 292 390S314 310 302 250S290 180 300 138',class:'than'},svg),L=than.getTotalLength();
  than.style.strokeDasharray=L;
  const cao=p=>{const m=[0,.2,.45,.72,.95,1];p=kep(p,0,5);if(p<1)return .2*kep((p-.3)/.7);const i=Math.min(4,Math.floor(p));return m[i]+(m[i+1]-m[i])*(p-i)};
  const phan=[];
  const them=(t,veHinh,p0,dai)=>{const a=than.getPointAtLength(t*L),o=el('g',{transform:`translate(${a.x} ${a.y})`},svg),g=el('g',{},o);veHinh(g);phan.push([g,p0,dai])};
  [[.2,1,.7],[.21,-1,.7],[.34,-1,1.05],[.43,1,1.1],[.52,-1,1.2],[.61,1,1.15],[.69,-1,1.15],[.78,1,1],[.86,-1,.95],[.93,1,.75]].forEach(([t,s,k],i)=>{
    let p0=0;while(cao(p0)<t)p0+=.05;
    them(t,g=>{const l=el('g',{class:'lac',style:`animation-delay:${-i*.9}s`},g),h=el('g',{transform:`scale(${s*k} ${k}) rotate(-14)`},l);el('path',{d:LA,class:'la'+(i%3?'':' b')},h);el('path',{d:GAN,class:'gan'},h)},p0,.45)});
  const hoa=[[.7,-62,-34],[.8,70,-26],[.99,0,-14],[.88,-54,-30]];
  hoa.forEach(([t,x,y],i)=>{
    let ra=2.9;while(cao(ra)<t)ra+=.05;
    them(t,g=>{el('path',{d:`M0 0Q${x*.4} ${y*1.3} ${x} ${y}`,class:'than','stroke-width':4,style:'stroke-width:4'},g)},ra,.3);
    const o=than.getPointAtLength(t*L),dat=(c,p0,d,het)=>{const w=el('g',{transform:`translate(${o.x+x} ${o.y+y})`},svg),g=el('g',{},w);c(g);phan.push([g,p0,d,het])};
    dat(g=>{for(let k=0;k<5;k++)el('ellipse',{cx:0,cy:-14,rx:9.5,ry:14,class:'g-canh',transform:`rotate(${k*72})`},g);el('circle',{r:7,class:'g-nhuy'},g)},ra+.15,.3,4.15+i*.08);
    dat(g=>{const l=el('g',{class:'lac',style:`animation-delay:${-i}s`},g);el('circle',{cy:16,r:22,class:'g-qua'},l);el('ellipse',{cx:-7,cy:8,rx:5,ry:8,fill:'#fff',opacity:.4,transform:'rotate(30 -7 8)'},l);el('path',{d:LA,class:'la',transform:'scale(.34) rotate(-20)'},l)},4.2+i*.1,.45)});
  [[190,1],[430,-1]].forEach(([x,s],i)=>{const w=el('g',{transform:`translate(${x} 524)`},svg),g=el('g',{},w);el('path',{d:'M0 0V-34',class:'than',style:'stroke-width:5'},g);el('path',{d:LA,class:'la b',transform:'translate(0 -30) scale(.45)'},g);el('path',{d:LA,class:'la',transform:'translate(0 -30) scale(-.45 .45)'},g);phan.push([g,4.4+i*.2,.4])});
  const vong=[].map(([p,t],i)=>{const a=than.getPointAtLength(t*L),g=el('g',{},svg);el('line',{x1:a.x+4,y1:a.y,x2:352,y2:a.y,class:'g-day'},g);el('circle',{cx:378,cy:a.y,r:21,class:'g-vong'},g);el('text',{x:378,y:a.y+8,class:'g-so'},g).textContent=i+1;return[g,p]});
  return function(p){
    than.style.strokeDashoffset=L*(1-cao(p));than.style.visibility=cao(p)?'':'hidden';
    re.forEach((r,i)=>r.setAttribute('stroke-dashoffset',1-kep(p*1.5-.35-i*.12)));
    hat.setAttribute('transform',`translate(0 ${-(1-kep(p*5+.4))*60})`);
    const g=Math.PI*(1-(.12+.76*p/5));mt.setAttribute('transform',`translate(${300+Math.cos(g)*205} ${290-Math.sin(g)*140})`);
    nuoc.style.opacity=kep(1-Math.abs(p-1.5)*1.8+.3);
    phan.forEach(([g,p0,d,het])=>{let s=kep((p-p0)/d);if(het)s*=1-kep((p-het)/.25);g.style.visibility=s?'':'hidden';g.setAttribute('transform',`scale(${s})`)});
    vong.forEach(([g,q])=>g.classList.toggle('sang',p>=q-.02));
  };
}

/* Quy trình: ảnh bên phải đổi theo bước đang đọc */
(function(){
  const li=$$('.buoc>li'),im=$$('.canh img');
  const chon=n=>{li.forEach((l,i)=>l.classList.toggle('on',i===n));im.forEach((m,i)=>m.classList.toggle('on',i===n))};
  const xem=()=>{const y=innerHeight*.3;let n=0;li.forEach((l,i)=>{if(l.getBoundingClientRect().top<y)n=i});chon(n);$$('.cong').forEach(c=>{if(c.getBoundingClientRect().top<innerHeight*.75)c.classList.add('dat')})};
  addEventListener('scroll',xem,{passive:true});addEventListener('resize',xem);xem();
  im.forEach(m=>m.loading='eager');
})();

/* Luống cây ở phần liên hệ */
(function(){
  const s=$('#luong');
  [[60,.75],[165,1.1],[270,.6],[365,1.3],[480,.85],[585,1.15],[690,.7]].forEach(([x,k],i)=>{
    const o=el('g',{transform:`translate(${x} 250) scale(${k})`},s),g=el('g',{class:'lac cham',style:`animation-delay:${-i*1.1}s`},o);
    el('path',{d:'M0 6Q6-60 0-120',class:'than',style:'stroke-width:6'},g);
    [[-30,1,.62],[-48,-1,.68],[-76,1,.6],[-92,-1,.52],[-118,1,.42],[-118,-1,.42]].forEach(([y,h,z],j)=>el('path',{d:LA,class:'la'+(j%3?'':' b'),transform:`translate(2 ${y}) scale(${h*z} ${z}) rotate(-20)`},g));
    if(i%3===1)[[-24,-62],[28,-84]].forEach(([a,b])=>el('circle',{cx:a,cy:b,r:11,class:'g-qua'},g));
  });
  el('path',{d:'M0 250h750v22q0 14-14 14H14q-14 0-14-14z',class:'g-chau'},s);
})();

/* Khóa cơ bản: đánh dấu buổi đã học, tên buổi theo nguồn bài chung */
(function(){
  const li=$$('#ds-bai li'),ve=()=>{let L={};try{L=JSON.parse(kho.get('grasp-hoc')||'{}')}catch(e){}
    const xong=li.map((_,i)=>!!L[`l${i+1}kt`]);li.forEach((l,i)=>l.classList.toggle('d',xong[i]));
    const n=xong.indexOf(false),a=$('#hoc-tiep');a.href=n<0?'hoc/ket-qua.html':`hoc/bai.html?b=${n+1}`;a.textContent=n<0?'Xem kết quả 12 buổi':`Vào buổi ${n+1}`};
  ve();addEventListener('pageshow',ve);addEventListener('storage',ve);
  const nc=()=>{let L={};try{L=JSON.parse(kho.get('grasp-uom-tao-nang-cao')||'{}')}catch(e){}$$('#ds-nc li').forEach((l,i)=>l.classList.toggle('d',!!L[`l${i+1}kt`]))};nc();addEventListener('pageshow',nc);
  if(!location.protocol.startsWith('http'))return;
  const s=document.createElement('script');s.src=DON_VI.nguon+'ds.js';s.onload=()=>{if(typeof TEN!=='undefined'&&TEN.length===li.length)li.forEach((l,i)=>l.querySelector('span').textContent=TEN[i])};document.head.append(s);
})();

/* Công cụ xác định bước */
const BUOC=['Đánh giá đầu vào','Đào tạo, làm sản phẩm mẫu','Thử với người dùng','Trình diễn','Sau chương trình'];
const HOI=[
  ['sp','Dự án hiện có gì?',['Ý tưởng, chưa viết ra giấy','Bản mô tả ý tưởng','Sản phẩm mẫu dùng được','Sản phẩm đã bán hoặc đã có người dùng đều']],
  ['doi','Ai đang làm dự án?',['Một mình','Từ hai người, chưa chia việc','Từ hai người, mỗi người có phần việc']],
  ['hoi','Đội đã khảo sát người có thể mua hoặc dùng chưa?',['Chưa hỏi ai','Đã hỏi vài người','Đã khảo sát đủ theo kế hoạch']],
  ['thu','Đã có người ngoài đội dùng thử chưa?',['Chưa có','Vài người đã thử','Đủ số người theo kế hoạch']],
  ['so','Kết quả khảo sát, dùng thử được lưu thế nào?',['Chưa ghi lại','Ghi rời, chưa tổng hợp','Có phiếu gốc và bảng số liệu']],
  ['hs','Giá thành và bài trình bày đã đến đâu?',['Chưa tính giá thành','Đã tính giá thành, chưa có bài trình bày','Có cả hai và đã tập trước người khác']]];
let tl={},cau=0,xong=false;
try{const s=JSON.parse(kho.get('uom-tra-loi'));if(s&&s.tl){tl=s.tl;cau=s.cau;xong=s.xong}}catch(e){}
const ds=()=>HOI.filter(h=>h[0]!=='thu'||!(tl.sp<2));
function ketQua(){
  const a={...tl};if(a.sp<2)a.thu=0;
  const v=[];
  if(a.sp===0)v.push([1,'Viết ý tưởng ra một trang, nêu rõ ai đang gặp vấn đề và sản phẩm giải quyết bằng cách nào.']);
  if(a.doi===0)v.push([1,'Rủ thêm người cùng làm, nhất là người có kỹ năng bạn còn thiếu.']);
  if(a.doi===1)v.push([1,'Chia việc cho từng người và ghi hạn hoàn thành.']);
  if(a.sp<2)v.push([2,'Làm sản phẩm mẫu chỉ gồm chức năng chính để người khác dùng thử được.']);
  if(a.hoi<2)v.push([3,a.hoi?'Khảo sát thêm cho đủ số phiếu trong kế hoạch.':'Phỏng vấn vài người đang gặp vấn đề trước khi soạn phiếu khảo sát.']);
  if(a.sp>=2&&a.thu<2)v.push([3,'Mời thêm người ngoài đội dùng thử và ghi lại chỗ họ gặp khó.']);
  if(a.so<2)v.push([3,'Nhập phiếu vào bảng số liệu, giữ lại bản gốc.']);
  if(a.hs===0)v.push([4,'Tính giá thành một sản phẩm, kể cả công làm và vận chuyển.']);
  if(a.hs<2)v.push([4,'Soạn bài trình bày rồi tập trước người ngoài đội.']);
  let b;if(a.sp===0||a.doi===0)b=1;else if(a.sp===1)b=2;else if(a.hoi<2||a.thu<2||a.so<2)b=3;else if(a.hs<2)b=4;else b=5;
  if(!v.length)v.push([5,'Lập kế hoạch bán hàng cho những tháng tới.'],[5,'Bán thử ở một nơi cố định và ghi số lượng bán từng tuần.'],[5,'Hẹn chuyên gia xem số liệu bán thử hằng tháng.']);
  return{b,viec:v.slice(0,3).map(x=>x[1])};
}
const cay2=trongCay($('#cay2'));let c2=.05,cd=0;
const den=p=>{cd=p;if(CALM){c2=p;cay2(p);return}const f=()=>{c2+=(cd-c2)*.07;if(Math.abs(cd-c2)<.01)c2=cd;cay2(c2);if(c2!==cd&&p===cd)requestAnimationFrame(f)};requestAnimationFrame(f)};
function ve(lay){
  const o=$('#hoi'),q=ds();kho.set('uom-tra-loi',JSON.stringify({tl,cau,xong}));
  if(xong&&q.every(h=>h[0]in tl)){
    const k=ketQua();
    o.innerHTML=`<div class="kq vao"><p class="cau">Bước ${k.b} trong 5</p><h3 tabindex="-1">${BUOC[k.b-1]}</h3><h4>Việc nên làm tiếp</h4><ol>${k.viec.map(x=>`<li><span>${x}</span></li>`).join('')}</ol><div class="row"><a class="btn" href="#dang-ky" id="gui">Đăng ký ươm tạo</a><button type="button" class="btn ghost" id="lai">Làm lại</button></div></div>`;
    $('#lai').addEventListener('click',()=>{tl={};cau=0;xong=false;ve(true)});
    $('#gui').addEventListener('click',()=>{chonLoai('doi');const m=$('#mo'),t=`Dự án đang ở bước ${k.b}: ${BUOC[k.b-1]}.`;m.value=m.value.replace(/\n?Dự án đang ở bước \d: [^\n]*\./,'');m.value=(m.value?m.value+'\n':'')+t});
    den(k.b-.02+(k.b===5?.02:-.25));
  }else{
    xong=false;cau=kep(cau,0,q.length-1);const h=q[cau];
    o.innerHTML=`<div class="tien" aria-hidden="true">${q.map((_,i)=>`<i class="${i<=cau?'x':''}"></i>`).join('')}</div><div class="vao"><p class="cau">Câu ${cau+1}/${q.length}</p><h3 tabindex="-1">${h[1]}</h3></div><div class="chon vao">${h[2].map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${tl[h[0]]===i}">${x}</button>`).join('')}</div>${cau?'<button type="button" class="lui">Quay lại câu trước</button>':''}`;
    o.querySelectorAll('.chon button').forEach(b=>b.addEventListener('click',()=>{tl[h[0]]=+b.dataset.i;const n=ds();if(cau>=n.length-1)xong=true;else cau++;ve(true)}));
    const l=o.querySelector('.lui');if(l)l.addEventListener('click',()=>{cau--;ve(true)});
    den(.1+cau*.22);
  }
  if(lay){o.querySelector('h3').focus({preventScroll:true});const r=o.getBoundingClientRect();if(r.top<60||r.top>innerHeight*.6)o.scrollIntoView({block:'start'})}
}

/* Đăng ký: soạn thư trên máy người xem */
const loai=()=>$('input[name=loai]:checked').value;
function nhan(){const t=loai()==='truong';$('#l-ten').textContent=t?'Tên trường hoặc đơn vị':'Tên đội hoặc tên dự án';$('#l-mo').textContent=t?'Số đội dự kiến và thời gian mong muốn':'Giới thiệu sản phẩm'}
function chonLoai(v){$(`input[name=loai][value=${v}]`).checked=true;nhan()}
$$('input[name=loai]').forEach(i=>i.addEventListener('change',nhan));
$$('[data-loai]').forEach(a=>a.addEventListener('click',()=>chonLoai(a.dataset.loai)));
const thu=()=>`${$('#l-ten').textContent}: ${$('#ten').value.trim()}\n${$('#l-mo').textContent}: ${$('#mo').value.trim()}\nLiên hệ: ${$('#lien').value.trim()}`;
const du=()=>{for(const i of ['#ten','#lien'])if(!$(i).value.trim()){$('#bao').textContent=i==='#ten'?'Bạn chưa điền tên.':'Bạn chưa điền số điện thoại hoặc email.';$(i).focus();return false}return true};
$('#form').addEventListener('submit',e=>{e.preventDefault();if(!du())return;const s=loai()==='truong'?'Mở chương trình ươm tạo':'Đăng ký ươm tạo';location.href=`mailto:contact@grasp.edu.vn?subject=${encodeURIComponent(s+' - '+$('#ten').value.trim())}&body=${encodeURIComponent(thu())}`;$('#bao').textContent='Nếu ứng dụng email không mở, bạn sao chép nội dung và gửi tới contact@grasp.edu.vn.'});
$('#chep').addEventListener('click',async()=>{if(!du())return;try{await navigator.clipboard.writeText(thu());$('#bao').textContent='Đã sao chép. Bạn dán vào thư gửi contact@grasp.edu.vn.'}catch(e){$('#bao').textContent='Máy không cho sao chép. Bạn gọi 0912 939 922 hoặc viết thư tới contact@grasp.edu.vn.'}});
ve(false);

/* Bộ màu */
(function(){
  const h=$('#mau-h'),b=$('#mau-b'),M=[['auto','Theo máy','linear-gradient(90deg,#f3f9f0 50%,#0c211b 50%)'],['la','Xanh lá','#0a7350'],['nang','Vàng','#ffc23d'],['dem','Tối','#0c211b'],['dat','Nâu','#6d4a34']];
  h.innerHTML=M.map(m=>`<button type="button" data-m="${m[0]}"><i style="background:${m[2]}"></i>${m[1]}</button>`).join('');
  const to=()=>h.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.m===document.documentElement.dataset.chon));
  const mo=v=>{h.hidden=!v;b.setAttribute('aria-expanded',v)};to();
  b.addEventListener('click',()=>mo(h.hidden));
  h.addEventListener('click',e=>{const x=e.target.closest('button');if(x){kho.set('uom-mau',x.dataset.m);datMau(x.dataset.m);to()}});
  document.addEventListener('click',e=>{if(!e.target.closest('.mau'))mo(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')mo(false)});
  addEventListener('storage',e=>{if(e.key==='uom-mau'){datMau(e.newValue||'auto');to()}});
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{if(document.documentElement.dataset.chon==='auto')datMau('auto')});
})();

/* Có bản mới thì tải lại im lặng, giữ chỗ cuộn và chữ đang nhập */
(function(){
  const O=['#ten','#mo','#lien'];
  try{const s=JSON.parse(sessionStorage.getItem('uom-cho'));if(s){sessionStorage.removeItem('uom-cho');O.forEach((k,i)=>$(k).value=s.o[i]);chonLoai(s.l);requestAnimationFrame(()=>scrollTo({top:s.y,behavior:'instant'}))}}catch(e){}
  if(!location.protocol.startsWith('http'))return;
  let cuoi=Date.now(),moi=false;['pointerdown','keydown','scroll'].forEach(k=>addEventListener(k,()=>cuoi=Date.now(),{passive:true}));
  const tai=()=>{if(moi&&Date.now()-cuoi>30000){try{sessionStorage.setItem('uom-cho',JSON.stringify({y:scrollY,l:loai(),o:O.map(k=>$(k).value)}))}catch(e){}location.reload()}};
  const xem=()=>fetch('version.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.v!==window.APP_VERSION)moi=true;tai()}).catch(()=>{});
  setInterval(xem,60000);setInterval(tai,5000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)xem()});
})();
})();
