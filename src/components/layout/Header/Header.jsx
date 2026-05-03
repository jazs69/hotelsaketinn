import { Menu, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { MobileNav } from "../MobileNav/MobileNav";
import { hotelDetails } from "../../../content/hotelDetails";

const navItems = ["Rooms", "Amenities", "Gallery", "Location", "Contact"];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand" onClick={closeMenu}>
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
        <button
          type="button"
          className="menu-btn"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
        >
          <Menu size={20} />
        </button>
      </header>
      <MobileNav isOpen={isOpen} onClose={closeMenu} phone={hotelDetails.phone} />
    </>
  );
}
