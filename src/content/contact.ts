/**
 * Verified contact (spec §1). Tiny on purpose: safe to import in client components.
 * Confirmed by the academy 2026-12-06: the Kerala helpdesk number takes calls,
 * WhatsApp and every website lead; the UAE helpdesk serves Gulf learners.
 */

/** Kerala helpdesk: calls and WhatsApp. All leads go here. The ONE place the
 * main number lives; every other format is derived from these digits. */
const MAIN_DIGITS = "919778068118";
/** wa.me form: digits only. */
export const WHATSAPP_NUMBER = MAIN_DIGITS;
/** tel: form. */
export const PHONE_TEL = `+${MAIN_DIGITS}`;
/** Shown to people. */
export const PHONE_DISPLAY = "+91 97780 68118";
export const WHATSAPP_DISPLAY = PHONE_DISPLAY;

/** UAE helpdesk: calls and WhatsApp. */
export const UAE_WHATSAPP_NUMBER = "971502125961";
export const UAE_DISPLAY = "+971 50 212 5961";
export const UAE_TEL = "+971502125961";

/** Office mobiles, printed on the office address card. */
export const OFFICE_PHONES = [
  { display: "+91 90484 27145", tel: "+919048427145" },
  { display: "+91 99956 47207", tel: "+919995647207" },
] as const;

export const EMAIL = "livetosmile2020@gmail.com";

export const LEGAL_NAME = "Live to Smile Pvt Ltd";

/** Head office (from the office address card). */
export const ADDRESS = {
  en: "Live to Smile Pvt Ltd, 436/1, Udma Padinhar, Udma, Kasaragod, Kerala 671319, India",
  ml: "ലിവ് ടു സ്മൈൽ പ്രൈവറ്റ് ലിമിറ്റഡ്, 436/1, ഉദുമ പടിഞ്ഞാർ, ഉദുമ, കാസർകോട്, കേരളം 671319",
};
/** The office's own Google Maps pin, supplied by the academy. */
export const MAP_URL = "https://maps.app.goo.gl/nSfZjYdFcyZmXwoW9";
export const GEO = { lat: 12.4394676, lng: 75.009857 };

/** Gulf office, as printed on the academy's results posters. */
export const UAE_ADDRESS = {
  en: "Digital Academy Middle East, behind Bank of Baroda, 11 3B Street, Al Karama, Dubai, UAE",
  ml: "ഡിജിറ്റൽ അക്കാദമി മിഡിൽ ഈസ്റ്റ്, ബാങ്ക് ഓഫ് ബറോഡയ്ക്ക് പിന്നിൽ, 11 3B സ്ട്രീറ്റ്, അൽ കരാമ, ദുബായ്, UAE",
};

/** Office hours (India time). */
export const OFFICE_HOURS = { en: "Monday to Saturday, 9 AM to 5 PM (India time)", ml: "തിങ്കൾ മുതൽ ശനി വരെ, രാവിലെ 9 മുതൽ വൈകിട്ട് 5 വരെ (ഇന്ത്യൻ സമയം)" };
/** Live class hours (India time), the same for every programme. */
export const CLASS_HOURS = { en: "Monday to Saturday, 5 PM to 11 PM (India time)", ml: "തിങ്കൾ മുതൽ ശനി വരെ, വൈകിട്ട് 5 മുതൽ രാത്രി 11 വരെ (ഇന്ത്യൻ സമയം)" };

export const SOCIAL = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/live.tosmile/" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@Livetosmile" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/Livetosmile" },
] as const;
