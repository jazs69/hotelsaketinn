import { hotelDetails } from "../../../content/hotelDetails";

export function LocationPreview() {
  return (
    <section className="section alt location-panel">
      <div>
        <p className="eyebrow">Location</p>
        <h2>Stay Connected To Bhopal's Key Districts</h2>
        <p>{hotelDetails.address}</p>
        <a className="btn btn-primary" href={hotelDetails.mapLink} target="_blank" rel="noreferrer">
          Open In Maps
        </a>
      </div>
      <div className="mini-facts">
        <div>
          <span>Check In</span>
          <strong>{hotelDetails.checkIn}</strong>
        </div>
        <div>
          <span>Check Out</span>
          <strong>{hotelDetails.checkOut}</strong>
        </div>
      </div>
    </section>
  );
}
