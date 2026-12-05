import type { Lang } from "@/i18n/config";

export const assistantCopy: Record<Lang, {
  open: string; title: string; note: string; placeholder: string; send: string; close: string; thinking: string;
  suggestions: string[]; sources: string; checked: string; open_: string; fees: string; noFees: string; checker: string;
  demo: string; wa: string; callback: string; handover: string; compare: string; resource: string;
}> = {
  en: {
    open: "Ask the help assistant (AI)",
    title: "Help assistant",
    note: "An AI assistant. It answers only from the academy's checked pages and hands you to a mentor when unsure. Please don't share ID, card or bank numbers.",
    placeholder: "Ask about courses, fees or eligibility",
    send: "Send",
    close: "Close",
    thinking: "Looking that up…",
    suggestions: ["Can I finish my 10th after a gap?", "I'm in the Gulf. How do classes work?", "What are the fees for Plus Two?"],
    sources: "Source",
    checked: "checked on",
    open_: "Open",
    fees: "Fees",
    noFees: "Fees for this course are not published yet. A mentor will tell you the full amount.",
    checker: "Check my eligibility",
    demo: "Book a free demo class",
    wa: "WhatsApp a mentor",
    callback: "Ask for a call back",
    handover: "Talk to a mentor",
    compare: "Compare",
    resource: "Resource",
  },
  ml: {
    open: "സഹായ അസിസ്റ്റന്റിനോട് ചോദിക്കാം (AI)",
    title: "സഹായ അസിസ്റ്റന്റ്",
    note: "ഇതൊരു AI അസിസ്റ്റന്റാണ്. അക്കാദമി പരിശോധിച്ച പേജുകളിൽ നിന്ന് മാത്രം മറുപടി; ഉറപ്പില്ലെങ്കിൽ ഒരു മെന്ററിലേക്ക്. ഐഡി, കാർഡ്, ബാങ്ക് നമ്പറുകൾ പങ്കുവയ്ക്കരുത്.",
    placeholder: "കോഴ്സ്, ഫീസ്, യോഗ്യത എന്നിവയെക്കുറിച്ച് ചോദിക്കാം",
    send: "അയക്കുക",
    close: "അടയ്ക്കുക",
    thinking: "നോക്കുന്നു…",
    suggestions: ["ഇടവേളയ്ക്ക് ശേഷം 10-ാം ക്ലാസ് പൂർത്തിയാക്കാമോ?", "ഞാൻ ഗൾഫിലാണ്. ക്ലാസുകൾ എങ്ങനെ?", "പ്ലസ് ടുവിന് ഫീസ് എത്ര?"],
    sources: "ഉറവിടം",
    checked: "പരിശോധിച്ചത്",
    open_: "തുറക്കാം",
    fees: "ഫീസ്",
    noFees: "ഈ കോഴ്സിന്റെ ഫീസ് ഇതുവരെ പ്രസിദ്ധീകരിച്ചിട്ടില്ല. മുഴുവൻ തുക ഒരു മെന്റർ പറഞ്ഞുതരും.",
    checker: "യോഗ്യത പരിശോധിക്കാം",
    demo: "സൗജന്യ ഡെമോ ക്ലാസ് ബുക്ക് ചെയ്യാം",
    wa: "WhatsApp-ൽ മെന്ററോട്",
    callback: "തിരികെ വിളിക്കാൻ",
    handover: "ഒരു മെന്ററോട് സംസാരിക്കാം",
    compare: "താരതമ്യം",
    resource: "പഠന സഹായി",
  },
};
