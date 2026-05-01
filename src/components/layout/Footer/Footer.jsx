import { hotelDetails } from "../../../content/hotelDetails";

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <h3>{hotelDetails.name}</h3>
        <p>{hotelDetails.address}</p>
      </div>
      <div>
        <p>{hotelDetails.phone}</p>
        <p>{hotelDetails.email}</p>
      </div>
      <p className="copyright">
        © {new Date().getFullYear()} {hotelDetails.name}. All rights reserved.
      </p>
    </footer>
  );
}
