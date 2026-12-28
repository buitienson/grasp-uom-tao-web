// Chạy sau mã gốc: thay tên trung tâm ở bài 12 và hồ sơ kết quả. Không sửa nội dung bài.
(()=>{
const o=DON_VI,TEN_CU=/Trung tâm công nghiệp văn ho[áà] và Giáo dục sáng tạo GRASP/gi;
if(typeof window.dung==='function'&&typeof window.hien==='function'){
  const dung0=window.dung,hien0=window.hien;
  window.dung=()=>{
    for(const k of B.canh)for(const b of k.buoc){
      if(!b)continue;
      if(b.d)b.d=b.d.replace(TEN_CU,m=>{if(!o.capChungChi)b.bo=1;return o.capChungChi||m});
      if(b.h&&Array.isArray(b.h.hang))b.h.hang=b.h.hang.map(h=>h.map(x=>typeof x=='string'?x.replace(TEN_CU,o.capChungChi||'\u0000'):x)).filter(h=>!h.includes('\u0000'));
    }
    dung0();
    D.forEach((x,i)=>x.k.buoc.forEach((b,j)=>{if(b.bo){const p=document.querySelector(`#pLoi [data-c="${i}"][data-b="${j}"]`);p.hidden=true;p.textContent=''}}));
  };
  // Câu có tên đơn vị cấp mà chưa chốt: nhảy qua cả lời lẫn tiếng
  window.hien=()=>{
    const K=D[c].k,j=timB();
    if(K.buoc[j].bo){const s=(K.moc[j+1]??D[c].dai)+.02;MOC()[c]=Math.max(MOC()[c]||0,s);t=s;if(D[c].f)au.currentTime=s;if(K.moc[j+1]==null)return}
    hien0();
  };
}
if(typeof window.lapIn==='function'){
  const lap0=window.lapIn,sua=()=>{const p=document.querySelector('#in>p');if(p)p.textContent=o.ten};
  window.lapIn=()=>{lap0();sua()};addEventListener('beforeprint',sua);
  document.getElementById('bThu').onclick=()=>{const x=thu();location.href=`mailto:${o.email}?subject=${encodeURIComponent(x.s)}&body=${encodeURIComponent(x.b.replace(/\n/g,'\r\n'))}`;bao('Nếu ứng dụng thư không mở, bấm Chép nội dung rồi dán vào thư mới.')};
}
})();
