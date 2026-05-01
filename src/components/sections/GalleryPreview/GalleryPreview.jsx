import { galleryImages } from "../../../content/hotelDetails";

export function GalleryPreview() {
  return (
    <section className="section">
      <div className="section-head">
        <p className="eyebrow">Gallery</p>
        <h2>A Glimpse Of Your Stay</h2>
      </div>
      <div className="gallery-grid">
        {galleryImages.map((src, index) => (
          <img key={src} src={src} alt={`Hotel view ${index + 1}`} />
        ))}
      </div>
    </section>
  );
}
