import React from "react";

export function WhatsAppIcon() {
  return (
    <svg className="wa-icon" aria-hidden="true" viewBox="0 0 24 24">
      <path
        fill="currentColor"
        d="M20.5 3.5a11.7 11.7 0 0 0-18.4 14L.5 23.5l6.1-1.6A11.7 11.7 0 0 0 20.5 3.5ZM12 21a9.5 9.5 0 0 1-4.9-1.4l-.35-.2-3.4.9.9-3.3-.23-.36A9.5 9.5 0 1 1 12 21Zm5.3-7.1c-.29-.14-1.72-.85-1.98-.95-.27-.1-.46-.15-.66.15l-.92 1.12c-.17.2-.34.22-.63.07-1.72-.85-2.87-1.53-4.01-3.48-.3-.51.3-.47.86-1.59.1-.2.05-.37-.03-.52l-.89-2.17c-.23-.56-.48-.48-.66-.49h-.56c-.19 0-.51.07-.77.36-.27.29-1.02 1-.99 2.43.02 1.43 1.06 2.82 1.2 3.02.15.2 2.05 3.13 4.97 4.39 1.85.8 2.56.86 3.48.72.56-.08 1.72-.7 1.96-1.38.24-.68.24-1.26.17-1.38-.07-.12-.26-.19-.55-.34Z"
      />
    </svg>
  );
}

export default function WhatsApp({ floating = false }) {
  return (
    <a
      className={"wa-chat" + (floating ? " wa-float" : "")}
      href="https://wa.me/916397828328?text=Hello%20Om%20Shiv%2C%20I%20would%20like%20to%20enquire%20about%20home%20care."
      aria-label="Chat on WhatsApp with Om Shiv at +91 63978 28328"
    >
      <WhatsAppIcon />
      Chat on WhatsApp
    </a>
  );
}
