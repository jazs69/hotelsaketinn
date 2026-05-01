import { roomTypes } from "../../../content/hotelDetails";

export function RoomHighlights() {
  return (
    <section className="section">
      <div className="section-head">
        <p className="eyebrow">Accommodation</p>
        <h2>Rooms Designed For Rest</h2>
      </div>
      <div className="card-grid">
        {roomTypes.map((room) => (
          <article key={room.name} className="image-card">
            <img src={room.image} alt={room.name} />
            <div>
              <h3>{room.name}</h3>
              <p>{room.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
