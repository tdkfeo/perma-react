// Perma Challenge Project - Version 3.0 (Stable)
// Complete single-file React component

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STYLE = `
*{box-sizing:border-box}
body{margin:0;font-family:Arial,Helvetica,sans-serif;background:linear-gradient(135deg,#fbc2eb 0%,#a6c1ee 100%)}
.container{min-height:100vh;padding:20px}
.card{background:#fff;border:1px solid #e6eef8;border-radius:12px;padding:16px;max-width:760px;margin:16px auto;box-shadow:0 8px 24px rgba(2,6,23,0.08)}
.header{display:flex;justify-content:space-between;align-items:center}
.buttons{display:flex;gap:8px}
.btn{padding:8px 12px;border-radius:8px;border:0;cursor:pointer;transition:all .18s ease}
.btn:hover{transform:translateY(-3px);filter:brightness(1.04)}
.challenge{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;text-align:center;max-width:680px;margin:12px auto;box-shadow:0 6px 18px rgba(2,6,23,0.06)}
.modal-backdrop{position:fixed;inset:0;background:rgba(0,0,0,0.48);display:flex;align-items:center;justify-content:center;z-index:60}
.modal{background:#fff;border-radius:12px;padding:16px;max-width:520px;width:92%;box-shadow:0 12px 40px rgba(2,6,23,0.12)}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:8px}
.grid-item{background:#f8fafc;padding:8px;border-radius:8px;text-align:center}
.notice{background:#f0f9ff;padding:10px;border-radius:10px;border:1px solid #dbeafe;text-align:center;margin:12px auto;max-width:760px}
`;

const CATEGORIES = [
  { key: 'P', name: 'Cảm xúc tích cực' },
  { key: 'E', name: 'Sự gắn kết' },
  { key: 'R', name: 'Mối quan hệ' },
  { key: 'M', name: 'Ý nghĩa' },
  { key: 'A', name: 'Thành tựu' }
];

const SAMPLE = {
  P: [ { text: 'Bạn hãy ghi ra 3 hoạt động đã xảy ra ngày hôm nay giúp bạn cảm thấy hạnh phúc.' }, 
       { text: 'Bạn hãy nấu một bữa ăn/tặng một món quà (handmade,..) dành cho gia đình bạn và cảm nhận niềm dui mà bạn đã đem đến ' },
       { text: 'Bạn hãy dành lời cảm ơn cho một điều đơn giản mà bạn đã nhận được.'}, 
       { text: 'Bạn hãy làm một điều tử tế nho nhỏ (ví dụ: mở cửa cho người khác hay mỉm cười nhẹ nhàng với bác bảo vệ, cô lao công) và cảm nhận giá trị mà điều đó đem lại.'},
       { text: 'Bạn hãy chào thầy cô khi nhìn thấy họ và cảm nhận giá trị của lời chào nhẹ nhàng ấy'} ],
  E: [ { text: 'Hãy tạo các thẻ ghi nhớ cho nội dung bạn cần học thuộc và nhớ sử dụng nó mỗi khi bạn học bài bạn nhé. Siêu dễ tiến vào trạng thái “đắm chìm” luôn đó bạn ơi!' },
       { text: 'Bạn hãy tìm và làm bài tập có độ khó hóc búa hơn mức bình thường.'},
       { text: 'Bạn hãy viết ra 5 từ khoá quan trọng nhất về nội dung bạn đã tiếp thu ngày hôm nay.'},
       { text: 'Bạn hãy lên lịch tổ chức một buổi học nhóm trực tiếp trong tuần này ở các nơi như là quán cafe, thư viện,.... Học cùng bạn bè sẽ thú vị hơn đúng không nè!'},
       { text: 'Hãy chia sẻ, trao đổi với bạn bè về đề tài mà bạn yêu thích.'}],
  R: [ { text: 'Bạn hãy gửi một lời chào thân thương đến ba mẹ trước khi ra khỏi nhà.' },
       { text: 'Bạn hãy dành thời gian nói chuyện với một người mà bạn rất quý/trân trọng.'},
       { text: 'Bạn hãy tham gia và kết nối với một nhóm có chung sở thích.'},
       { text: 'Bạn hãy học cách tự giới thiệu bản thân một cách tự tin.'},
       { text: 'Bạn hãy chọn 3 giá trị đạo đức mà bạn luôn tin tưởng để giúp bản thân không dễ dàng bị chi phối cảm xúc bởi người khác.'}],
  M: [ { text: 'Hãy viết  ra 3 giá trị sống quan trọng nhất của bạn.' }, 
       { text: 'Làm bài kiểm tra VIA Character Strengths và viết ra 3 điểm mạnh bạn đồng ý nhất.'},
       { text: 'Thực hiện 1 hành động tử tế nhỏ và cảm nhận cảm giác mà hành động ấy đem lại với bạn (ví dụ: nhường ghế, giúp mang đồ).'},
       { text: 'Chụp/Tìm 3 bức ảnh về điều khiến bạn thấy cuộc sống tươi đẹp.'},
       { text: 'Đặt 1 mục tiêu nhỏ trong ngày và hoàn thành ngay (vd: dọn bàn học).'}],
  A: [ { text: 'Bạn hãy áp dụng phương pháp Pomodoro: làm việc 25 phút rồi nghỉ 5 phút để giảm mệt mỏi, cho ít nhất 2 hoạt động quan trọng.' },
       { text: 'Bạn hãy suy nghĩ về một mục tiêu lớn cần làm trong tuần này thành mốc nhỏ hơn để dễ thực hiện nhé.'},
       { text: 'Bạn hãy chuẩn bị sẵn công cụ học tập: sách, bút, tài liệu để tránh mất thời gian.'},
       { text: 'Bạn hãy học cùng người khác để cùng đạt được những mục tiêu trong học tập.'},
       { text: ' Bạn hãy viết 2–3 thành tựu nhỏ đã đạt được trong hôm nay để nhìn nhận sự tiến bộ của bản thân. '}]
};

