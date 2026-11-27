const whatsappMessage = "Hi REDBOX! I would like to know more about your products.";

export const REDBOX = {
  name: "REDBOX",
  officialName: "REDBOX OFFICIAL",
  category: "Kids & Teens Clothing / Fashion",
  audience: "Kids & Teens, ages 9–17",
  established: 2021,
  country: "Indonesia",
  whatsapp: "6281324898585",
  whatsappMessage,
  whatsappUrl: `https://wa.me/6281324898585?text=${encodeURIComponent(
    whatsappMessage,
  )}`,
  shopeeName: "REDBOX_OFFICIALSTORE",
  shopee: "https://shopee.co.id/redbox_officialstore",
  instagramUsername: "@redbox.official",
  instagram: "https://www.instagram.com/redbox.official/",
  tiktokUsername: "@redboxofficialstore",
  tiktok:
    "https://www.tiktok.com/@redboxofficialstore?is_from_webapp=1&sender_device=pc",
  facebookName: "RedboxOfficial",
  facebook: "https://www.facebook.com/p/RedboxOfficial-61560824820175/",
  copyrightYear: 2026,
};

export const SOCIAL_LINKS = [
  {
    name: "WhatsApp",
    username: "+62 813-2489-8585",
    href: REDBOX.whatsappUrl,
    icon: "whatsapp",
  },
  {
    name: "Instagram",
    username: REDBOX.instagramUsername,
    href: REDBOX.instagram,
    icon: "instagram",
  },
  {
    name: "TikTok",
    username: REDBOX.tiktokUsername,
    href: REDBOX.tiktok,
    icon: "tiktok",
  },
  {
    name: "Facebook",
    username: REDBOX.facebookName,
    href: REDBOX.facebook,
    icon: "facebook",
  },
];
