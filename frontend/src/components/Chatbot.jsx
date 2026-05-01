import { useState, useRef, useEffect } from 'react';

const BOT_GRADIENT = 'linear-gradient(135deg,#F8C8DC,#8B5CF6)';
const USER_GRADIENT = 'linear-gradient(135deg,#F8C8DC,#F0A8C8)';

const KB = [
  { keys: ['xin chào','hello','hi','chào','hey'],
    answer: '🌸 Xin chào! Mình là <b>SkinBot</b> — trợ lý tư vấn da của SkincareVN.<br>Bạn cần tư vấn về loại da nào?',
    quick: ['Da dầu mụn','Da khô','Da nhạy cảm','Làm sáng da'] },
  { keys: ['da dầu','dầu','nhờn','bóng'],
    answer: '💧 Cho <b>da dầu</b>:<br>🔹 Sữa rửa: COSRX Low pH Cleanser<br>🔹 Toner: Some By Mi AHA BHA PHA<br>🔹 Serum: The Ordinary Niacinamide 10%<br>🔹 Kem dưỡng: Hada Labo Gokujyun<br>🔹 Chống nắng: Skin Aqua Tone Up SPF50+',
    quick: ['Trị mụn?','Chống nắng cho da dầu?','Xem sản phẩm'] },
  { keys: ['da khô','khô','bong tróc','căng da'],
    answer: '🌿 Cho <b>da khô</b>:<br>🔹 Sữa rửa: CeraVe Hydrating Cleanser<br>🔹 Toner: Klairs Supple Preparation<br>🔹 Serum: Neutrogena Hydro Boost HA<br>🔹 Kem dưỡng: CeraVe Daily Moisturising<br>🔹 Mặt nạ: Mediheal N.M.F Aquaring',
    quick: ['Serum cấp ẩm?','Mặt nạ cấp ẩm?','Xem sản phẩm'] },
  { keys: ['nhạy cảm','kích ứng','đỏ da'],
    answer: '🌸 Cho <b>da nhạy cảm</b> — ưu tiên không hương liệu:<br>🔹 Tẩy trang: Bioderma Sensibio H2O<br>🔹 Sữa rửa: La Roche-Posay Toleriane<br>🔹 Toner: Klairs Supple Unscented<br>🔹 Phục hồi: Dr.Jart+ Cicapair Tiger Grass',
    quick: ['Kem chống nắng nhạy cảm?','Xem sản phẩm'] },
  { keys: ['mụn','trị mụn','mụn đầu đen','acne'],
    answer: '✨ <b>Combo trị mụn</b>:<br>🔹 Rửa mặt: COSRX Low pH Cleanser<br>🔹 Toner: Some By Mi AHA BHA PHA<br>🔹 Serum BHA: COSRX BHA Blackhead Power<br>🔹 Serum: The Ordinary Niacinamide 10%<br><br>💡 Kiên trì 4–6 tuần mới thấy rõ nhé!',
    quick: ['BHA là gì?','Da dầu mụn?','Xem serum trị mụn'] },
  { keys: ['sáng da','trắng da','thâm','nám','vitamin c','làm sáng'],
    answer: '💫 <b>Làm sáng & mờ thâm</b>:<br>🔹 Vitamin C: SkinCeuticals C E Ferulic<br>🔹 Niacinamide: The Ordinary 10%<br>🔹 Mặt nạ: Kiehl\'s Brightening Clay<br>🔹 Essence: Missha First Treatment<br><br>☀️ <b>Quan trọng:</b> Dùng SPF50+ mỗi ngày!',
    quick: ['Kem chống nắng nào tốt?','Xem vitamin C'] },
  { keys: ['chống nắng','kem chống nắng','spf','nắng'],
    answer: '☀️ <b>Top kem chống nắng</b>:<br>🥇 Anessa Perfect UV SPF50+ — 580k<br>🥈 La Roche-Posay Anthelios — 680k<br>🥉 Skin Aqua Tone Up — 285k<br><br>⭐ Thoa đủ lượng và thoa lại mỗi 2 giờ!',
    quick: ['Da dầu dùng chống nắng nào?','Xem tất cả chống nắng'] },
  { keys: ['lão hóa','nếp nhăn','retinol','trẻ hóa'],
    answer: '⏰ <b>Chống lão hóa</b>:<br>🔹 Retinol: La Roche-Posay Retinol Serum B3<br>🔹 Vitamin C: SkinCeuticals C E Ferulic<br>🔹 Kem đêm: Olay Regenerist Cream<br><br>💡 Bắt đầu retinol 2–3 lần/tuần để da quen dần.',
    quick: ['Retinol dùng như thế nào?','Xem kem dưỡng đêm'] },
  { keys: ['giá','bao nhiêu','rẻ','budget','tiết kiệm'],
    answer: '💰 <b>Gợi ý theo ngân sách</b>:<br>🟢 <b>Dưới 200k:</b> COSRX Cleanser 195k, Mediheal Mask 45k<br>🟡 <b>200–500k:</b> Niacinamide 280k, Skin Aqua 285k<br>🔴 <b>500k+:</b> SkinCeuticals 2.8tr, Laneige 880k',
    quick: ['Tốt nhất dưới 300k?','Combo cơ bản?'] },
  { keys: ['cảm ơn','thanks','ok','được rồi'],
    answer: '🌸 Cảm ơn bạn đã ghé SkincareVN! Chúc bạn có làn da đẹp nhé! ✨<br><br>Cần tư vấn thêm, mình luôn ở đây 💖',
    quick: ['Xem tất cả sản phẩm','Liên hệ tư vấn'] },
];

