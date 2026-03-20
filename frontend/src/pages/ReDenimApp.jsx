// ReDenim Stage 2 — React E-commerce + Impact Analytics Dashboard
// Antigravity Stitch Theme | React + Context + useReducer
// Single-file component — paste into v0, Bolt, or any React environment

import { useState, useReducer, useContext, createContext, useEffect, useRef } from "react";

// ─────────────────────────────────────────────
// 1. DESIGN TOKENS
// ─────────────────────────────────────────────
const T = {
  denim: "#2a4a7f", denimMid: "#3d6899", denimLight: "#7aa3cc", denimPale: "#c5d9ee",
  white: "#f7f5f0", earth: "#c4a882", earthDark: "#8b6f47", stitch: "#f0e6d3",
  ink: "#1a1a2e", moss: "#4a7c59", rust: "#c0582a", thread: "#e8d5b7",
};

// ─────────────────────────────────────────────
// 2. DATA
// ─────────────────────────────────────────────
const PRODUCTS = [
  { id:1, name:"Heritage Noise Curtains", cat:"curtain", price:2499, icon:"🪟", badge:"Bestseller", desc:"Dense denim — cuts ambient noise up to 30%. Per pair.", bg:"linear-gradient(135deg,#c5d9ee,#7aa3cc)", rating:4.8, sold:340 },
  { id:2, name:"Patchwork Curtain Set",   cat:"curtain", price:1999, icon:"🎨", badge:"New",        desc:"Colourful patchwork of varied denim shades.",          bg:"linear-gradient(135deg,#a8c4e0,#5a8ab5)", rating:4.6, sold:128 },
  { id:3, name:"Market Tote Bag",         cat:"bag",     price:799,  icon:"👜", badge:"Eco-Pick",   desc:"Sturdy roomy tote from one pair of heavy-duty jeans.", bg:"linear-gradient(135deg,#d4c4a8,#b8a080)", rating:4.9, sold:612 },
  { id:4, name:"Mini Crossbody Bag",      cat:"bag",     price:1199, icon:"👝", badge:null,         desc:"Chic crossbody from denim offcuts. Adjustable strap.", bg:"linear-gradient(135deg,#c4b090,#9a7a55)", rating:4.7, sold:289 },
  { id:5, name:"Zipper Pouch Set (3)",    cat:"pouch",   price:549,  icon:"💼", badge:"Bundle",     desc:"Three sizes — perfect for travel, stationery & more.", bg:"linear-gradient(135deg,#c8d8c8,#7aa38a)", rating:4.5, sold:450 },
  { id:6, name:"Coin Wallet Pouch",       cat:"pouch",   price:299,  icon:"🪙", badge:null,         desc:"Compact denim wallet with antique brass button snap.",bg:"linear-gradient(135deg,#b8ccb8,#5a8a6a)", rating:4.4, sold:198 },
  { id:7, name:"Reworked Skinny Jeans",   cat:"jeans",   price:1699, icon:"👖", badge:"Artisan",    desc:"Your favourite silhouette, re-cut with artisan details.",bg:"linear-gradient(135deg,#a8c4e0,#2a4a7f)", rating:4.7, sold:167 },
  { id:8, name:"Patched Wide-Leg Jeans",  cat:"jeans",   price:2199, icon:"🌀", badge:"One-of-a-kind",desc:"Bold patchwork wide-legs — every pair unique.",        bg:"linear-gradient(135deg,#8ab0d0,#1a3560)", rating:4.9, sold:94  },
];

const IMPACT_DATA = {
  monthly: [
    { month:"Oct", jeans:820, revenue:198400, co2:3.2, donors:42 },
    { month:"Nov", jeans:940, revenue:224600, co2:3.7, donors:51 },
    { month:"Dec", jeans:1100,revenue:268900, co2:4.3, donors:68 },
    { month:"Jan", jeans:980, revenue:241200, co2:3.8, donors:55 },
    { month:"Feb", jeans:1240,revenue:312800, co2:4.9, donors:74 },
    { month:"Mar", jeans:1480,revenue:389400, co2:5.8, donors:89 },
  ],
  categories: [
    { cat:"Curtains", pct:32, color:T.denim },
    { cat:"Bags",     pct:28, color:T.earth },
    { cat:"Pouches",  pct:22, color:T.moss },
    { cat:"Jeans",    pct:18, color:T.rust },
  ],
  topCities: [
    { city:"Mumbai",   jeans:3240, pct:26 },
    { city:"Pune",     jeans:2180, pct:18 },
    { city:"Bangalore",jeans:1960, pct:16 },
    { city:"Delhi",    jeans:1480, pct:12 },
    { city:"Chennai",  jeans:980,  pct:8  },
    { city:"Others",   jeans:2560, pct:20 },
  ],
};

// ─────────────────────────────────────────────
// 3. STATE MANAGEMENT
// ─────────────────────────────────────────────
const StoreCtx = createContext(null);

const initState = {
  cart: [],
  orders: [],
  page: "home",        // home | shop | checkout | orders | dashboard
  filter: "all",
  checkoutStep: 1,     // 1=address 2=payment 3=confirm
  toast: null,
  checkoutData: { name:"", email:"", phone:"", address:"", city:"", pin:"", method:"upi" },
};

function reducer(s, a) {
  switch(a.type) {
    case "NAV":          return { ...s, page: a.page, checkoutStep: 1 };
    case "FILTER":       return { ...s, filter: a.filter };
    case "ADD_CART": {
      const ex = s.cart.find(i => i.id === a.product.id);
      return { ...s, cart: ex
        ? s.cart.map(i => i.id === a.product.id ? { ...i, qty: i.qty+1 } : i)
        : [...s.cart, { ...a.product, qty:1 }]
      };
    }
    case "REMOVE_CART":  return { ...s, cart: s.cart.filter(i => i.id !== a.id) };
    case "UPDATE_QTY":   return { ...s, cart: s.cart.map(i => i.id===a.id ? {...i,qty:Math.max(1,a.qty)} : i) };
    case "CHECKOUT_STEP":return { ...s, checkoutStep: a.step };
    case "CHECKOUT_DATA":return { ...s, checkoutData: { ...s.checkoutData, ...a.data } };
    case "PLACE_ORDER": {
      const order = {
        id: "RD" + Date.now().toString().slice(-6),
        items: [...s.cart],
        total: s.cart.reduce((sum,i) => sum + i.price*i.qty, 0),
        date: new Date().toLocaleDateString("en-IN"),
        status: "confirmed",
        address: s.checkoutData,
      };
      return { ...s, orders: [order, ...s.orders], cart: [], page:"orders", checkoutStep:1 };
    }
    case "TOAST":        return { ...s, toast: a.msg };
    case "CLEAR_TOAST":  return { ...s, toast: null };
    default: return s;
  }
}

