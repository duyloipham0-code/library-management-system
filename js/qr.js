window.QRModule = {
  createQRCanvas(text, size = 96) {
    const cv = document.createElement('canvas');
    cv.width = size; cv.height = size;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#1c1917';
    let h = 0;
    for (let i = 0; i < text.length; i++) h = ((h << 5) - h) + text.charCodeAt(i);
    const n = 15, cell = Math.floor((size - 16) / n), pad = 8;
    const f = (gx, gy) => {
      ctx.fillRect(pad + gx * cell, pad + gy * cell, 5 * cell, 5 * cell);
      ctx.fillStyle = '#fff'; ctx.fillRect(pad + (gx + 1) * cell, pad + (gy + 1) * cell, 3 * cell, 3 * cell);
      ctx.fillStyle = '#1c1917'; ctx.fillRect(pad + (gx + 2) * cell, pad + (gy + 2) * cell, cell, cell);
    };
    f(0, 0); f(n - 5, 0); f(0, n - 5);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if ((x < 6 && y < 6) || (x > n - 7 && y < 6) || (x < 6 && y > n - 7)) continue;
if (Math.abs(Math.sin(h + x * 17 + y * 31)) > 0.48) ctx.fillRect(pad + x * cell, pad + y * cell, cell - 1, cell - 1);
}
return cv;
}
};
