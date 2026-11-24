// Business details used across the site. Edit here, and every page updates.

export const site = {
  name: "Devadatta",
  legalName: "Devadatta Oil & Flour Mill",
  tagline: "Faith & Fact",
  url: "https://devadatta.in", // Replace with the live domain once it is set up.
  address: {
    street: "Shastri Circle",
    town: "Sullia",
    district: "Dakshina Kannada",
    state: "Karnataka",
    pin: "574 239",
  },
  phones: [
    { display: "+91 73493 01734", tel: "+917349301734" },
    { display: "+91 91484 75778", tel: "+919148475778" },
  ],
  whatsapp: "917349301734",
  // Shop timings. Leave as null to hide them; e.g. "Mon – Sat, 9:00 am – 8:00 pm".
  hours: null as string | null,
  mapsLink: "https://maps.google.com/?q=Shastri+Circle,+Sullia,+Karnataka+574239",
  mapsEmbed: "https://maps.google.com/maps?q=Shastri%20Circle%2C%20Sullia%2C%20Karnataka&t=&z=15&ie=UTF8&iwloc=&output=embed",
}

export const waLink = (message: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
