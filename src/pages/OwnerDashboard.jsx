import { useState, useEffect } from 'react';
import { getMyHalls, createHall, updateHall, deleteHall, getHallBookings, updateBookingStatus } from '../services/api';

const TABS = ['My Halls', 'Bookings', 'Add Hall'];
const STATUS_COLORS = { PENDING:'badge-gold', CONFIRMED:'badge-green', REJECTED:'badge-red', CANCELLED:'badge-gray' };

export default function OwnerDashboard({ user }) {
  const [tab, setTab] = useState(0);
  const [halls, setHalls] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedHall, setSelectedHall] = useState(null);
  const [form, setForm] = useState({ name:'', city:'', address:'', description:'', capacity:'', pricePerSlot:'', imageUrl:'', amenities:'' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => { fetchHalls(); }, []);

  const fetchHalls = async () => {
    try { const res = await getMyHalls(); setHalls(res.data); } catch(e) { console.error(e); }
  };

  const fetchBookings = async (hallId) => {
    try { const res = await getHallBookings(hallId); setBookings(res.data); } catch(e) { console.error(e); }
  };

  const handleAddHall = async () => {
    setLoading(true);
    try {
      await createHall({...form, capacity: parseInt(form.capacity), pricePerSlot: parseFloat(form.pricePerSlot)});
      setSuccess('Hall listed successfully!'); fetchHalls(); setTab(0);
      setForm({ name:'', city:'', address:'', description:'', capacity:'', pricePerSlot:'', imageUrl:'', amenities:'' });
    } catch(e) { console.error(e); } finally { setLoading(false); }
  };

  const handleStatusUpdate = async (bookingId, status) => {
    await updateBookingStatus(bookingId, status);
    if (selectedHall) fetchBookings(selectedHall);
  };

  const totalRevenue = halls.reduce((s, _) => s, 0);

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1 style={{fontSize:28, fontWeight:800, marginBottom:4}}>Owner Dashboard</h1>
          <p style={{opacity:0.8}}>Welcome back, {user?.username}!</p>
        </div>
      </div>

      <div className="container" style={{padding:'32px 24px'}}>
        {/* Stats */}
        <div className="grid-3" style={{marginBottom:32}}>
          <div className="stat-card"><p style={{fontSize:12, color:'#6B7280', fontWeight:600, textTransform:'uppercase', letterSpacing:0.5}}>Total Halls</p><p style={{fontSize:32, fontWeight:800, color:'#7C3AED', marginTop:8}}>{halls.length}</p></div>
          <div className="stat-card gold"><p style={{fontSize:12, color:'#6B7280', fontWeight:600, textTransform:'uppercase', letterSpacing:0.5}}>Total Bookings</p><p style={{fontSize:32, fontWeight:800, color:'#F59E0B', marginTop:8}}>{bookings.length}</p></div>
          <div className="stat-card green"><p style={{fontSize:12, color:'#6B7280', fontWeight:600, textTransform:'uppercase', letterSpacing:0.5}}>Active Halls</p><p style={{fontSize:32, fontWeight:800, color:'#10B981', marginTop:8}}>{halls.filter(h=>h.active).length}</p></div>
        </div>

        {/* Tabs */}
        <div className="tab-bar">
          {TABS.map((t,i) => <button key={i} className={`tab ${tab===i?'active':''}`} onClick={() => setTab(i)}>{t}</button>)}
        </div>

        {/* My Halls */}
        {tab === 0 && (
          <div>
            {halls.length === 0 ? (
              <div style={{textAlign:'center', padding:60, color:'#6B7280'}}>
                <div style={{fontSize:48, marginBottom:16}}>🏛️</div>
                <p style={{marginBottom:16}}>No halls listed yet</p>
                <button className="btn btn-primary" onClick={() => setTab(2)}>+ Add Your First Hall</button>
              </div>
            ) : (
              <div className="grid-halls">
                {halls.map(hall => (
                  <div key={hall.id} style={{background:'white', borderRadius:16, overflow:'hidden', boxShadow:'0 2px 12px rgba(0,0,0,0.06)', border:'1px solid #E5E7EB'}}>
                    <div style={{height:140, background:'linear-gradient(135deg, #EDE9FE, #DDD6FE)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:40}}>
                      {hall.imageUrl ? <img src={hall.imageUrl} style={{width:'100%',height:'100%',objectFit:'cover'}} alt="" /> : '🏛️'}
                    </div>
                    <div style={{padding:16}}>
                      <h3 style={{fontWeight:700, marginBottom:4}}>{hall.name}</h3>
                      <p style={{fontSize:13, color:'#6B7280', marginBottom:8}}>📍 {hall.city} · 👥 {hall.capacity}</p>
                      <p style={{fontWeight:700, color:'#7C3AED', marginBottom:12}}>₹{hall.pricePerSlot?.toLocaleString()}/slot</p>
                      <button className="btn btn-outline btn-sm" style={{width:'100%'}} onClick={() => { setSelectedHall(hall.id); fetchBookings(hall.id); setTab(1); }}>
                        View Bookings
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Bookings */}
        {tab === 1 && (
          <div>
            <div style={{marginBottom:20}}>
              <select className="input" style={{maxWidth:300}} onChange={e => { setSelectedHall(e.target.value); fetchBookings(e.target.value); }}>
                <option value="">Select Hall</option>
                {halls.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
              </select>
            </div>
            {bookings.length === 0 ? <div style={{textAlign:'center', padding:60, color:'#6B7280'}}>No bookings for this hall yet</div> :
              <div style={{display:'flex', flexDirection:'column', gap:12}}>
                {bookings.map(b => (
                  <div key={b.id} style={{background:'white', borderRadius:12, padding:20, boxShadow:'0 1px 8px rgba(0,0,0,0.05)', border:'1px solid #E5E7EB', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12}}>
                    <div>
                      <p style={{fontWeight:600, marginBottom:4}}>{b.user?.username} · {b.eventType}</p>
                      <p style={{fontSize:13, color:'#6B7280', marginBottom:6}}>📅 {b.bookingDate} · {b.timeSlot?.replace('_',' ')}</p>
                      <span className={`badge ${STATUS_COLORS[b.status]}`}>{b.status}</span>
                    </div>
                    <div style={{display:'flex', flexDirection:'column', alignItems:'flex-end', gap:8}}>
                      <span style={{fontWeight:700, color:'#7C3AED'}}>₹{b.totalPrice?.toLocaleString()}</span>
                      {b.status === 'PENDING' && (
                        <div style={{display:'flex', gap:8}}>
                          <button className="btn btn-success btn-sm" onClick={() => handleStatusUpdate(b.id, 'CONFIRMED')}>✓ Confirm</button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleStatusUpdate(b.id, 'REJECTED')}>✗ Reject</button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            }
          </div>
        )}

        {/* Add Hall */}
        {tab === 2 && (
          <div style={{maxWidth:600}}>
            {success && <div style={{padding:12, background:'#D1FAE5', borderRadius:8, color:'#065F46', marginBottom:20}}>{success}</div>}
            <div className="grid-2">
              <div className="form-group"><label>Hall Name *</label><input className="input" placeholder="e.g. Royal Grand Hall" value={form.name} onChange={e => setForm({...form, name:e.target.value})} /></div>
              <div className="form-group"><label>City *</label><input className="input" placeholder="e.g. Hyderabad" value={form.city} onChange={e => setForm({...form, city:e.target.value})} /></div>
            </div>
            <div className="form-group"><label>Full Address *</label><input className="input" placeholder="Street, Area, City" value={form.address} onChange={e => setForm({...form, address:e.target.value})} /></div>
            <div className="form-group"><label>Description *</label><textarea className="input" rows={3} placeholder="Describe your hall..." value={form.description} onChange={e => setForm({...form, description:e.target.value})} /></div>
            <div className="grid-2">
              <div className="form-group"><label>Capacity (guests) *</label><input className="input" type="number" placeholder="e.g. 500" value={form.capacity} onChange={e => setForm({...form, capacity:e.target.value})} /></div>
              <div className="form-group"><label>Price Per Slot (₹) *</label><input className="input" type="number" placeholder="e.g. 25000" value={form.pricePerSlot} onChange={e => setForm({...form, pricePerSlot:e.target.value})} /></div>
            </div>
            <div className="form-group"><label>Image URL (optional)</label><input className="input" placeholder="https://..." value={form.imageUrl} onChange={e => setForm({...form, imageUrl:e.target.value})} /></div>
            <div className="form-group"><label>Amenities (comma separated)</label><input className="input" placeholder="AC, Parking, Catering, Sound System" value={form.amenities} onChange={e => setForm({...form, amenities:e.target.value})} /></div>
            <button className="btn btn-primary" style={{padding:'12px 32px'}} onClick={handleAddHall} disabled={loading}>
              {loading ? 'Adding...' : '+ List Hall'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
