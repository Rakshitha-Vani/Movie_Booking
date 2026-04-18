import './MyBookings.css';

const MyBookings = ({ bookings, onNavigate }) => {
  if (bookings.length === 0) {
    return (
      <div className="my-bookings empty">
        <div className="empty-state">
          <span className="empty-icon">🎟️</span>
          <h2>No Bookings Yet</h2>
          <p>You haven't booked any movies yet. Start exploring!</p>
          <button className="browse-btn" onClick={() => onNavigate('movies')}>
            Browse Movies
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="my-bookings">
      <h2 className="bookings-title">My Bookings</h2>
      <div className="bookings-list">
        {bookings.map((booking, index) => (
          <div key={index} className="booking-card">
            <img src={booking.movie.image} alt={booking.movie.title} className="booking-image" />
            <div className="booking-info">
              <h3>{booking.movie.title}</h3>
              <p className="booking-meta">
                <span>📅 {booking.date}</span>
                <span>🎬 {booking.showtime}</span>
              </p>
              <p className="booking-seats">💺 Seats: {booking.seats.join(', ')}</p>
              <p className="booking-price">Total: ${booking.total.toFixed(2)}</p>
            </div>
            <div className="booking-status">
              <span className="status-badge confirmed">Confirmed</span>
              <p className="booking-id">#{booking.id}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;