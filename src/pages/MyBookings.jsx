import { useState, useEffect } from 'react';
import { getMyBookings, cancelBooking } from '../services/api';

const STATUS_COLORS = { PENDING:'badge-gold', CONFIRMED:'badge-green', REJECTED:'badge-red', CANCELLED:'badge-gray' };

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    try { const res = await getMyBookings(); setBookings(res.data); }
    catch(e) { console.error(e); } finally { setLoading(false); }
  };

  const handleCancel = async (id) => {
    if (window.confirm('Cancel this booking?')) {
      await cancelBooking(id); fetchBookings();
    }
  };

  return (
    <div>
      <div className="page-header"><div className="container"><h1 style={{fontSize:28, fontWeight:800}}>My Bookings</h1></div></div>
      <div className="container" style={{padding:'32px 24px'}}>
        {loading ? <div style={{textAlign:'center', padding:80}}>Loading...</div> :
         bookings.length === 0 ? (
          <div style={{textAlign:'center', padding:80, color:'#6B7280'}}>
            <div style={{fontSize:48, marginBottom:16}}>📅</div>
            <p>No bookings yet. <a href="/browse" style={{color:'#7C3AED'}}>Browse halls</a></p>
          </div>
        ) : (
          <div style={{display:'flex', flexDirection:'column', gap:16}}>
            {bookings.map(b => (
              <div key={b.id} style={{background:'white', borderRadius:16, padding:24, boxShadow:'0 2px 12px rgba(0,0,0,0.06)', border:'1px solid #E5E7EB', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16}}>
                <div>
                  <h3 style={{fontWeight:700, marginBottom:6}}>{b.hall?.name}</h3>
                  <p style={{fontSize:13, color:'#6B7280', marginBottom:4}}>📅 {b.bookingDate} · {b.timeSlot?.replace('_',' ')}</p>
                  <p style={{fontSize:13, color:'#6B7280', marginBottom:8}}>🎉 {b.eventType} · 📍 {b.hall?.city}</p>
                  <span className={`badge ${STATUS_COLORS[b.status]}`}>{b.status}</span>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontWeight:800, fontSize:20, color:'#7C3AED', marginBottom:12}}>₹{b.totalPrice?.toLocaleString()}</div>
                  {b.status === 'PENDING' && (
                    <button className="btn btn-danger btn-sm" onClick={() => handleCancel(b.id)}>Cancel</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
