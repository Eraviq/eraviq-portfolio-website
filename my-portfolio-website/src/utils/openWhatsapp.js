export default function sendMessage(customText) {
  const defaultText =
    "Hello ERAVIQ Creative Studio! I would like to discuss a project regarding your creative services (Brand Identity, Graphic Design, Web Development, Video Editing, Motion Graphics).";
  const message = encodeURIComponent(customText || defaultText);
  const whatsappUrl = `https://wa.me/2348088310842?text=${message}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}
