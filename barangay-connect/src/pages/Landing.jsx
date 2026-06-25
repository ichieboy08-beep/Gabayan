import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import { db } from "../firebase/config";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import gabayanLogo from "../assets/gabayan-logo.png";
import { colors } from "../styles.jsx";

const heroPhoto = "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1600&q=80";

const services = [
  { title:"Document Requests", desc:"Barangay Clearance, Indigency, Residency Certificates, and more.", link:"/document-request", photo:"https://images.unsplash.com/photo-1568219656418-15c329312bf1?w=400&q=80" },
  { title:"Blotter Report",    desc:"File an incident report with complete details and incident location.", link:"/blotter", photo:"https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=400&q=80" },
  { title:"Appointments",      desc:"Schedule a consultation or meeting with barangay officials.", link:"/appointments", photo:"https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&q=80" },
  { title:"Announcements",     desc:"Stay informed on community news, health advisories, and events.", link:"/announcements", photo:"https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&q=80" },
  { title:"Online Payment",    desc:"Pay for barangay services via GCash, Maya, or bank transfer.", link:"/dashboard", photo:"https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&q=80" },
];

const steps = [
  { n:"01", title:"Register", desc:"Create your account with your barangay information.", icon:<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> },
  { n:"02", title:"Request",  desc:"Submit your service request online, any time.", icon:<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> },
  { n:"03", title:"Track",    desc:"Monitor your request status in real time from your dashboard.", icon:<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
  { n:"04", title:"Receive",  desc:"Get your document or appointment confirmation.", icon:<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg> },
];

const catColors = { Health:{bg:'#d1fae5',color:'#065f46'}, Safety:{bg:'#fee2e2',color:'#991b1b'}, Events:{bg:'#dbeafe',color:'#1e40af'}, "Disaster Preparedness":{bg:'#ffedd5',color:'#9a3412'}, General:{bg:'#f0f9ff',color:'#0369a1'} };

export default function Landing() {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    async function fetch_() {
      try {
        const q = query(collection(db,"announcements"), orderBy("createdAt","desc"), limit(3));
        const snap = await getDocs(q);
        setAnnouncements(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch(e) { console.error(e); }
    }
    fetch_();
  }, []);

  return (
    <div style={{ minHeight:'100vh', backgroundColor: colors.bg, fontFamily:"'Inter', system-ui, sans-serif" }}>
      <Navbar />

      {/* ── HERO ── */}
      <section style={{ position:'relative', minHeight: 560, display:'flex', alignItems:'center', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, backgroundImage:`url(${heroPhoto})`, backgroundSize:'cover', backgroundPosition:'center top', filter:'brightness(0.32)' }} />
        <div style={{ position:'absolute', inset:0, background:`linear-gradient(135deg, rgba(30,79,163,0.88) 0%, rgba(30,125,84,0.78) 100%)` }} />
        <div style={{ position:'relative', width:'100%', maxWidth:860, margin:'0 auto', padding:'64px 20px', textAlign:'center', color:'white' }}>
          {/* Logo in hero */}
          <div style={{ width:100, height:100, borderRadius:'50%', backgroundColor:'white', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px', padding:8, boxShadow:'0 4px 20px rgba(0,0,0,0.25)' }}>
            <img src={gabayanLogo} alt="Gabayan" style={{ width:84, height:84, objectFit:'contain' }} />
          </div>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, backgroundColor:'rgba(255,255,255,0.14)', borderRadius:30, padding:'6px 18px', marginBottom:18, border:'1px solid rgba(255,255,255,0.28)' }}>
            <div style={{ width:8, height:8, backgroundColor:'#6ee7b7', borderRadius:'50%' }} />
            <span style={{ fontSize:11, fontWeight:700, letterSpacing:'0.1em', textTransform:'uppercase' }}>Gabay sa Bayan — Digital Services Portal</span>
          </div>
          <h1 className="hero-title" style={{ fontSize:46, fontWeight:900, lineHeight:1.1, marginBottom:16 }}>
            Your Barangay Services,<br />
            <span style={{ color:'#6ee7b7' }}>Online and Accessible.</span>
          </h1>
          <p style={{ fontSize:17, lineHeight:1.75, maxWidth:540, margin:'0 auto 32px', opacity:0.88 }}>
            Request documents, file incident reports, schedule appointments, and pay for services — no more long queues at the barangay hall.
          </p>
          <div className="hero-buttons" style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
            <Link to="/register" style={{ backgroundColor:'white', color:colors.navy, fontWeight:800, padding:'14px 36px', borderRadius:12, textDecoration:'none', fontSize:15, boxShadow:'0 8px 28px rgba(0,0,0,0.22)' }}>
              Get Started — Free
            </Link>
            <Link to="/login" style={{ background:'rgba(255,255,255,0.14)', backdropFilter:'blur(8px)', color:'white', fontWeight:700, padding:'14px 36px', borderRadius:12, textDecoration:'none', fontSize:15, border:'2px solid rgba(255,255,255,0.35)' }}>
              Sign In
            </Link>
          </div>
          <div className="stats-row" style={{ display:'flex', gap:36, justifyContent:'center', marginTop:48, flexWrap:'wrap' }}>
            {[["100%","Online Services"],["24/7","Available Anytime"],["Real-Time","Status Updates"]].map(([val,label]) => (
              <div key={label} style={{ textAlign:'center' }}>
                <div style={{ fontSize:24, fontWeight:900, color:'#6ee7b7' }}>{val}</div>
                <div style={{ fontSize:12, opacity:0.75, marginTop:2, fontWeight:600 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section style={{ padding:'64px 20px', backgroundColor:colors.pastelBlueLight }}>
        <div style={{ maxWidth:1080, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:44 }}>
            <span style={{ fontSize:11, fontWeight:700, color:colors.forest, letterSpacing:'0.12em', textTransform:'uppercase', backgroundColor:colors.pastelGreen, padding:'4px 14px', borderRadius:20 }}>Our Services</span>
            <h2 style={{ fontSize:32, fontWeight:900, color:colors.navy, marginTop:12, marginBottom:8 }}>Available Barangay Services</h2>
            <p style={{ color:colors.textLight, fontSize:15, maxWidth:480, margin:'0 auto' }}>Everything you need from your barangay, now at your fingertips.</p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:18 }}>
            {services.map(sv => (
              <Link key={sv.title} to={sv.link} style={{ textDecoration:'none' }}>
                <div style={{ backgroundColor:'white', borderRadius:18, overflow:'hidden', border:`1.5px solid ${colors.border}`, boxShadow:'0 4px 14px rgba(37,99,168,0.07)', transition:'all 0.25s', cursor:'pointer', height:'100%' }}
                  onMouseEnter={e => { e.currentTarget.style.transform='translateY(-5px)'; e.currentTarget.style.boxShadow='0 14px 36px rgba(30,79,163,0.16)'; e.currentTarget.style.borderColor=colors.navy; }}
                  onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 14px rgba(37,99,168,0.07)'; e.currentTarget.style.borderColor=colors.border; }}>
                  <div style={{ height:130, overflow:'hidden', position:'relative', flexShrink:0 }}>
                    <img src={sv.photo} alt={sv.title} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e => { e.target.parentNode.style.backgroundColor=colors.pastelBlue; e.target.style.display='none'; }} />
                    <div style={{ position:'absolute', inset:0, background:'linear-gradient(to bottom, transparent 50%, rgba(30,79,163,0.25))' }} />
                  </div>
                  <div style={{ padding:'16px 18px 20px' }}>
                    <h3 style={{ fontWeight:800, color:colors.navy, fontSize:14, marginBottom:7 }}>{sv.title}</h3>
                    <p style={{ color:colors.textLight, fontSize:12, lineHeight:1.6 }}>{sv.desc}</p>
                    <div style={{ marginTop:12, display:'flex', alignItems:'center', gap:5, color:colors.forest, fontWeight:700, fontSize:12 }}>
                      <span>Access now</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ padding:'64px 20px', background:`linear-gradient(135deg, ${colors.pastelGreen} 0%, ${colors.pastelBlue} 100%)` }}>
        <div style={{ maxWidth:900, margin:'0 auto' }}>
          <div style={{ textAlign:'center', marginBottom:44 }}>
            <span style={{ fontSize:11, fontWeight:700, color:colors.navy, letterSpacing:'0.12em', textTransform:'uppercase', backgroundColor:'rgba(255,255,255,0.55)', padding:'4px 14px', borderRadius:20 }}>Simple Process</span>
            <h2 style={{ fontSize:30, fontWeight:900, color:colors.navy, marginTop:12, marginBottom:8 }}>How Gabayan Works</h2>
            <p style={{ color:colors.textMid, fontSize:14 }}>Getting barangay services has never been this simple.</p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:20 }}>
            {steps.map(step => (
              <div key={step.n} style={{ backgroundColor:'rgba(255,255,255,0.72)', backdropFilter:'blur(10px)', borderRadius:18, padding:'24px 18px', textAlign:'center', border:'1.5px solid rgba(255,255,255,0.8)', boxShadow:'0 4px 14px rgba(30,79,163,0.09)' }}>
                <div style={{ width:56, height:56, borderRadius:'50%', background:`linear-gradient(135deg, ${colors.navy}, ${colors.forest})`, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 14px' }}>{step.icon}</div>
                <div style={{ fontSize:10, fontWeight:800, color:colors.forest, letterSpacing:'0.12em', marginBottom:6 }}>STEP {step.n}</div>
                <h3 style={{ fontWeight:800, color:colors.navy, fontSize:16, marginBottom:8 }}>{step.title}</h3>
                <p style={{ color:colors.textMid, fontSize:13, lineHeight:1.6 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ position:'relative', overflow:'hidden', padding:'72px 20px', display:'flex', alignItems:'center', justifyContent:'center' }}>
        <div style={{ position:'absolute', inset:0, backgroundImage:`url(https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1600&q=80)`, backgroundSize:'cover', backgroundPosition:'center', filter:'brightness(0.28)' }} />
        <div style={{ position:'absolute', inset:0, background:`linear-gradient(135deg, rgba(30,125,84,0.82) 0%, rgba(30,79,163,0.82) 100%)` }} />
        <div style={{ position:'relative', textAlign:'center', color:'white' }}>
          <div style={{ width:72, height:72, borderRadius:'50%', backgroundColor:'white', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px', padding:6, boxShadow:'0 4px 16px rgba(0,0,0,0.2)' }}>
            <img src={gabayanLogo} alt="Gabayan" style={{ width:60, height:60, objectFit:'contain' }} />
          </div>
          <h2 style={{ fontSize:30, fontWeight:900, marginBottom:10 }}>Ready to get started?</h2>
          <p style={{ fontSize:15, opacity:0.88, marginBottom:28, maxWidth:420, margin:'0 auto 28px' }}>Join residents already using Gabayan for their barangay needs.</p>
          <Link to="/register" style={{ backgroundColor:'white', color:colors.navy, fontWeight:800, padding:'14px 36px', borderRadius:12, textDecoration:'none', fontSize:15, boxShadow:'0 6px 20px rgba(0,0,0,0.2)', display:'inline-block' }}>
            Create Your Account
          </Link>
        </div>
      </section>

      {/* ── ANNOUNCEMENTS ── */}
      <section style={{ padding:'64px 20px', backgroundColor:colors.white }}>
        <div style={{ maxWidth:820, margin:'0 auto' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:28, flexWrap:'wrap', gap:12 }}>
            <div>
              <h2 style={{ fontSize:26, fontWeight:900, color:colors.navy, marginBottom:4 }}>Latest Announcements</h2>
              <p style={{ color:colors.textLight, fontSize:14 }}>Stay updated on what's happening in your community.</p>
            </div>
            <Link to="/announcements" style={{ color:colors.navy, fontWeight:700, fontSize:13, textDecoration:'none', backgroundColor:colors.pastelBlue, padding:'8px 16px', borderRadius:10, display:'flex', alignItems:'center', gap:6 }}>
              View All
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
          {announcements.length === 0 ? (
            <div style={{ textAlign:'center', padding:'44px 24px', backgroundColor:colors.pastelBlueLight, borderRadius:18, border:`1.5px solid ${colors.border}` }}>
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={colors.textXlight} strokeWidth="1.5" style={{ margin:'0 auto 12px' }}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              <p style={{ color:colors.textLight, fontSize:15, fontWeight:600 }}>No announcements yet.</p>
              <p style={{ color:colors.textXlight, fontSize:13, marginTop:4 }}>Check back soon for community updates.</p>
            </div>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              {announcements.map(a => {
                const catColors = { Health:{bg:'#d1fae5',color:'#065f46'}, Safety:{bg:'#fee2e2',color:'#991b1b'}, Events:{bg:'#dbeafe',color:'#1e40af'}, "Disaster Preparedness":{bg:'#ffedd5',color:'#9a3412'}, General:{bg:'#f0f9ff',color:'#0369a1'} };
                const cc = catColors[a.category] || catColors.General;
                return (
                  <div key={a.id} style={{ backgroundColor:'white', borderRadius:14, padding:20, border:`1.5px solid ${colors.border}`, borderLeft:`5px solid ${colors.navy}`, boxShadow:'0 2px 10px rgba(30,79,163,0.06)' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
                      <span style={{ backgroundColor:cc.bg, color:cc.color, padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:700, textTransform:'uppercase' }}>{a.category}</span>
                      <span style={{ fontSize:12, color:colors.textXlight }}>{a.createdAt?.substring(0,10)}</span>
                    </div>
                    <h3 style={{ fontSize:16, fontWeight:800, color:colors.textDark, marginBottom:6 }}>{a.title}</h3>
                    <p style={{ fontSize:13, color:colors.textLight, lineHeight:1.6 }}>{a.content?.substring(0,160)}{a.content?.length > 160 ? '...' : ''}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background:`linear-gradient(135deg, ${colors.navyDark} 0%, ${colors.navy} 100%)`, color:'white', padding:'44px 20px 24px' }}>
        <div style={{ maxWidth:1080, margin:'0 auto' }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:28, marginBottom:36 }}>
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:12 }}>
                <img src={gabayanLogo} alt="Gabayan" style={{ width:36, height:36, objectFit:'contain',  }} />
                <div>
                  <div style={{ fontWeight:900, fontSize:16 }}>Gabayan</div>
                  <div style={{ fontSize:10, opacity:0.65, letterSpacing:'0.06em' }}>GABAY SA BAYAN</div>
                </div>
              </div>
              <p style={{ fontSize:13, opacity:0.65, lineHeight:1.65 }}>A digital barangay services platform making governance accessible to every resident.</p>
            </div>
            <div>
              <p style={{ fontWeight:700, marginBottom:12, fontSize:12, textTransform:'uppercase', letterSpacing:'0.08em', opacity:0.65 }}>Services</p>
              {["Document Requests","Blotter Reports","Appointments","Announcements","Online Payment"].map(sv => (
                <p key={sv} style={{ fontSize:13, opacity:0.6, marginBottom:7 }}>{sv}</p>
              ))}
            </div>
            <div>
              <p style={{ fontWeight:700, marginBottom:12, fontSize:12, textTransform:'uppercase', letterSpacing:'0.08em', opacity:0.65 }}>Quick Links</p>
              {[["Register","/register"],["Sign In","/login"],["Announcements","/announcements"]].map(([label,to]) => (
                <Link key={to} to={to} style={{ display:'block', fontSize:13, opacity:0.6, marginBottom:7, color:'white', textDecoration:'none' }}>{label}</Link>
              ))}
            </div>
          </div>
          <div style={{ borderTop:'1px solid rgba(255,255,255,0.14)', paddingTop:18, display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:8 }}>
            <p style={{ fontSize:12, opacity:0.55 }}>Gabayan &copy; 2026 — Gabay sa Bayan. All rights reserved.</p>
            <p style={{ fontSize:12, opacity:0.55 }}>Built with React JS and Firebase</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
