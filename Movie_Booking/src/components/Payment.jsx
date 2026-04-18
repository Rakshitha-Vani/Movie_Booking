import { useState } from 'react';
import './Payment.css';

const Payment = ({ movie, booking, onComplete, onBack }) => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      onComplete();
      setIsProcessing(false);
    }, 2000);
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : value;
  };

  const formatExpiry = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <div className="payment">
      <button className="back-btn" onClick={onBack}>
        ← Back to Seat Selection
      </button>

      <div className="payment-container">
        <div className="payment-summary">
          <h2>Booking Summary</h2>
          <div className="summary-card">
            <img src={movie.image} alt={movie.title} className="summary-image" />
            <div className="summary-details">
              <h3>{movie.title}</h3>
              <p>🎬 {booking.showtime}</p>
              <p>💺 Seats: {booking.seats.join(', ')}</p>
              <p className="summary-total">Total: ${booking.total.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="payment-form-section">
          <h2>Payment Details</h2>
          
          <div className="payment-methods">
            <button 
              className={`method-btn ${paymentMethod === 'card' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('card')}
            >
              💳 Credit/Debit Card
            </button>
            <button 
              className={`method-btn ${paymentMethod === 'upi' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('upi')}
            >
              📱 UPI
            </button>
          </div>

          {paymentMethod === 'card' ? (
            <form onSubmit={handleSubmit} className="payment-form">
              <div className="form-group">
                <label>Cardholder Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="form-group">
                <label>Card Number</label>
                <input 
                  type="text" 
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input 
                    type="text" 
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                    placeholder="MM/YY"
                    maxLength="5"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input 
                    type="password" 
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="123"
                    maxLength="4"
                    required
                  />
                </div>
              </div>
              <button type="submit" className="pay-btn" disabled={isProcessing}>
                {isProcessing ? 'Processing...' : `Pay $${booking.total.toFixed(2)}`}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="payment-form">
              <div className="form-group">
                <label>UPI ID</label>
                <input 
                  type="text" 
                  placeholder="yourname@upi"
                  required
                />
              </div>
              <button type="submit" className="pay-btn" disabled={isProcessing}>
                {isProcessing ? 'Processing...' : `Pay $${booking.total.toFixed(2)}`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Payment;