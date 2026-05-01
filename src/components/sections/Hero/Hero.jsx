import { Link } from "react-router-dom";
import { hotelDetails } from "../../../content/hotelDetails";

export function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${hotelDetails.heroImage})` }}>
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">Bhopal, Madhya Pradesh</p>
        <h1>{hotelDetails.name}</h1>
        <p>{hotelDetails.tagline}</p>
        <div className="hero-actions">
          <a href={`tel:${hotelDetails.phone.replace(/\s+/g, "")}`} className="btn btn-primary">
            Book Now
          </a>
          <Link to="/rooms" className="btn btn-ghost">
            View Rooms
          </Link>
        </div>
      </div>
    </section>
  );
}
