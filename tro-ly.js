// Mục "Trợ lý AI" (#TROLY): chuyển câu hỏi của học sinh sang một AI miễn phí (ChatGPT hoặc Google),
// kèm gợi ý lấy từ bộ câu hỏi có sẵn của trang để dùng được cả khi mất mạng.
// Không có khóa API, không có máy chủ; câu hỏi chỉ rời khỏi trang khi học sinh tự bấm nút.
(() => {
  const MAX = 500;
  const AI = {
    gpt: q => 'https://chatgpt.com/?q=' + encodeURIComponent(q),
    gg: q => 'https://www.google.com/search?udm=50&q=' + encodeURIComponent(q)
  };
  const SAMPLES = [
    '15 tuổi có được đi xe máy điện không?',
    'Đi xe đạp điện có cần đội mũ bảo hiểm không?',
    'Thấy bạn bị ngã xe thì nên làm gì?',
    'Đứng cạnh xe tải đang rẽ có sao không?'
  ];
  const prompt = q => 'Em là học sinh THCS/THPT ở Việt Nam, đang học về an toàn giao thông. ' +
    'Hãy trả lời bằng tiếng Việt, ngắn gọn, dễ hiểu, theo Luật Trật tự, an toàn giao thông đường bộ 2024 (số 36/2024/QH15) ' +
    'và quy định đang có hiệu lực. Nêu rõ điều luật hoặc nguồn; chỗ nào không chắc thì nói là không chắc.\n\nCâu hỏi của em: ' + q;

  const CSS = `
.tl-q{width:100%;min-height:104px;font:inherit;font-weight:600;color:var(--ink);padding:12px 14px;border-radius:14px;border:2px solid #cbd5e1;background:#f8fafc;resize:vertical}
.tl-q:focus{outline:none;border-color:var(--c);background:#fff}
.tl-chips{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 14px}
.tl-chips button{border:1.5px solid #cbd5e1;background:#fff;color:var(--ink);border-radius:999px;padding:9px 13px;font-size:13.5px;font-weight:600;text-align:left}
.tl-go{display:grid;gap:12px}
.tl-go .btn{display:block;text-align:center;text-decoration:none;width:100%}
.panel p.tl-sm{font-size:13px;color:var(--mut);margin:18px 0 0}
.tl-more{margin-top:12px;padding-right:44px;font-size:14px}.tl-more summary{cursor:pointer;font-weight:700;padding:6px 0}
.tl-more pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;background:#f1f5f9;border-radius:12px;padding:12px;margin:6px 0}
.tl-more button{border:1.5px solid #cbd5e1;background:#fff;color:var(--ink);border-radius:12px;padding:10px 14px;font-weight:700}
.tl-hit{border-top:1px solid #e2e8f0;padding:12px 0}.tl-hit:first-child{border-top:0;padding-top:0}
.tl-hit b{display:block}.tl-hit p{margin:6px 0}.tl-hit a{color:var(--navy);font-weight:700;font-size:14px}`;

  /* ---- Tìm trong bộ câu hỏi của trang ---- */
  const STOP = new Set('la va co khong thi the nao gi em cua cho khi duoc nen lam vi sao bao nhieu hay hoac mot cac nhung nay do o tai voi bi phai can truoc sau de ma se da dang rat neu ban minh toi a oi nhe di xe tren duong'.split(' '));
  const words = s => fold(s).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  // Dùng cả từ đơn và cặp từ liền nhau, vì tiếng Việt nhiều từ ghép ("mũ bảo", "bảo hiểm")
  const terms = s => {
    const w = words(s), out = new Set();
    w.forEach((x, i) => {
      if (!STOP.has(x)) out.add(x);
      if (i && !(STOP.has(x) && STOP.has(w[i - 1]))) out.add(w[i - 1] + ' ' + x);
    });
    return out;
  };
  let INDEX = null;
  function build() {
    const df = new Map(), rows = [];
    DATA.forEach(d => d.q.forEach(r => {
      if (/sau đây|thông điệp|câu nào/i.test(r[0])) return; // câu chỉ có nghĩa khi đi kèm các lựa chọn
      const main = terms(r[0]), all = new Set([...main, ...terms(r[1] + ' ' + r[5])]);
      all.forEach(t => df.set(t, (df.get(t) || 0) + 1));
      rows.push({ d, r, main, all });
    }));
    return { rows, idf: t => Math.log(1 + rows.length / (1 + (df.get(t) || 0))) };
  }
  function search(q) {
    INDEX = INDEX || build();
    const ts = [...terms(q)];
    if (!ts.length) return [];
    const total = ts.reduce((s, t) => s + INDEX.idf(t), 0);
    return INDEX.rows.map(x => ({
      x, s: ts.reduce((s, t) => s + (x.main.has(t) ? 1 : x.all.has(t) ? .6 : 0) * INDEX.idf(t), 0) / total
    })).filter(h => h.s >= .4).sort((a, b) => b.s - a.s).slice(0, 3).map(h => h.x);
  }

  function copy(text) {
    const old = () => {
      const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(t); t.select(); let ok = false;
      try { ok = document.execCommand('copy') } catch (e) {} t.remove(); return ok;
    };
    const p = navigator.clipboard ? navigator.clipboard.writeText(text).then(() => true, old) : Promise.resolve(old());
    p.then(ok => toast(ok ? 'Đã chép câu hỏi' : 'Chưa chép được, em giữ tay vào chữ để chép'));
  }

  window.renderTroLy = el => {
    if (!document.getElementById('tl-css')) {
      const s = document.createElement('style'); s.id = 'tl-css'; s.textContent = CSS; document.head.appendChild(s);
    }
    el.innerHTML = `<div class="panel"><h3>Trợ lý AI giải đáp thắc mắc</h3>
      <p><label for="tlq">Gõ điều em muốn hỏi về an toàn giao thông, rồi chọn AI để trả lời.</label></p>
      <textarea class="tl-q" id="tlq" maxlength="${MAX}" placeholder="Ví dụ: ${esc(SAMPLES[0])}"></textarea>
      <div class="tl-chips">${SAMPLES.map(s => `<button type="button">${esc(s)}</button>`).join('')}</div>
      <div class="tl-go"><a class="btn" data-ai="gpt" target="_blank" rel="noopener noreferrer" href="#TROLY">Hỏi ChatGPT</a>
      <a class="btn ghost" data-ai="gg" target="_blank" rel="noopener noreferrer" href="#TROLY">Hỏi Google (Chế độ AI)</a></div>
      <p class="tl-sm">Câu hỏi sẽ được chuyển sang trang của ChatGPT hoặc Google. Em đừng ghi họ tên, số điện thoại, địa chỉ hay tên trường.</p>
      <details class="tl-more"><summary>Xem nội dung sẽ gửi, hoặc chép sang AI khác</summary><pre></pre><button type="button">Chép nội dung</button></details></div>
      <div class="panel" id="tlhits" style="margin-top:16px" aria-live="polite" hidden></div>
      <div class="note warn"><b>Lưu ý:</b> AI có thể trả lời sai, nhất là về mức phạt và điều luật. Em hãy đối chiếu với bài học hoặc hỏi thầy cô. ChatGPT dành cho người từ 13 tuổi, dưới 18 tuổi cần bố mẹ đồng ý.<br><b>Đang gặp tai nạn?</b> Đừng hỏi AI. Gọi ngay 115 (cấp cứu) hoặc 113 (công an).</div>`;
    const ta = el.querySelector('#tlq'), pre = el.querySelector('pre'), hits = el.querySelector('#tlhits');
    const val = () => ta.value.replace(/\s+/g, ' ').trim();
    let timer;
    const showHits = () => {
      const q = val(), found = q.length < 4 ? [] : search(q);
      hits.hidden = !found.length;
      hits.innerHTML = found.length ? `<h3>Câu gần giống trong bài học</h3>` + `<div>${found.map(({ d, r }) =>
        `<div class="tl-hit"><b>${esc(r[0])}</b><p>${esc(r[1])}. ${esc(r[5])}</p><a href="#${d.id}">Xem tình huống ${d.id}: ${esc(d.title)}</a></div>`).join('')}</div>` : '';
    };
    const sync = () => {
      const q = val();
      pre.textContent = prompt(q || '...');
      el.querySelectorAll('[data-ai]').forEach(a => { a.href = q ? AI[a.dataset.ai](prompt(q)) : '#TROLY'; });
      clearTimeout(timer); timer = setTimeout(showHits, 250);
    };
    ta.addEventListener('input', sync);
    el.querySelectorAll('.tl-chips button').forEach(b => b.onclick = () => { ta.value = b.textContent; sync(); });
    el.querySelectorAll('[data-ai]').forEach(a => a.addEventListener('click', e => {
      if (!val()) { e.preventDefault(); toast('Em gõ câu hỏi trước nhé'); ta.focus(); }
      else if (navigator.onLine === false) { e.preventDefault(); toast('Cần có mạng để hỏi AI'); }
    }));
    el.querySelector('.tl-more button').onclick = () => val() ? copy(prompt(val())) : (toast('Em gõ câu hỏi trước nhé'), ta.focus());
    sync();
  };
})();
