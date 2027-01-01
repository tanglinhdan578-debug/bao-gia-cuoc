/* Đơn mẫu của bản xem thử. Ngày giao cố ý gõ nhầm năm để thấy web nhắc */
function moMau() {
  const d = new Date(); d.setDate(d.getDate() + 1); const p = x => String(x).padStart(2, '0');
  const o = { ...readForm(), ho: 'ts', mau: 'ho', sale: 'Tú', kh: 'Anh Thành (mẫu)', sdt: '0900 000 111', diadiem: 'Ấp 2, Đức Hoà - Long An', tg: `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear() - 1}`, so: '1', ma: '1',
    items: [{ ten: 'Đá rối vàng băm', qc: '', vien: '', dvt: 'M2', sl: '28', gia: '370.000' }], cuoc: 700000, tamung: 3318000, pct: 30, vc: true, ha: false };
  load(o); saveOrder(readForm());
}
addEventListener('message', e => { const x = e.source === parent && e.data && e.data.tkXong; if (x) { const M = daTK(); M[x[0]] = { id: x[1], at: Date.now() }; localStorage.setItem('tk-tu-don', JSON.stringify(M)); renderHist(); } });
