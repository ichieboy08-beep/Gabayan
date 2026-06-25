import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { db } from "../../firebase/config";
import { collection, getDocs, updateDoc, doc, orderBy, query } from "firebase/firestore";
import { colors, s, StatusBadge } from "../../styles.jsx";

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState("all");

  async function load() {
    const q = query(collection(db,"appointments"), orderBy("date","asc"));
    const snap = await getDocs(q);
    setAppointments(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  }
  useEffect(() => { load(); }, []);

  async function updateStatus(id, status) {
    await updateDoc(doc(db,"appointments",id), { status });
    setAppointments(prev => prev.map(a => a.id===id ? {...a,status} : a));
  }

  const filtered = filter === "all" ? appointments : appointments.filter(a => a.status === filter);

  return (
    <div style={s.page}><Navbar />
      <div style={s.containerWide}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:24 }}>
          <div><h1 style={s.sectionTitle}>Appointments</h1><p style={s.sectionSub}>Manage resident appointment requests.</p></div>
          <Link to="/admin" style={s.btnOutline}>← Back</Link>
        </div>
        <div style={{ display:'flex', gap:8, marginBottom:20, flexWrap:'wrap' }}>
          {["all","pending","confirmed","completed","cancelled"].map(st => (
            <button key={st} onClick={() => setFilter(st)} style={{ padding:'7px 14px', borderRadius:8, fontSize:13, fontWeight:600, cursor:'pointer', border:`1.5px solid ${filter===st?colors.navy:colors.border}`, backgroundColor:filter===st?colors.navy:'white', color:filter===st?'white':colors.textMid, fontFamily:"'Inter',sans-serif", textTransform:'capitalize' }}>{st}</button>
          ))}
        </div>
        <div style={s.card}>
          {filtered.length === 0 ? <p style={{ color:colors.textXlight, textAlign:'center', padding:48, fontSize:14 }}>No appointments found.</p> : (
            <div style={{ overflowX:'auto' }}>
              <table style={{ width:'100%', borderCollapse:'collapse', fontSize:14 }}>
                <thead>
                  <tr style={{ borderBottom:`2px solid ${colors.border}` }}>
                    {["Resident","Appointment Type","Date","Time","Notes","Status","Actions"].map(h => (
                      <th key={h} style={{ textAlign:'left', padding:'10px 12px', fontSize:11, fontWeight:700, color:colors.textLight, textTransform:'uppercase' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(a => (
                    <tr key={a.id} style={{ borderBottom:`1px solid ${colors.border}` }}>
                      <td style={{ padding:'12px' }}><p style={{ fontWeight:700 }}>{a.fullName}</p><p style={{ fontSize:12, color:colors.textXlight }}>{a.contactNumber}</p></td>
                      <td style={{ padding:'12px', fontSize:13, color:colors.textMid }}>{a.appointmentType}</td>
                      <td style={{ padding:'12px', fontWeight:700, color:colors.navy }}>{a.date}</td>
                      <td style={{ padding:'12px', color:colors.textMid }}>{a.time}</td>
                      <td style={{ padding:'12px', fontSize:12, color:colors.textLight, maxWidth:160 }}>{a.notes || "—"}</td>
                      <td style={{ padding:'12px' }}><StatusBadge status={a.status} /></td>
                      <td style={{ padding:'12px' }}>
                        <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                          {a.status === "pending" && (<><button onClick={() => updateStatus(a.id,"confirmed")} style={s.btnSuccess}>Confirm</button><button onClick={() => updateStatus(a.id,"cancelled")} style={s.btnDanger}>Cancel</button></>)}
                          {a.status === "confirmed" && <button onClick={() => updateStatus(a.id,"completed")} style={{ ...s.btnSuccess, backgroundColor:'#1e40af' }}>Done</button>}
                          {(a.status==="completed"||a.status==="cancelled") && <span style={{ fontSize:12, color:colors.textXlight }}>—</span>}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
