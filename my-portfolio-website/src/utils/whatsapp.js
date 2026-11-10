import { studioConfig } from "../data/studioData";

export default function sendWhatsAppMessage(customText) {
  const defaultText = `Hello ${studioConfig.name}! I would like to discuss a creative project regarding your services.`;
  const message = encodeURIComponent(customText || defaultText);
  const whatsappUrl = `https://wa.me/${studioConfig.whatsappNumber}?text=${message}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}
