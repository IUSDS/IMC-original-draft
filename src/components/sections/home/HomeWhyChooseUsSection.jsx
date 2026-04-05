import HomeWhyChooseUsScroller from "./HomeWhyChooseUsScroller";

const CARDS = [
  {
    id: "reservations",
    title: "24/7 Reservations",
    desc: "Reserve your preferred vehicle anytime through our dedicated portal. Your selected car is prepared and ready exactly when scheduled.",
    imageUrl: "/icons/home/reservations.webp",
    imageWidth: 76,
    imageHeight: 76,
  },
  {
    id: "white-glove",
    title: "White-Glove Service",
    desc: "A dedicated relationship executive manages every detail, from preparation and detailing to coordination and handover.",
    imageUrl: "/icons/home/white-glove.webp",
    imageWidth: 60,
    imageHeight: 74,
  },
  {
    id: "delivery",
    title: "Complimentary Delivery",
    desc: "Discreet delivery to five-star hotels, private residences, aviation terminals, and event venues across major Indian cities.",
    imageUrl: "/icons/home/delivery.webp",
    imageWidth: 76,
    imageHeight: 52,
  },
  {
    id: "quality",
    title: "Uncompromising Quality",
    desc: "Every vehicle is maintained to international standards and presented in pristine, showroom-grade condition.",
    imageUrl: "/icons/home/quality.webp",
    imageWidth: 66,
    imageHeight: 54,
  },
  {
    id: "fleet",
    title: "INDIA’S PREMIER PRIVATE FLEET",
    desc: "Privately managed vehicles ensure controlled allocation, accountability, and consistently high standards.",
    imageUrl: "/icons/home/fleet.webp",
    imageWidth: 70,
    imageHeight: 70,
  },
  {
    id: "membership",
    title: "EXCLUSIVE MEMBERSHIP",
    desc: "Priority access, private gatherings, and a discreet network for distinguished clients across India’s key metros.",
    imageUrl: "/icons/home/membership.webp",
    imageWidth: 70,
    imageHeight: 70,
  },
];

export default function HomeWhyChooseUsSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="w-full py-16 lg:py-32"
    >
      <HomeWhyChooseUsScroller cards={CARDS} />
    </section>
  );
}