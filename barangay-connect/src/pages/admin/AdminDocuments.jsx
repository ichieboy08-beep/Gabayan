import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { db } from "../../firebase/config";
import { collection, getDocs, updateDoc, doc, orderBy, query } from "firebase/firestore";
import { colors, s, StatusBadge } from "../../styles.jsx";

export default function AdminDocuments() {
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState("all");

  async function load() {
    const q = query(collection(db,"documentRequests"), orderBy("createdAt","desc"));
    const snap = await getDocs(q);
    setRequests(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  }
  useEffect(() => { load(); }, []);

  async function updateStatus(id, status) {
    await updateDoc(doc(db,"documentRequests",id), { status });
    setRequests(prev => prev.map(r => r.id === id ? {...r, status} : r));
  }

  const filtered = filter === "all" ? requests : requests.filter(r => r.status === filter);

  return (
    <div style={s.page}><Navbar />
      <div style={s.containerWide}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 24 }}>
          <div><h1 style={s.sectionTitle}>Document Requests</h1><p style={s.sectionSub}>Review and process resident document requests.</p></div>
          <Link to="/admin" style={s.btnOutline}>← Back</Link>
        </div>
        <div style={{ display:'flex', gap: 8, marginBottom: 20, flexWrap:'wrap' }}>
          {["all","pending","approved","rejected","completed"].map(st => (
            <button key={st} onClick={() => setFilter(st)} style={{ padding:'7px 14px', borderRadius:8, fontSize:13, fontWeight:600, cursor:'pointer', border:`1.5px solid ${filter===st?colors.navy:colors.border}`, backgroundColor:filter===st?colors.navy:'white', color:filter===st?'white':colors.textMid, fontFamily:"'Inter',sans-serif" }}>
              {st.charAt(0).toUpperCase()+st.slice(1)}
            </button>
          ))}
        </div>
        <div style={s.card}>
          {filtered.length === 0 ? <p style={{ color:colors.textXlight, fontSize:14, textAlign:'center', padding:40 }}>No requests found.</p> : (
            <div style={{ overflowX:'auto' }}>
              <table style={{ width:'100%', borderCollapse:'collapse', fontSize:14 }}>
                <thead>
                  <tr style={{ borderBottom:`2px solid ${colors.border}` }}>
                    {["Resident","Document Type","Reference","Date Filed","Status","Actions"].map(h => (
                      <th key={h} style={{ textAlign:'left', padding:'10px 12px', fontSize:11, fontWeight:700, color:colors.textLight, textTransform:'uppercase', letterSpacing:'0.05em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(r => (
                    <tr key={r.id} style={{ borderBottom:`1px solid ${colors.border}` }}>
                      <td style={{ padding:'12px', verticalAlign:'middle' }}>
                        <p style={{ fontWeight:700, color:colors.textDark }}>{r.fullName}</p>
                        <p style={{ fontSize:12, color:colors.textXlight }}>{r.contactNumber}</p>
                      </td>
                      <td style={{ padding:'12px', color:colors.textMid }}>{r.documentType}</td>
                      <td style={{ padding:'12px', fontFamily:'monospace', fontSize:13, color:colors.textLight }}>{r.referenceNumber}</td>
                      <td style={{ padding:'12px', color:colors.textLight, fontSize:13 }}>{r.createdAt?.substring(0,10)}</td>
                      <td style={{ padding:'12px' }}><StatusBadge status={r.status} /></td>
                      <td style={{ padding:'12px' }}>
                        {r.status === "pending" && (
                          <div style={{ display:'flex', gap:8 }}>
                            <button onClick={() => updateStatus(r.id,"approved")} style={s.btnSuccess}>Approve</button>
                            <button onClick={() => updateStatus(r.id,"rejected")} style={s.btnDanger}>Reject</button>
                          </div>
                        )}
                        {r.status === "approved" && <button onClick={() => updateStatus(r.id,"completed")} style={{ ...s.btnSuccess, backgroundColor:'#1e40af' }}>Mark Done</button>}
                        {(r.status === "rejected" || r.status === "completed") && <span style={{ fontSize:12, color:colors.textXlight }}>—</span>}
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
