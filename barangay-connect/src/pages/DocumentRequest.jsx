import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { colors, s } from "../styles.jsx";

const documentTypes = [
  { label: "Barangay Clearance", fee: 50, requiresPayment: true },
  { label: "Certificate of Indigency", fee: 0, requiresPayment: false },
  { label: "Certificate of Residency", fee: 50, requiresPayment: true },
  { label: "Barangay Business Permit", fee: 300, requiresPayment: true },
  { label: "Certificate of Good Moral Character", fee: 50, requiresPayment: true },
  { label: "Barangay ID", fee: 100, requiresPayment: true },
];

function generateRef() { return "BC-" + Date.now().toString().slice(-8); }

export default function DocumentRequest() {
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState(null);
  const [purpose, setPurpose] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [refNum, setRefNum] = useState("");

  async function handleSubmit() {
    setLoading(true);
    const ref = generateRef();
    try {
      await addDoc(collection(db, "documentRequests"), {
        userId: currentUser.uid, fullName: userProfile.fullName,
        address: userProfile.address, contactNumber: userProfile.contactNumber,
        documentType: selected.label, purpose, fee: selected.fee,
        requiresPayment: selected.requiresPayment, status: "pending",
        referenceNumber: ref, createdAt: new Date().toISOString(), timestamp: serverTimestamp(),
      });
      setRefNum(ref); setSuccess(true);
    } catch (e) { console.error(e); }
    setLoading(false);
  }

  if (success) return (
    <div style={s.page}><Navbar />
      <div style={{ maxWidth: 460, margin: '60px auto', padding: '0 24px', textAlign: 'center' }}>
        <div style={s.card}>
          <div style={{ width: 64, height: 64, backgroundColor: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 28 }}>✓</div>
          <h2 style={{ ...s.sectionTitle, textAlign: 'center' }}>Request Submitted!</h2>
          <p style={{ color: colors.textLight, fontSize: 14, marginBottom: 20 }}>Your request has been received and is under review.</p>
          <div style={{ backgroundColor: '#f9fafb', borderRadius: 10, padding: 16, marginBottom: 20 }}>
            <p style={{ fontSize: 12, color: colors.textLight, marginBottom: 4 }}>Reference Number</p>
            <p style={{ fontSize: 22, fontWeight: 900, color: colors.navy }}>{refNum}</p>
          </div>
          <p style={{ fontSize: 13, color: colors.textXlight, marginBottom: 20 }}>You will be notified once your request is approved.</p>
          <button onClick={() => navigate("/dashboard")} style={{ ...s.btnPrimary, width: '100%', textAlign: 'center', padding: '13px 24px' }}>Go to Dashboard</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={s.page}><Navbar />
      <div style={s.container}>
        <h1 style={s.sectionTitle}>Document Request</h1>
        <p style={s.sectionSub}>Select the document you need and complete the request form.</p>

        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {documentTypes.map(doc => (
              <button key={doc.label} onClick={() => { setSelected(doc); setStep(2); }} style={{
                backgroundColor: 'white', border: `1.5px solid ${colors.border}`, borderRadius: 12,
                padding: '18px 20px', textAlign: 'left', cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'space-between', transition: 'border-color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = colors.navy}
                onMouseLeave={e => e.currentTarget.style.borderColor = colors.border}
              >
                <div>
                  <p style={{ fontWeight: 700, fontSize: 15, color: colors.textDark, marginBottom: 3 }}>{doc.label}</p>
                  <p style={{ fontSize: 12, color: colors.textLight }}>{doc.requiresPayment ? `Processing fee: PHP ${doc.fee}.00` : "Free of charge"}</p>
                </div>
                <span style={{ color: colors.navy, fontSize: 18 }}>→</span>
              </button>
            ))}
          </div>
        )}

        {step === 2 && selected && (
          <div style={s.card}>
            <button onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: colors.navy, fontWeight: 700, fontSize: 13, cursor: 'pointer', marginBottom: 16, padding: 0 }}>← Back</button>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: colors.navy, marginBottom: 4 }}>{selected.label}</h2>
            <p style={{ fontSize: 13, color: colors.textLight, marginBottom: 24 }}>
              {selected.requiresPayment ? `Processing fee: PHP ${selected.fee}.00` : "This document is free of charge."}
            </p>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>Full Name</label>
              <input style={{ ...s.input, backgroundColor: '#f9fafb' }} value={userProfile?.fullName || ""} readOnly />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>Address</label>
              <input style={{ ...s.input, backgroundColor: '#f9fafb' }} value={userProfile?.address || ""} readOnly />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>Contact Number</label>
              <input style={{ ...s.input, backgroundColor: '#f9fafb' }} value={userProfile?.contactNumber || ""} readOnly />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={s.label}>Purpose of Request <span style={{ color: colors.crimson }}>*</span></label>
              <textarea style={s.textarea} rows={3} placeholder="e.g., For employment purposes, For loan application..." value={purpose} onChange={e => setPurpose(e.target.value)} required />
            </div>
            <button onClick={handleSubmit} disabled={loading || !purpose.trim()} style={{ ...s.btnPrimary, width: '100%', textAlign: 'center', padding: '13px 24px', opacity: (!purpose.trim() || loading) ? 0.5 : 1 }}>
              {loading ? "Submitting..." : "Submit Request"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
