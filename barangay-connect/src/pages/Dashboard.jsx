import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/config";
import { collection, query, where, orderBy, limit, getDocs } from "firebase/firestore";
import { colors, s, StatusBadge } from "../styles.jsx";

const quickLinks = [
  { to:"/document-request", label:"Request Document", icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>, bg:`linear-gradient(135deg, ${colors.navy}, ${colors.navyLight})` },
  { to:"/blotter", label:"File a Blotter", icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, bg:`linear-gradient(135deg, #e05555, #e87070)` },
  { to:"/appointments", label:"Book Appointment", icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>, bg:`linear-gradient(135deg, ${colors.forest}, ${colors.forestLight})` },
  { to:"/announcements", label:"Announcements", icon:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>, bg:'linear-gradient(135deg, #d97706, #f59e0b)' },
];

export default function Dashboard() {
  const { userProfile, currentUser } = useAuth();
  const [requests, setRequests] = useState([]);
  const [blotters, setBlotters] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    async function load() {
      const uid = currentUser.uid;
      try {
        const [rs, bs, as_] = await Promise.all([
          getDocs(query(collection(db,"documentRequests"), where("userId","==",uid), orderBy("createdAt","desc"), limit(5))),
          getDocs(query(collection(db,"blotterReports"), where("userId","==",uid), orderBy("createdAt","desc"), limit(3))),
          getDocs(query(collection(db,"appointments"), where("userId","==",uid), orderBy("createdAt","desc"), limit(3))),
        ]);
        setRequests(rs.docs.map(d=>({id:d.id,...d.data()})));
        setBlotters(bs.docs.map(d=>({id:d.id,...d.data()})));
        setAppointments(as_.docs.map(d=>({id:d.id,...d.data()})));
      } catch(e) { console.error(e); }
    }
    load();
  }, [currentUser]);

  function EmptyState({ msg }) {
    return <p style={{ color:colors.textXlight, fontSize:14, padding:'8px 0' }}>{msg}</p>;
  }

  return (
    <div style={s.page}>
      <Navbar />
      {/* Header banner */}
      <div style={{ background:`linear-gradient(135deg, ${colors.pastelBlue} 0%, ${colors.pastelGreen} 100%)`, padding:'32px 28px', borderBottom:`1.5px solid ${colors.border}` }}>
        <div style={{ maxWidth:900, margin:'0 auto' }}>
          <p style={{ fontSize:13, color:colors.textLight, fontWeight:600, marginBottom:4 }}>Welcome back,</p>
          <h1 style={{ fontSize:30, fontWeight:900, color:colors.navy, marginBottom:4 }}>{userProfile?.fullName || "Resident"}</h1>
          <p style={{ fontSize:14, color:colors.textLight }}>{userProfile?.address} &nbsp;·&nbsp; {userProfile?.purok}</p>
        </div>
      </div>

      <div style={s.container}>
        {/* Quick Links */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(160px, 1fr))', gap:14, marginBottom:32 }}>
          {quickLinks.map(l => (
            <Link key={l.to} to={l.to} style={{ background:l.bg, color:'white', borderRadius:16, padding:'20px 18px', textDecoration:'none', boxShadow:'0 4px 16px rgba(37,99,168,0.18)' }}>
              <div style={{ marginBottom:10 }}>{l.icon}</div>
              <div style={{ fontWeight:700, fontSize:14 }}>{l.label}</div>
            </Link>
          ))}
        </div>

        {/* Document Requests */}
        <div style={s.card}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18 }}>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ width:36, height:36, background:colors.pastelBlue, borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={colors.navy} strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              </div>
              <h2 style={{ fontSize:17, fontWeight:800, color:colors.navy }}>My Document Requests</h2>
            </div>
            <Link to="/document-request" style={{ color:colors.navy, fontSize:13, fontWeight:700, textDecoration:'none', backgroundColor:colors.pastelBlue, padding:'6px 14px', borderRadius:8 }}>+ New</Link>
          </div>
          {requests.length === 0 ? <EmptyState msg="No requests submitted yet." /> : requests.map(r => (
            <div key={r.id} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'13px 0', borderBottom:`1px solid ${colors.border}` }}>
              <div>
                <p style={{ fontWeight:700, fontSize:14, color:colors.textDark }}>{r.documentType}</p>
                <p style={{ fontSize:12, color:colors.textXlight, marginTop:2 }}>Ref: {r.referenceNumber} &nbsp;·&nbsp; {r.createdAt?.substring(0,10)}</p>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                <StatusBadge status={r.status} />
                {r.status === 'approved' && r.requiresPayment && (
                  <Link to={`/payment/${r.id}`} style={{ backgroundColor:colors.forest, color:'white', padding:'6px 14px', borderRadius:8, fontSize:12, fontWeight:700, textDecoration:'none' }}>Pay Now</Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Appointments */}
        <div style={s.card}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18 }}>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ width:36, height:36, background:colors.pastelGreen, borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={colors.forest} strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              </div>
              <h2 style={{ fontSize:17, fontWeight:800, color:colors.navy }}>My Appointments</h2>
            </div>
            <Link to="/appointments" style={{ color:colors.forest, fontSize:13, fontWeight:700, textDecoration:'none', backgroundColor:colors.pastelGreen, padding:'6px 14px', borderRadius:8 }}>+ Book</Link>
          </div>
          {appointments.length === 0 ? <EmptyState msg="No appointments scheduled." /> : appointments.map(a => (
            <div key={a.id} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'13px 0', borderBottom:`1px solid ${colors.border}` }}>
              <div>
                <p style={{ fontWeight:700, fontSize:14 }}>{a.appointmentType}</p>
                <p style={{ fontSize:12, color:colors.textXlight, marginTop:2 }}>{a.date} at {a.time}</p>
              </div>
              <StatusBadge status={a.status} />
            </div>
          ))}
        </div>

        {/* Blotter */}
        <div style={s.card}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18 }}>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ width:36, height:36, background:'#fee2e2', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={colors.crimson} strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <h2 style={{ fontSize:17, fontWeight:800, color:colors.navy }}>My Blotter Reports</h2>
            </div>
            <Link to="/blotter" style={{ color:colors.crimson, fontSize:13, fontWeight:700, textDecoration:'none', backgroundColor:'#fee2e2', padding:'6px 14px', borderRadius:8 }}>+ File</Link>
          </div>
          {blotters.length === 0 ? <EmptyState msg="No blotter reports filed." /> : blotters.map(b => (
            <div key={b.id} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'13px 0', borderBottom:`1px solid ${colors.border}` }}>
              <div>
                <p style={{ fontWeight:700, fontSize:14 }}>{b.incidentType}</p>
                <p style={{ fontSize:12, color:colors.textXlight, marginTop:2 }}>Case No. {b.caseNumber} &nbsp;·&nbsp; {b.incidentDate}</p>
              </div>
              <StatusBadge status={b.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
