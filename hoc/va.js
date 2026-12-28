// Chạy sau mã gốc: thay tên trung tâm ở bài 12 và hồ sơ kết quả. Không sửa nội dung bài.
(()=>{
const o=DON_VI,TEN_CU=/Trung tâm công nghiệp văn ho[áà] và Giáo dục sáng tạo GRASP/gi;
if(typeof window.dung==='function'&&typeof window.hien==='function'){
  const dung0=window.dung,hien0=window.hien;
  window.dung=()=>{
    for(const k of B.canh)for(const b of k.buoc){
      if(!b)continue;
      if(b.d)b.d=b.d.replace(TEN_CU,m=>{b[o.capChungChi?'cam':'bo']=1;return o.capChungChi||m});
      if(b.h&&Array.isArray(b.h.hang))b.h.hang=b.h.hang.map(h=>h.map(x=>typeof x=='string'?x.replace(TEN_CU,o.capChungChi||'\u0000'):x)).filter(h=>!h.includes('\u0000'));
    }
    dung0();
    D.forEach((x,i)=>x.k.buoc.forEach((b,j)=>{if(b.bo){const p=document.querySelector(`#pLoi [data-c="${i}"][data-b="${j}"]`);p.hidden=true;p.textContent=''}}));
  };
  // Nút Tiếng giữ lựa chọn của người học, câu tắt tiếng không ghi đè lên nút
  const nut=document.getElementById('bTieng'),tat=()=>nut.getAttribute('aria-pressed')==='false';
  const tiengDung=()=>{const K=D[c].k;au.muted=tat()||!!D[c].f&&K.buoc.some((b,i)=>b.cam&&t>=K.moc[i]-.3&&t<(K.moc[i+1]??1e9)-.3)};
  document.addEventListener('click',e=>{if(!nut.contains(e.target))return;e.stopImmediatePropagation();nut.setAttribute('aria-pressed',tat());tiengDung()},true);
  // Câu có tên đơn vị cấp mà chưa chốt: nhảy qua cả lời lẫn tiếng
  window.hien=()=>{
    const K=D[c].k,j=timB();
    if(K.buoc[j].bo){const s=(K.moc[j+1]??D[c].dai)+.02;MOC()[c]=Math.max(MOC()[c]||0,s);t=s;if(D[c].f)au.currentTime=s;if(K.moc[j+1]==null)return}
    // Tiếng thu sẵn đọc tên đơn vị khác: tắt tiếng đúng câu đó, chữ vẫn hiện. Lùi 0,3 giây vào khoảng lặng giữa hai câu
    tiengDung();
    hien0();
  };
}
if(typeof window.lapIn==='function'){
  const lap0=window.lapIn,sua=()=>{const p=document.querySelector('#in>p');if(p)p.textContent=o.ten};
  window.lapIn=()=>{lap0();sua()};addEventListener('beforeprint',sua);
  document.getElementById('bThu').onclick=()=>{const x=thu();location.href=`mailto:${o.email}?subject=${encodeURIComponent(x.s)}&body=${encodeURIComponent(x.b.replace(/\n/g,'\r\n'))}`;bao('Nếu ứng dụng thư không mở, bấm Chép nội dung rồi dán vào thư mới.')};
}
})();
