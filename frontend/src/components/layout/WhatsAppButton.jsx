
import "./WhatsAppButton.css";

function WhatsAppButton() {
  const phoneNumber = "919899902568";

  const message = encodeURIComponent(
    "Hello Artha Ventures! I would like to know more about your services."
  );

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappURL}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Artha Ventures on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        width="30"
        height="30"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.01 3C8.84 3 3 8.83 3 16c0 2.3.61 4.55 1.77 6.53L3 29l6.63-1.74A12.95 12.95 0 0 0 16 29h.01C23.18 29 29 23.17 29 16S23.18 3 16.01 3Zm0 23.8h-.01c-1.95 0-3.87-.53-5.53-1.54l-.4-.24-3.93 1.03 1.05-3.83-.26-.42A10.77 10.77 0 0 1 5.3 16c0-5.91 4.81-10.72 10.72-10.72S26.73 10.09 26.73 16s-4.81 10.8-10.72 10.8Zm5.89-8.05c-.32-.16-1.9-.94-2.2-1.05-.3-.1-.51-.16-.73.16-.21.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.6-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56l-.62-.01c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.68s1.16 3.11 1.32 3.32c.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37Z" />
      </svg>
    </a>
  );
}

export default WhatsAppButton;
