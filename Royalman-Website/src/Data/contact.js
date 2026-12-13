export const EMAIL = "info@royalmancloud.com";
export const WHATSAPP_DISPLAY = "08036305562";
export const WHATSAPP_LINK = "https://wa.me/2348036305562";
export const CONSULTATION_LINK = "https://calendly.com/royalmanglobalenterprise/free_consultation";

/** WhatsApp chat that opens with a ready-typed message. */
export const ask = (text) => `${WHATSAPP_LINK}?text=${encodeURIComponent(text)}`;
