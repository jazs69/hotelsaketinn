import { X } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = ["Rooms", "Amenities", "Gallery", "Location", "Contact", "Policies"];

export function MobileNav({ isOpen, onClose, phone }) {
  return (
    <div className={`mobile-nav ${isOpen ? "open" : ""}`} aria-hidden={!isOpen}>
      <div className="mobile-nav-head">
        <span>Menu</span>
        <button type="button" className="menu-btn" onClick={onClose} aria-label="Close menu">
          <X size={20} />
        </button>
      </div>
      <nav className="mobile-nav-links">
        {navItems.map((item) => (
          <NavLink key={item} to={`/${item.toLowerCase()}`} onClick={onClose}>
            {item}
          </NavLink>
        ))}
      </nav>
      <a className="btn btn-primary mobile-book-btn" href={`tel:${phone.replace(/\s+/g, "")}`}>
        Call To Book
      </a>
    </div>
  );
}
