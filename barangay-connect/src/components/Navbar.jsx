import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { colors } from "../styles.jsx";
import gababyanLogo from "../assets/gabayan-logo.png";

export default function Navbar() {
  const { currentUser, userProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleLogout() {
    await logout();
    navigate("/");
    setMenuOpen(false);
  }

  const linkStyle = { color: 'rgba(255,255,255,0.88)', textDecoration: 'none', fontWeight: 600, fontSize: 14 };

  return (
    <nav style={{
      background: `linear-gradient(135deg, ${colors.navy} 0%, ${colors.forest} 100%)`,
      color: 'white',
      boxShadow: '0 4px 20px rgba(37,99,168,0.2)',
      position: 'sticky', top: 0, zIndex: 100,
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>
      <div style={{
        maxWidth: 1100, margin: '0 auto', padding: '0 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 68,
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: 'white' }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 4, boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
            <img src={gababyanLogo} alt="Gabayan Logo" style={{ width: 48, height: 48, objectFit: 'contain' }} />
          </div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 18, letterSpacing: '-0.3px', lineHeight: 1.1 }}>Gabayan</div>
            <div style={{ fontSize: 9, opacity: 0.8, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Digital Services Portal</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: 28, fontSize: 14, fontWeight: 600 }}>
          <Link to="/announcements" style={linkStyle}>Announcements</Link>
          {!currentUser ? (
            <>
              <Link to="/login" style={linkStyle}>Sign In</Link>
              <Link to="/register" style={{
                background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)',
                color: 'white', padding: '9px 22px', borderRadius: 10,
                textDecoration: 'none', fontWeight: 700,
                border: '1.5px solid rgba(255,255,255,0.4)',
              }}>Register</Link>
            </>
          ) : (
            <>
              {(userProfile?.role === 'admin' || userProfile?.role === 'staff') && (
                <Link to="/admin" style={{ ...linkStyle, color: '#fde68a' }}>Admin Panel</Link>
              )}
              <Link to="/dashboard" style={linkStyle}>My Dashboard</Link>
              <button onClick={handleLogout} style={{
                background: 'rgba(255,255,255,0.15)', color: 'white',
                border: '1.5px solid rgba(255,255,255,0.35)',
                padding: '9px 22px', borderRadius: 10, fontWeight: 700,
                fontSize: 14, cursor: 'pointer', fontFamily: "'Inter', sans-serif",
              }}>Sign Out</button>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="nav-mobile-menu"
          onClick={() => setMenuOpen(o => !o)}
          style={{ background: 'rgba(255,255,255,0.15)', border: '1.5px solid rgba(255,255,255,0.3)', borderRadius: 10, padding: '8px 10px', cursor: 'pointer', color: 'white', display: 'none', alignItems: 'center', justifyContent: 'center' }}
        >
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          )}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          background: `linear-gradient(180deg, ${colors.navyLight} 0%, ${colors.forest} 100%)`,
          borderTop: '1px solid rgba(255,255,255,0.15)',
          padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 4,
        }}>
          {[
            ['Announcements', '/announcements'],
            ...(currentUser ? [
              ['My Dashboard', '/dashboard'],
              ...((userProfile?.role === 'admin' || userProfile?.role === 'staff') ? [['Admin Panel', '/admin']] : []),
            ] : [
              ['Sign In', '/login'],
              ['Register', '/register'],
            ]),
          ].map(([label, path]) => (
            <Link key={path} to={path} onClick={() => setMenuOpen(false)} style={{
              color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontWeight: 600,
              fontSize: 15, padding: '12px 8px', borderBottom: '1px solid rgba(255,255,255,0.1)',
            }}>{label}</Link>
          ))}
          {currentUser && (
            <button onClick={handleLogout} style={{
              background: 'rgba(255,255,255,0.15)', color: 'white', border: '1.5px solid rgba(255,255,255,0.3)',
              borderRadius: 10, padding: '12px', fontWeight: 700, fontSize: 15, cursor: 'pointer',
              marginTop: 8, fontFamily: "'Inter', sans-serif",
            }}>Sign Out</button>
          )}
        </div>
      )}
    </nav>
  );
}
