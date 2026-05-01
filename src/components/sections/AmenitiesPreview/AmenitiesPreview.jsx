import { primaryAmenities } from "../../../content/hotelDetails";

export function AmenitiesPreview() {
  return (
    <section className="section alt">
      <div className="section-head">
        <p className="eyebrow">Amenities</p>
        <h2>Everything You Need, Thoughtfully Curated</h2>
      </div>
      <div className="amenity-grid">
        {primaryAmenities.map((item) => (
          <div key={item} className="amenity-item">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
