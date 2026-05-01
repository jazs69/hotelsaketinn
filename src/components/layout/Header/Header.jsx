import { Menu, Phone } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { hotelDetails } from "../../../content/hotelDetails";

const navItems = ["Rooms", "Amenities", "Gallery", "Location", "Contact"];

export function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="brand">
        <span className="brand-mark">S</span>
        <span>{hotelDetails.name}</span>
      </Link>
      <nav className="site-nav">
        {navItems.map((item) => (
          <NavLink key={item} to={`/${item.toLowerCase()}`}>
            {item}
          </NavLink>
        ))}
      </nav>
      <a className="call-cta" href={`tel:${hotelDetails.phone.replace(/\s+/g, "")}`}>
        <Phone size={16} />
        Book
      </a>
      <button type="button" className="menu-btn" aria-label="Open menu">
        <Menu size={20} />
      </button>
    </header>
  );
}
