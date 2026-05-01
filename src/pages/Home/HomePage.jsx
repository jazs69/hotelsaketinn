import { AmenitiesPreview } from "../../components/sections/AmenitiesPreview/AmenitiesPreview";
import { ContactStrip } from "../../components/sections/ContactStrip/ContactStrip";
import { GalleryPreview } from "../../components/sections/GalleryPreview/GalleryPreview";
import { Hero } from "../../components/sections/Hero/Hero";
import { LocationPreview } from "../../components/sections/LocationPreview/LocationPreview";
import { RoomHighlights } from "../../components/sections/RoomHighlights/RoomHighlights";

export function HomePage() {
  return (
    <>
      <Hero />
      <RoomHighlights />
      <AmenitiesPreview />
      <GalleryPreview />
      <LocationPreview />
      <ContactStrip />
    </>
  );
}
