// Backdrop photo: "Luxurious Sports Car at High-End Showroom" by saluuuuuuuh on Pexels (Pexels licence).
import SalesDashboard from "@/components/ui/car-sales-dashboard";

const PHOTO =
  "https://cdn.21st.dev/assets/mirror/1a/1a8a10ad9f6a14f785d0d6db966538f34349ef8255702e8a642913fc765f2b1a.jpg";

export default function DemoOne() {
  return <SalesDashboard lightBackdrop={PHOTO} nightBackdrop={PHOTO} />;
}
