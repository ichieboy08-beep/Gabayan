import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { db } from "../firebase/config";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import { colors, s } from "../styles.jsx";

const catColors = { Health:{bg:'#dcfce7',color:'#166534'}, Safety:{bg:'#fee2e2',color:'#991b1b'}, Events:{bg:'#dbeafe',color:'#1e40af'}, "Disaster Preparedness":{bg:'#ffedd5',color:'#9a3412'}, General:{bg:'#f3f4f6',color:'#374151'} };
const categories = ["All","Health","Safety","Events","Disaster Preparedness","General"];

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetch_() {
      const q = query(collection(db, "announcements"), orderBy("createdAt","desc"));
      const snap = await getDocs(q);
      setAnnouncements(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    }
    fetch_();
  }, []);

  const filtered = announcements.filter(a =>
    (filter === "All" || a.category === filter) &&
    (a.title?.toLowerCase().includes(search.toLowerCase()) || a.content?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={s.page}><Navbar />
      <div style={s.container}>
        <h1 style={s.sectionTitle}>Community Announcements</h1>
        <p style={s.sectionSub}>Stay updated on barangay news, events, and advisories.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
          <input value={search} onChange={e => setSearch(e.target.value)} style={s.input} placeholder="Search announcements..." />
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)} style={{
                padding: '7px 14px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer',
                border: `1.5px solid ${filter === c ? colors.navy : colors.border}`,
                backgroundColor: filter === c ? colors.navy : 'white',
                color: filter === c ? 'white' : colors.textMid,
                fontFamily: "'Inter', sans-serif",
              }}>{c}</button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ ...s.card, textAlign: 'center', padding: '48px 24px' }}>
            <p style={{ color: colors.textXlight, fontSize: 14 }}>No announcements found.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {filtered.map(a => {
              const cc = catColors[a.category] || catColors.General;
              return (
                <div key={a.id} style={s.card}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                    <span style={{ backgroundColor: cc.bg, color: cc.color, padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700, textTransform: 'uppercase' }}>{a.category}</span>
                    <span style={{ fontSize: 12, color: colors.textXlight }}>{a.createdAt?.substring(0,10)}</span>
                  </div>
                  <h3 style={{ fontSize: 17, fontWeight: 800, color: colors.textDark, marginBottom: 8 }}>{a.title}</h3>
                  <p style={{ fontSize: 14, color: colors.textLight, lineHeight: 1.6 }}>{a.content}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
