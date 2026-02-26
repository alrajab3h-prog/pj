import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA STRUCTURE ───────────────────────────────────────────────────────────
const modules = [
  {
    id: "digital_safety", title: "جزيرة الحارس الذكي", emoji: "🛡️",
    color: "#4F9EFF", bg: "linear-gradient(160deg,#0a1a4e,#1a3a8f)",
    levels: [
      { id: "password", task: "سر المفتاح القوي", mechanic: "Input Validation Real-time", emoji: "🔑" },
      { id: "phishing", task: "فخ الروابط اللامعة", mechanic: "Decision Making Choice", emoji: "🎣" },
    ]
  },
  {
    id: "environment", title: "واحة الطبيعة", emoji: "🌿",
    color: "#5BC84A", bg: "linear-gradient(160deg,#0a2e10,#1a6a28)",
    levels: [
      { id: "recycling", task: "كيمياء التدوير", mechanic: "Drag and Drop", emoji: "♻️" },
      { id: "water", task: "مهمة قطرة الماء", mechanic: "Click Interaction", emoji: "💧" },
    ]
  },
  {
    id: "emotions", title: "كهف الهدوء", emoji: "🧘",
    color: "#C084FC", bg: "linear-gradient(160deg,#1a0a3e,#3a1a7a)",
    levels: [
      { id: "radar", task: "رادار المشاعر", mechanic: "Emoji Selection", emoji: "😊" },
      { id: "breathing", task: "تقنية المربع السحري", mechanic: "Breathing Animation", emoji: "⬛" },
    ]
  },
  {
    id: "food", title: "مطعم القوة", emoji: "🍎",
    color: "#FF6B6B", bg: "linear-gradient(160deg,#2e0a0a,#7a1a1a)",
    levels: [
      { id: "sugar", task: "السكر الخفي", mechanic: "Visual Scale", emoji: "⚖️" },
      { id: "rainbow", task: "قوس قزح في طبقي", mechanic: "Color Matching", emoji: "🌈" },
    ]
  },
];

// ─── STYLES ───────────────────────────────────────────────────────────────────
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap');`;
const CSS = `
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Cairo',sans-serif;direction:rtl;overflow-x:hidden}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
  @keyframes pop{from{transform:scale(0.8);opacity:0}to{transform:scale(1);opacity:1}}
  @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
  @keyframes fadeIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes slideRight{from{width:0}to{width:var(--w)}}
  @keyframes bounceIn{0%{transform:scale(0)}60%{transform:scale(1.1)}100%{transform:scale(1)}}
  @keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}
  @keyframes drop{0%{top:0;opacity:1}100%{top:80%;opacity:0}}
  @keyframes wobble{0%,100%{transform:rotate(0)}25%{transform:rotate(-3deg)}75%{transform:rotate(3deg)}}
  .drag-item{cursor:grab;user-select:none;touch-action:none}
  .drag-item:active{cursor:grabbing}
  ::-webkit-scrollbar{width:6px}
  ::-webkit-scrollbar-track{background:rgba(255,255,255,0.05)}
  ::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.2);border-radius:3px}
`;

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const Stars = ({n=0}) => <span>{Array.from({length:5},(_,i)=><span key={i} style={{opacity:i<n?1:0.2,fontSize:16}}>⭐</span>)}</span>;
const Btn = ({children,onClick,color="#4F9EFF",disabled,style={}}) => (
  <button onClick={onClick} disabled={disabled} style={{
    background:disabled?"rgba(255,255,255,0.1)":`linear-gradient(135deg,${color},${color}bb)`,
    border:"none",borderRadius:50,padding:"12px 32px",
    color:"#fff",fontFamily:"'Cairo',sans-serif",fontWeight:800,fontSize:16,
    cursor:disabled?"not-allowed":"pointer",
    boxShadow:disabled?"none":`0 4px 20px ${color}55`,
    transition:"all 0.2s",opacity:disabled?0.5:1,...style
  }}>{children}</button>
);
const Card = ({children,style={}}) => (
  <div style={{background:"rgba(255,255,255,0.07)",borderRadius:20,padding:24,
    border:"1px solid rgba(255,255,255,0.12)",backdropFilter:"blur(10px)",...style}}>
    {children}
  </div>
);

