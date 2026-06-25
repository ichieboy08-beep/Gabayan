import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { colors, s } from "../styles.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [address, setAddress] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [purok, setPurok] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (password !== confirmPassword) return setError("Passwords do not match.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    setLoading(true); setError("");
    try {
      await register(email, password, { fullName, address, contactNumber, purok });
      navigate("/dashboard");
    } catch (err) { setError(err.message); }
    setLoading(false);
  }

  return (
    <div style={s.page}>
      <Navbar />
      <div style={{ maxWidth: 520, margin: '40px auto', padding: '0 24px' }}>
        <div style={s.card}>
          <h2 style={s.sectionTitle}>Create Your Gabayan Account</h2>
          <p style={s.sectionSub}>Register to access all barangay services through Gabayan.</p>
          {error && <div style={s.errorBox}>{error}</div>}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>Full Name <span style={{ color: colors.crimson }}>*</span></label>
              <input value={fullName} onChange={e => setFullName(e.target.value)} style={s.input} placeholder="Juan Dela Cruz" required />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>Email Address <span style={{ color: colors.crimson }}>*</span></label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} style={s.input} placeholder="juan@email.com" required />
            </div>
            <div style={{ ...s.grid2, marginBottom: 16 }}>
              <div>
                <label style={s.label}>Purok / Zone <span style={{ color: colors.crimson }}>*</span></label>
                <input value={purok} onChange={e => setPurok(e.target.value)} style={s.input} placeholder="Purok 1" required />
              </div>
              <div>
                <label style={s.label}>Contact Number <span style={{ color: colors.crimson }}>*</span></label>
                <input value={contactNumber} onChange={e => setContactNumber(e.target.value)} style={s.input} placeholder="09XX-XXX-XXXX" required />
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>Complete Address <span style={{ color: colors.crimson }}>*</span></label>
              <input value={address} onChange={e => setAddress(e.target.value)} style={s.input} placeholder="House No., Street, Barangay" required />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={s.label}>Password <span style={{ color: colors.crimson }}>*</span></label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={s.input} placeholder="At least 6 characters" required />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={s.label}>Confirm Password <span style={{ color: colors.crimson }}>*</span></label>
              <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} style={s.input} placeholder="Re-enter password" required />
            </div>
            <button type="submit" disabled={loading} style={{ ...s.btnPrimary, width: '100%', textAlign: 'center', padding: '13px 24px', fontSize: 15, marginTop: 8 }}>
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>
          <p style={{ textAlign: 'center', fontSize: 13, color: colors.textLight, marginTop: 20 }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: colors.navy, fontWeight: 700, textDecoration: 'none' }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
