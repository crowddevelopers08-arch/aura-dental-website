import type { FaqItem } from "@/data/services";

export type LocationPage = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  heroHeading: string;
  heroIntro: string;
  about: {
    heading: string;
    paragraphs: string[];
    features: string[];
  };
  address: string;
  phone: string;
  tel: string;
  postalCode: string;
  geo: { lat: number; lng: number };
  mapUrl: string;
  mapEmbed: string;
  landmarks: string[];
  directions: string[];
  faqs: FaqItem[];
};

export const LOCATION_PAGES: Record<string, LocationPage> = {
  "dental-clinic-madinaguda": {
    slug: "dental-clinic-madinaguda",
    name: "Madinaguda",
    metaTitle: "Dental Clinic in Madinaguda, Hyderabad | Aura Dental",
    metaDescription:
      "Visit Aura Dental in Madinaguda, Hyderabad. Explore dental treatments, meet our doctors and find clinic timings, contact details and directions.",
    heroHeading: "Dental Clinic in Madinaguda, Hyderabad",
    heroIntro:
      "Aura Dental Madinaguda brings together advanced technology, modern techniques, and a warm human touch. Walk in for expert dental care in a comfortable, hygienic setting.",
    about: {
      heading: "About Our Madinaguda Clinic",
      paragraphs: [
        "Aura Dental Madinaguda is a modern dental care clinic led by Dr. Siva Nagini Yalavarthi, a highly qualified Implantologist and Prosthodontist with over 12 years of clinical experience.",
        "Our Madinaguda clinic is designed as a modern clinical studio, housing advanced imaging systems, ergonomic dental units, and dedicated zones for hygiene, diagnostics, and treatment.",
      ],
      features: [
        "Modern Equipment",
        "Easy Online Appointment",
        "Comfortable Clinic",
        "Always Monitored",
      ],
    },
    address: "Swathi Plaza, Viswaswara Nagar Colony, Madinaguda, Hyderabad - 49, TS, India",
    phone: "+91 7842871414",
    tel: "tel:+917842871414",
    postalCode: "500049",
    geo: { lat: 17.4952326, lng: 78.3462548 },
    mapUrl: "https://www.google.com/maps/dir/?api=1&destination=17.4952326,78.3462548",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m26!1m12!1m3!1d7968088.36467161!2d73.6580061671987!3d12.800039673350343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m11!3e6!4m3!3m2!1d8.276009799999999!2d77.3059878!4m5!1s0x3bcb9352f4ae8f9b%3A0x15930433d75c3912!2sAura%20Dental%20%7C%20Dr.%20Siva%20Nagini%20%7C%20Madeenaguda%2C%203rd%20floor%2C%20Swathi%20Plaza%2C%20Plot%20No.%201%20%26%2025%2C%20Viswaswara%20Nagar%20Colony%20Madeenaguda%20Village%2C%20Serilingampalle%20(M)%2C%20Hyderabad%2C%20Telangana%20500049!3m2!1d17.495232599999998!2d78.3462548!5e0!3m2!1sen!2sin!4v1796115637744!5m2!1sen!2sin",
    landmarks: [
      "Near Swathi Plaza, Viswaswara Nagar Colony",
      "Close to Madinaguda Bus Stop",
      "5 minutes from Miyapur Metro Station",
      "Easily accessible from BHEL, Chandanagar, and Lingampally",
    ],
    directions: [
      "From Miyapur Metro Station: Head south towards Madinaguda main road, 5 minutes by auto.",
      "From BHEL: Take the Madinaguda road via Chandanagar, clinic is on the main road near Swathi Plaza.",
      "Parking available near the clinic building.",
    ],
    faqs: [
      {
        question: "Where exactly is Aura Dental in Madinaguda?",
        answer:
          "Aura Dental is located at Swathi Plaza, Viswaswara Nagar Colony, Madinaguda, Hyderabad - 49. It is easily accessible from Miyapur, BHEL, Chandanagar, and Lingampally.",
      },
      {
        question: "What are the clinic timings for Aura Dental Madinaguda?",
        answer:
          "We are open Monday to Saturday from 9:00 AM to 9:00 PM, and Sunday from 10:00 AM to 5:00 PM.",
      },
      {
        question: "Is parking available at the Madinaguda clinic?",
        answer:
          "Yes, parking is available near the clinic building at Swathi Plaza.",
      },
      {
        question: "What treatments are available at Aura Dental Madinaguda?",
        answer:
          "We offer a full range of dental treatments including dental implants, aligners and braces, root canal treatment, cosmetic dentistry, kids dentistry, laser dentistry, dental crowns, bridges, fillings, and more.",
      },
      {
        question: "How can I book an appointment at the Madinaguda clinic?",
        answer:
          "You can book a free consultation by calling +91 7842871414 or by filling out the enquiry form on this page.",
      },
      {
        question: "Does Aura Dental Madinaguda offer emergency dental care?",
        answer:
          "Yes, we accommodate urgent dental needs. For emergencies, please call us directly at +91 7842871414 for immediate assistance.",
      },
    ],
  },

  "dental-clinic-kondapur": {
    slug: "dental-clinic-kondapur",
    name: "Kondapur",
    metaTitle: "Dental Clinic in Kondapur, Hyderabad | Aura Dental",
    metaDescription:
      "Explore dental care at Aura Dental in Kondapur, Hyderabad. Find treatment options, clinic timings, doctor details and directions to our clinic.",
    heroHeading: "Dental Clinic in Kondapur, Hyderabad",
    heroIntro:
      "Aura Dental Kondapur brings the same trusted care, advanced technology, and welcoming atmosphere. Expert dental treatments in a convenient Kondapur location.",
    about: {
      heading: "About Our Kondapur Clinic",
      paragraphs: [
        "Aura Dental Kondapur extends our commitment to comfort-first dental care to the Kondapur and Gachibowli area, making expert dental treatments easily accessible to more families in Hyderabad.",
        "Our Kondapur clinic maintains the same high standards of hygiene, advanced technology, and personalised care that Aura Dental is known for.",
      ],
      features: [
        "Modern Equipment",
        "Easy Online Appointment",
        "Comfortable Clinic",
        "Always Monitored",
      ],
    },
    address:
      "473/c, 474 C, 2nd floor, C block, Aura Dental Clinic, Kondapur, Raghavendra Colony, Hyderabad - 84, TS, India",
    phone: "+91 9963262774",
    tel: "tel:+919963262774",
    postalCode: "500084",
    geo: { lat: 17.4696775, lng: 78.3589752 },
    mapUrl: "https://www.google.com/maps/dir/?api=1&destination=17.4696775,78.3589752",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m26!1m12!1m3!1d7968290.7668809565!2d73.65800462929997!3d12.793632129651785!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m11!3e6!4m3!3m2!1d8.276009799999999!2d77.3059878!4m5!1s0x3bcb937487b4ef2b%3A0x22d949331597ced8!2sAura%20Dental%20Clinic%20%7C%20Dr.%20Siva%20Nagini%2C%20Service%20Center%2C%20Aura%20Dental%20Clinic%20-%20Dr%20Siva%20Nagini%20473%2Fc%202nd%20floor%2C%20C%20block%2C%20474%20C%2C%20opp.%20Gem%20motors%2C%20Raghavendra%20Colony%2C%20kondapur%2C%20Hyderabad%2C%20Telangana%20500084!3m2!1d17.4696775!2d78.3589752!5e0!3m2!1sen!2sin!4v1796115705897!5m2!1sen!2sin",
    landmarks: [
      "Near Raghavendra Colony, Kondapur",
      "Close to Kondapur Bus Stop",
      "10 minutes from HITEC City",
      "Easily accessible from Gachibowli, Madhapur, and Kukatpally",
    ],
    directions: [
      "From HITEC City: Head towards Kondapur via the main road, 10 minutes by auto.",
      "From Gachibowli: Take the Kondapur road, clinic is at 2nd floor, C block near Raghavendra Colony.",
      "Parking available near the building.",
    ],
    faqs: [
      {
        question: "Where exactly is Aura Dental in Kondapur?",
        answer:
          "Aura Dental Kondapur is located at 473/c, 474 C, 2nd floor, C block, Raghavendra Colony, Kondapur, Hyderabad - 84. It is easily accessible from HITEC City, Gachibowli, Madhapur, and Kukatpally.",
      },
      {
        question: "What are the clinic timings for Aura Dental Kondapur?",
        answer:
          "We are open Monday to Saturday from 9:00 AM to 9:00 PM, and Sunday from 10:00 AM to 5:00 PM.",
      },
      {
        question: "Is parking available at the Kondapur clinic?",
        answer:
          "Yes, parking is available near the clinic building.",
      },
      {
        question: "What treatments are available at Aura Dental Kondapur?",
        answer:
          "We offer a full range of dental treatments including dental implants, aligners and braces, root canal treatment, cosmetic dentistry, kids dentistry, laser dentistry, dental crowns, bridges, fillings, and more.",
      },
      {
        question: "How can I book an appointment at the Kondapur clinic?",
        answer:
          "You can book a free consultation by calling +91 9963262774 or by filling out the enquiry form on this page.",
      },
      {
        question: "Does Aura Dental Kondapur offer emergency dental care?",
        answer:
          "Yes, we accommodate urgent dental needs. For emergencies, please call us directly at +91 9963262774 for immediate assistance.",
      },
    ],
  },
};