// ─── MODULE 1 LEVEL 1: PASSWORD STRENGTH ─────────────────────────────────────
function PasswordGame({onComplete}) {
  const [pwd,setPwd]=useState("");
  const [done,setDone]=useState(false);

  const checks = {
    len: pwd.length >= 8,
    upper: /[A-Z]/.test(pwd),
    lower: /[a-z]/.test(pwd),
    num: /[0-9]/.test(pwd),
    sym: /[^A-Za-z0-9]/.test(pwd),
  };
  const score = Object.values(checks).filter(Boolean).length;
  const labels = {
    len:"8 أحرف على الأقل",upper:"حرف كبير (A-Z)",
    lower:"حرف صغير (a-z)",num:"رقم (0-9)",sym:"رمز (!@#$)"
  };
  const colors=["#FF4444","#FF8800","#FFD700","#88CC00","#44FF88"];
  const words=["ضعيفة جداً","ضعيفة","متوسطة","قوية","قوية جداً! 🎉"];

  const handleDone = () => { if(score>=4){setDone(true); setTimeout(()=>onComplete(score*20),1500);} };

  if(done) return (
    <div style={{textAlign:"center",padding:40,animation:"bounceIn 0.5s ease"}}>
      <div style={{fontSize:80,marginBottom:16}}>🛡️</div>
      <div style={{color:"#44FF88",fontWeight:900,fontSize:24}}>عظيم! برجك السري محمي الآن!</div>
    </div>
  );

  return (
    <div style={{animation:"fadeIn 0.4s ease"}}>
      <div style={{textAlign:"center",marginBottom:24}}>
        <div style={{fontSize:60,animation:"float 3s ease infinite"}}>{score>=4?"🏰":"🏚️"}</div>
        <p style={{color:"#aac4f0",marginTop:8,fontSize:14}}>
          كلمة المرور الضعيفة مثل الباب المفتوح! الأبطال يختارون كلمات مرور قوية.
        </p>
      </div>

      {/* Input */}
      <Card style={{marginBottom:16}}>
        <label style={{color:"#aac4f0",fontSize:13,display:"block",marginBottom:8}}>أنشئ كلمة مرور لبرجك السري:</label>
        <input
          type="text" value={pwd} onChange={e=>setPwd(e.target.value)}
          placeholder="اكتب هنا..."
          style={{
            width:"100%",padding:"12px 16px",borderRadius:12,
            background:"rgba(0,0,0,0.3)",border:"2px solid rgba(255,255,255,0.15)",
            color:"#fff",fontFamily:"'Cairo',sans-serif",fontSize:16,
            outline:"none",direction:"ltr",textAlign:"left",
            transition:"border 0.2s",
            borderColor:score>3?"#44FF88":score>2?"#FFD700":"rgba(255,255,255,0.15)"
          }}
        />
        {/* Strength bar */}
        <div style={{marginTop:12}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
            <span style={{color:"#aac4f0",fontSize:12}}>قوة كلمة المرور</span>
            <span style={{color:colors[score-1]||"#666",fontWeight:700,fontSize:12}}>{words[score-1]||"أدخل كلمة مرور"}</span>
          </div>
          <div style={{height:10,borderRadius:50,background:"rgba(255,255,255,0.1)",overflow:"hidden"}}>
            <div style={{
              height:"100%",borderRadius:50,
              background:`linear-gradient(90deg,${colors[0]},${colors[score-1]||colors[0]})`,
              width:`${score*20}%`,transition:"width 0.4s ease, background 0.4s ease"
            }}/>
          </div>
        </div>
      </Card>

      {/* Checklist */}
      <Card style={{marginBottom:20}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          {Object.entries(checks).map(([k,v])=>(
            <div key={k} style={{
              display:"flex",alignItems:"center",gap:8,padding:"8px 12px",
              borderRadius:10,background:v?"rgba(68,255,136,0.1)":"rgba(255,255,255,0.04)",
              border:`1px solid ${v?"rgba(68,255,136,0.3)":"rgba(255,255,255,0.08)"}`,
              transition:"all 0.3s"
            }}>
              <span style={{fontSize:16}}>{v?"✅":"⬜"}</span>
              <span style={{color:v?"#44FF88":"#667",fontSize:12}}>{labels[k]}</span>
            </div>
          ))}
        </div>
      </Card>

      <div style={{textAlign:"center"}}>
        <Btn onClick={handleDone} disabled={score<4} color="#4F9EFF">
          احمِ البرج! 🏰
        </Btn>
        {score<4 && <p style={{color:"#FF8800",fontSize:12,marginTop:8}}>أضف {4-score} شروط أكثر لتأمين البرج</p>}
      </div>
    </div>
  );
}

// ─── MODULE 1 LEVEL 2: PHISHING ───────────────────────────────────────────────
function PhishingGame({onComplete}) {
  const messages = [
    {id:1,text:"🎉 لقد ربحت آيفون 15! اضغط هنا لاستلام جائزتك الآن!",safe:false,emoji:"🎣",hint:"الفخاخ دائماً تعرض جوائز مجانية!"},
    {id:2,text:"مرحباً، ماذا تفعل اليوم؟ - رسالة من أخيك",safe:true,emoji:"💬",hint:"رسالة عادية من شخص تعرفه"},
    {id:3,text:"⚠️ حسابك سيُحذف! أدخل كلمة مرورك الآن في هذا الرابط",safe:false,emoji:"🎣",hint:"لا أحد يطلب كلمة المرور عبر رابط!"},
    {id:4,text:"تذكير: درس الرياضيات غداً الساعة 10 - المعلم أحمد",safe:true,emoji:"📚",hint:"تذكيرات المدرسة آمنة"},
    {id:5,text:"🏆 أنت الفائز الوحيد! انقر الآن لتجميد الجائزة قبل انتهاء الوقت!!",safe:false,emoji:"🎣",hint:"الضغط النفسي والإلحاح = فخ!"},
  ];

  const [current,setCurrent]=useState(0);
  const [score,setScore]=useState(0);
  const [feedback,setFeedback]=useState(null);
  const [done,setDone]=useState(false);
  const [fishAnim,setFishAnim]=useState(false);

  const msg = messages[current];

  const answer = (isSafe) => {
    const correct = isSafe === msg.safe;
    setFeedback({correct, hint:msg.hint});
    if(correct) setScore(s=>s+1);
    else setFishAnim(true);
    setTimeout(()=>{
      setFeedback(null); setFishAnim(false);
      if(current+1>=messages.length){setDone(true);setTimeout(()=>onComplete(score>=3?100:60),1000);}
      else setCurrent(c=>c+1);
    },1800);
  };

  if(done) return (
    <div style={{textAlign:"center",padding:40,animation:"bounceIn 0.5s ease"}}>
      <div style={{fontSize:72}}>{score>=3?"🦸":"📚"}</div>
      <div style={{color:"#FFD166",fontWeight:900,fontSize:22,marginTop:12}}>
        {score>=3?"ممتاز! أنت صائد الفخاخ الأمهر!":"تدرّب أكثر لتصبح حارساً ذكياً!"}
      </div>
      <div style={{color:"#aac4f0",marginTop:8}}>{score} / {messages.length} صحيحة</div>
    </div>
  );

  return (
    <div style={{animation:"fadeIn 0.4s ease"}}>
      {/* Anglerfish animation */}
      <div style={{textAlign:"center",marginBottom:20,minHeight:100,position:"relative"}}>
        <div style={{fontSize:64,animation:fishAnim?"shake 0.4s ease":"float 3s ease infinite"}}>
          {msg.safe?"📨":"🎣"}
        </div>
        <div style={{
          position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",
          fontSize:11,color:"#667",width:200,textAlign:"center"
        }}>الرسالة {current+1} من {messages.length}</div>
      </div>

      <Card style={{marginBottom:16,border:"2px solid rgba(255,255,255,0.15)"}}>
        <p style={{color:"#e0eaff",fontSize:15,lineHeight:1.8,textAlign:"center"}}>{msg.text}</p>
      </Card>

      {feedback ? (
        <div style={{
          padding:16,borderRadius:16,textAlign:"center",
          background:feedback.correct?"rgba(68,255,136,0.1)":"rgba(255,68,68,0.1)",
          border:`2px solid ${feedback.correct?"#44FF88":"#FF4444"}`,
          animation:"pop 0.3s ease"
        }}>
          <div style={{fontSize:32,marginBottom:6}}>{feedback.correct?"✅":"❌"}</div>
          <div style={{color:feedback.correct?"#44FF88":"#FF6868",fontWeight:700,fontSize:15}}>
            {feedback.correct?"إجابة صحيحة!":"حاول مرة أخرى!"}
          </div>
          <div style={{color:"#aac4f0",fontSize:13,marginTop:6}}>{feedback.hint}</div>
        </div>
      ) : (
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          <button onClick={()=>answer(false)} style={{
            padding:"16px 0",borderRadius:16,border:"2px solid #FF6B6B",
            background:"rgba(255,107,107,0.1)",color:"#FF6B6B",
            fontFamily:"'Cairo',sans-serif",fontWeight:800,fontSize:15,cursor:"pointer",
            transition:"all 0.2s"
          }}>
            <div style={{fontSize:28}}>🚫</div>
            تجاهل / فخ!
          </button>
          <button onClick={()=>answer(true)} style={{
            padding:"16px 0",borderRadius:16,border:"2px solid #44FF88",
            background:"rgba(68,255,136,0.1)",color:"#44FF88",
            fontFamily:"'Cairo',sans-serif",fontWeight:800,fontSize:15,cursor:"pointer",
            transition:"all 0.2s"
          }}>
            <div style={{fontSize:28}}>✅</div>
            آمنة، افتح!
          </button>
        </div>
      )}

      {/* Score tracker */}
      <div style={{marginTop:16,display:"flex",gap:6,justifyContent:"center"}}>
        {messages.map((_,i)=>(
          <div key={i} style={{
            width:28,height:8,borderRadius:4,
            background:i<current?"#44FF88":i===current?"#FFD166":"rgba(255,255,255,0.15)",
            transition:"all 0.3s"
          }}/>
        ))}
      </div>
    </div>
  );
}

// ─── MODULE 2 LEVEL 1: RECYCLING DRAG & DROP ─────────────────────────────────
const TRASH_ITEMS = [
  {id:1,emoji:"📰",name:"جريدة",bin:"blue"},
  {id:2,emoji:"🧴",name:"زجاجة بلاستيك",bin:"yellow"},
  {id:3,emoji:"🍾",name:"زجاجة زجاج",bin:"green"},
  {id:4,emoji:"📦",name:"صندوق كرتون",bin:"blue"},
  {id:5,emoji:"🛍️",name:"كيس بلاستيك",bin:"yellow"},
  {id:6,emoji:"🥛",name:"علبة حليب",bin:"blue"},
];
const BINS = [
  {id:"blue",label:"الورق والكرتون",color:"#4F9EFF",emoji:"📄"},
  {id:"yellow",label:"البلاستيك",color:"#FFD700",emoji:"🧴"},
  {id:"green",label:"الزجاج",color:"#5BC84A",emoji:"🫙"},
];

function RecyclingGame({onComplete}) {
  const [items,setItems]=useState(TRASH_ITEMS);
  const [score,setScore]=useState(0);
  const [errors,setErrors]=useState(0);
  const [feedback,setFeedback]=useState(null);
  const [dragging,setDragging]=useState(null);
  const [done,setDone]=useState(false);

  const handleDrop = (binId) => {
    if(!dragging) return;
    const item = items.find(i=>i.id===dragging);
    if(!item) return;
    const correct = item.bin === binId;
    setFeedback({correct, name:item.name, bin:binId});
    if(correct){
      setScore(s=>s+1);
      setItems(prev=>prev.filter(i=>i.id!==dragging));
    } else {
      setErrors(e=>e+1);
    }
    setDragging(null);
    setTimeout(()=>{
      setFeedback(null);
      if(correct && items.length===1){ setDone(true); setTimeout(()=>onComplete(Math.max(0,100-errors*20)),1200); }
    },1000);
  };

  if(done) return (
    <div style={{textAlign:"center",padding:40,animation:"bounceIn 0.5s ease"}}>
      <div style={{fontSize:80}}>♻️</div>
      <div style={{color:"#5BC84A",fontWeight:900,fontSize:22,marginTop:12}}>أحسنت! كوكبنا يشكرك!</div>
      <div style={{color:"#aac4f0",marginTop:8}}>أخطاء: {errors}</div>
    </div>
  );

  return (
    <div style={{animation:"fadeIn 0.4s ease"}}>
      <p style={{color:"#aac4f0",textAlign:"center",fontSize:13,marginBottom:16}}>
        اسحب كل غرضة وضعه في صندوق التدوير الصحيح! ⏱️
      </p>

      {/* Items to sort */}
      <Card style={{marginBottom:16}}>
        <div style={{display:"flex",flexWrap:"wrap",gap:10,justifyContent:"center",minHeight:70}}>
          {items.map(item=>(
            <div
              key={item.id}
              draggable
              onDragStart={()=>setDragging(item.id)}
              className="drag-item"
              style={{
                background:"rgba(255,255,255,0.1)",borderRadius:12,padding:"10px 14px",
                display:"flex",alignItems:"center",gap:6,
                border:`2px solid ${dragging===item.id?"#FFD700":"rgba(255,255,255,0.15)"}`,
                transition:"all 0.2s",fontSize:14,color:"#e0eaff",
                animation:`pop 0.3s ease`,
                transform:dragging===item.id?"scale(1.08)":"scale(1)"
              }}
            >
              <span style={{fontSize:24}}>{item.emoji}</span>
              {item.name}
            </div>
          ))}
          {items.length===0&&<div style={{color:"#44FF88",fontWeight:700,fontSize:18}}>كل الغرض في أماكنها! 🎉</div>}
        </div>
      </Card>

      {/* Bins */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
        {BINS.map(bin=>(
          <div
            key={bin.id}
            onDragOver={e=>e.preventDefault()}
            onDrop={()=>handleDrop(bin.id)}
            style={{
              borderRadius:16,padding:"14px 8px",textAlign:"center",
              background:`${bin.color}18`,
              border:`2px dashed ${bin.color}66`,
              transition:"all 0.2s",cursor:"pointer",minHeight:100,
              display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:6
            }}
            onDragEnter={e=>{e.currentTarget.style.background=`${bin.color}33`;e.currentTarget.style.borderStyle="solid"}}
            onDragLeave={e=>{e.currentTarget.style.background=`${bin.color}18`;e.currentTarget.style.borderStyle="dashed"}}
          >
            <span style={{fontSize:30}}>{bin.emoji}</span>
            <span style={{color:bin.color,fontSize:11,fontWeight:700,textAlign:"center"}}>{bin.label}</span>
          </div>
        ))}
      </div>

      {feedback&&(
        <div style={{
          marginTop:12,padding:12,borderRadius:14,textAlign:"center",
          background:feedback.correct?"rgba(68,255,136,0.1)":"rgba(255,68,68,0.1)",
          border:`1px solid ${feedback.correct?"#44FF88":"#FF4444"}`,animation:"pop 0.2s"
        }}>
          <span style={{color:feedback.correct?"#44FF88":"#FF6868",fontWeight:700}}>
            {feedback.correct?`✅ صحيح! ${feedback.name} في المكان الصحيح`:`❌ ليس هنا! حاول صندوقاً آخر`}
          </span>
        </div>
      )}
    </div>
  );
}

// ─── MODULE 2 LEVEL 2: WATER SAVING ──────────────────────────────────────────
function WaterGame({onComplete}) {
  const [leaking,setLeaking]=useState(true);
  const [turns,setTurns]=useState(0);
  const [saved,setSaved]=useState(0);
  const [done,setDone]=useState(false);
  const intervalRef=useRef(null);
  const targetTurns=5;

  useEffect(()=>{
    if(!leaking) return;
    intervalRef.current=setInterval(()=>{
      setSaved(s=>s+0.5);
    },200);
    return ()=>clearInterval(intervalRef.current);
  },[leaking]);

  const turnGear=()=>{
    if(done) return;
    const newTurns=turns+1;
    setTurns(newTurns);
    if(newTurns>=targetTurns){
      setLeaking(false);
      clearInterval(intervalRef.current);
      setDone(true);
      setTimeout(()=>onComplete(100),1500);
    }
  };

  const savedClean = Math.floor(saved);

  return (
    <div style={{animation:"fadeIn 0.4s ease",textAlign:"center"}}>
      <p style={{color:"#aac4f0",fontSize:13,marginBottom:20}}>
        الصنبور يقطر! حرّك الترس {targetTurns} مرات لإغلاقه وإنقاذ الماء! 💧
      </p>

      {/* Faucet visualization */}
      <div style={{position:"relative",display:"inline-block",marginBottom:24}}>
        <div style={{fontSize:80}}>{done?"🔒":"🚰"}</div>
        {leaking&&(
          <div style={{position:"absolute",bottom:-30,left:"50%",transform:"translateX(-50%)",
            display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
            {[0,1,2].map(i=>(
              <div key={i} style={{
                width:8,height:8,borderRadius:"50%",background:"#4F9EFF",
                animation:`drop 1.2s ease infinite`,animationDelay:`${i*0.4}s`
              }}/>
            ))}
          </div>
        )}
      </div>

      {/* Gear button */}
      {!done&&(
        <div style={{marginBottom:20}}>
          <button onClick={turnGear} style={{
            width:100,height:100,borderRadius:"50%",
            background:"linear-gradient(135deg,#FFB534,#FF8800)",
            border:"4px solid rgba(255,255,255,0.3)",
            fontSize:44,cursor:"pointer",
            boxShadow:"0 6px 24px rgba(255,165,0,0.4)",
            transition:"transform 0.2s",
            animation:leaking?"spin 4s linear infinite":"none"
          }}>⚙️</button>
          <p style={{color:"#FFB534",fontSize:13,marginTop:10}}>
            اضغط الترس! ({turns}/{targetTurns})
          </p>
          <div style={{width:160,height:10,borderRadius:50,background:"rgba(255,255,255,0.1)",
            margin:"8px auto 0",overflow:"hidden"}}>
            <div style={{height:"100%",borderRadius:50,background:"#4F9EFF",
              width:`${(turns/targetTurns)*100}%`,transition:"width 0.3s"}}/>
          </div>
        </div>
      )}

      {/* Water counter */}
      <Card>
        <div style={{fontSize:14,color:"#aac4f0",marginBottom:6}}>💧 الماء {done?"الذي أنقذته":"الضائع"}</div>
        <div style={{fontSize:36,fontWeight:900,color:done?"#44FF88":"#FF6B6B",
          animation:leaking?"pulse 0.5s ease infinite":"none"}}>
          {savedClean} لتر
        </div>
        {done&&<div style={{color:"#44FF88",marginTop:8,fontWeight:700}}>🌍 كوكبنا يشكرك!</div>}
      </Card>
    </div>
  );
}

// ─── MODULE 3 LEVEL 1: EMOTION RADAR ──────────────────────────────────────────
const EMOTIONS = [
  {emoji:"😄",label:"سعيد",color:"#FFD700",advice:"رائع! شارك فرحك مع أصدقائك 🎉"},
  {emoji:"😢",label:"حزين",color:"#4F9EFF",advice:"الحزن طبيعي. جرب رسم لوحة جميلة 🎨"},
  {emoji:"😡",label:"غاضب",color:"#FF4444",advice:"تنفس ببطء... جرب تقنية المربع السحري 🟦"},
  {emoji:"😰",label:"خائف",color:"#C084FC",advice:"تحدث مع شخص تثق به 💜"},
  {emoji:"😴",label:"متعب",color:"#888",advice:"جسمك يحتاج للراحة. نم مبكراً 🌙"},
  {emoji:"🤩",label:"متحمس",color:"#FF6B6B",advice:"رائع! وجّه حماسك نحو هدف جديد 🚀"},
];

function EmotionRadar({onComplete}) {
  const [selected,setSelected]=useState(null);
  const [done,setDone]=useState(false);

  const pick=(e)=>{
    setSelected(e);
    setTimeout(()=>{setDone(true);setTimeout(()=>onComplete(100),1500);},300);
  };

  if(done&&selected) return (
    <div style={{textAlign:"center",padding:24,animation:"bounceIn 0.5s ease"}}>
      <div style={{fontSize:72,marginBottom:12}}>{selected.emoji}</div>
      <div style={{color:selected.color,fontWeight:900,fontSize:20,marginBottom:12}}>
        أنت تشعر بـ: {selected.label}
      </div>
      <Card style={{background:`${selected.color}15`,border:`1px solid ${selected.color}44`}}>
        <p style={{color:"#e0eaff",fontSize:15,lineHeight:1.8}}>{selected.advice}</p>
      </Card>
    </div>
  );

  return (
    <div style={{animation:"fadeIn 0.4s ease"}}>
      <p style={{color:"#aac4f0",textAlign:"center",fontSize:14,marginBottom:20}}>
        المشاعر مثل الطقس، تتغير دائماً. كيف تشعر الآن؟ 🌤️
      </p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
        {EMOTIONS.map(e=>(
          <button key={e.label} onClick={()=>pick(e)} style={{
            background:`${e.color}15`,border:`2px solid ${e.color}44`,
            borderRadius:16,padding:"16px 8px",cursor:"pointer",
            transition:"all 0.2s",display:"flex",flexDirection:"column",
            alignItems:"center",gap:8,
          }}
            onMouseEnter={el=>{el.currentTarget.style.transform="scale(1.08)";el.currentTarget.style.background=`${e.color}28`}}
            onMouseLeave={el=>{el.currentTarget.style.transform="scale(1)";el.currentTarget.style.background=`${e.color}15`}}
          >
            <span style={{fontSize:40}}>{e.emoji}</span>
            <span style={{color:e.color,fontWeight:700,fontSize:14}}>{e.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── MODULE 3 LEVEL 2: BREATHING SQUARE ──────────────────────────────────────
function BreathingGame({onComplete}) {
  const [phase,setPhase]=useState(0); // 0=idle
  const [running,setRunning]=useState(false);
  const [cycles,setCycles]=useState(0);
  const [progress,setProgress]=useState(0);
  const [done,setDone]=useState(false);
  const totalCycles=3;
  const phaseTime=4000;

  const phases=[
    {label:"شهيق",color:"#4F9EFF",icon:"⬆️",instruction:"تنفس للداخل..."},
    {label:"كتم",color:"#C084FC",icon:"⏸️",instruction:"احبس نفسك..."},
    {label:"زفير",color:"#44FF88",icon:"⬇️",instruction:"أخرج الهواء..."},
    {label:"راحة",color:"#FFD700",icon:"✨",instruction:"استرح..."},
  ];

  useEffect(()=>{
    if(!running) return;
    let p=0,prog=0;
    const tick=setInterval(()=>{
      prog+=100/(phaseTime/100);
      setProgress(prog);
      if(prog>=100){
        prog=0;
        p=(p+1)%4;
        setPhase(p);
        if(p===0){
          setCycles(c=>{
            if(c+1>=totalCycles){
              clearInterval(tick);setDone(true);setRunning(false);
              setTimeout(()=>onComplete(100),1500);
            }
            return c+1;
          });
        }
      }
    },100);
    return ()=>clearInterval(tick);
  },[running]);

  const cur=phases[phase]||phases[0];
  const dotPositions=[[1,0],[0,1],[-1,0],[0,-1]];
  const dp=dotPositions[phase]||[0,-1];

  if(done) return (
    <div style={{textAlign:"center",padding:40,animation:"bounceIn 0.5s ease"}}>
      <div style={{fontSize:72}}>🧘</div>
      <div style={{color:"#44FF88",fontWeight:900,fontSize:22,marginTop:12}}>أحسنت! تنفسك أهدأ الآن!</div>
    </div>
  );

  return (
    <div style={{animation:"fadeIn 0.4s ease",textAlign:"center"}}>
      <p style={{color:"#aac4f0",fontSize:13,marginBottom:20}}>
        عند الغضب، استخدم سلاح التنفس المربع. {totalCycles} دورات.
      </p>

      {/* Square visualization */}
      <div style={{display:"flex",justifyContent:"center",marginBottom:24}}>
        <div style={{position:"relative",width:160,height:160}}>
          {/* Square border */}
          <svg style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
            {["#4F9EFF","#C084FC","#44FF88","#FFD700"].map((c,i)=>{
              const x1=[0,140,140,0][i],y1=[0,0,140,140][i];
              const x2=[140,140,0,0][i],y2=[0,140,140,0][i];
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={i<=phase&&running?c:"rgba(255,255,255,0.15)"} strokeWidth={3}
                strokeLinecap="round" strokeDasharray={running&&i===phase?"6 4":"none"}/>;
            })}
          </svg>

          {/* Breathing circle */}
          <div style={{
            position:"absolute",
            left:`calc(50% + ${dp[0]*60}px)`,
            top:`calc(50% + ${dp[1]*60}px)`,
            transform:"translate(-50%,-50%)",
            width:running?40:32,height:running?40:32,
            borderRadius:"50%",
            background:`radial-gradient(circle,${cur.color},${cur.color}88)`,
            boxShadow:`0 0 20px ${cur.color}99`,
            transition:"all 0.1s linear",
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:16
          }}>
            {cur.icon}
          </div>

          {/* Center text */}
          <div style={{
            position:"absolute",inset:0,display:"flex",
            flexDirection:"column",alignItems:"center",justifyContent:"center"
          }}>
            {running&&<>
              <div style={{color:cur.color,fontWeight:900,fontSize:15}}>{cur.label}</div>
              <div style={{color:"#667",fontSize:12}}>4 ثوانٍ</div>
            </>}
            {!running&&<div style={{color:"#667",fontSize:13}}>ابدأ...</div>}
          </div>

          {/* Phase progress arc */}
          {running&&(
            <div style={{
              position:"absolute",top:8,left:8,right:8,bottom:8,
              borderRadius:8,
              background:`conic-gradient(${cur.color}44 ${progress*3.6}deg, transparent 0deg)`,
              transition:"background 0.1s"
            }}/>
          )}
        </div>
      </div>

      {running&&<p style={{color:cur.color,fontWeight:700,fontSize:16,animation:"pulse 1s infinite"}}>{cur.instruction}</p>}

      <div style={{marginTop:16}}>
        {!running&&!done&&(
          <Btn onClick={()=>{setRunning(true);setPhase(0);}} color="#C084FC">
            ابدأ التنفس 🧘
          </Btn>
        )}
        {running&&(
          <div>
            <div style={{color:"#aac4f0",fontSize:13}}>الدورة {cycles+1} من {totalCycles}</div>
            <div style={{marginTop:8,display:"flex",gap:8,justifyContent:"center"}}>
              {Array.from({length:totalCycles},(_,i)=>(
                <div key={i} style={{width:32,height:8,borderRadius:4,
                  background:i<cycles?"#44FF88":i===cycles?cur.color:"rgba(255,255,255,0.15)",
                  transition:"all 0.4s"}}/>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MODULE 4 LEVEL 1: SUGAR SCALE ───────────────────────────────────────────
const DRINKS = [
  {name:"صودا",emoji:"🥤",sugar:10,color:"#FF4444"},
  {name:"عصير برتقال",emoji:"🍊",sugar:6,color:"#FF8800"},
  {name:"ماء",emoji:"💧",sugar:0,color:"#4F9EFF"},
  {name:"شاي محلى",emoji:"🍵",sugar:8,color:"#8B4513"},
  {name:"حليب",emoji:"🥛",sugar:3,color:"#eee"},
];

function SugarGame({onComplete}) {
  const [selected,setSelected]=useState(null);
  const [shown,setShown]=useState(false);
  const [done,setDone]=useState(false);

  const pick=(d)=>{ setSelected(d); setTimeout(()=>setShown(true),300); };

  const next=()=>{
    if(done) return;
    setShown(false);setSelected(null);
    setDone(true);setTimeout(()=>onComplete(100),500);
  };

  const spoons = selected ? Array.from({length:selected.sugar}) : [];

  return (
    <div style={{animation:"fadeIn 0.4s ease"}}>
      <p style={{color:"#aac4f0",textAlign:"center",fontSize:13,marginBottom:16}}>
        اختر مشروباً لترى كم ملعقة سكر يحتوي عليها! 😱
      </p>

      {/* Drink selector */}
      <div style={{display:"flex",gap:10,overflowX:"auto",paddingBottom:8,marginBottom:16}}>
        {DRINKS.map(d=>(
          <button key={d.name} onClick={()=>pick(d)} style={{
            flex:"0 0 auto",background:selected?.name===d.name?`${d.color}22`:"rgba(255,255,255,0.06)",
            border:`2px solid ${selected?.name===d.name?d.color:"rgba(255,255,255,0.12)"}`,
            borderRadius:14,padding:"10px 14px",cursor:"pointer",
            display:"flex",flexDirection:"column",alignItems:"center",gap:4,
            transition:"all 0.2s"
          }}>
            <span style={{fontSize:28}}>{d.emoji}</span>
            <span style={{color:"#e0eaff",fontSize:12}}>{d.name}</span>
          </button>
        ))}
      </div>

      {/* Scale */}
      {selected&&(
        <Card style={{animation:"pop 0.3s ease"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
            {/* Drink side */}
            <div style={{textAlign:"center",padding:12,background:"rgba(255,255,255,0.05)",borderRadius:12}}>
              <div style={{fontSize:56,marginBottom:8}}>{selected.emoji}</div>
              <div style={{color:"#e0eaff",fontWeight:700}}>{selected.name}</div>
              <div style={{color:"#667",fontSize:12}}>مشروب واحد</div>
            </div>
            {/* Sugar side */}
            <div style={{textAlign:"center",padding:12,background:"rgba(255,165,0,0.08)",borderRadius:12,
              border:"1px solid rgba(255,165,0,0.2)"}}>
              {shown?(
                <>
                  <div style={{display:"flex",flexWrap:"wrap",gap:4,justifyContent:"center",marginBottom:8}}>
                    {spoons.length>0
                      ? spoons.map((_,i)=>(
                          <span key={i} style={{fontSize:18,animation:`bounceIn 0.3s ${i*0.05}s ease both`}}>🥄</span>
                        ))
                      : <span style={{fontSize:36}}>✅</span>
                    }
                  </div>
                  <div style={{
                    color:selected.sugar>5?"#FF4444":selected.sugar>0?"#FFD700":"#44FF88",
                    fontWeight:900,fontSize:20
                  }}>
                    {selected.sugar > 0 ? `${selected.sugar} ملاعق سكر!` : "بدون سكر! 🎉"}
                  </div>
                  {selected.sugar>=8&&<div style={{color:"#FF6868",fontSize:11,marginTop:4}}>هذا كثير جداً! 😱</div>}
                </>
              ):(
                <div style={{color:"#667",fontSize:28,padding:16}}>🤔</div>
              )}
            </div>
          </div>

          {shown&&(
            <div style={{marginTop:16,textAlign:"center"}}>
              <div style={{
                height:16,borderRadius:50,overflow:"hidden",
                background:"rgba(255,255,255,0.08)",marginBottom:12
              }}>
                <div style={{
                  height:"100%",borderRadius:50,
                  background:`linear-gradient(90deg,#44FF88,${selected.sugar>5?"#FF4444":"#FFD700"})`,
                  width:`${Math.min((selected.sugar/10)*100,100)}%`,
                  transition:"width 0.8s ease"
                }}/>
              </div>
              <Btn onClick={next} color="#FF6B6B">جرّب مشروباً آخر أو تابع! 🎯</Btn>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}

// ─── MODULE 4 LEVEL 2: RAINBOW PLATE ─────────────────────────────────────────
const VEGGIES = [
  {emoji:"🍅",name:"طماطم",color:"red",benefit:"القلب ❤️",colorLabel:"أحمر"},
  {emoji:"🥕",name:"جزر",color:"orange",benefit:"العيون 👁️",colorLabel:"برتقالي"},
  {emoji:"🥦",name:"بروكلي",color:"green",benefit:"العظام 🦴",colorLabel:"أخضر"},
  {emoji:"🫐",name:"توت",color:"purple",benefit:"الدماغ 🧠",colorLabel:"بنفسجي"},
  {emoji:"🍋",name:"ليمون",color:"yellow",benefit:"المناعة 💪",colorLabel:"أصفر"},
];
const COLORS_LIST=["red","orange","green","purple","yellow","blue"];
const COLOR_MAP={red:"#FF4444",orange:"#FF8800",green:"#44CC44",purple:"#9B44FF",yellow:"#FFD700",blue:"#4488FF"};

function RainbowGame({onComplete}) {
  const [answers,setAnswers]=useState({});
  const [checked,setChecked]=useState(false);
  const [score,setScore]=useState(0);

  const pick=(veggieEmoji,color)=>{ if(!checked)setAnswers(p=>({...p,[veggieEmoji]:color})); };

  const check=()=>{
    let s=0;
    VEGGIES.forEach(v=>{if(answers[v.emoji]===v.color)s++;});
    setScore(s);setChecked(true);
    if(s>=3) setTimeout(()=>onComplete(s*20),1500);
  };

  return (
    <div style={{animation:"fadeIn 0.4s ease"}}>
      <p style={{color:"#aac4f0",textAlign:"center",fontSize:13,marginBottom:16}}>
        اختر اللون الصحيح لكل خضروات لتكشف فائدتها! 🌈
      </p>

      <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:16}}>
        {VEGGIES.map(v=>{
          const picked=answers[v.emoji];
          const correct=checked&&picked===v.color;
          const wrong=checked&&picked&&picked!==v.color;
          return (
            <Card key={v.emoji} style={{
              border:`2px solid ${correct?"#44FF88":wrong?"#FF4444":"rgba(255,255,255,0.1)"}`,
              transition:"all 0.3s"
            }}>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <span style={{fontSize:32}}>{v.emoji}</span>
                <div style={{flex:1}}>
                  <div style={{color:"#e0eaff",fontWeight:700,fontSize:14}}>{v.name}</div>
                  {checked&&<div style={{color:correct?"#44FF88":"#FF6868",fontSize:12,marginTop:2}}>
                    {correct?`✅ صحيح! يحمي ${v.benefit}`:`❌ اللون ${v.colorLabel} للـ${v.benefit}`}
                  </div>}
                </div>
                <div style={{display:"flex",gap:5,flexWrap:"wrap",justifyContent:"flex-end",maxWidth:120}}>
                  {COLORS_LIST.map(c=>(
                    <button key={c} onClick={()=>pick(v.emoji,c)} style={{
                      width:22,height:22,borderRadius:"50%",
                      background:COLOR_MAP[c],border:`2px solid ${picked===c?"white":"transparent"}`,
                      cursor:"pointer",transition:"all 0.2s",
                      transform:picked===c?"scale(1.2)":"scale(1)",
                      filter:checked&&correct&&c===v.color?"drop-shadow(0 0 4px white)":"none"
                    }}/>
                  ))}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {!checked?(
        <div style={{textAlign:"center"}}>
          <Btn onClick={check} disabled={Object.keys(answers).length<VEGGIES.length} color="#5BC84A">
            تحقق من إجاباتي! 🌈
          </Btn>
          {Object.keys(answers).length<VEGGIES.length&&
            <p style={{color:"#667",fontSize:12,marginTop:6}}>اختر لوناً لكل خضروات</p>}
        </div>
      ):(
        <Card style={{textAlign:"center",background:"rgba(68,255,136,0.08)",border:"1px solid rgba(68,255,136,0.3)"}}>
          <div style={{fontSize:48}}>{score>=4?"🌈":"🥗"}</div>
          <div style={{color:"#44FF88",fontWeight:900,fontSize:20,marginTop:8}}>
            {score} / {VEGGIES.length} صحيحة!
          </div>
          {score>=3&&<div style={{color:"#5BC84A",fontSize:13,marginTop:4}}>طبقك ملون وصحي! 🎉</div>}
        </Card>
      )}
    </div>
  );
}

// ─── GAME ROUTER ──────────────────────────────────────────────────────────────
function GameView({moduleId,levelId,onComplete}) {
  if(moduleId==="digital_safety"&&levelId==="password") return <PasswordGame onComplete={onComplete}/>;
  if(moduleId==="digital_safety"&&levelId==="phishing") return <PhishingGame onComplete={onComplete}/>;
  if(moduleId==="environment"&&levelId==="recycling") return <RecyclingGame onComplete={onComplete}/>;
  if(moduleId==="environment"&&levelId==="water") return <WaterGame onComplete={onComplete}/>;
  if(moduleId==="emotions"&&levelId==="radar") return <EmotionRadar onComplete={onComplete}/>;
  if(moduleId==="emotions"&&levelId==="breathing") return <BreathingGame onComplete={onComplete}/>;
  if(moduleId==="food"&&levelId==="sugar") return <SugarGame onComplete={onComplete}/>;
  if(moduleId==="food"&&levelId==="rainbow") return <RainbowGame onComplete={onComplete}/>;
  return <div style={{color:"#667",textAlign:"center",padding:40}}>اللعبة قادمة قريباً! 🚧</div>;
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen,setScreen]=useState("home"); // home | module | game
  const [activeModule,setActiveModule]=useState(null);
  const [activeLevel,setActiveLevel]=useState(null);
  const [progress,setProgress]=useState({}); // {moduleId_levelId: score}
  const [totalStars,setTotalStars]=useState(0);
  const [showSuccess,setShowSuccess]=useState(null);

  const openModule=(m)=>{setActiveModule(m);setScreen("module");};
  const openLevel=(m,l)=>{setActiveModule(m);setActiveLevel(l);setScreen("game");};

  const handleComplete=(score)=>{
    const key=`${activeModule.id}_${activeLevel.id}`;
    const stars=score>=80?3:score>=50?2:1;
    setProgress(p=>({...p,[key]:stars}));
    setTotalStars(s=>s+stars);
    setShowSuccess({stars,score,level:activeLevel});
    setTimeout(()=>{setShowSuccess(null);setScreen("module");},2500);
  };

  const getStars=(mId,lId)=>progress[`${mId}_${lId}`]||0;
  const moduleProgress=(m)=>{
    const done=m.levels.filter(l=>getStars(m.id,l.id)>0).length;
    return Math.round((done/m.levels.length)*100);
  };

  return (
    <>
      <style>{FONTS+CSS}</style>
      <div style={{
        minHeight:"100vh",maxWidth:480,margin:"0 auto",
        background:"linear-gradient(180deg,#060a2e 0%,#0c1660 100%)",
        fontFamily:"'Cairo',sans-serif",direction:"rtl",position:"relative",
        overflow:"hidden",
      }}>

        {/* Stars background */}
        {Array.from({length:15},(_,i)=>(
          <div key={i} style={{
            position:"fixed",
            left:`${(i*17+7)%95}%`,top:`${(i*23+5)%90}%`,
            width:(i%3)+2,height:(i%3)+2,borderRadius:"50%",
            background:"#fff",opacity:0.3+(i%4)*0.15,
            animation:`float ${3+i%3}s ease-in-out infinite`,
            animationDelay:`${i*0.3}s`,pointerEvents:"none",zIndex:0
          }}/>
        ))}

        {/* ─ HEADER ─ */}
        <header style={{
          display:"flex",alignItems:"center",justifyContent:"space-between",
          padding:"14px 20px",
          background:"rgba(255,255,255,0.04)",
          borderBottom:"1px solid rgba(255,255,255,0.07)",
          position:"relative",zIndex:10,
        }}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            {screen!=="home"&&(
              <button onClick={()=>setScreen(screen==="game"?"module":"home")} style={{
                background:"rgba(255,255,255,0.08)",border:"none",borderRadius:10,
                width:36,height:36,cursor:"pointer",color:"#fff",fontSize:18,
                display:"flex",alignItems:"center",justifyContent:"center"
              }}>←</button>
            )}
            <div>
              <div style={{color:"#fff",fontWeight:900,fontSize:18,lineHeight:1}}>
                {screen==="home"?"مستكشف المستقبل":screen==="module"?activeModule?.title:activeLevel?.task}
              </div>
              {screen==="home"&&<div style={{color:"#7ba3ff",fontSize:11}}>Future Explorer</div>}
            </div>
          </div>
          <div style={{
            display:"flex",alignItems:"center",gap:6,
            background:"rgba(255,180,0,0.15)",borderRadius:50,padding:"6px 14px",
            border:"1px solid rgba(255,180,0,0.3)",
          }}>
            <span style={{color:"#FFD166",fontSize:16}}>⭐</span>
            <span style={{color:"#FFD166",fontWeight:800,fontSize:15}}>{totalStars}</span>
          </div>
        </header>

        {/* ─ HOME SCREEN ─ */}
        {screen==="home"&&(
          <div style={{padding:"16px 16px 32px",position:"relative",zIndex:5}}>
            {/* Hero */}
            <div style={{
              borderRadius:24,padding:20,marginBottom:20,textAlign:"center",
              background:"linear-gradient(135deg,rgba(79,158,255,0.15),rgba(91,200,74,0.1))",
              border:"1px solid rgba(255,255,255,0.1)"
            }}>
              <div style={{fontSize:64,animation:"float 3s ease infinite"}}>🧑‍🚀</div>
              <h1 style={{color:"#FFD166",fontSize:22,fontWeight:900,margin:"8px 0 6px"}}>
                مرحباً يا بطلنا! 👋
              </h1>
              <p style={{color:"#aac4f0",fontSize:13,lineHeight:1.8}}>
                اختر مغامرتك واكسب النجوم. كل جزيرة تحمل تحديات ممتعة!
              </p>
            </div>

            {/* Module grid */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              {modules.map((m,i)=>{
                const pct=moduleProgress(m);
                return (
                  <button key={m.id} onClick={()=>openModule(m)} style={{
                    background:m.bg,borderRadius:20,padding:20,cursor:"pointer",
                    border:`2px solid ${m.color}44`,textAlign:"center",
                    boxShadow:`0 8px 32px ${m.color}22`,
                    transition:"all 0.25s cubic-bezier(.34,1.56,.64,1)",
                    animation:`bounceIn 0.5s ${i*0.08}s ease both`
                  }}
                    onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.04) translateY(-4px)";e.currentTarget.style.boxShadow=`0 16px 40px ${m.color}44`}}
                    onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow=`0 8px 32px ${m.color}22`}}
                  >
                    <div style={{fontSize:42,marginBottom:8}}>{m.emoji}</div>
                    <div style={{color:"#fff",fontWeight:800,fontSize:14,marginBottom:10}}>{m.title}</div>
                    {/* Progress */}
                    <div style={{height:6,borderRadius:50,background:"rgba(0,0,0,0.3)",overflow:"hidden"}}>
                      <div style={{height:"100%",borderRadius:50,
                        background:m.color,width:`${pct}%`,transition:"width 0.6s ease"}}/>
                    </div>
                    <div style={{color:`${m.color}cc`,fontSize:11,marginTop:4}}>{pct}% مكتمل</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ─ MODULE SCREEN ─ */}
        {screen==="module"&&activeModule&&(
          <div style={{padding:"16px 16px 32px",position:"relative",zIndex:5}}>
            <div style={{
              borderRadius:20,padding:20,marginBottom:20,
              background:activeModule.bg,
              border:`1px solid ${activeModule.color}33`,textAlign:"center"
            }}>
              <div style={{fontSize:56,animation:"float 3s ease infinite"}}>{activeModule.emoji}</div>
              <h2 style={{color:"#fff",fontWeight:900,fontSize:20,margin:"8px 0 4px"}}>{activeModule.title}</h2>
              <div style={{
                background:`${activeModule.color}22`,borderRadius:50,
                padding:"4px 14px",display:"inline-block",
                color:activeModule.color,fontSize:13,fontWeight:700
              }}>
                {activeModule.levels.filter(l=>getStars(activeModule.id,l.id)>0).length} / {activeModule.levels.length} مستويات مكتملة
              </div>
            </div>

            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {activeModule.levels.map((level,i)=>{
                const stars=getStars(activeModule.id,level.id);
                const locked=i>0&&getStars(activeModule.id,activeModule.levels[i-1].id)===0;
                return (
                  <button key={level.id} onClick={()=>!locked&&openLevel(activeModule,level)}
                    style={{
                      background:locked?"rgba(255,255,255,0.04)":"rgba(255,255,255,0.07)",
                      border:`2px solid ${stars>0?activeModule.color:locked?"rgba(255,255,255,0.05)":"rgba(255,255,255,0.15)"}`,
                      borderRadius:18,padding:"16px 20px",cursor:locked?"not-allowed":"pointer",
                      display:"flex",alignItems:"center",gap:14,
                      transition:"all 0.2s",opacity:locked?0.5:1,
                      textAlign:"right",
                    }}
                    onMouseEnter={e=>{if(!locked)e.currentTarget.style.transform="translateX(-4px)"}}
                    onMouseLeave={e=>{e.currentTarget.style.transform="translateX(0)"}}
                  >
                    <div style={{
                      width:52,height:52,borderRadius:"50%",flexShrink:0,
                      background:locked?"rgba(255,255,255,0.06)":`${activeModule.color}22`,
                      border:`2px solid ${locked?"rgba(255,255,255,0.08)":activeModule.color}44`,
                      display:"flex",alignItems:"center",justifyContent:"center",fontSize:26
                    }}>
                      {locked?"🔒":stars>0?"✅":level.emoji}
                    </div>
                    <div style={{flex:1}}>
                      <div style={{color:locked?"#445":"#e0eaff",fontWeight:800,fontSize:15,marginBottom:4}}>
                        المستوى {i+1}: {level.task}
                      </div>
                      <Stars n={stars}/>
                    </div>
                    {!locked&&<span style={{color:activeModule.color,fontSize:20}}>▶</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ─ GAME SCREEN ─ */}
        {screen==="game"&&activeModule&&activeLevel&&(
          <div style={{padding:"16px 16px 32px",position:"relative",zIndex:5}}>
            <div style={{
              borderRadius:20,padding:16,marginBottom:16,
              background:activeModule.bg,
              border:`1px solid ${activeModule.color}33`,
              display:"flex",alignItems:"center",gap:12
            }}>
              <span style={{fontSize:32}}>{activeLevel.emoji}</span>
              <div>
                <div style={{color:"#aac4f0",fontSize:11}}>{activeModule.title}</div>
                <div style={{color:"#fff",fontWeight:800,fontSize:15}}>{activeLevel.task}</div>
              </div>
            </div>

            <GameView
              moduleId={activeModule.id}
              levelId={activeLevel.id}
              onComplete={handleComplete}
            />
          </div>
        )}

        {/* ─ SUCCESS OVERLAY ─ */}
        {showSuccess&&(
          <div style={{
            position:"fixed",inset:0,background:"rgba(0,0,20,0.85)",
            display:"flex",alignItems:"center",justifyContent:"center",
            zIndex:100,backdropFilter:"blur(10px)",animation:"fadeIn 0.2s ease"
          }}>
            <div style={{
              background:"linear-gradient(160deg,#0f1235,#1a3a6e)",
              borderRadius:28,padding:40,textAlign:"center",width:"85%",maxWidth:320,
              border:"2px solid rgba(255,215,0,0.4)",
              boxShadow:"0 0 60px rgba(255,215,0,0.2)",
              animation:"bounceIn 0.4s cubic-bezier(.34,1.56,.64,1)"
            }}>
              <div style={{fontSize:80,animation:"float 1s ease infinite"}}>🏆</div>
              <h2 style={{color:"#FFD166",fontSize:24,fontWeight:900,margin:"12px 0 8px"}}>
                أحسنت البطل!
              </h2>
              <div style={{display:"flex",justifyContent:"center",gap:4,fontSize:28,marginBottom:16}}>
                {Array.from({length:showSuccess.stars},(_,i)=>(
                  <span key={i} style={{animation:`bounceIn 0.3s ${i*0.15}s ease both`}}>⭐</span>
                ))}
              </div>
              <div style={{color:"#aac4f0",fontSize:14}}>النقاط: {showSuccess.score}</div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
