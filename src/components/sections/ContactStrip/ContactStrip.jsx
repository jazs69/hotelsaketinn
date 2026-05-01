import { hotelDetails } from "../../../content/hotelDetails";

export function ContactStrip() {
  return (
    <section className="contact-strip">
      <h2>Ready To Reserve Your Stay?</h2>
      <div className="contact-actions">
        <a className="btn btn-primary" href={`tel:${hotelDetails.phone.replace(/\s+/g, "")}`}>
          Call {hotelDetails.phone}
        </a>
        <a className="btn btn-ghost" href={`mailto:${hotelDetails.email}`}>
          Email Us
        </a>
      </div>
    </section>
  );
}
