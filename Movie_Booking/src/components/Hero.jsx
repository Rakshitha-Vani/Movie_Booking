import './Hero.css';

const Hero = ({ onNavigate }) => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">
          Experience Cinema Like <span>Never Before</span>
        </h1>
        <p className="hero-subtitle">
          Book your favorite movies, choose your perfect seats, and enjoy the show!
        </p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={() => onNavigate('movies')}>
            Browse Movies
          </button>
          <button className="btn-secondary" onClick={() => onNavigate('bookings')}>
            My Bookings
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Movies</span>
          </div>
          <div className="stat">
            <span className="stat-number">50K+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat">
            <span className="stat-number">100+</span>
            <span className="stat-label">Cinemas</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;