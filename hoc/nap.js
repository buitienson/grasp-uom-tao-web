// Dựng trang bài học từ nguồn chung: lấy khung HTML, giữ địa chỉ của web này, chạy mã gốc cùng mã thay tên (va.js).
(async()=>{
const goc=document.baseURI,o=DON_VI,tep=document.documentElement.dataset.tep,day=t=>new URL(t,goc).href;
const bao=document.getElementById('cho');
try{
  const r=await fetch(o.nguon+tep);if(!r.ok)throw Error(r.status);
  const d=new DOMParser().parseFromString(await r.text(),'text/html');
  const cu=/GRASP Culture & Creative Hub/g;
  document.title=d.title.replace(cu,o.ten);
  const base=document.createElement('base');base.href=o.nguon;document.head.prepend(base);
  await Promise.all([...d.head.querySelectorAll('link[rel=stylesheet],style')].map(x=>new Promise(k=>{const e=document.importNode(x,true);if(e.href){e.onload=e.onerror=k}else k();document.head.append(e)})));
  const ma=[...d.querySelectorAll('script[src]')].map(x=>new URL(x.getAttribute('src'),o.nguon).href);
  d.querySelectorAll('script').forEach(x=>x.remove());
  // Liên kết và ô chọn buổi trỏ về web này
  const ve=h=>{if(!h)return null;let m;if(m=h.match(/^(?:bai\.html)?\?b=(\d+)/))return day('bai.html?b='+m[1]);if(/^ket-qua\.html/.test(h))return day('ket-qua.html');if(/^\.\.\/index\.html/.test(h))return day('../index.html#khoa-co-ban');return null};
  addEventListener('click',e=>{const a=e.target.closest?.('a[href]'),u=a&&ve(a.getAttribute('href'));if(u)a.href=u},true);
  addEventListener('auxclick',e=>{const a=e.target.closest?.('a[href]'),u=a&&ve(a.getAttribute('href'));if(u)a.href=u},true);
  addEventListener('change',e=>{if(e.target.id==='chon'){e.stopImmediatePropagation();location.href=day('bai.html?b='+e.target.value)}},true);
  document.body.className=d.body.className;
  document.body.innerHTML=d.body.innerHTML;
  document.querySelectorAll('a[href]').forEach(a=>{const u=ve(a.getAttribute('href'));if(u)a.href=u});
  document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{a.href='mailto:'+o.email;a.textContent=o.email});
  // Ảnh vẽ vào khung 3D phải xin quyền dùng chéo miền, nếu không trình duyệt chặn
  const I0=window.Image;window.Image=function(...a){const i=new I0(...a);i.crossOrigin='anonymous';return i};window.Image.prototype=I0.prototype;
  const them=(s,xong,hong)=>{const e=document.createElement('script');e.crossOrigin='anonymous';e.src=s;e.async=false;e.onload=xong;e.onerror=hong;document.body.append(e)};
  await new Promise((k,h)=>them(day('va.js?v=1.3.1'),k,h));
  ma.forEach((s,i)=>them(s,i===ma.length-1?()=>vaTen():null,null));
}catch(e){
  if(bao)bao.innerHTML='Chưa tải được bài học. Bạn kiểm tra mạng rồi <a href="">tải lại trang</a>.';
}})();
