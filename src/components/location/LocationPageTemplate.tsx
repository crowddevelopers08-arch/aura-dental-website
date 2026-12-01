import Image from "next/image";
import PageHero from "@/components/sections/PageHero";
import ClinicGallery from "@/components/sections/ClinicGallery";
import AboutTreatments from "@/components/about/AboutTreatments";
import CommitmentBand from "@/components/sections/CommitmentBand";
import ServiceFaq from "@/components/services/ServiceFaq";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import { OPENING_HOURS, SITE, SOCIAL_LINKS } from "@/data/site";
import { TEAM_PHOTOS } from "@/data/galleryPhotos";
import type { LocationPage } from "@/data/locations";

export default function LocationPageTemplate({ location }: { location: LocationPage }) {
  return (
    <>
      <PageHero
        title={location.heroHeading}
        intro={location.heroIntro}
        compactDesktopBottom
        compactDesktopTop
      >
        <div className="mt-5 md:mt-8 lg:hidden">
          <Button href="/contact">Book Your Free Consultation</Button>
        </div>
      </PageHero>

      {/* About this clinic */}
      <section className="bg-white px-5 py-[30px] md:py-[50px] lg:pt-6">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-10">
          <div>
            <SectionLabel
              icon="/images/about-us.svg"
              label={`About ${location.name} Clinic`}
              align="left"
            />
            <h2 className="mt-4 text-center text-[32px] font-bold leading-[1.3] text-black md:text-left">
              {location.about.heading}
            </h2>
            {location.about.paragraphs.map((p) => (
              <p
                key={p.slice(0, 40)}
                className="mt-4 text-center text-[18px] leading-[1.4] text-[#444] md:text-left"
              >
                {p}
              </p>
            ))}
            <div className="mt-6 overflow-hidden rounded-[20px] md:hidden">
              <Image
                src="/images/clinic-reception-1.jpg"
                alt={`Aura Dental clinic in ${location.name}, Hyderabad`}
                width={1536}
                height={1024}
                sizes="calc(100vw - 40px)"
                className="h-auto w-full"
              />
            </div>
            <ul className="mt-5 flex flex-wrap">
              {location.about.features.map((f) => (
                <li
                  key={f}
                  className="mb-2 inline-block min-w-[49.6%] bg-[url('/images/list1.svg')] bg-position-[left_6px] bg-no-repeat pl-[25px] text-[18px] text-[#444]"
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden overflow-hidden rounded-[20px] md:block">
            <Image
              src="/images/clinic-reception-1.jpg"
              alt={`Aura Dental clinic in ${location.name}, Hyderabad`}
              width={1536}
              height={1024}
              sizes="(min-width: 1024px) 580px, calc(100vw - 40px)"
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* Treatments */}
      <AboutTreatments compactMobileTop />

      {/*Doctor */}
      <section className="bg-white px-5 py-[30px] md:py-[50px]">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-6 md:grid-cols-[0.47fr_1fr] md:gap-10">
          <div className="hidden md:order-1 md:block md:self-center">
            <Image
              src="/images/specialist-dental-clinic-near-madeenaguda-updated.png"
              alt="Dr. Siva Nagini Yalavarthi at Aura Dental"
              width={620}
              height={620}
              sizes="(min-width: 1024px) 480px, calc(100vw - 40px)"
              className="h-auto w-full max-w-full object-contain"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-center text-[32px] font-bold leading-[1.3] text-black md:text-left">
              Dr. Siva Nagini Yalavarthi
            </h2>
            <p className="mt-1 text-center text-[20px] font-semibold text-[#d3b871] md:text-left">
              Implantologist &amp; Prosthodontist
            </p>
            <p className="mt-4 text-center text-[18px] leading-[1.4] text-[#444] md:text-left">
              Dr. Siva Nagini Yalavarthi leads Aura Dental with over 12&nbsp;years of clinical
              experience. With advanced training in implantology, prosthodontics, and cosmetic
              dentistry, she brings world-class expertise to every treatment.
            </p>
            <div className="mt-6 md:hidden">
              <Image
                src="/images/specialist-dental-clinic-near-madeenaguda-updated.png"
                alt="Dr. Siva Nagini Yalavarthi at Aura Dental"
                width={620}
                height={620}
                sizes="calc(100vw - 40px)"
                className="h-auto w-full max-w-full object-contain"
              />
            </div>
            <ul className="mt-5 space-y-2">
              {[
                "12+ years of clinical experience",
                "30+ internationally recognised certifications",
                "10,000+ dental implants placed",
                "5,000+ smiles delivered",
              ].map((item) => (
                <li
                  key={item}
                  className="bg-[url('/images/list1.svg')] bg-position-[left_6px] bg-no-repeat pl-[25px] text-[18px] text-[#444]"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 text-center md:text-left">
              <Button href="/about-us">Learn More About Our Team</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <ClinicGallery heading="Meet Our Doctors" photos={TEAM_PHOTOS} tone="dark" captions={false} />

      {/* Clinic Gallery */}
      <ClinicGallery heading={`Inside Our ${location.name} Clinic`} />

      {/* Address, Timings & Map */}
      <section className="bg-[#1d4231] px-5 py-[30px] md:py-[50px]">
        <div className="mx-auto max-w-[1240px]">
          <h2 className="text-center text-[32px] font-bold leading-[1.3] text-white">
            Visit Us at {location.name}
          </h2>

          <div className="mt-6 md:mt-10 grid grid-cols-1 gap-6 md:gap-10 lg:grid-cols-2">
            {/* Address & Hours */}
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <Image
                  src="/images/location.svg"
                  alt=""
                  width={26}
                  height={26}
                  className="mt-1 h-[26px] w-[26px] shrink-0 brightness-0 invert"
                />
                <div>
                  <h4 className="text-[24px] font-semibold leading-snug text-[#d3b871]">Address</h4>
                  <p className="mt-1 text-[18px] leading-[1.5] text-white/90">{location.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Image
                  src="/images/footer-call.svg"
                  alt=""
                  width={26}
                  height={26}
                  className="h-[26px] w-[26px] shrink-0 brightness-0 invert"
                />
                <div>
                  <h4 className="text-[24px] font-semibold leading-snug text-[#d3b871]">Phone</h4>
                  <a href={location.tel} className="mt-1 block text-[18px] text-white/90 hover:underline">
                    {location.phone}
                  </a>
                  <a href={`mailto:${SITE.email}`} className="mt-1 block text-[18px] text-white/90 hover:underline">
                    {SITE.email}
                  </a>
                </div>
              </div>

              <div>
                <h4 className="text-[24px] font-semibold leading-snug text-[#d3b871]">
                  Clinic Timings
                </h4>
                <table className="mt-2 w-full border-collapse">
                  <tbody>
                    {OPENING_HOURS.map((h) => (
                      <tr key={h.day}>
                        <td className="border-b border-white/20 py-2 text-[18px] text-white/90">{h.day}</td>
                        <td className="border-b border-white/20 py-2 text-right text-[18px] text-white/90">
                          {h.time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-[16px] lg:mt-2">
              <iframe
                src={location.mapEmbed}
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Aura Dental ${location.name} on Google Maps`}
                className="h-[350px] w-full md:h-[450px] lg:h-[360px]"
              />
              <a
                href={location.mapUrl}
                target="_blank"
                rel="noopener"
                className="block bg-[#d3b871] py-3 text-center text-[16px] font-semibold text-[#1d4231] transition-colors hover:bg-[#c9a95d]"
              >
                Get Directions on Google Maps
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:mt-10 md:gap-10 lg:grid-cols-2">
            <div>
              <h4 className="text-[24px] font-semibold leading-snug text-[#d3b871]">
                Nearby Landmarks
              </h4>
              <ul className="mt-2 space-y-1.5">
                {location.landmarks.map((l) => (
                  <li
                    key={l}
                    className="bg-[url('/images/list1.svg')] bg-position-[left_6px] bg-no-repeat pl-[25px] text-[18px] leading-[1.4] text-white/90"
                  >
                    {l}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[24px] font-semibold leading-snug text-[#d3b871]">
                How to Reach Us
              </h4>
              <ul className="mt-3 space-y-2">
                {location.directions.map((d) => (
                  <li
                    key={d}
                    className="bg-[url('/images/list1.svg')] bg-position-[left_6px] bg-no-repeat pl-[25px] text-[18px] leading-[1.4] text-white/90"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <ServiceFaq items={location.faqs} />

      <CommitmentBand />

      {/* Structured Data — Dentist + MedicalClinic */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["Dentist", "MedicalClinic"],
            "@id": `https://www.auradental.ai/${location.slug}#clinic`,
            name: `Aura Dental – ${location.name}`,
            url: `https://www.auradental.ai/${location.slug}`,
            telephone: location.phone,
            email: SITE.email,
            image: "https://www.auradental.ai/images/clinic-reception-1.jpg",
            address: {
              "@type": "PostalAddress",
              streetAddress: location.address.replace(/, Hyderabad.*/, ""),
              addressLocality: "Hyderabad",
              addressRegion: "Telangana",
              postalCode: location.postalCode,
              addressCountry: "IN",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: location.geo.lat,
              longitude: location.geo.lng,
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                opens: "09:00",
                closes: "21:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Sunday",
                opens: "10:00",
                closes: "17:00",
              },
            ],
            sameAs: SOCIAL_LINKS.map((s) => s.href),
            medicalSpecialty: "Dentistry",
          }).replace(/</g, "\\u003c"),
        }}
      />

      {/* Structured Data — Physician */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Physician",
            "@id": `https://www.auradental.ai/${location.slug}#doctor`,
            name: "Dr. Siva Nagini Yalavarthi",
            jobTitle: "Implantologist & Prosthodontist",
            medicalSpecialty: ["Prosthodontics", "Dental Implantology"],
            image: "https://www.auradental.ai/images/specialist-dental-clinic-near-madeenaguda-updated.png",
            worksAt: {
              "@id": `https://www.auradental.ai/${location.slug}#clinic`,
            },
          }).replace(/</g, "\\u003c"),
        }}
      />

      {/* Structured Data — FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: location.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
