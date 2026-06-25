import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/config";
import { doc, getDoc, addDoc, updateDoc, collection, serverTimestamp } from "firebase/firestore";
import { colors, s } from "../styles.jsx";

const paymentMethods = [
  { id:"gcash", label:"GCash", icon:"📱", desc:"Pay via GCash mobile wallet" },
  { id:"maya", label:"Maya", icon:"💙", desc:"Pay via Maya (formerly PayMaya)" },
  { id:"bank", label:"Online Bank Transfer", icon:"🏦", desc:"BDO, BPI, Metrobank, or UnionBank" },
  { id:"cash", label:"Cash upon Pickup", icon:"💵", desc:"Pay at the barangay hall when claiming" },
];
function generateOR() { return "OR-" + Date.now().toString().slice(-8); }

export default function Payment() {
  const { requestId } = useParams();
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [method, setMethod] = useState("");
  const [referenceInput, setReferenceInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [receiptNo, setReceiptNo] = useState("");

  useEffect(() => {
    async function load() {
      const snap = await getDoc(doc(db, "documentRequests", requestId));
      if (snap.exists()) setRequest({ id: snap.id, ...snap.data() });
    }
    load();
  }, [requestId]);

  async function handlePayment() {
    if (!method) return;
    setLoading(true);
    const or = generateOR();
    try {
      await addDoc(collection(db, "payments"), { userId: currentUser.uid, fullName: userProfile.fullName, requestId, documentType: request.documentType, amount: request.fee, paymentMethod: method, referenceNumber: method !== "cash" ? referenceInput : "Cash payment", receiptNumber: or, status: method === "cash" ? "pending_cash" : "paid", createdAt: new Date().toISOString(), timestamp: serverTimestamp() });
      await updateDoc(doc(db, "documentRequests", requestId), { paymentStatus: method === "cash" ? "pending_cash" : "paid", receiptNumber: or });
      setReceiptNo(or); setSuccess(true);
    } catch(e) { console.error(e); }
    setLoading(false);
  }

  if (!request) return <div style={s.page}><Navbar /><div style={{ textAlign:'center', padding: 60, color: colors.textLight }}>Loading...</div></div>;

  if (success) return (
    <div style={s.page}><Navbar />
      <div style={{ maxWidth: 460, margin: '60px auto', padding: '0 24px', textAlign: 'center' }}>
        <div style={s.card}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
          <h2 style={{ ...s.sectionTitle, textAlign: 'center' }}>Payment {method === "cash" ? "Recorded" : "Received"}</h2>
          <p style={{ color: colors.textLight, fontSize: 14, marginBottom: 20 }}>
            {method === "cash" ? "Bring this receipt number when claiming at the barangay hall." : "Your payment has been processed successfully."}
          </p>
          <div style={{ backgroundColor: '#f9fafb', borderRadius: 12, padding: 16, marginBottom: 20, textAlign: 'left' }}>
            {[["Document", request.documentType],["Amount Paid", `PHP ${request.fee}.00`],["Payment Method", method.toUpperCase()],["Receipt No.", receiptNo]].map(([k,v]) => (
              <div key={k} style={{ display:'flex', justifyContent:'space-between', marginBottom: 8, fontSize: 13 }}>
                <span style={{ color: colors.textLight }}>{k}</span>
                <span style={{ fontWeight: 700, color: k === "Receipt No." ? colors.navy : colors.textDark }}>{v}</span>
              </div>
            ))}
          </div>
          <button onClick={() => navigate("/dashboard")} style={{ ...s.btnPrimary, width: '100%', textAlign: 'center', padding: '13px 24px' }}>Back to Dashboard</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={s.page}><Navbar />
      <div style={{ maxWidth: 520, margin: '0 auto', padding: '40px 24px' }}>
        <h1 style={s.sectionTitle}>Payment</h1>
        <p style={s.sectionSub}>Complete payment for your document request.</p>

        <div style={s.card}>
          <h3 style={{ fontWeight: 700, color: colors.textDark, marginBottom: 14 }}>Order Summary</h3>
          {[["Document", request.documentType],["Reference No.", request.referenceNumber]].map(([k,v]) => (
            <div key={k} style={{ display:'flex', justifyContent:'space-between', fontSize: 13, marginBottom: 8 }}>
              <span style={{ color: colors.textLight }}>{k}</span><span style={{ fontWeight: 600 }}>{v}</span>
            </div>
          ))}
          <div style={{ borderTop: `1px solid ${colors.border}`, marginTop: 12, paddingTop: 12, display:'flex', justifyContent:'space-between' }}>
            <span style={{ fontWeight: 800, fontSize: 15 }}>Total Amount</span>
            <span style={{ fontWeight: 900, fontSize: 20, color: colors.navy }}>PHP {request.fee}.00</span>
          </div>
        </div>

        <div style={s.card}>
          <h3 style={{ fontWeight: 700, color: colors.textDark, marginBottom: 14 }}>Select Payment Method</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {paymentMethods.map(m => (
              <button key={m.id} onClick={() => setMethod(m.id)} style={{
                padding: '14px 16px', borderRadius: 12, textAlign: 'left', cursor: 'pointer',
                border: `2px solid ${method === m.id ? colors.navy : colors.border}`,
                backgroundColor: method === m.id ? '#eff6ff' : 'white',
                display: 'flex', alignItems: 'center', gap: 14, fontFamily: "'Inter', sans-serif",
              }}>
                <span style={{ fontSize: 24 }}>{m.icon}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, fontSize: 14, color: colors.textDark, marginBottom: 2 }}>{m.label}</p>
                  <p style={{ fontSize: 12, color: colors.textLight }}>{m.desc}</p>
                </div>
                {method === m.id && <span style={{ color: colors.navy, fontWeight: 900, fontSize: 16 }}>✓</span>}
              </button>
            ))}
          </div>
        </div>

        {method && method !== "cash" && (
          <div style={s.card}>
            <h3 style={{ fontWeight: 700, color: colors.textDark, marginBottom: 8 }}>Transaction Reference</h3>
            <p style={{ fontSize: 12, color: colors.textLight, marginBottom: 12 }}>
              Send PHP {request.fee}.00 to the barangay's {method.toUpperCase()} account then enter the reference number below.
            </p>
            <input style={s.input} placeholder="e.g., 1234567890" value={referenceInput} onChange={e => setReferenceInput(e.target.value)} />
          </div>
        )}

        <button onClick={handlePayment} disabled={!method || loading || (method !== "cash" && !referenceInput.trim())} style={{ ...s.btnPrimary, width: '100%', textAlign: 'center', padding: '14px 24px', fontSize: 15, opacity: (!method || loading || (method !== "cash" && !referenceInput.trim())) ? 0.5 : 1 }}>
          {loading ? "Processing..." : method === "cash" ? "Record Cash Payment" : `Confirm Payment — PHP ${request.fee}.00`}
        </button>
      </div>
    </div>
  );
}
