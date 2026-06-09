import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getHalls } from '../services/api';

const CITIES = ['All','Mumbai','Delhi','Bangalore','Hyderabad','Chennai','Pune','Kolkata','Ahmedabad','Jaipur','Surat'];

export default function Browse() {
  const [halls, setHalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const [city, setCity] = useState(searchParams.get('city') || '');
  const navigate = useNavigate();

  useEffect(() => { fetchHalls(); }, [city]);

  const fetchHalls = async () => {
    setLoading(true);
    try {
      const res = await getHalls(city);
      setHalls(res.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1 style={{fontSize:32, fontWeight:800, marginBottom:8}}>Browse Function Halls</h1>
          <p style={{opacity:0.85}}>Find the perfect venue for your event</p>
        </div>
      </div>

      <div className="container" style={{padding:'32px 24px'}}>
        {/* City Filter */}
        <div style={{display:'flex', gap:8, flexWrap:'wrap', marginBottom:32}}>
          {CITIES.map(c => (
            <button key={c} className={`btn btn-sm ${city === (c==='All' ? '' : c) ? 'btn-primary' : 'btn-outline'}`}
              style={{borderRadius:20}} onClick={() => setCity(c === 'All' ? '' : c)}>
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{textAlign:'center', padding:80, color:'#6B7280'}}>Loading halls...</div>
        ) : halls.length === 0 ? (
          <div style={{textAlign:'center', padding:80, color:'#6B7280'}}>
            <div style={{fontSize:48, marginBottom:16}}>🏛️</div>
            <p>No halls found. Try a different city.</p>
          </div>
        ) : (
          <>
            <p style={{marginBottom:20, color:'#6B7280', fontSize:14}}>{halls.length} halls found {city && `in ${city}`}</p>
            <div className="grid-halls">
              {halls.map(hall => (
                <div key={hall.id} className="hall-card" onClick={() => navigate(`/hall/${hall.id}`)}>
                  <div className="hall-img">{hall.imageUrl ? <img src={hall.imageUrl} alt={hall.name} style={{width:'100%',height:'100%',objectFit:'cover'}} /> : '🏛️'}</div>
                  <div style={{padding:20}}>
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'start', marginBottom:8}}>
                      <h3 style={{fontWeight:700, fontSize:16, color:'#1e1b4b'}}>{hall.name}</h3>
                      <span className="badge badge-purple">{hall.city}</span>
                    </div>
                    <p style={{color:'#6B7280', fontSize:13, marginBottom:12, lineHeight:1.5}}>{hall.description?.slice(0,80)}...</p>
                    <div style={{display:'flex', gap:16, fontSize:13, color:'#6B7280', marginBottom:12}}>
                      <span>👥 {hall.capacity} guests</span>
                      <span>📍 {hall.address?.slice(0,20)}</span>
                    </div>
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                      <div>
                        <span style={{fontWeight:700, fontSize:18, color:'#7C3AED'}}>₹{hall.pricePerSlot?.toLocaleString()}</span>
                        <span style={{fontSize:12, color:'#9CA3AF'}}>/slot</span>
                      </div>
                      <button className="btn btn-primary btn-sm">View Details</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
