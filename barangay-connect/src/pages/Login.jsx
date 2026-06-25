import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { colors, s } from "../styles.jsx";
import gabayanLogo from "../assets/gabayan-logo.png";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true); setError("");
    try { await login(email, password); navigate("/dashboard"); }
    catch { setError("Invalid email or password. Please try again."); }
    setLoading(false);
  }

  return (
    <div style={s.page}>
      <Navbar />
      <div style={{ display:'flex', minHeight:'calc(100vh - 68px)' }}>
        {/* Left photo panel */}
        <div style={{ flex:1, position:'relative', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden', minHeight:400 }}>
          <div style={{ position:'absolute', inset:0, backgroundImage:`url(https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80)`, backgroundSize:'cover', backgroundPosition:'center', filter:'brightness(0.4)' }} />
          <div style={{ position:'absolute', inset:0, background:`linear-gradient(135deg, rgba(37,99,168,0.85) 0%, rgba(42,157,110,0.7) 100%)` }} />
          <div style={{ position:'relative', textAlign:'center', color:'white', padding:40 }}>
            <div style={{ width:70, height:70, background:'rgba(255,255,255,0.2)', borderRadius:20, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px', border:'2px solid rgba(255,255,255,0.4)' }}>
              <img src={gabayanLogo} alt="Gabayan" style={{ width:48, height:48, objectFit:"contain", objectFit:"contain" }} />
            </div>
            <h2 style={{ fontSize:28, fontWeight:900, marginBottom:4 }}>Gabayan</h2><p style={{ fontSize:12, opacity:0.8, letterSpacing:"0.08em", marginBottom:12 }}>GABAY SA BAYAN</p>
            <p style={{ fontSize:15, opacity:0.85, lineHeight:1.7, maxWidth:280, margin:'0 auto' }}>Your trusted digital gateway to all barangay services.</p>
            <div style={{ marginTop:32, display:'flex', flexDirection:'column', gap:12 }}>
              {["Request documents online","File blotter reports","Book appointments","Pay for services digitally"].map(f => (
                <div key={f} style={{ display:'flex', alignItems:'center', gap:10, fontSize:14, opacity:0.9 }}>
                  <div style={{ width:20, height:20, backgroundColor:'#86efac', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={colors.navy} strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'40px 28px', backgroundColor:colors.pastelBlueLight }}>
          <div style={{ width:'100%', maxWidth:420 }}>
            <div style={{ ...s.card, margin:0 }}>
              <h2 style={{ ...s.sectionTitle, marginBottom:6 }}>Welcome Back</h2>
              <p style={{ color:colors.textLight, fontSize:14, marginBottom:24 }}>Sign in to access your barangay services.</p>
              {error && <div style={s.errorBox}>{error}</div>}
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom:16 }}>
                  <label style={s.label}>Email Address</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} style={s.input} placeholder="juan@email.com" required />
                </div>
                <div style={{ marginBottom:24 }}>
                  <label style={s.label}>Password</label>
                  <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={s.input} placeholder="Your password" required />
                </div>
                <button type="submit" disabled={loading} style={{ ...s.btnPrimary, width:'100%', textAlign:'center', padding:'14px 24px', fontSize:15, background:`linear-gradient(135deg, ${colors.navy}, ${colors.forest})`, border:'none', borderRadius:12 }}>
                  {loading ? "Signing in..." : "Sign In"}
                </button>
              </form>
              <p style={{ textAlign:'center', fontSize:13, color:colors.textLight, marginTop:20 }}>
                Don't have an account?{' '}
                <Link to="/register" style={{ color:colors.navy, fontWeight:700, textDecoration:'none' }}>Register here</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
