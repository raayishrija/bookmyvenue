import { useState } from 'react';
import { login, register } from '../services/api';

export default function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState('CUSTOMER');
  const [form, setForm] = useState({ username:'', password:'', email:'', phone:'' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError(''); setLoading(true);
    try {
      const res = isRegister ? await register({...form, role}) : await login(form);
      localStorage.setItem('token', res.data.token);
      onLogin(res.data);
    } catch(e) { setError(e.response?.data || 'Something went wrong'); }
    finally { setLoading(false); }
  };

  return (
    <div style={{minHeight:'100vh', display:'flex'}}>
      {/* Left Panel */}
      <div style={{flex:1, background:'linear-gradient(135deg, #7C3AED, #9333EA)', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', padding:48, color:'white'}}>
        <div style={{fontSize:64, marginBottom:24}}>🏛️</div>
        <h1 style={{fontSize:32, fontWeight:800, marginBottom:12, textAlign:'center'}}>BookMyVenue</h1>
        <p style={{fontSize:16, opacity:0.8, textAlign:'center', maxWidth:320, lineHeight:1.7}}>India's premier function hall booking platform. Find, compare, and book the perfect venue.</p>
        <div style={{marginTop:40, display:'flex', flexDirection:'column', gap:12, width:'100%', maxWidth:280}}>
          {['🎊 500+ Verified Halls','📅 Real-time Availability','🔒 Secure Payments','⭐ Trusted by 10,000+ customers'].map((f,i) => (
            <div key={i} style={{display:'flex', alignItems:'center', gap:10, fontSize:14, opacity:0.9}}>
              <span>{f}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div style={{width:480, display:'flex', flexDirection:'column', justifyContent:'center', padding:'48px 52px', background:'white'}}>
        <h2 style={{fontSize:26, fontWeight:800, color:'#1e1b4b', marginBottom:6}}>{isRegister ? 'Create Account' : 'Welcome Back'}</h2>
        <p style={{color:'#6B7280', fontSize:13, marginBottom:32}}>{isRegister ? 'Join thousands of happy customers' : 'Sign in to continue'}</p>

        {isRegister && (
          <div style={{display:'flex', gap:8, marginBottom:24, background:'#F3F4F6', padding:4, borderRadius:10}}>
            {['CUSTOMER','OWNER'].map(r => (
              <button key={r} onClick={() => setRole(r)}
                style={{flex:1, padding:'10px', border:'none', borderRadius:8, cursor:'pointer', fontWeight:600, fontSize:13, fontFamily:'Inter, sans-serif',
                  background: role===r ? 'white' : 'transparent', color: role===r ? '#7C3AED' : '#6B7280',
                  boxShadow: role===r ? '0 1px 4px rgba(0,0,0,0.1)' : 'none'}}>
                {r === 'CUSTOMER' ? '👤 Customer' : '🏢 Hall Owner'}
              </button>
            ))}
          </div>
        )}

        {isRegister && (
          <div className="form-group">
            <label>Email</label>
            <input className="input" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({...form, email:e.target.value})} />
          </div>
        )}
        <div className="form-group">
          <label>Username</label>
          <input className="input" placeholder="Enter username" value={form.username} onChange={e => setForm({...form, username:e.target.value})} />
        </div>
        {isRegister && (
          <div className="form-group">
            <label>Phone</label>
            <input className="input" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} />
          </div>
        )}
        <div className="form-group">
          <label>Password</label>
          <input className="input" type="password" placeholder="Enter password" value={form.password} onChange={e => setForm({...form, password:e.target.value})} />
        </div>

        {error && <div className="error">{error}</div>}

        <button className="btn btn-primary" style={{width:'100%', padding:14, fontSize:15, marginTop:8}}
          onClick={handleSubmit} disabled={loading}>
          {loading ? 'Please wait...' : isRegister ? `Create ${role === 'OWNER' ? 'Owner' : 'Customer'} Account` : 'Sign In'}
        </button>

        <p style={{textAlign:'center', marginTop:20, fontSize:13, color:'#6B7280'}}>
          {isRegister ? 'Already have an account? ' : "Don't have an account? "}
          <button className="link-btn" onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? 'Sign In' : 'Register'}
          </button>
        </p>
      </div>
    </div>
  );
}
