import { Navigate, Route, Routes } from "react-router-dom";
import { PageShell } from "../components/layout/PageShell/PageShell";
import { AmenitiesPage } from "../pages/Amenities/AmenitiesPage";
import { ContactPage } from "../pages/Contact/ContactPage";
import { GalleryPage } from "../pages/Gallery/GalleryPage";
import { HomePage } from "../pages/Home/HomePage";
import { LocationPage } from "../pages/Location/LocationPage";
import { PoliciesPage } from "../pages/Policies/PoliciesPage";
import { RoomsPage } from "../pages/Rooms/RoomsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<PageShell />}>
        <Route index element={<HomePage />} />
        <Route path="/rooms" element={<RoomsPage />} />
        <Route path="/amenities" element={<AmenitiesPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/location" element={<LocationPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/policies" element={<PoliciesPage />} />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Route>
    </Routes>
  );
}
