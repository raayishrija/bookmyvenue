import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getHall, checkAvailability, createBooking } from '../services/api';

const SLOTS = [
  { key: 'MORNING', label: '🌅 Morning', time: '8 AM - 2 PM' },
  { key: 'EVENING', label: '🌆 Evening', time: '4 PM - 10 PM' },
  { key: 'FULL_DAY', label: '🌟 Full Day', time: '8 AM - 10 PM', note: '2x price' },
];

export default function HallDetail({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hall, setHall] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [bookedSlots, setBookedSlots] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ eventType: '', notes: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { fetchHall(); }, [id]);
  useEffect(() => { if (selectedDate) fetchAvailability(); }, [selectedDate]);

  const fetchHall = async () => {
    const res = await getHall(id);
    setHall(res.data);
  };

  const fetchAvailability = async () => {
    const res = await checkAvailability(id, selectedDate);
    const slots = res.data.filter(b => b.status !== 'CANCELLED').map(b => b.timeSlot);
    setBookedSlots(slots);
  };

  const isBooked = (slot) => {
    if (bookedSlots.includes('FULL_DAY')) return true;
    if (slot === 'FULL_DAY') return bookedSlots.includes('MORNING') || bookedSlots.includes('EVENING');
    return bookedSlots.includes(slot);
  };

  const handleBook = async () => {
    if (!user) { navigate('/auth'); return; }
    if (!selectedDate || !selectedSlot) { setError('Please select date and slot'); return; }
    setLoading(true); setError('');
    try {
      await createBooking({ hallId: id, bookingDate: selectedDate, timeSlot: selectedSlot, ...form });
      setSuccess('Booking successful! Waiting for owner confirmation.'); setShowModal(false);
      fetchAvailability();
    } catch (e) { setError(e.response?.data || 'Booking failed'); }
    finally { setLoading(false); }
  };

  if (!hall) return <div style={{textAlign:'center', padding:80}}>Loading...</div>;

  const price = selectedSlot === 'FULL_DAY' ? hall.pricePerSlot * 2 : hall.pricePerSlot;

  return (
    <div style={{paddingBottom:60}}>
      {/* Hero Image */}
      <div style={{height:320, background:'linear-gradient(135deg, #EDE9FE, #DDD6FE)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:80, position:'relative'}}>
        {hall.imageUrl ? <img src={hall.imageUrl} alt={hall.name} style={{width:'100%',height:'100%',objectFit:'cover',position:'absolute',inset:0}} /> : '🏛️'}
        <div style={{position:'absolute', inset:0, background:'linear-gradient(to top, rgba(0,0,0,0.4), transparent)'}}/>
        <div style={{position:'absolute', bottom:24, left:32, color:'white'}}>
          <span className="badge badge-gold" style={{marginBottom:8}}>{hall.city}</span>
          <h1 style={{fontSize:32, fontWeight:800}}>{hall.name}</h1>
        </div>
      </div>

      <div className="container" style={{paddingTop:32}}>
        <div style={{display:'grid', gridTemplateColumns:'1fr 380px', gap:32}}>
          {/* Left */}
          <div>
            <div style={{display:'flex', gap:24, marginBottom:24, padding:20, background:'white', borderRadius:16, boxShadow:'0 2px 12px rgba(0,0,0,0.06)'}}>
              <div style={{textAlign:'center'}}><div style={{fontSize:24, fontWeight:800, color:'#7C3AED'}}>{hall.capacity}</div><div style={{fontSize:12, color:'#6B7280'}}>Guests</div></div>
              <div style={{textAlign:'center'}}><div style={{fontSize:24, fontWeight:800, color:'#F59E0B'}}>₹{hall.pricePerSlot?.toLocaleString()}</div><div style={{fontSize:12, color:'#6B7280'}}>Per Slot</div></div>
              <div style={{flex:1}}><div style={{fontSize:13, color:'#374151', fontWeight:600}}>📍 Address</div><div style={{fontSize:13, color:'#6B7280'}}>{hall.address}</div></div>
            </div>

            <div style={{background:'white', borderRadius:16, padding:24, marginBottom:20, boxShadow:'0 2px 12px rgba(0,0,0,0.06)'}}>
              <h3 style={{fontWeight:700, marginBottom:12}}>About This Venue</h3>
              <p style={{color:'#6B7280', lineHeight:1.7}}>{hall.description}</p>
            </div>

            {hall.amenities && (
              <div style={{background:'white', borderRadius:16, padding:24, boxShadow:'0 2px 12px rgba(0,0,0,0.06)'}}>
                <h3 style={{fontWeight:700, marginBottom:12}}>Amenities</h3>
                <div style={{display:'flex', flexWrap:'wrap', gap:8}}>
                  {hall.amenities.split(',').map((a,i) => (
                    <span key={i} className="badge badge-purple" style={{padding:'6px 12px'}}>✓ {a.trim()}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right - Booking Panel */}
          <div style={{background:'white', borderRadius:20, padding:28, boxShadow:'0 4px 24px rgba(124,58,237,0.1)', border:'1px solid #EDE9FE', height:'fit-content', position:'sticky', top:80}}>
            <h3 style={{fontWeight:800, fontSize:18, marginBottom:20, color:'#1e1b4b'}}>Book This Venue</h3>

            <div className="form-group">
              <label>Select Date</label>
              <input type="date" className="input" value={selectedDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={e => { setSelectedDate(e.target.value); setSelectedSlot(''); }} />
            </div>

            {selectedDate && (
              <div className="form-group">
                <label>Select Time Slot</label>
                <div style={{display:'flex', flexDirection:'column', gap:10}}>
                  {SLOTS.map(slot => (
                    <button key={slot.key}
                      className={`slot-btn ${isBooked(slot.key) ? 'booked' : selectedSlot === slot.key ? 'selected' : 'available'}`}
                      disabled={isBooked(slot.key)}
                      onClick={() => !isBooked(slot.key) && setSelectedSlot(slot.key)}>
                      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                        <div>
                          <div>{slot.label}</div>
                          <div style={{fontSize:11, opacity:0.7, marginTop:2}}>{slot.time}</div>
                        </div>
                        <div style={{textAlign:'right'}}>
                          {isBooked(slot.key) ? <span style={{fontSize:12, color:'#EF4444'}}>Not Available</span> :
                            <span style={{fontWeight:700, color: selectedSlot === slot.key ? 'white' : '#7C3AED'}}>
                              ₹{slot.key === 'FULL_DAY' ? (hall.pricePerSlot*2).toLocaleString() : hall.pricePerSlot?.toLocaleString()}
                            </span>}
                          {slot.note && !isBooked(slot.key) && <div style={{fontSize:10, opacity:0.7}}>{slot.note}</div>}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {success && <div style={{padding:12, background:'#D1FAE5', borderRadius:8, color:'#065F46', fontSize:13, marginBottom:16}}>{success}</div>}
            {error && <div className="error">{error}</div>}

            <button className="btn btn-primary" style={{width:'100%', padding:14, fontSize:15, marginTop:16}}
              onClick={() => { if (!user) navigate('/auth'); else if (selectedDate && selectedSlot) setShowModal(true); else setError('Please select date and slot'); }}>
              {user ? `Book Now${selectedSlot ? ` · ₹${price?.toLocaleString()}` : ''}` : 'Login to Book'}
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3 style={{fontWeight:800, marginBottom:20}}>Confirm Your Booking</h3>
            <div style={{background:'#F8F9FF', borderRadius:12, padding:16, marginBottom:20}}>
              <p><strong>{hall.name}</strong></p>
              <p style={{fontSize:13, color:'#6B7280', marginTop:4}}>📅 {selectedDate} · {SLOTS.find(s=>s.key===selectedSlot)?.label}</p>
              <p style={{fontSize:16, fontWeight:700, color:'#7C3AED', marginTop:8}}>Total: ₹{price?.toLocaleString()}</p>
            </div>
            <div className="form-group">
              <label>Event Type</label>
              <select className="input" value={form.eventType} onChange={e => setForm({...form, eventType: e.target.value})}>
                <option value="">Select event type</option>
                {['Wedding','Birthday','Corporate Event','Anniversary','Engagement','Baby Shower','Other'].map(e => <option key={e}>{e}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Special Notes (optional)</label>
              <textarea className="input" rows={3} placeholder="Any special requirements..." value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
            </div>
            <div style={{display:'flex', gap:12}}>
              <button className="btn btn-primary" style={{flex:1}} onClick={handleBook} disabled={loading}>{loading ? 'Booking...' : 'Confirm Booking'}</button>
              <button className="btn btn-outline" style={{flex:1}} onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
