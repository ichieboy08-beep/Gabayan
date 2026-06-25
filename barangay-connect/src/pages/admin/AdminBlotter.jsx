import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { db } from "../../firebase/config";
import { collection, getDocs, updateDoc, doc, orderBy, query } from "firebase/firestore";
import { colors, s, StatusBadge } from "../../styles.jsx";

export default function AdminBlotter() {
  const [reports, setReports] = useState([]);
  const [selected, setSelected] = useState(null);

  async function load() {
    const q = query(collection(db,"blotterReports"), orderBy("createdAt","desc"));
    const snap = await getDocs(q);
    setReports(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  }
  useEffect(() => { load(); }, []);

  async function updateStatus(id, status) {
    await updateDoc(doc(db,"blotterReports",id), { status });
    setReports(prev => prev.map(r => r.id===id ? {...r,status} : r));
    if (selected?.id === id) setSelected(p => ({...p, status}));
  }

  return (
    <div style={s.page}><Navbar />
      <div style={s.containerWide}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 24 }}>
          <div><h1 style={s.sectionTitle}>Blotter Reports</h1><p style={s.sectionSub}>Review and manage filed incident reports.</p></div>
          <Link to="/admin" style={s.btnOutline}>← Back</Link>
        </div>
        <div style={{ display:'grid', gridTemplateColumns: selected ? '1fr 1fr' : '1fr', gap: 20 }}>
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            {reports.length === 0 && <div style={{ ...s.card, textAlign:'center', padding:48 }}><p style={{ color:colors.textXlight }}>No blotter reports filed yet.</p></div>}
            {reports.map(r => (
              <div key={r.id} onClick={() => setSelected(r)} style={{ ...s.card, cursor:'pointer', border:`2px solid ${selected?.id===r.id?colors.navy:colors.border}`, marginBottom:0 }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8 }}>
                  <span style={{ fontSize:11, fontFamily:'monospace', color:colors.textLight }}>{r.caseNumber}</span>
                  <StatusBadge status={r.status} />
                </div>
                <p style={{ fontWeight:700, fontSize:15, color:colors.textDark, marginBottom:4 }}>{r.incidentType}</p>
                <p style={{ fontSize:13, color:colors.textLight }}>{r.complainantName} · {r.incidentDate}</p>
                <p style={{ fontSize:12, color:colors.textXlight, marginTop:4 }}>{r.incidentLocation}</p>
              </div>
            ))}
          </div>
          {selected && (
            <div style={{ ...s.card, position:'sticky', top:80, alignSelf:'start' }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
                <h2 style={{ fontSize:18, fontWeight:800, color:colors.navy }}>Case Details</h2>
                <button onClick={() => setSelected(null)} style={{ background:'none', border:'none', cursor:'pointer', color:colors.textLight, fontSize:18 }}>✕</button>
              </div>
              {[["Case Number",selected.caseNumber],["Incident Type",selected.incidentType],["Date",selected.incidentDate],["Time",selected.incidentTime||"Not specified"],["Location",selected.incidentLocation]].map(([k,v]) => (
                <div key={k} style={{ marginBottom:12 }}>
                  <p style={{ fontSize:11, color:colors.textXlight, marginBottom:2, textTransform:'uppercase', fontWeight:700 }}>{k}</p>
                  <p style={{ fontSize:14, fontWeight:600, color:colors.textDark }}>{v}</p>
                </div>
              ))}
              <div style={{ ...s.divider }} />
              <p style={{ fontSize:11, color:colors.textXlight, marginBottom:4, textTransform:'uppercase', fontWeight:700 }}>Complainant</p>
              <p style={{ fontSize:14, fontWeight:700 }}>{selected.complainantName}</p>
              <p style={{ fontSize:13, color:colors.textLight }}>{selected.complainantAddress} · {selected.complainantContact}</p>
              {selected.respondentName && (<><div style={s.divider} /><p style={{ fontSize:11, color:colors.textXlight, marginBottom:4, textTransform:'uppercase', fontWeight:700 }}>Respondent</p><p style={{ fontSize:14, fontWeight:700 }}>{selected.respondentName}</p><p style={{ fontSize:13, color:colors.textLight }}>{selected.respondentAddress}</p></>)}
              <div style={s.divider} />
              <p style={{ fontSize:11, color:colors.textXlight, marginBottom:6, textTransform:'uppercase', fontWeight:700 }}>Narrative</p>
              <p style={{ fontSize:14, color:colors.textMid, lineHeight:1.6, backgroundColor:'#f9fafb', borderRadius:8, padding:12 }}>{selected.narrative}</p>
              <div style={s.divider} />
              <p style={{ fontSize:11, color:colors.textXlight, marginBottom:8, textTransform:'uppercase', fontWeight:700 }}>Update Status</p>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                {["filed","under investigation","resolved","dismissed"].map(st => (
                  <button key={st} onClick={() => updateStatus(selected.id, st)} style={{ padding:'9px', borderRadius:8, fontSize:12, fontWeight:700, cursor:'pointer', border:`2px solid ${selected.status===st?colors.navy:colors.border}`, backgroundColor:selected.status===st?colors.navy:'white', color:selected.status===st?'white':colors.textMid, fontFamily:"'Inter',sans-serif", textTransform:'capitalize' }}>{st}</button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
