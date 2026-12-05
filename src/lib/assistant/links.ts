import { WHATSAPP_NUMBER } from "@/content/contact";
import type { Lang } from "@/i18n/config";

export const whatsappHrefFor = (lang: Lang) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lang === "ml" ? "നമസ്കാരം, വെബ്സൈറ്റിലെ അസിസ്റ്റന്റിൽ നിന്നാണ്. ഒരു മെന്ററോട് സംസാരിക്കണം." : "Hello, I came from the website assistant and would like to talk to a mentor.")}`;
