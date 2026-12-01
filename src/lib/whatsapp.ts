import { siteConfig } from "@/config/site";

export function whatsappLink(
  message = "Hi do.travell, I'd like to plan a trip.",
) {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
