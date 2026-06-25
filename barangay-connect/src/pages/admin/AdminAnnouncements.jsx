import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { db } from "../../firebase/config";
import { collection, addDoc, getDocs, deleteDoc, doc, orderBy, query, serverTimestamp } from "firebase/firestore";
import { colors, s } from "../../styles.jsx";

const categories = ["Health","Safety","Events","Disaster Preparedness","General"];
const catColors = { Health:{bg:'#dcfce7',color:'#166534'}, Safety:{bg:'#fee2e2',color:'#991b1b'}, Events:{bg:'#dbeafe',color:'#1e40af'}, "Disaster Preparedness":{bg:'#ffedd5',color:'#9a3412'}, General:{bg:'#f3f4f6',color:'#374151'} };

export default function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);
  const [form, setForm] = useState({ title:"", category:"General", content:"" });
  const [loading, setLoading] = useState(false);
  const [posted, setPosted] = useState(false);

  async function load() {
    const q = query(collection(db,"announcements"), orderBy("createdAt","desc"));
    const snap = await getDocs(q);
    setAnnouncements(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  }
  useEffect(() => { load(); }, []);

  async function handlePost(e) {
    e.preventDefault(); setLoading(true); setPosted(false);
    await addDoc(collection(db,"announcements"), { ...form, createdAt: new Date().toISOString(), timestamp: serverTimestamp() });
    setForm({ title:"", category:"General", content:"" });
    await load(); setLoading(false); setPosted(true);
    setTimeout(() => setPosted(false), 3000);
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this announcement?")) return;
    await deleteDoc(doc(db,"announcements",id));
    setAnnouncements(prev => prev.filter(a => a.id !== id));
  }

  return (
    <div style={s.page}><Navbar />
      <div style={{ maxWidth:820, margin:'0 auto', padding:'40px 24px' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:24 }}>
          <div><h1 style={s.sectionTitle}>Announcements</h1><p style={s.sectionSub}>Publish community news and advisories.</p></div>
          <Link to="/admin" style={s.btnOutline}>← Back</Link>
        </div>

        <div style={s.card}>
          <h2 style={{ fontSize:17, fontWeight:800, color:colors.navy, marginBottom:16 }}>Post New Announcement</h2>
          {posted && <div style={s.successBox}>Announcement posted successfully!</div>}
          <form onSubmit={handlePost}>
            <div style={{ marginBottom:14 }}>
              <label style={s.label}>Title <span style={{ color:colors.crimson }}>*</span></label>
              <input value={form.title} onChange={e => setForm(p=>({...p,title:e.target.value}))} style={s.input} placeholder="Announcement title" required />
            </div>
            <div style={{ marginBottom:14 }}>
              <label style={s.label}>Category</label>
              <select value={form.category} onChange={e => setForm(p=>({...p,category:e.target.value}))} style={s.select}>
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div style={{ marginBottom:18 }}>
              <label style={s.label}>Content <span style={{ color:colors.crimson }}>*</span></label>
              <textarea value={form.content} onChange={e => setForm(p=>({...p,content:e.target.value}))} style={{ ...s.textarea, minHeight:120 }} placeholder="Write the full announcement content..." required />
            </div>
            <button type="submit" disabled={loading} style={{ ...s.btnPrimary, padding:'11px 28px' }}>
              {loading ? "Posting..." : "Post Announcement"}
            </button>
          </form>
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          {announcements.map(a => {
            const cc = catColors[a.category] || catColors.General;
            return (
              <div key={a.id} style={s.card}>
                <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:12 }}>
                  <div style={{ flex:1 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
                      <span style={{ backgroundColor:cc.bg, color:cc.color, padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:700 }}>{a.category}</span>
                      <span style={{ fontSize:12, color:colors.textXlight }}>{a.createdAt?.substring(0,10)}</span>
                    </div>
                    <h3 style={{ fontSize:16, fontWeight:800, color:colors.textDark, marginBottom:6 }}>{a.title}</h3>
                    <p style={{ fontSize:14, color:colors.textLight, lineHeight:1.6 }}>{a.content}</p>
                  </div>
                  <button onClick={() => handleDelete(a.id)} style={{ background:'none', border:`1px solid #fca5a5`, color:colors.crimson, borderRadius:8, padding:'6px 14px', fontSize:13, fontWeight:700, cursor:'pointer', whiteSpace:'nowrap' }}>Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
