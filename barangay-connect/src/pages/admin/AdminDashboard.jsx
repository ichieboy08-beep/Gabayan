import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { db } from "../../firebase/config";
import { collection, query, where, getDocs, orderBy, limit } from "firebase/firestore";
import { colors, s, StatusBadge } from "../../styles.jsx";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ pending:0, blotters:0, appointments:0 });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const [ps, bs, as_] = await Promise.all([
          getDocs(query(collection(db,"documentRequests"), where("status","==","pending"))),
          getDocs(query(collection(db,"blotterReports"), where("status","==","filed"))),
          getDocs(query(collection(db,"appointments"), where("status","==","pending"))),
        ]);
        setStats({ pending:ps.size, blotters:bs.size, appointments:as_.size });
        const rs = await getDocs(query(collection(db,"documentRequests"), orderBy("createdAt","desc"), limit(6)));
        setRecent(rs.docs.map(d=>({id:d.id,...d.data()})));
      } catch(e) { console.error(e); }
    }
    load();
  }, []);

  const statCards = [
    { label:"Pending Documents", value:stats.pending, to:"/admin/documents", bg:colors.pastelBlue, border:colors.border, color:colors.navy,
      icon:<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> },
    { label:"Active Blotters", value:stats.blotters, to:"/admin/blotter", bg:'#fee2e2', border:'#fca5a5', color:colors.crimson,
      icon:<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
    { label:"Pending Appointments", value:stats.appointments, to:"/admin/appointments", bg:colors.pastelGreen, border:colors.borderGreen, color:colors.forest,
      icon:<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
  ];

  const navItems = [
    { to:"/admin/documents", label:"Manage Documents", icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> },
    { to:"/admin/blotter", label:"Manage Blotter", icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
    { to:"/admin/appointments", label:"Appointments", icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
    { to:"/admin/announcements", label:"Announcements", icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg> },
  ];

  return (
    <div style={s.page}><Navbar />
      <div style={{ background:`linear-gradient(135deg, ${colors.pastelBlue} 0%, ${colors.pastelGreen} 100%)`, padding:'32px 28px', borderBottom:`1.5px solid ${colors.border}` }}>
        <div style={{ maxWidth:1100, margin:'0 auto' }}>
          <p style={{ fontSize:13, color:colors.textLight, fontWeight:600, marginBottom:4 }}>Barangay Connect</p>
          <h1 style={{ fontSize:30, fontWeight:900, color:colors.navy }}>Admin Dashboard</h1>
        </div>
      </div>
      <div style={s.containerWide}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:18, marginBottom:28 }}>
          {statCards.map(c => (
            <Link key={c.label} to={c.to} style={{ backgroundColor:c.bg, border:`2px solid ${c.border}`, borderRadius:18, padding:'24px 22px', textDecoration:'none', display:'flex', alignItems:'center', gap:16, boxShadow:'0 4px 16px rgba(37,99,168,0.08)' }}>
              <div style={{ width:52, height:52, backgroundColor:'rgba(255,255,255,0.6)', borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', color:c.color, flexShrink:0 }}>{c.icon}</div>
              <div>
                <p style={{ fontSize:36, fontWeight:900, color:c.color, lineHeight:1 }}>{c.value}</p>
                <p style={{ fontSize:13, fontWeight:600, color:c.color, opacity:0.8, marginTop:4 }}>{c.label}</p>
              </div>
            </Link>
          ))}
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:14, marginBottom:32 }}>
          {navItems.map(n => (
            <Link key={n.to} to={n.to} style={{ background:`linear-gradient(135deg, ${colors.navy}, ${colors.forest})`, color:'white', borderRadius:14, padding:'18px 20px', textDecoration:'none', display:'flex', alignItems:'center', gap:12, fontWeight:700, fontSize:14, boxShadow:'0 4px 14px rgba(37,99,168,0.2)' }}>
              {n.icon}{n.label}
            </Link>
          ))}
        </div>

        <div style={s.card}>
          <h2 style={{ fontSize:18, fontWeight:800, color:colors.navy, marginBottom:16 }}>Recent Document Requests</h2>
          {recent.map(r => (
            <div key={r.id} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'13px 0', borderBottom:`1px solid ${colors.border}` }}>
              <div>
                <p style={{ fontWeight:700, fontSize:14, color:colors.textDark }}>{r.fullName}</p>
                <p style={{ fontSize:12, color:colors.textLight, marginTop:2 }}>{r.documentType} &nbsp;·&nbsp; {r.referenceNumber}</p>
              </div>
              <StatusBadge status={r.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
