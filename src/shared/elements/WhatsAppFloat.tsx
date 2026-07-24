// TODO: replace with the real business WhatsApp number (country code + number, no "+" or spaces).
const WHATSAPP_NUMBER = "1234567890";
const WHATSAPP_MESSAGE = "Hi AICE XPERT, I'd like a free consultation.";

const WHATSAPP_SVG = (
  <svg width="26" height="26" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M16.001 2.667c-7.364 0-13.334 5.97-13.334 13.333 0 2.352.615 4.56 1.692 6.475L2.667 29.333l6.99-1.665a13.27 13.27 0 006.344 1.615h.006c7.363 0 13.333-5.97 13.333-13.333S23.37 2.667 16.001 2.667z"
      fill="#25D366"
    />
    <path
      d="M22.564 18.895c-.35-.175-2.07-1.022-2.392-1.139-.322-.117-.556-.175-.79.176-.234.35-.905 1.138-1.11 1.372-.204.234-.409.263-.759.088-.35-.176-1.477-.545-2.813-1.738-1.04-.928-1.743-2.075-1.947-2.425-.204-.35-.022-.54.154-.714.157-.157.35-.409.526-.613.175-.204.233-.35.35-.584.117-.234.058-.438-.03-.613-.087-.176-.789-1.905-1.082-2.61-.285-.685-.575-.592-.789-.603-.204-.01-.438-.012-.672-.012a1.29 1.29 0 00-.935.438c-.322.35-1.227 1.2-1.227 2.928 0 1.727 1.256 3.395 1.431 3.63.175.233 2.472 3.774 5.99 5.293.837.361 1.489.577 1.998.738.839.267 1.603.229 2.207.139.673-.101 2.07-.847 2.363-1.664.292-.818.292-1.518.204-1.664-.088-.147-.322-.234-.673-.41z"
      fill="#fff"
    />
  </svg>
);

export default function WhatsAppFloat() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with us on WhatsApp — Get free consultation"
    >
      <span className="whatsapp-float__icon">{WHATSAPP_SVG}</span>
      <span className="whatsapp-float__label">Get free consultation</span>
    </a>
  );
}
