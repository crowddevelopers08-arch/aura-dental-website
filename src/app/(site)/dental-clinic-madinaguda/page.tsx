import type { Metadata } from "next";
import LocationPageTemplate from "@/components/location/LocationPageTemplate";
import { LOCATION_PAGES } from "@/data/locations";

const location = LOCATION_PAGES["dental-clinic-madinaguda"];

export const metadata: Metadata = {
  title: location.metaTitle,
  description: location.metaDescription,
  alternates: { canonical: "/dental-clinic-madinaguda" },
};

export default function Page() {
  return <LocationPageTemplate location={location} />;
}
