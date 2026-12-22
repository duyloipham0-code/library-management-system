window.InvoiceModule = {
renderDetailModal(l, el, showModal, closeModal) {
const rem = Math.max(0, l.fine - l.finePaid);
const qr = el('div', { style: 'display:flex;align-items:center;gap:16px;background:var(--surface-2);padding:12px;border-radius:12px;margin:10px 0' }, [
window.QRModule.createQRCanvas('TLU|' + l.id + '|' + l.readerCode, 96),
el('div', {}, [
el('b', { text: 'Mã xác thực: ' + l.id, style: 'display:block' }),
el('small', { text: 'Quét mã QR tại quầy thủ thư để đối chiếu trả sách.', style: 'color:var(--muted)' })
])
]);
showModal('Chi tiết Phiếu Mượn - ' + l.id, [
el('p', { text: 'Độc giả: ' + l.readerName + ' (' + l.readerCode + ')' }),
el('p', { text: 'Muon: ' + l.borrowDate + ' | Hẹn trả: ' + l.dueDate }),
el('p', { text: 'Trạng thái: ' + l.status + ' | Quá hạn: ' + (l.overdueDays || 0) + ' ngày' }),
el('p', { text: 'Tiền phạt: ' + window.PricingModule.formatVND(l.fine) + ' (Đã thu: ' + window.PricingModule.formatVND(l.finePaid) + ' | Còn nợ: ' + window.PricingModule.formatVND(rem) + ')', style: 'color:#b91c1c;font-weight:600;margin-top:6px' }),
qr,
el('table', {}, [
el('thead', {}, [el('tr', {}, ['Mã sach','Tên sách','SL'].map(h => el('th', { text: h })))]),
el('tbody', {}, l.items.map(i => el('tr', {}, [el('td', { text: i.id }), el('td', { text: i.title }), el('td', { text: String(i.qty) })])))
]),
el('div', { style: 'display:flex;gap:10px;margin-top:16px' }, [
el('button', { class: 'btn btn-pri', text: 'In Phiếu', onclick: () => window.print() }),
el('button', { class: 'btn btn-ghost', text: 'Đóng', onclick: closeModal })
])
]);
}
};
