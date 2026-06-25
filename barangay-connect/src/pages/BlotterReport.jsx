import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { colors, s } from "../styles.jsx";

const incidentTypes = ["Physical Altercation / Assault","Verbal Abuse / Threat","Noise Complaint","Property Damage / Vandalism","Theft / Robbery","Trespassing","Domestic Disturbance","Road Accident","Other"];
function generateCaseNo() { const now = new Date(); return `BLT-${now.getFullYear()}-${String(Date.now()).slice(-5)}`; }

export default function BlotterReport() {
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ incidentType:"", incidentDate:"", incidentTime:"", incidentLocation:"", respondentName:"", respondentAddress:"", narrative:"" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [caseNo, setCaseNo] = useState("");

  function handleChange(e) { setForm(p => ({ ...p, [e.target.name]: e.target.value })); }

  async function handleSubmit(e) {
    e.preventDefault(); setLoading(true);
    const cn = generateCaseNo();
    try {
      await addDoc(collection(db, "blotterReports"), { userId: currentUser.uid, complainantName: userProfile.fullName, complainantAddress: userProfile.address, complainantContact: userProfile.contactNumber, ...form, caseNumber: cn, status: "filed", createdAt: new Date().toISOString(), timestamp: serverTimestamp() });
      setCaseNo(cn); setSuccess(true);
    } catch(e) { console.error(e); }
    setLoading(false);
  }

  if (success) return (
    <div style={s.page}><Navbar />
      <div style={{ maxWidth: 460, margin: '60px auto', padding: '0 24px', textAlign: 'center' }}>
        <div style={s.card}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
          <h2 style={{ ...s.sectionTitle, textAlign: 'center' }}>Blotter Filed</h2>
          <p style={{ color: colors.textLight, fontSize: 14, marginBottom: 20 }}>Your incident report has been officially recorded.</p>
          <div style={{ backgroundColor: '#f9fafb', borderRadius: 10, padding: 16, marginBottom: 20 }}>
            <p style={{ fontSize: 12, color: colors.textLight, marginBottom: 4 }}>Case Number</p>
            <p style={{ fontSize: 22, fontWeight: 900, color: colors.navy }}>{caseNo}</p>
          </div>
          <button onClick={() => navigate("/dashboard")} style={{ ...s.btnPrimary, width: '100%', textAlign: 'center', padding: '13px 24px' }}>Go to Dashboard</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={s.page}><Navbar />
      <div style={s.container}>
        <h1 style={s.sectionTitle}>File a Blotter Report</h1>
        <p style={s.sectionSub}>Record an incident for official barangay documentation. All information is kept confidential.</p>
        <div style={s.card}>
          <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 14, marginBottom: 20 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: colors.navy, marginBottom: 2 }}>Complainant (You)</p>
            <p style={{ fontSize: 13, color: '#374151' }}>{userProfile?.fullName} · {userProfile?.address}</p>
          </div>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>Type of Incident <span style={{ color: colors.crimson }}>*</span></label>
              <select name="incidentType" value={form.incidentType} onChange={handleChange} style={s.select} required>
                <option value="">Select incident type</option>
                {incidentTypes.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div style={{ ...s.grid2, marginBottom: 16 }}>
              <div>
                <label style={s.label}>Date of Incident <span style={{ color: colors.crimson }}>*</span></label>
                <input name="incidentDate" type="date" value={form.incidentDate} onChange={handleChange} style={s.input} required />
              </div>
              <div>
                <label style={s.label}>Time of Incident</label>
                <input name="incidentTime" type="time" value={form.incidentTime} onChange={handleChange} style={s.input} />
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>Location of Incident <span style={{ color: colors.crimson }}>*</span></label>
              <input name="incidentLocation" value={form.incidentLocation} onChange={handleChange} style={s.input} placeholder="e.g., Purok 3, near the covered court" required />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>Name of Respondent (if known)</label>
              <input name="respondentName" value={form.respondentName} onChange={handleChange} style={s.input} placeholder="Full name of person being complained against" />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>Respondent's Address (if known)</label>
              <input name="respondentAddress" value={form.respondentAddress} onChange={handleChange} style={s.input} placeholder="Address of respondent" />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={s.label}>Narrative / Description <span style={{ color: colors.crimson }}>*</span></label>
              <textarea name="narrative" value={form.narrative} onChange={handleChange} style={{ ...s.textarea, minHeight: 140 }} placeholder="Describe in detail what happened..." required />
            </div>
            <button type="submit" disabled={loading} style={{ ...s.btnPrimary, width: '100%', textAlign: 'center', padding: '13px 24px' }}>
              {loading ? "Filing report..." : "Submit Blotter Report"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
