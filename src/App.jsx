import { useState } from "react";
import { products } from "./data/products";
import { ORANGE } from "./const/colors";
import { ORANGE_LIGHT } from "./const/colors";
import { categories } from "./data/categories";
import {NAV} from "./data/nav";

const initialOrder = [
  { id: 2, qty: 1 },
  { id: 5, qty: 2 },
  { id: 4, qty: 1 },
];

export default function BakeryApp() {
  const [activeCategory, setActiveCategory] = useState("croissant");
  const [orderItems, setOrderItems] = useState(initialOrder);
  const [search, setSearch] = useState("");
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredCartBtn, setHoveredCartBtn] = useState(null);

  const updateQty = (id, delta) => {
    setOrderItems(prev =>
      prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter(i => i.qty > 0)
    );
  };

  const addToOrder = (product) => {
    setOrderItems(prev => {
      const existing = prev.find(i => i.id === product.id); 
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { id: product.id, qty: 1 }];
    });
  };

  const subtotal = orderItems.reduce((sum, oi) => {
    const p = products.find(p => p.id === oi.id);
    return sum + (p ? p.price * oi.qty : 0);
  }, 0);
  const discount = 5.0;
  const tax = 2.25;
  const total = subtotal - discount + tax;

  const filtered = products.filter(p =>
    !search || p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Nunito', sans-serif; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #ddd; border-radius: 4px; }
      `}</style>

      <div style={{ display:"flex", height:"100vh", fontFamily:"'Nunito',sans-serif", background:"#F8F8F8", overflow:"hidden", color:"#1a1a2e" }}>

 
        <aside style={{ width:68, background:"#fff", borderRight:"1px solid #eee", display:"flex", flexDirection:"column", alignItems:"center", padding:"20px 0", flexShrink:0 }}>

          <div style={{ width:36, height:36, background:ORANGE_LIGHT, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:28 }}>

          </div>

          {/* Nav Icons */}
          <div style={{ display:"flex", flexDirection:"column", gap:4, flex:1, alignItems:"center", width:"100%" }}>
            {NAV.map((n, i) => (
              <button key={i} title={n.label} style={{
                width:44, height:44, border:"none", borderRadius:12, cursor:"pointer",
                background: n.active ? ORANGE_LIGHT : "transparent",
                color: n.active ? ORANGE : "#bbb",
                fontSize:18, display:"flex", alignItems:"center", justifyContent:"center",
                position:"relative", transition:"all 0.18s",
              }}>
                {n.active && <span style={{ position:"absolute", left:0, top:"50%", transform:"translateY(-50%)", width:3, height:22, background:ORANGE, borderRadius:"0 4px 4px 0" }}/>}
                {i === 0 && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>}
                {i === 1 && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>}
                {i === 2 && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
                {i === 3 && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>}
                {i === 4 && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>}
              </button>
            ))}
          </div>

          {/* Bottom */}
          <div style={{ display:"flex", flexDirection:"column", gap:4, alignItems:"center" }}>
            {[
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M19.07 19.07l-1.41-1.41M4.93 19.07l1.41-1.41M20 12h2M2 12h2M12 20v2M12 2v2"/></svg>,
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            ].map((icon, i) => (
              <button key={i} style={{ width:44, height:44, border:"none", borderRadius:12, cursor:"pointer", background:"transparent", color:"#bbb", display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.18s" }}>
                {icon}
              </button>
            ))}
          </div>
        </aside>

        {/* ── MAIN ── */}
        <main style={{ flex:1, display:"flex", flexDirection:"column", padding:"28px 24px 0 24px", overflow:"hidden", minWidth:0 }}>

          {/* Header */}
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:22, flexShrink:0 }}>
            <div>
              <h1 style={{ fontSize:24, fontWeight:900, lineHeight:1.2 }}>Welcome, Gorry</h1>
              <p style={{ fontSize:13, color:"#aaa", marginTop:3 }}>Discover whatever you need easily</p>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ display:"flex", alignItems:"center", background:"#fff", border:"1px solid #eee", borderRadius:10, padding:"9px 14px", gap:8, width:280 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search product..."
                  style={{ border:"none", outline:"none", fontFamily:"'Nunito',sans-serif", fontSize:13, color:"#555", background:"transparent", width:"100%" }}
                />
              </div>
              <button style={{ width:40, height:40, borderRadius:10, border:"1px solid #eee", background:"#fff", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:"#777" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div style={{ display:"flex", gap:10, marginBottom:22, flexShrink:0, flexWrap:"wrap" }}>
            {categories.map(c => {
              const active = activeCategory === c.id;
              return (
                <button key={c.id} onClick={() => setActiveCategory(c.id)} style={{
                  display:"flex", alignItems:"center", gap:7, padding:"9px 18px",
                  borderRadius:10, border:`1.5px solid ${active ? ORANGE : "#eee"}`,
                  background: active ? ORANGE : "#fff",
                  color: active ? "#fff" : "#666",
                  fontFamily:"'Nunito',sans-serif", fontSize:13, fontWeight:700,
                  cursor:"pointer", transition:"all 0.18s",
                }}>
                  <span style={{ fontSize:15 }}>{c.icon}</span> {c.label}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          <div style={{ flex:1, overflowY:"auto", paddingBottom:20 }}>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:18 }}>
              {filtered.map(p => (
                <div key={p.id}
                  onMouseEnter={() => setHoveredCard(p.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    background:"#fff", borderRadius:16, overflow:"hidden",
                    border:"1px solid #eee", cursor:"pointer",
                    boxShadow: hoveredCard === p.id ? "0 8px 24px rgba(0,0,0,.09)" : "none",
                    transform: hoveredCard === p.id ? "translateY(-2px)" : "none",
                    transition:"all 0.2s",
                  }}
                >
                  <div style={{ position:"relative" }}>
                    <img src={p.img} alt={p.name} style={{ width:"100%", height:155, objectFit:"cover", display:"block" }}
                      onError={e => { e.target.style.display="none"; e.target.nextSibling.style.display="flex"; }}
                    />
                    <div style={{ display:"none", width:"100%", height:155, background:"linear-gradient(135deg,#f0e0cc,#e8c9a8)", alignItems:"center", justifyContent:"center", fontSize:42 }}>🥐</div>
                    <button
                      onMouseEnter={() => setHoveredCartBtn(p.id)}
                      onMouseLeave={() => setHoveredCartBtn(null)}
                      onClick={() => addToOrder(p)}
                      style={{
                        position:"absolute", top:10, right:10, width:32, height:32,
                        background: hoveredCartBtn === p.id ? ORANGE : "#fff",
                        color: hoveredCartBtn === p.id ? "#fff" : "#555",
                        borderRadius:8, border:"none", cursor:"pointer",
                        display:"flex", alignItems:"center", justifyContent:"center",
                        boxShadow:"0 2px 8px rgba(0,0,0,.12)", transition:"all 0.18s",
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                        <path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61h9.72a2 2 0 001.99-1.61L23 6H6"/>
                      </svg>
                    </button>
                  </div>
                  <div style={{ padding:"12px 14px 14px" }}>
                    <div style={{ fontSize:14, fontWeight:800, lineHeight:1.3, marginBottom:5 }}>{p.name}</div>
                    <div style={{ fontSize:11.5, color:"#bbb", lineHeight:1.4, marginBottom:8 }}>{p.desc}</div>
                    <div style={{ fontSize:15, fontWeight:800, color:ORANGE }}>
                      ${p.price.toFixed(2)} <span style={{ fontSize:12, fontWeight:600, color:"#bbb" }}>/ {p.unit}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* ── ORDER PANEL ── */}
        <aside style={{ width:282, background:"#fff", borderLeft:"1px solid #eee", display:"flex", flexDirection:"column", padding:"28px 20px 20px", overflowY:"auto", flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
            <span style={{ fontSize:17, fontWeight:900 }}>Current Order</span>
            <button style={{ width:34, height:34, borderRadius:8, border:"1px solid #eee", background:"#fff", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:"#aaa" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M19.07 19.07l-1.41-1.41M4.93 19.07l1.41-1.41M20 12h2M2 12h2M12 20v2M12 2v2"/></svg>
            </button>
          </div>

          <div style={{ flex:1 }}>
            {orderItems.length === 0 && (
              <div style={{ color:"#ccc", fontSize:13, textAlign:"center", marginTop:30 }}>No items yet!</div>
            )}
            {orderItems.map(oi => {
              const p = products.find(p => p.id === oi.id);
              if (!p) return null;
              return (
                <div key={oi.id} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
                  <img src={p.img} alt={p.name} style={{ width:54, height:54, borderRadius:10, objectFit:"cover", flexShrink:0 }}
                    onError={e => { e.target.style.display="none"; }}
                  />
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:12.5, fontWeight:800, lineHeight:1.3, marginBottom:4 }}>{p.name}</div>
                    <div style={{ fontSize:13, fontWeight:800, color:ORANGE }}>${(p.price * oi.qty).toFixed(2)}</div>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
                    <button onClick={() => updateQty(oi.id, 1)} style={{ width:24, height:24, borderRadius:6, border:"none", background:ORANGE, color:"#fff", cursor:"pointer", fontWeight:900, fontSize:14, display:"flex", alignItems:"center", justifyContent:"center" }}>+</button>
                    <span style={{ fontSize:13, fontWeight:700, minWidth:16, textAlign:"center" }}>{oi.qty}</span>
                    <button onClick={() => updateQty(oi.id, -1)} style={{ width:24, height:24, borderRadius:6, border:"none", background:ORANGE, color:"#fff", cursor:"pointer", fontWeight:900, fontSize:14, display:"flex", alignItems:"center", justifyContent:"center" }}>−</button>
                  </div>
                </div>
              );
            })}
          </div>

          <hr style={{ border:"none", borderTop:"1.5px dashed #eee", margin:"16px 0 14px" }}/>

          <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"#666" }}><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"#22c55e" }}><span>Discount sales</span><span>-${discount.toFixed(2)}</span></div>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"#666" }}><span>Total sales tax</span><span>${tax.toFixed(2)}</span></div>
          </div>

          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:10, paddingTop:12, borderTop:"2px solid #eee" }}>
            <span style={{ fontSize:16, fontWeight:900 }}>Total</span>
            <span style={{ fontSize:20, fontWeight:900 }}>${total.toFixed(2)}</span>
          </div>

          <button style={{ width:"100%", padding:15, background:ORANGE, color:"#fff", border:"none", borderRadius:14, fontFamily:"'Nunito',sans-serif", fontSize:15, fontWeight:900, cursor:"pointer", marginTop:18, letterSpacing:0.3 }}>
            Continue to Payment
          </button>
        </aside>

      </div>
    </>
  );
}