// ─────────────────────────────────────────────
// 4. HELPERS
// ─────────────────────────────────────────────
const fmt = n => "₹" + n.toLocaleString("en-IN");
const Stars = ({ r }) => "★".repeat(Math.floor(r)) + "☆".repeat(5-Math.floor(r));

// ─────────────────────────────────────────────
// 5. GLOBAL STYLES (injected once)
// ─────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&family=Playfair+Display:ital@1&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'DM Sans',sans-serif;background:${T.white};color:${T.ink};overflow-x:hidden}
  @keyframes float{0%,100%{transform:translateY(0) rotate(0deg)}33%{transform:translateY(-16px) rotate(1.5deg)}66%{transform:translateY(-7px) rotate(-1deg)}}
  @keyframes floatSlow{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-24px) rotate(2deg)}}
  @keyframes floatFast{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-10px) scale(1.04)}}
  @keyframes fadeUp{from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:translateY(0)}}
  @keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
  @keyframes bgShift{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
  @keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(42,74,127,.35)}50%{box-shadow:0 0 0 14px rgba(42,74,127,0)}}
  @keyframes slideRight{from{right:-460px}to{right:0}}
  @keyframes toastIn{from{transform:translateX(-50%) translateY(80px);opacity:0}to{transform:translateX(-50%) translateY(0);opacity:1}}
  @keyframes barGrow{from{width:0}to{width:var(--w)}}
  @keyframes chartLine{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
  @keyframes stitchDraw{from{stroke-dashoffset:600}to{stroke-dashoffset:0}}
  @keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
  @keyframes countPop{from{transform:scale(0.5);opacity:0}to{transform:scale(1);opacity:1}}
`;

function GlobalStyles() {
  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = CSS;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);
  return null;
}

// ─────────────────────────────────────────────
// 6. COMPONENTS
// ─────────────────────────────────────────────

// ── NAVBAR ──────────────────────────────────
function Navbar() {
  const { state, dispatch } = useContext(StoreCtx);
  const [scrolled, setScrolled] = useState(false);
  const cartCount = state.cart.reduce((s,i) => s+i.qty, 0);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const nav = p => dispatch({ type:"NAV", page:p });

  const links = ["shop","orders","dashboard"];

  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:999,
      display:"flex", alignItems:"center", justifyContent:"space-between",
      padding: scrolled ? "10px 40px" : "16px 40px",
      background: scrolled ? "rgba(247,245,240,.97)" : "rgba(247,245,240,.92)",
      backdropFilter:"blur(12px)",
      borderBottom:`1px solid ${T.denimPale}`,
      transition:"all .3s",
      boxShadow: scrolled ? "0 2px 20px rgba(42,74,127,.1)" : "none",
    }}>
      <button onClick={() => nav("home")} style={{
        fontFamily:"'Bebas Neue',sans-serif", fontSize:"1.9rem",
        letterSpacing:4, color:T.denim, background:"none", border:"none",
        cursor:"pointer", position:"relative",
      }}>
        Re<span style={{color:T.earthDark}}>Denim</span>
        <span style={{position:"absolute",top:-4,right:-24,animation:"float 3s ease-in-out infinite",fontSize:"0.85rem"}}>✂</span>
      </button>

      <div style={{display:"flex", gap:28, alignItems:"center"}}>
        {links.map(l => (
          <button key={l} onClick={() => nav(l)} style={{
            background:"none", border:"none", cursor:"pointer",
            fontFamily:"'DM Sans',sans-serif", fontSize:"0.88rem", fontWeight:500,
            color: state.page === l ? T.denim : T.ink,
            textTransform:"capitalize", letterSpacing:"0.5px",
            borderBottom: state.page === l ? `2px solid ${T.denim}` : "2px solid transparent",
            paddingBottom:2, transition:"all .2s",
          }}>{l === "dashboard" ? "📊 Dashboard" : l.charAt(0).toUpperCase()+l.slice(1)}</button>
        ))}
        <button onClick={() => nav("checkout")} style={{
          background:T.denim, color:"white", border:"none",
          borderRadius:50, padding:"10px 22px", cursor:"pointer",
          fontFamily:"'DM Sans',sans-serif", fontSize:"0.85rem", fontWeight:500,
          display:"flex", alignItems:"center", gap:8,
          animation: cartCount > 0 ? "pulse 2s infinite" : "none",
          transition:"all .25s",
        }}>
          🛒 Cart
          <span style={{
            background:T.earth, color:"white", width:20, height:20,
            borderRadius:"50%", display:"flex", alignItems:"center",
            justifyContent:"center", fontSize:"0.68rem", fontWeight:700,
          }}>{cartCount}</span>
        </button>
      </div>
    </nav>
  );
}

// ── TOAST ────────────────────────────────────
function Toast() {
  const { state, dispatch } = useContext(StoreCtx);
  useEffect(() => {
    if (!state.toast) return;
    const t = setTimeout(() => dispatch({type:"CLEAR_TOAST"}), 2800);
    return () => clearTimeout(t);
  }, [state.toast]);
  if (!state.toast) return null;
  return (
    <div style={{
      position:"fixed", bottom:30, left:"50%",
      transform:"translateX(-50%)",
      background:T.ink, color:"white",
      padding:"13px 28px", borderRadius:50,
      fontSize:"0.88rem", zIndex:2000,
      animation:"toastIn .4s ease forwards",
      boxShadow:"0 8px 30px rgba(0,0,0,.3)",
      whiteSpace:"nowrap", display:"flex", alignItems:"center", gap:8,
    }}>{state.toast}</div>
  );
}

// ── IMPACT TICKER ────────────────────────────
function Ticker() {
  const items = ["12,400+ Jeans Recycled","3.2 Tonnes Saved","860 Artisans","Zero Landfill","Carbon Neutral Shipping","Antigravity Stitch ✂"];
  const doubled = [...items,...items];
  return (
    <div style={{background:T.denim,color:"white",padding:"11px 0",overflow:"hidden",whiteSpace:"nowrap"}}>
      <div style={{display:"inline-flex",gap:60,animation:"ticker 22s linear infinite"}}>
        {doubled.map((t,i) => (
          <span key={i} style={{display:"inline-flex",alignItems:"center",gap:10,fontSize:"0.83rem"}}>
            <span style={{width:6,height:6,borderRadius:"50%",background:T.earth,display:"inline-block"}}/>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── HERO ─────────────────────────────────────
function HeroSection() {
  const { dispatch } = useContext(StoreCtx);
  return (
    <div style={{
      minHeight:"100vh",
      background:"linear-gradient(135deg,#1a2f55 0%,#2a4a7f 40%,#3d6899 70%,#5a8ab5 100%)",
      backgroundSize:"300% 300%",
      animation:"bgShift 10s ease infinite",
      display:"flex", alignItems:"center",
      position:"relative", overflow:"hidden", paddingTop:80,
    }}>
      {/* Fabric texture */}
      <div style={{
        position:"absolute",inset:0,pointerEvents:"none",
        backgroundImage:`repeating-linear-gradient(45deg,transparent 0,transparent 20px,rgba(255,255,255,.018) 20px,rgba(255,255,255,.018) 21px),
          repeating-linear-gradient(-45deg,transparent 0,transparent 20px,rgba(255,255,255,.018) 20px,rgba(255,255,255,.018) 21px)`,
      }}/>
      {/* Floating swatches */}
      {[
        {w:120,h:180,top:"14%",right:"11%",anim:"floatSlow 6s ease-in-out infinite",br:12},
        {w:75,h:75,top:"62%",right:"22%",anim:"float 4s ease-in-out infinite 1s",br:"50%"},
        {w:55,h:85,top:"24%",left:"7%",anim:"floatFast 3.5s ease-in-out infinite .5s",br:8},
        {w:95,h:55,bottom:"18%",left:"14%",anim:"floatSlow 7s ease-in-out infinite 2s",br:10},
      ].map((s,i) => (
        <div key={i} style={{
          position:"absolute",width:s.w,height:s.h,top:s.top,bottom:s.bottom,
          left:s.left,right:s.right,
          background:"rgba(255,255,255,.08)",
          border:"1px dashed rgba(255,255,255,.2)",
          borderRadius:s.br,backdropFilter:"blur(3px)",
          animation:s.anim,
        }}/>
      ))}

      <div style={{
        maxWidth:1200,margin:"0 auto",padding:"0 40px",
        display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center",
        width:"100%",
      }}>
        <div style={{animation:"fadeUp .8s ease both"}}>
          <div style={{
            fontSize:"0.72rem",letterSpacing:4,fontWeight:500,
            color:T.earth,textTransform:"uppercase",
            marginBottom:14,display:"flex",alignItems:"center",gap:10,
          }}>
            <span style={{width:30,height:1,background:T.earth,display:"block"}}/>
            Sustainable Fashion Initiative
          </div>
          <h1 style={{
            fontFamily:"'Bebas Neue',sans-serif",
            fontSize:"clamp(4rem,8vw,7.5rem)",
            lineHeight:.92,color:"white",letterSpacing:2,marginBottom:20,
          }}>
            OLD JEANS.<br/>
            <em style={{fontFamily:"'Playfair Display',serif",fontStyle:"italic",color:T.earth,fontSize:".64em",letterSpacing:0}}>New Life.</em>
          </h1>
          <p style={{color:"rgba(255,255,255,.75)",fontSize:"1.05rem",lineHeight:1.7,maxWidth:420,marginBottom:36,fontWeight:300}}>
            We take your worn-out denim and transform it into beautiful, functional products — reducing waste one stitch at a time.
          </p>
          <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
            <button onClick={() => dispatch({type:"NAV",page:"shop"})} style={{
              background:T.earth,color:"white",padding:"15px 34px",
              border:"none",borderRadius:50,fontFamily:"'DM Sans',sans-serif",
              fontSize:"0.94rem",fontWeight:500,cursor:"pointer",
              transition:"all .3s",
            }}
            onMouseEnter={e=>e.target.style.transform="translateY(-3px)"}
            onMouseLeave={e=>e.target.style.transform=""}
            >Shop Now →</button>
            <button style={{
              background:"transparent",color:"white",
              padding:"15px 34px",border:"1.5px solid rgba(255,255,255,.4)",
              borderRadius:50,fontFamily:"'DM Sans',sans-serif",
              fontSize:"0.94rem",cursor:"pointer",transition:"all .3s",
            }}
            onMouseEnter={e=>{e.target.style.borderColor="white";e.target.style.background="rgba(255,255,255,.1)"}}
            onMouseLeave={e=>{e.target.style.borderColor="rgba(255,255,255,.4)";e.target.style.background="transparent"}}
            >♻ Donate Denim</button>
          </div>
        </div>

        {/* CSS Jean graphic */}
        <div style={{display:"flex",justifyContent:"center",alignItems:"center",position:"relative"}}>
          {/* Chips */}
          {[
            {t:"100% Upcycled",icon:"♻️",style:{top:"8%",left:"-40px",animationDelay:"0.5s"}},
            {t:"Zero Waste",icon:"🌿",style:{bottom:"22%",right:"-50px",animationDelay:"1s"}},
            {t:"Fairly Made",icon:"🏷️",style:{bottom:"48%",left:"-60px",animationDelay:"2s"}},
          ].map((c,i) => (
            <div key={i} style={{
              position:"absolute",...c.style,
              background:"rgba(247,245,240,.95)",borderRadius:50,
              padding:"10px 18px",display:"flex",alignItems:"center",gap:8,
              fontSize:"0.76rem",fontWeight:500,color:T.ink,
              boxShadow:"0 8px 24px rgba(0,0,0,.2)",whiteSpace:"nowrap",
              animation:`float 4s ease-in-out infinite`,
            }}>
              <span style={{fontSize:"1.1rem"}}>{c.icon}</span>{c.t}
            </div>
          ))}
          {/* Jean shape */}
          <div style={{
            width:250,height:360,
            background:"linear-gradient(160deg,#3d6899,#1a3a6e)",
            borderRadius:"56px 56px 38px 38px",position:"relative",
            boxShadow:"0 40px 80px rgba(0,0,0,.4)",
            animation:"floatSlow 5s ease-in-out infinite",
          }}>
            <div style={{position:"absolute",top:38,left:28,width:68,height:58,border:"2px dashed rgba(255,255,255,.25)",borderRadius:8}}/>
            <div style={{position:"absolute",top:38,right:28,width:68,height:58,border:"2px dashed rgba(255,255,255,.25)",borderRadius:8}}/>
            <div style={{position:"absolute",bottom:58,left:"50%",transform:"translateX(-50%)",width:2,height:90,background:"rgba(255,255,255,.2)"}}/>
            <div style={{
              position:"absolute",top:-18,right:-14,
              background:T.earth,color:"white",width:48,height:66,
              borderRadius:4,display:"flex",flexDirection:"column",
              alignItems:"center",justifyContent:"center",
              fontSize:"0.48rem",fontWeight:700,letterSpacing:1,
              boxShadow:"4px 4px 12px rgba(0,0,0,.3)",
              animation:"float 3s ease-in-out infinite 1s",
            }}>RE<br/>DENIM<br/>♻</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── IMPACT STATS BAR ─────────────────────────
function ImpactBar() {
  const stats = [
    {icon:"👖",num:"12,400+",label:"Jeans Upcycled"},
    {icon:"🌊",num:"3,200 kg",label:"Waste Diverted"},
    {icon:"🤝",num:"860+",label:"Artisans"},
    {icon:"🌿",num:"42 tons",label:"CO₂ Saved"},
  ];
  return (
    <div style={{background:T.stitch,padding:"48px 40px"}}>
      <div style={{maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:24}}>
        {stats.map((s,i) => (
          <div key={i} style={{
            background:"white",borderRadius:20,padding:"32px 24px",
            textAlign:"center",borderBottom:`4px solid ${T.denimPale}`,
            transition:"transform .3s",cursor:"default",
            animation:`countPop .6s ease ${i*0.15}s both`,
          }}
          onMouseEnter={e=>e.currentTarget.style.transform="translateY(-8px)"}
          onMouseLeave={e=>e.currentTarget.style.transform=""}>
            <div style={{fontSize:"1.8rem",marginBottom:10,animation:`floatFast ${3.5+i*0.5}s ease-in-out infinite`}}>{s.icon}</div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"3rem",color:T.denim,lineHeight:1}}>{s.num}</div>
            <div style={{fontSize:"0.82rem",color:"#999",marginTop:7,letterSpacing:"0.5px"}}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── SHOP PAGE ────────────────────────────────
function ShopPage() {
  const { state, dispatch } = useContext(StoreCtx);
  const cats = ["all","curtain","bag","pouch","jeans"];
  const visible = state.filter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.cat === state.filter);

  return (
    <div style={{maxWidth:1200,margin:"0 auto",padding:"100px 40px 60px"}}>
      <div style={{fontSize:"0.72rem",letterSpacing:5,fontWeight:500,color:T.earthDark,textTransform:"uppercase",marginBottom:10}}>Our Collection</div>
      <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(2.5rem,5vw,4rem)",letterSpacing:1,marginBottom:8}}>
        Crafted From <span style={{color:T.denim}}>Your Old Denim</span>
      </h2>
      <p style={{color:"#666",fontWeight:300,marginBottom:36,fontSize:"1rem"}}>
        Every product is one-of-a-kind, made by skilled artisans.
      </p>

      {/* Filters */}
      <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:44}}>
        {cats.map(c => (
          <button key={c} onClick={() => dispatch({type:"FILTER",filter:c})} style={{
            padding:"9px 22px",borderRadius:50,
            border:`1.5px solid ${state.filter===c ? T.denim : T.denimPale}`,
            background: state.filter===c ? T.denim : "transparent",
            color: state.filter===c ? "white" : "#777",
            fontFamily:"'DM Sans',sans-serif",fontSize:"0.84rem",fontWeight:500,
            cursor:"pointer",transition:"all .22s",textTransform:"capitalize",
          }}>{c === "all" ? "All Products" : c === "curtain" ? "🪟 Curtains" : c === "bag" ? "👜 Bags" : c === "pouch" ? "👝 Pouches" : "👖 Jeans"}</button>
        ))}
      </div>

      {/* Grid */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:26}}>
        {visible.map(p => <ProductCard key={p.id} product={p}/>)}
      </div>
    </div>
  );
}

function ProductCard({ product:p }) {
  const { dispatch } = useContext(StoreCtx);
  const [hovered, setHovered] = useState(false);
  const add = () => {
    dispatch({type:"ADD_CART",product:p});
    dispatch({type:"TOAST",msg:`✅ ${p.name} added to cart!`});
  };
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius:20,overflow:"hidden",background:T.stitch,
        transform: hovered ? "translateY(-10px) rotate(-0.5deg)" : "none",
        boxShadow: hovered ? "0 24px 50px rgba(42,74,127,.15)" : "0 2px 12px rgba(0,0,0,.05)",
        transition:"all .32s",cursor:"pointer",
      }}>
      {/* Image area */}
      <div style={{
        width:"100%",height:250,background:p.bg,
        display:"flex",alignItems:"center",justifyContent:"center",
        fontSize:"4.5rem",position:"relative",
      }}>
        {p.badge && (
          <div style={{
            position:"absolute",top:14,left:14,
            background:T.moss,color:"white",
            fontSize:"0.62rem",fontWeight:600,letterSpacing:1,
            padding:"5px 12px",borderRadius:50,textTransform:"uppercase",
          }}>{p.badge}</div>
        )}
        {p.icon}
      </div>
      {/* Info */}
      <div style={{padding:22}}>
        <div style={{fontWeight:500,fontSize:"1.02rem",marginBottom:4}}>{p.name}</div>
        <div style={{fontSize:"0.8rem",color:"#888",lineHeight:1.6,marginBottom:6}}>{p.desc}</div>
        <div style={{fontSize:"0.75rem",color:T.earth,marginBottom:14}}>{Stars({r:p.rating})} {p.rating} · {p.sold} sold</div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.5rem",color:T.denim}}>{fmt(p.price)}</div>
          <button onClick={add} style={{
            background:T.denim,color:"white",border:"none",borderRadius:50,
            padding:"9px 18px",fontFamily:"'DM Sans',sans-serif",
            fontSize:"0.78rem",fontWeight:500,cursor:"pointer",
            display:"flex",alignItems:"center",gap:5,transition:"all .22s",
          }}
          onMouseEnter={e=>e.currentTarget.style.background=T.earthDark}
          onMouseLeave={e=>e.currentTarget.style.background=T.denim}
          >🛒 Add</button>
        </div>
      </div>
    </div>
  );
}

// ── CHECKOUT ─────────────────────────────────
function CheckoutPage() {
  const { state, dispatch } = useContext(StoreCtx);
  const { cart, checkoutStep, checkoutData } = state;
  const total = cart.reduce((s,i) => s + i.price*i.qty, 0);
  const tax = Math.round(total * 0.05);

  const inp = (field, val) => dispatch({type:"CHECKOUT_DATA", data:{[field]:val}});
  const next = () => dispatch({type:"CHECKOUT_STEP", step: checkoutStep+1});
  const place = () => dispatch({type:"PLACE_ORDER"});

  const steps = ["Address","Payment","Confirm"];

  if (cart.length === 0 && checkoutStep === 1) return (
    <div style={{maxWidth:600,margin:"120px auto",padding:"0 40px",textAlign:"center"}}>
      <div style={{fontSize:"5rem",animation:"floatSlow 4s ease-in-out infinite",marginBottom:20}}>🛒</div>
      <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"2.5rem",color:T.denim,marginBottom:12}}>Your Cart is Empty</h2>
      <p style={{color:"#888",marginBottom:28}}>Add some upcycled goodness first!</p>
      <button onClick={() => dispatch({type:"NAV",page:"shop"})} style={{
        background:T.denim,color:"white",border:"none",borderRadius:50,
        padding:"14px 32px",fontFamily:"'DM Sans',sans-serif",fontSize:"0.95rem",cursor:"pointer",
      }}>Browse Products →</button>
    </div>
  );

  return (
    <div style={{maxWidth:1100,margin:"0 auto",padding:"100px 40px 60px"}}>
      <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(2.2rem,4vw,3.5rem)",marginBottom:36,letterSpacing:1}}>
        <span style={{color:T.denim}}>Checkout</span>
      </h2>

      {/* Step progress */}
      <div style={{display:"flex",alignItems:"center",gap:0,marginBottom:44}}>
        {steps.map((s,i) => (
          <div key={i} style={{display:"flex",alignItems:"center",flex: i<steps.length-1 ? 1 : "none"}}>
            <div style={{
              width:36,height:36,borderRadius:"50%",
              background: i+1 <= checkoutStep ? T.denim : T.denimPale,
              color: i+1 <= checkoutStep ? "white" : T.denim,
              display:"flex",alignItems:"center",justifyContent:"center",
              fontWeight:600,fontSize:"0.9rem",transition:"all .3s",flexShrink:0,
            }}>{i+1 < checkoutStep ? "✓" : i+1}</div>
            <span style={{marginLeft:8,fontSize:"0.82rem",fontWeight:500,color: i+1 <= checkoutStep ? T.denim : "#aaa",marginRight:16}}>{s}</span>
            {i < steps.length-1 && <div style={{flex:1,height:2,background: i+1 < checkoutStep ? T.denim : T.denimPale,marginRight:16,transition:"background .3s"}}/>}
          </div>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 380px",gap:32}}>
        {/* Main form area */}
        <div style={{background:"white",borderRadius:20,padding:36}}>
          {checkoutStep === 1 && (
            <div>
              <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.6rem",letterSpacing:1,marginBottom:24,color:T.denim}}>Delivery Address</h3>
              {[
                {label:"Full Name",field:"name",placeholder:"Priya Sharma"},
                {label:"Email",field:"email",placeholder:"priya@email.com"},
                {label:"Phone",field:"phone",placeholder:"+91 98765 43210"},
                {label:"Address",field:"address",placeholder:"Flat 4B, Sunshine Apartments"},
              ].map(f => (
                <div key={f.field} style={{marginBottom:18}}>
                  <label style={{display:"block",fontSize:"0.75rem",fontWeight:500,letterSpacing:1,textTransform:"uppercase",color:"#999",marginBottom:7}}>{f.label}</label>
                  <input value={checkoutData[f.field]} onChange={e=>inp(f.field,e.target.value)}
                    placeholder={f.placeholder}
                    style={{width:"100%",padding:"13px 16px",border:`1.5px solid ${T.denimPale}`,borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:"0.9rem",outline:"none",color:T.ink}}/>
                </div>
              ))}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:28}}>
                {[{label:"City",field:"city",ph:"Pune"},{label:"PIN Code",field:"pin",ph:"411001"}].map(f=>(
                  <div key={f.field}>
                    <label style={{display:"block",fontSize:"0.75rem",fontWeight:500,letterSpacing:1,textTransform:"uppercase",color:"#999",marginBottom:7}}>{f.label}</label>
                    <input value={checkoutData[f.field]} onChange={e=>inp(f.field,e.target.value)} placeholder={f.ph}
                      style={{width:"100%",padding:"13px 16px",border:`1.5px solid ${T.denimPale}`,borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:"0.9rem",outline:"none"}}/>
                  </div>
                ))}
              </div>
              <button onClick={next} style={btnStyle}>Continue to Payment →</button>
            </div>
          )}

          {checkoutStep === 2 && (
            <div>
              <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.6rem",letterSpacing:1,marginBottom:24,color:T.denim}}>Payment Method</h3>
              {[
                {id:"upi",label:"UPI / PhonePe / GPay",icon:"📱"},
                {id:"card",label:"Credit / Debit Card",icon:"💳"},
                {id:"cod",label:"Cash on Delivery",icon:"💵"},
              ].map(m => (
                <div key={m.id} onClick={()=>inp("method",m.id)} style={{
                  display:"flex",alignItems:"center",gap:14,
                  padding:"18px 20px",borderRadius:14,
                  border:`2px solid ${checkoutData.method===m.id ? T.denim : T.denimPale}`,
                  background: checkoutData.method===m.id ? `${T.denimPale}55` : "white",
                  cursor:"pointer",marginBottom:14,transition:"all .2s",
                }}>
                  <span style={{fontSize:"1.5rem"}}>{m.icon}</span>
                  <span style={{fontWeight:500,fontSize:"0.95rem"}}>{m.label}</span>
                  {checkoutData.method===m.id && <span style={{marginLeft:"auto",color:T.denim,fontWeight:700}}>✓</span>}
                </div>
              ))}
              {checkoutData.method === "upi" && (
                <div style={{marginTop:20,marginBottom:24}}>
                  <label style={{display:"block",fontSize:"0.75rem",fontWeight:500,letterSpacing:1,textTransform:"uppercase",color:"#999",marginBottom:7}}>UPI ID</label>
                  <input placeholder="yourname@upi" style={{width:"100%",padding:"13px 16px",border:`1.5px solid ${T.denimPale}`,borderRadius:12,fontFamily:"'DM Sans',sans-serif",fontSize:"0.9rem",outline:"none"}}/>
                </div>
              )}
              <div style={{display:"flex",gap:12,marginTop:20}}>
                <button onClick={()=>dispatch({type:"CHECKOUT_STEP",step:1})} style={{...btnStyle,background:"transparent",color:T.denim,border:`2px solid ${T.denim}`,flex:1}}>← Back</button>
                <button onClick={next} style={{...btnStyle,flex:2}}>Review Order →</button>
              </div>
            </div>
          )}

          {checkoutStep === 3 && (
            <div>
              <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.6rem",letterSpacing:1,marginBottom:24,color:T.denim}}>Order Review</h3>
              {cart.map(item => (
                <div key={item.id} style={{display:"flex",alignItems:"center",gap:14,padding:"14px 0",borderBottom:`1px solid ${T.stitch}`}}>
                  <div style={{width:52,height:52,borderRadius:10,background:item.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.6rem",flexShrink:0}}>{item.icon}</div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:500,fontSize:"0.92rem"}}>{item.name}</div>
                    <div style={{fontSize:"0.78rem",color:"#999"}}>×{item.qty}</div>
                  </div>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.2rem",color:T.denim}}>{fmt(item.price*item.qty)}</div>
                </div>
              ))}
              <div style={{marginTop:20,padding:"16px 0",borderTop:`2px solid ${T.denimPale}`}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.85rem",color:"#888",marginBottom:8}}>
                  <span>Delivery to: {checkoutData.city || "—"}</span>
                  <span>GST (5%): {fmt(tax)}</span>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.8rem"}}>
                  <span>Total Payable</span>
                  <span style={{color:T.denim}}>{fmt(total+tax)}</span>
                </div>
              </div>
              <div style={{display:"flex",gap:12,marginTop:20}}>
                <button onClick={()=>dispatch({type:"CHECKOUT_STEP",step:2})} style={{...btnStyle,background:"transparent",color:T.denim,border:`2px solid ${T.denim}`,flex:1}}>← Back</button>
                <button onClick={place} style={{...btnStyle,flex:2,background:T.moss}}>🎉 Place Order</button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div style={{background:T.stitch,borderRadius:20,padding:28,alignSelf:"start"}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.5rem",letterSpacing:1,marginBottom:20,color:T.denim}}>Order Summary</div>
          {cart.map(item => (
            <div key={item.id} style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
              <div style={{width:44,height:44,borderRadius:8,background:item.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.3rem",flexShrink:0}}>{item.icon}</div>
              <div style={{flex:1,fontSize:"0.82rem",fontWeight:500}}>{item.name} ×{item.qty}</div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.1rem",color:T.denim}}>{fmt(item.price*item.qty)}</div>
            </div>
          ))}
          <div style={{borderTop:`1px dashed ${T.earth}`,paddingTop:16,marginTop:16}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.82rem",color:"#888",marginBottom:6}}><span>Subtotal</span><span>{fmt(total)}</span></div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.82rem",color:"#888",marginBottom:6}}><span>Delivery</span><span style={{color:T.moss}}>Free</span></div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.82rem",color:"#888",marginBottom:12}}><span>GST (5%)</span><span>{fmt(tax)}</span></div>
            <div style={{display:"flex",justifyContent:"space-between",fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.4rem"}}>
              <span>Total</span><span style={{color:T.denim}}>{fmt(total+tax)}</span>
            </div>
          </div>
          <div style={{marginTop:20,padding:"14px",background:"white",borderRadius:12,fontSize:"0.78rem",color:T.moss,display:"flex",gap:8,alignItems:"flex-start"}}>
            <span>♻</span>
            <span>This order saves approximately {Math.round(total/300)} jeans from landfill.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const btnStyle = {
  width:"100%",padding:"15px",background:T.denim,color:"white",
  border:"none",borderRadius:12,fontFamily:"'DM Sans',sans-serif",
  fontSize:"0.95rem",fontWeight:600,cursor:"pointer",transition:"all .25s",
};

// ── ORDERS ───────────────────────────────────
function OrdersPage() {
  const { state, dispatch } = useContext(StoreCtx);
  const { orders } = state;

  if (orders.length === 0) return (
    <div style={{maxWidth:600,margin:"120px auto",padding:"0 40px",textAlign:"center"}}>
      <div style={{fontSize:"5rem",animation:"floatSlow 4s ease-in-out infinite",marginBottom:20}}>📦</div>
      <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"2.5rem",color:T.denim,marginBottom:12}}>No Orders Yet</h2>
      <p style={{color:"#888",marginBottom:28}}>Place your first order and make an impact!</p>
      <button onClick={() => dispatch({type:"NAV",page:"shop"})} style={{background:T.denim,color:"white",border:"none",borderRadius:50,padding:"14px 32px",fontFamily:"'DM Sans',sans-serif",fontSize:"0.95rem",cursor:"pointer"}}>Shop Now →</button>
    </div>
  );

  return (
    <div style={{maxWidth:900,margin:"0 auto",padding:"100px 40px 60px"}}>
      <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(2.2rem,4vw,3.5rem)",marginBottom:36,letterSpacing:1}}>
        Your <span style={{color:T.denim}}>Orders</span>
      </h2>
      {orders.map(order => (
        <div key={order.id} style={{background:"white",borderRadius:20,padding:28,marginBottom:20,boxShadow:"0 2px 16px rgba(0,0,0,.06)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18}}>
            <div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.4rem",letterSpacing:1,color:T.denim}}>Order #{order.id}</div>
              <div style={{fontSize:"0.8rem",color:"#999",marginTop:2}}>{order.date} · {order.address.city}</div>
            </div>
            <div style={{
              background:`${T.moss}22`,color:T.moss,
              padding:"6px 16px",borderRadius:50,
              fontSize:"0.75rem",fontWeight:600,letterSpacing:0.5,
              textTransform:"uppercase",
            }}>✓ {order.status}</div>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:10,marginBottom:18}}>
            {order.items.map(item => (
              <div key={item.id} style={{display:"flex",alignItems:"center",gap:8,background:T.stitch,borderRadius:10,padding:"10px 14px"}}>
                <span style={{fontSize:"1.3rem"}}>{item.icon}</span>
                <span style={{fontSize:"0.82rem",fontWeight:500}}>{item.name}</span>
                <span style={{fontSize:"0.78rem",color:"#999"}}>×{item.qty}</span>
              </div>
            ))}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",borderTop:`1px solid ${T.stitch}`,paddingTop:14}}>
            <div style={{fontSize:"0.82rem",color:"#999"}}>Payment: {order.address.method?.toUpperCase() || "UPI"}</div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.4rem",color:T.denim}}>{fmt(order.total)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── IMPACT DASHBOARD ─────────────────────────
function DashboardPage() {
  return (
    <div style={{maxWidth:1200,margin:"0 auto",padding:"100px 40px 60px"}}>
      <div style={{fontSize:"0.72rem",letterSpacing:5,fontWeight:500,color:T.earthDark,textTransform:"uppercase",marginBottom:10}}>Impact Analytics</div>
      <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(2.5rem,5vw,4rem)",letterSpacing:1,marginBottom:8}}>
        The <span style={{color:T.denim}}>Numbers</span> Don't Lie
      </h2>
      <p style={{color:"#666",fontWeight:300,marginBottom:44}}>Real-time sustainability metrics and business analytics for ReDenim.</p>

      {/* KPI row */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:18,marginBottom:36}}>
        {[
          {label:"Total Revenue",val:"₹38.9L",delta:"+18%",icon:"💰",c:T.denim},
          {label:"Jeans Recycled",val:"12,400",delta:"+24%",icon:"👖",c:T.moss},
          {label:"Active Members",val:"2,840",delta:"+31%",icon:"🏷️",c:T.earthDark},
          {label:"Avg Order",val:"₹1,420",delta:"+6%",icon:"📦",c:T.rust},
          {label:"CO₂ Offset",val:"42 tons",delta:"+19%",icon:"🌿",c:T.denimMid},
        ].map((k,i) => (
          <div key={i} style={{
            background:"white",borderRadius:16,padding:"22px 20px",
            borderLeft:`4px solid ${k.c}`,
            boxShadow:"0 2px 12px rgba(0,0,0,.06)",
            transition:"transform .3s",
          }}
          onMouseEnter={e=>e.currentTarget.style.transform="translateY(-4px)"}
          onMouseLeave={e=>e.currentTarget.style.transform=""}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <span style={{fontSize:"0.7rem",color:"#999",fontWeight:500,letterSpacing:"0.5px",textTransform:"uppercase"}}>{k.label}</span>
              <span style={{fontSize:"1.1rem",animation:`floatFast ${3+i*0.3}s ease-in-out infinite`}}>{k.icon}</span>
            </div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"2rem",color:T.ink,letterSpacing:0.5}}>{k.val}</div>
            <div style={{fontSize:"0.72rem",color:T.moss,marginTop:4,fontWeight:500}}>{k.delta} this month</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:24,marginBottom:24}}>
        <BarChart/>
        <DonutChart/>
      </div>

      {/* Bottom row */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24}}>
        <LineChart/>
        <CityTable/>
      </div>
    </div>
  );
}

function BarChart() {
  const max = Math.max(...IMPACT_DATA.monthly.map(d => d.jeans));
  return (
    <div style={{background:"white",borderRadius:20,padding:28,boxShadow:"0 2px 12px rgba(0,0,0,.05)"}}>
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.3rem",letterSpacing:1,color:T.denim,marginBottom:4}}>Jeans Recycled — Monthly</div>
      <div style={{fontSize:"0.78rem",color:"#aaa",marginBottom:24}}>Oct 2024 – Mar 2025</div>
      <div style={{display:"flex",alignItems:"flex-end",gap:12,height:180}}>
        {IMPACT_DATA.monthly.map((d,i) => {
          const h = Math.round((d.jeans/max)*160);
          return (
            <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
              <div style={{fontSize:"0.7rem",fontWeight:600,color:T.denim}}>{d.jeans}</div>
              <div style={{
                width:"100%",height:h,
                background:`linear-gradient(180deg,${T.denim},${T.denimLight})`,
                borderRadius:"6px 6px 0 0",
                animation:`barGrow .8s ease ${i*0.1}s both`,
                "--w":"100%",
                transition:"opacity .3s",
              }}
              onMouseEnter={e=>e.currentTarget.style.opacity="0.8"}
              onMouseLeave={e=>e.currentTarget.style.opacity="1"}/>
              <div style={{fontSize:"0.72rem",color:"#bbb"}}>{d.month}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DonutChart() {
  const data = IMPACT_DATA.categories;
  const total = data.reduce((s,d) => s+d.pct, 0);
  let cumulative = 0;
  const r = 68, cx = 90, cy = 90, stroke = 28;
  const circ = 2 * Math.PI * r;

  return (
    <div style={{background:"white",borderRadius:20,padding:28,boxShadow:"0 2px 12px rgba(0,0,0,.05)"}}>
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.3rem",letterSpacing:1,color:T.denim,marginBottom:4}}>Sales by Category</div>
      <div style={{fontSize:"0.78rem",color:"#aaa",marginBottom:20}}>% of total revenue</div>
      <div style={{display:"flex",alignItems:"center",gap:20}}>
        <svg width={180} height={180} viewBox="0 0 180 180">
          {data.map((d,i) => {
            const dashArr = (d.pct/total)*circ;
            const offset = -((cumulative/total)*circ) + circ*0.25;
            cumulative += d.pct;
            return (
              <circle key={i} cx={cx} cy={cy} r={r}
                fill="none" stroke={d.color} strokeWidth={stroke}
                strokeDasharray={`${dashArr} ${circ-dashArr}`}
                strokeDashoffset={offset}
                style={{transition:"stroke-dasharray .8s ease"}}/>
            );
          })}
          <text x={cx} y={cy-6} textAnchor="middle" style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,fill:T.denim}}>100%</text>
          <text x={cx} y={cy+14} textAnchor="middle" style={{fontSize:9,fill:"#aaa"}}>Total Sales</text>
        </svg>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {data.map((d,i) => (
            <div key={i} style={{display:"flex",alignItems:"center",gap:8,fontSize:"0.8rem"}}>
              <div style={{width:10,height:10,borderRadius:2,background:d.color,flexShrink:0}}/>
              <span style={{color:"#666"}}>{d.cat}</span>
              <span style={{fontWeight:600,color:T.ink,marginLeft:"auto"}}>{d.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LineChart() {
  const data = IMPACT_DATA.monthly;
  const maxRev = Math.max(...data.map(d => d.revenue));
  const W=460,H=140,pad=40;
  const pts = data.map((d,i) => {
    const x = pad + (i/(data.length-1))*(W-pad*2);
    const y = H - pad - ((d.revenue/maxRev)*(H-pad*2));
    return [x,y];
  });
  const pathD = pts.map((p,i) => `${i===0?"M":"L"}${p[0]},${p[1]}`).join(" ");
  const areaD = `${pathD} L${pts[pts.length-1][0]},${H-pad} L${pts[0][0]},${H-pad} Z`;
  const len = pts.reduce((s,[x1,y1],i) => i===0 ? s : s+Math.hypot(x1-pts[i-1][0],y1-pts[i-1][1]), 0);

  return (
    <div style={{background:"white",borderRadius:20,padding:28,boxShadow:"0 2px 12px rgba(0,0,0,.05)"}}>
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.3rem",letterSpacing:1,color:T.denim,marginBottom:4}}>Revenue Trend</div>
      <div style={{fontSize:"0.78rem",color:"#aaa",marginBottom:16}}>Monthly revenue in ₹</div>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`}>
        {/* Grid lines */}
        {[0.25,0.5,0.75,1].map((f,i) => (
          <line key={i} x1={pad} y1={H-pad-(f*(H-pad*2))} x2={W-pad} y2={H-pad-(f*(H-pad*2))}
            stroke={T.denimPale} strokeWidth={0.5} strokeDasharray="4 3"/>
        ))}
        {/* Area fill */}
        <path d={areaD} fill={`${T.denim}14`}/>
        {/* Line */}
        <path d={pathD} fill="none" stroke={T.denim} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray={len} strokeDashoffset={len}
          style={{animation:`chartLine 1.5s ease forwards`,["--len"]:len}}/>
        {/* Dots */}
        {pts.map(([x,y],i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={5} fill="white" stroke={T.denim} strokeWidth={2}/>
            <text x={x} y={H-pad+14} textAnchor="middle" style={{fontSize:10,fill:"#bbb"}}>{data[i].month}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function CityTable() {
  return (
    <div style={{background:"white",borderRadius:20,padding:28,boxShadow:"0 2px 12px rgba(0,0,0,.05)"}}>
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.3rem",letterSpacing:1,color:T.denim,marginBottom:4}}>Top Donor Cities</div>
      <div style={{fontSize:"0.78rem",color:"#aaa",marginBottom:20}}>Jeans donated by city</div>
      {IMPACT_DATA.topCities.map((c,i) => (
        <div key={i} style={{marginBottom:16}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.82rem",marginBottom:6}}>
            <span style={{fontWeight:500}}>{c.city}</span>
            <span style={{color:"#aaa"}}>{c.jeans.toLocaleString("en-IN")} pairs</span>
          </div>
          <div style={{height:7,background:T.stitch,borderRadius:50,overflow:"hidden"}}>
            <div style={{
              height:"100%",width:`${c.pct}%`,
              background:`linear-gradient(90deg,${T.denim},${T.denimLight})`,
              borderRadius:50,
              animation:`barGrow .8s ease ${i*0.12}s both`,
              "--w":`${c.pct}%`,
            }}/>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── HOME ASSEMBLY ─────────────────────────────
function LandingPage() {
  return (
    <>
      <HeroSection/>
      <Ticker/>
      <ImpactBar/>
    </>
  );
}

// ─────────────────────────────────────────────
// 7. ROOT APP
// ─────────────────────────────────────────────
export default function ReDenimApp() {
  const [state, dispatch] = useReducer(reducer, initState);

  const renderPage = () => {
    switch(state.page) {
      case "shop":      return <ShopPage/>;
      case "checkout":  return <CheckoutPage/>;
      case "orders":    return <OrdersPage/>;
      case "dashboard": return <DashboardPage/>;
      default:          return <LandingPage/>;
    }
  };

  return (
    <StoreCtx.Provider value={{ state, dispatch }}>
      <GlobalStyles/>
      <Navbar/>
      <main style={{paddingTop: 0}}>
        {renderPage()}
      </main>
      <Toast/>
      {/* Footer */}
      <footer style={{
        background:"#0d1520",padding:"32px 40px",
        display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:16,
      }}>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.4rem",letterSpacing:3,color:"#444"}}>
          Re<span style={{color:T.earthDark}}>Denim</span>
        </div>
        <p style={{fontSize:"0.78rem",color:"#555"}}>© 2025 ReDenim · Made with ♻ & love in Pune</p>
        <div style={{display:"flex",gap:20}}>
          {["Privacy","Terms","Sustainability"].map(l => (
            <a key={l} href="#" style={{fontSize:"0.78rem",color:"#555",textDecoration:"none",transition:"color .2s"}}
            onMouseEnter={e=>e.target.style.color=T.earth}
            onMouseLeave={e=>e.target.style.color="#555"}>{l}</a>
          ))}
        </div>
      </footer>
    </StoreCtx.Provider>
  );
}
