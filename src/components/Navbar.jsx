import { useNavigate, Link } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  return (
    <nav className="navbar">
      <Link to="/" className="logo" style={{textDecoration:'none'}}>
        🏛️ BookMy<span>Venue</span>
      </Link>
      <div style={{display:'flex', alignItems:'center', gap:16}}>
        <Link to="/browse" style={{textDecoration:'none', color:'#374151', fontWeight:500, fontSize:14}}>Browse Halls</Link>
        {user ? (
          <>
            {user.role === 'OWNER' && (
              <button className="btn btn-outline btn-sm" onClick={() => navigate('/owner')}>My Dashboard</button>
            )}
            {user.role === 'CUSTOMER' && (
              <button className="btn btn-outline btn-sm" onClick={() => navigate('/my-bookings')}>My Bookings</button>
            )}
            <span style={{fontSize:13, color:'#6B7280'}}>👤 {user.username}</span>
            <button className="btn btn-sm" style={{background:'#F3F4F6', color:'#374151'}} onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/auth')}>Login</button>
            <button className="btn btn-primary btn-sm" onClick={() => navigate('/auth')}>Sign Up</button>
          </>
        )}
      </div>
    </nav>
  );
}
