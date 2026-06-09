import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CITIES = ['Mumbai','Delhi','Bangalore','Hyderabad','Chennai','Pune','Kolkata','Ahmedabad','Jaipur','Surat'];
const FEATURES = [
  { icon: '🔍', title: 'Search & Browse', desc: 'Find halls by city, capacity and budget' },
  { icon: '📅', title: 'Check Availability', desc: 'Real-time slot availability across dates' },
  { icon: '✅', title: 'Instant Booking', desc: 'Book morning, evening or full day slots' },
  { icon: '🏢', title: 'List Your Hall', desc: 'Owners can list and manage bookings easily' },
];

export default function Landing() {
  const [city, setCity] = useState('');
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero */}
      <div style={{background:'linear-gradient(135deg, #7C3AED 0%, #9333EA 50%, #6D28D9 100%)', minHeight:'560px', display:'flex', alignItems:'center', position:'relative', overflow:'hidden'}}>
        <div style={{position:'absolute', top:-100, right:-100, width:400, height:400, borderRadius:'50%', background:'rgba(255,255,255,0.05)'}}/>
        <div style={{position:'absolute', bottom:-80, left:-80, width:300, height:300, borderRadius:'50%', background:'rgba(255,255,255,0.05)'}}/>
        <div className="container" style={{position:'relative', zIndex:1}}>
          <div style={{maxWidth:700, color:'white'}}>
            <div style={{display:'inline-flex', alignItems:'center', gap:8, background:'rgba(245,158,11,0.2)', border:'1px solid rgba(245,158,11,0.4)', borderRadius:20, padding:'6px 16px', marginBottom:24}}>
              <span style={{color:'#FCD34D', fontSize:12, fontWeight:600}}>🎉 India's #1 Function Hall Booking Platform</span>
            </div>
            <h1 style={{fontSize:52, fontWeight:800, lineHeight:1.1, marginBottom:20}}>
              Book Perfect<br/><span style={{color:'#FCD34D'}}>Function Halls</span><br/>Across India
            </h1>
            <p style={{fontSize:18, opacity:0.85, marginBottom:40, lineHeight:1.6}}>
              Find and book function halls for weddings, birthdays, corporate events and more. 500+ halls across 50+ cities.
            </p>
            <div style={{background:'white', borderRadius:16, padding:8, display:'flex', gap:8, maxWidth:600, boxShadow:'0 20px 60px rgba(0,0,0,0.2)'}}>
              <select className="input" value={city} onChange={e => setCity(e.target.value)} style={{flex:1, border:'none', background:'transparent'}}>
                <option value="">🏙️ Select City</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <button className="btn btn-primary" style={{whiteSpace:'nowrap', padding:'10px 28px'}} onClick={() => navigate(`/browse${city ? `?city=${city}` : ''}`)}>
                Search Halls
              </button>
            </div>
            <div style={{display:'flex', gap:32, marginTop:32}}>
              {['500+ Halls','50+ Cities','10K+ Bookings'].map(s => (
                <div key={s} style={{color:'white', opacity:0.9}}>
                  <span style={{fontWeight:700, fontSize:16}}>{s.split(' ')[0]} </span>
                  <span style={{fontSize:13, opacity:0.8}}>{s.split(' ').slice(1).join(' ')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div style={{padding:'80px 0', background:'#f8f9ff'}}>
        <div className="container">
          <div style={{textAlign:'center', marginBottom:48}}>
            <h2 style={{fontSize:36, fontWeight:800, color:'#1e1b4b', marginBottom:12}}>Why Choose BookMyVenue?</h2>
            <p style={{color:'#6B7280', fontSize:16}}>Everything you need to find and book the perfect venue</p>
          </div>
          <div className="grid-halls" style={{gridTemplateColumns:'repeat(auto-fill, minmax(240px, 1fr))'}}>
            {FEATURES.map((f, i) => (
              <div key={i} style={{background:'white', borderRadius:16, padding:28, textAlign:'center', boxShadow:'0 2px 12px rgba(0,0,0,0.06)', border:'1px solid #E5E7EB'}}>
                <div style={{fontSize:40, marginBottom:16}}>{f.icon}</div>
                <h3 style={{fontWeight:700, marginBottom:8, color:'#1e1b4b'}}>{f.title}</h3>
                <p style={{color:'#6B7280', fontSize:14, lineHeight:1.6}}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cities */}
      <div style={{padding:'60px 0', background:'white'}}>
        <div className="container">
          <h2 style={{fontSize:28, fontWeight:800, marginBottom:32, textAlign:'center', color:'#1e1b4b'}}>Browse by City</h2>
          <div style={{display:'flex', flexWrap:'wrap', gap:12, justifyContent:'center'}}>
            {CITIES.map(c => (
              <button key={c} className="btn btn-outline" style={{borderRadius:20}} onClick={() => navigate(`/browse?city=${c}`)}>
                🏙️ {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{background:'linear-gradient(135deg, #7C3AED, #9333EA)', padding:'60px 0', textAlign:'center', color:'white'}}>
        <div className="container">
          <h2 style={{fontSize:32, fontWeight:800, marginBottom:16}}>Own a Function Hall?</h2>
          <p style={{fontSize:16, opacity:0.85, marginBottom:28}}>List your venue and reach thousands of customers across India</p>
          <button className="btn btn-gold" style={{padding:'14px 36px', fontSize:16}} onClick={() => navigate('/auth')}>
            List Your Venue →
          </button>
        </div>
      </div>
    </div>
  );
}
