import './Success.css';

const Success = ({ booking, onNavigate }) => {
  return (
    <div className="success">
      <div className="success-content">
        <div className="success-icon">🎉</div>
        <h2>Booking Confirmed!</h2>
        <p>Your tickets have been booked successfully. Enjoy the movie!</p>
        
        <div className="ticket">
          <div className="ticket-header">
            <span className="ticket-logo">🎬 CineBook</span>
          </div>
          <div className="ticket-body">
            <h3>{booking.movie.title}</h3>
            <div className="ticket-details">
              <p><span>📅</span> {booking.date}</p>
              <p><span>🎬</span> {booking.showtime}</p>
              <p><span>💺</span> {booking.seats.join(', ')}</p>
            </div>
            <div className="ticket-price">
              <span>Total Paid:</span>
              <span className="price">${booking.total.toFixed(2)}</span>
            </div>
          </div>
          <div className="ticket-footer">
            <p>Booking ID: #{booking.id}</p>
          </div>
        </div>

        <div className="success-actions">
          <button className="btn-home" onClick={() => onNavigate('home')}>
            Back to Home
          </button>
          <button className="btn-bookings" onClick={() => onNavigate('bookings')}>
            View My Bookings
          </button>
        </div>
      </div>
    </div>
  );
};

export default Success;