function App() {
  const [step, setStep] = useState('Đăng nhập');
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [selected, setSelected] = useState(null);
  const [current, setCurrent] = useState(null);
  const [noMore, setNoMore] = useState(false);

  const canLogin = pass.length >= 6;

  function pickRandom(cat) {
    const pool = SAMPLE[cat] || [];
    if (!cat) { alert('Hãy chọn khía cạnh bạn muốn thực hiện'); return; }
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setCurrent(pick);
  }

  function completeCurrent() { setCurrent(null); }

  return (
    <div className="container">
      <style>{STYLE}</style>

      <AnimatePresence>
        {step === 'Đăng nhập' && (
          <motion.div key="login" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}>
            <div className="card" style={{maxWidth:380,margin:'40px auto'}}>
              <h2>Thử thách PERMA</h2>
              <input placeholder="Tên đăng nhập" value={user} onChange={e=>setUser(e.target.value)} />
              <input placeholder="Password" type="password" value={pass} onChange={e=>setPass(e.target.value)} />
              <button className="btn" style={{background:'#2563eb',color:'#fff'}} onClick={()=> canLogin && setStep('select')}>Đăng nhập</button>
            </div>
          </motion.div>
        )}

        {step === 'select' && (
          <motion.div key="select" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}>
            <div className="card" style={{textAlign:'center'}}>
              <h2>Chọn khía cạnh bạn muốn</h2>
              {CATEGORIES.map(c=>(
                <button key={c.key} className="btn" style={{background:'#6b46c1',color:'#fff',margin:4}} onClick={()=>{setSelected(c.key);setStep('main')}}>{c.name}</button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 'main' && (
          <motion.div key="main" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}>
            <div className="card">
              <h2>Thử thách PERMA</h2>
              <button className="btn" style={{background:'#4c51bf',color:'#fff'}} onClick={()=>pickRandom(selected)}>Bóc thử thách</button>
              {current && (
                <motion.div className="challenge" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}>
                  <p>{current.text}</p>
                  <button className="btn" style={{background:'#10b981',color:'#fff'}} onClick={completeCurrent}>Hoàn thành</button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