const DEFAULT = {
  answer: '🤔 Mình chưa hiểu câu hỏi. Thử:<br>• "Da dầu nên dùng gì?"<br>• "Sản phẩm trị mụn?"<br>• "Kem chống nắng nào tốt?"',
  quick: ['Da dầu?','Trị mụn?','Chống nắng?','Làm sáng da?']
};

function norm(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
function getReply(text) {
  const t = norm(text);
  for (const item of KB) if (item.keys.some(k => t.includes(norm(k)))) return item;
  return DEFAULT;
}

export default function Chatbot() {
  const [open,   setOpen]   = useState(false);
  const [msgs,   setMsgs]   = useState([]);
  const [input,  setInput]  = useState('');
  const [typing, setTyping] = useState(false);
  const msgEnd = useRef(null);

  useEffect(() => { msgEnd.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, typing]);

  useEffect(() => {
    if (open && msgs.length === 0) {
      setTimeout(() => {
        const r = getReply('xin chào');
        addBot(r.answer, r.quick);
      }, 400);
    }
  }, [open]);

  function addBot(html, quick = []) {
    const time = new Date().toLocaleTimeString('vi', { hour: '2-digit', minute: '2-digit' });
    setMsgs(p => [...p, { type: 'bot', html, quick, time }]);
  }

  function send(text) {
    if (!text.trim()) return;
    const time = new Date().toLocaleTimeString('vi', { hour: '2-digit', minute: '2-digit' });
    setMsgs(p => [...p, { type: 'user', text, time }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const r = getReply(text);
      addBot(r.answer, r.quick);
    }, 700 + Math.random() * 500);
  }

  return (
    <>
      {/* ── Toggle button ── */}
      <button onClick={() => setOpen(o => !o)}
              className="fixed bottom-6 right-6 w-14 h-14 rounded-2xl text-2xl text-white
                         flex items-center justify-center transition-all hover:scale-110 z-50 border-none"
              style={{ background: BOT_GRADIENT, boxShadow: '0 8px 28px rgba(233,30,140,0.40)' }}>
        {open ? '✕' : '🌸'}
        <span className="absolute top-0.5 right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white"></span>
      </button>

      {/* ── Window ── */}
      {open && (
        <div className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white rounded-3xl
                        flex flex-col overflow-hidden z-50 border border-gray-100"
             style={{ height: 520, boxShadow: '0 24px 64px rgba(0,0,0,0.16)', animation: 'slideUp .28s ease' }}>

          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3.5 flex-shrink-0"
               style={{ background: BOT_GRADIENT }}>
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-xl flex-shrink-0">
              🤖
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-extrabold text-sm leading-tight">SkinBot AI</p>
              <p className="text-white/75 text-xs font-medium">🟢 Trực tuyến – Phản hồi ngay</p>
            </div>
            <button onClick={() => setOpen(false)}
                    className="text-white/70 hover:text-white text-lg border-none bg-transparent cursor-pointer
                               w-8 h-8 flex items-center justify-center rounded-xl hover:bg-white/15 transition-all">
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ background: '#F8F4F7' }}>
            {msgs.map((m, i) => (
              <div key={i}>
                {m.type === 'bot' ? (
                  <div className="flex items-end gap-2">
                    <div className="w-7 h-7 rounded-xl flex items-center justify-center text-xs flex-shrink-0"
                         style={{ background: BOT_GRADIENT }}>
                      🤖
                    </div>
                    <div className="max-w-[84%]">
                      <div className="bg-white rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-sm leading-relaxed
                                      border border-gray-100 font-medium"
                           style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
                           dangerouslySetInnerHTML={{ __html: m.html }} />
                      {m.quick?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {m.quick.map((q, j) => (
                            <button key={j} onClick={() => send(q)}
                                    className="text-xs px-3 py-1.5 rounded-full border-2 bg-white font-semibold
                                               transition-all hover:text-white"
                                    style={{ borderColor: '#F8C8DC', color: '#F8C8DC' }}
                                    onMouseOver={e => { e.currentTarget.style.background='#F8C8DC'; e.currentTarget.style.color='white'; }}
                                    onMouseOut={e  => { e.currentTarget.style.background='white';   e.currentTarget.style.color='#F8C8DC'; }}>
                              {q}
                            </button>
                          ))}
                        </div>
                      )}
                      <p className="text-[10px] text-gray-400 mt-1.5 font-medium">{m.time}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-end gap-2 flex-row-reverse">
                    <div className="w-7 h-7 rounded-xl flex items-center justify-center text-xs flex-shrink-0 bg-gray-100">
                      👤
                    </div>
                    <div className="max-w-[84%]">
                      <div className="rounded-2xl rounded-br-sm px-3.5 py-2.5 text-sm text-white font-medium"
                           style={{ background: USER_GRADIENT }}>
                        {m.text}
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1.5 font-medium text-right">{m.time}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div className="flex items-end gap-2">
                <div className="w-7 h-7 rounded-xl flex items-center justify-center text-xs"
                     style={{ background: BOT_GRADIENT }}>🤖</div>
                <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 border border-gray-100 flex gap-1.5
                               " style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                  {[0, 1, 2].map(i => (
                    <span key={i} className="w-2 h-2 rounded-full animate-bounce"
                          style={{ background: '#F8C8DC', animationDelay: `${i * 0.18}s` }}></span>
                  ))}
                </div>
              </div>
            )}
            <div ref={msgEnd} />
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 p-3 border-t border-gray-100 bg-white flex-shrink-0">
            <input value={input} onChange={e => setInput(e.target.value)}
                   onKeyDown={e => e.key === 'Enter' && send(input)}
                   placeholder="Hỏi về da, sản phẩm..."
                   className="flex-1 px-4 py-2.5 border-2 border-gray-100 rounded-full text-sm outline-none
                              font-medium transition-all"
                   style={{ color: '#1a1a2e' }}
                   onFocus={e => e.target.style.borderColor='#F8C8DC'}
                   onBlur={e  => e.target.style.borderColor='#e5e7eb'} />
            <button onClick={() => send(input)}
                    className="w-10 h-10 rounded-xl text-white flex items-center justify-center flex-shrink-0
                               transition-all hover:scale-110 border-none cursor-pointer"
                    style={{ background: BOT_GRADIENT }}>
              ➤
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </>
  );
}
