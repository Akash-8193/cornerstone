export const SITE = {
  name: "CornerStone Buildcom",
  phone: "+91-9654335826",
  phoneHref: "tel:+919654335826",
  email: "info@cornerstonebuildcom.com",
  address: "111-F-Block, Sector-8 Noida-201301",
  hours: "9:00 AM – 6:00 PM",
  whatsapp: "https://wa.link/xfpjg9",
  social: {
    linkedin: "https://www.linkedin.com/company/cornerstone-buildcom/",
    instagram: "https://www.instagram.com/cornerstonebuildcom",
    facebook: "https://www.facebook.com/cornerstonebuildcom",
  },
  logo: "https://cornerstonebuildcom.com/wp-content/uploads/2024/09/CSB-White-Logo.webp",
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Properties", to: "/properties" },
  {
    label: "Services",
    to: "/investment",
    children: [
      { label: "Investment", to: "/investment" },
      { label: "Leasing", to: "/leasing" },
      { label: "Due Diligence", to: "/due-diligence" },
      { label: "Fund Support", to: "/fund-support" },
    ],
  },
  { label: "Contact", to: "/contact" },
] as const;
