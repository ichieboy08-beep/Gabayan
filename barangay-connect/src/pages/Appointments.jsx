import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase/config";
import { collection, addDoc, query, where, getDocs, serverTimestamp } from "firebase/firestore";
import { colors, s } from "../styles.jsx";

const appointmentTypes = ["Consultation with Barangay Captain","Barangay Health Center Visit","Lupon Tagapamayapa (Mediation)","Barangay Business Inquiry","General Inquiry / Assistance"];
const timeSlots = ["08:00 AM","09:00 AM","10:00 AM","11:00 AM","01:00 PM","02:00 PM","03:00 PM","04:00 PM"];

export default function Appointments() {
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ appointmentType:"", date:"", time:"", notes:"" });
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!form.date) return;
    async function fetchBooked() {
      const q = query(collection(db, "appointments"), where("date","==",form.date));
      const snap = await getDocs(q);
      setBookedSlots(snap.docs.map(d => d.data().time));
    }
    fetchBooked();
  }, [form.date]);

  async function handleSubmit(e) {
    e.preventDefault(); setLoading(true);
    try {
      await addDoc(collection(db, "appointments"), { userId: currentUser.uid, fullName: userProfile.fullName, contactNumber: userProfile.contactNumber, ...form, status: "pending", createdAt: new Date().toISOString(), timestamp: serverTimestamp() });
      setSuccess(true);
    } catch(e) { console.error(e); }
    setLoading(false);
  }

  if (success) return (
    <div style={s.page}><Navbar />
      <div style={{ maxWidth: 460, margin: '60px auto', padding: '0 24px', textAlign: 'center' }}>
        <div style={s.card}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📅</div>
          <h2 style={{ ...s.sectionTitle, textAlign: 'center' }}>Appointment Requested</h2>
          <p style={{ color: colors.textLight, fontSize: 14, marginBottom: 8 }}>Your appointment for <strong>{form.date}</strong> at <strong>{form.time}</strong> has been submitted.</p>
          <p style={{ color: colors.textXlight, fontSize: 13, marginBottom: 24 }}>Please wait for confirmation from the barangay office.</p>
          <button onClick={() => navigate("/dashboard")} style={{ ...s.btnPrimary, width: '100%', textAlign: 'center', padding: '13px 24px' }}>Go to Dashboard</button>
        </div>
      </div>
    </div>
  );

  const minDate = new Date().toISOString().split("T")[0];

  return (
    <div style={s.page}><Navbar />
      <div style={s.container}>
        <h1 style={s.sectionTitle}>Book an Appointment</h1>
        <p style={s.sectionSub}>Schedule a visit or consultation with barangay officials.</p>
        <div style={s.card}>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>Appointment Type <span style={{ color: colors.crimson }}>*</span></label>
              <select value={form.appointmentType} onChange={e => setForm(p => ({...p, appointmentType: e.target.value}))} style={s.select} required>
                <option value="">Select type</option>
                {appointmentTypes.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>Preferred Date <span style={{ color: colors.crimson }}>*</span></label>
              <input type="date" min={minDate} value={form.date} onChange={e => setForm(p => ({...p, date: e.target.value, time: ""}))} style={s.input} required />
            </div>
            {form.date && (
              <div style={{ marginBottom: 16 }}>
                <label style={s.label}>Select Time Slot <span style={{ color: colors.crimson }}>*</span></label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                  {timeSlots.map(slot => {
                    const isBooked = bookedSlots.includes(slot);
                    const isSelected = form.time === slot;
                    return (
                      <button type="button" key={slot} disabled={isBooked} onClick={() => setForm(p => ({...p, time: slot}))} style={{
                        padding: '10px 4px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: isBooked ? 'not-allowed' : 'pointer',
                        border: `2px solid ${isSelected ? colors.navy : isBooked ? '#e5e7eb' : '#d1d5db'}`,
                        backgroundColor: isSelected ? colors.navy : isBooked ? '#f9fafb' : 'white',
                        color: isSelected ? 'white' : isBooked ? '#d1d5db' : '#374151',
                        fontFamily: "'Inter', sans-serif",
                      }}>
                        {isBooked ? "Taken" : slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            <div style={{ marginBottom: 24 }}>
              <label style={s.label}>Additional Notes</label>
              <textarea value={form.notes} onChange={e => setForm(p => ({...p, notes: e.target.value}))} style={s.textarea} rows={3} placeholder="Optional: describe the purpose of your visit" />
            </div>
            <button type="submit" disabled={loading || !form.time || !form.appointmentType} style={{ ...s.btnPrimary, width: '100%', textAlign: 'center', padding: '13px 24px', opacity: (!form.time || !form.appointmentType || loading) ? 0.5 : 1 }}>
              {loading ? "Booking..." : "Confirm Appointment Request"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
