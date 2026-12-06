import type { Lang } from "@/i18n/config";

export const assistantCopy: Record<Lang, {
  open: string; title: string; note: string; placeholder: string; send: string; close: string; thinking: string;
  suggestions: string[]; sources: string; checked: string; open_: string; fees: string; noFees: string; checker: string;
  demo: string; wa: string; callback: string; handover: string; compare: string; resource: string;
}> = {
  en: {
    open: "Ask the help assistant",
    title: "Help assistant",
    note: "A simple guide, not a person and not AI. It answers from the academy's checked pages and points you to a counsellor for everything else. Nothing you type is stored. Please don't share ID, card or bank numbers.",
    placeholder: "Ask about courses, fees or eligibility",
    send: "Send",
    close: "Close",
    thinking: "Looking that up…",
    suggestions: ["Can I finish my 10th after a gap?", "I'm in the Gulf. What are the class timings?", "How do I pay the fees?"],
    sources: "Source",
    checked: "checked on",
    open_: "Open",
    fees: "Fees",
    noFees: "Fees are explained by a counsellor. Call or WhatsApp us for the full amount.",
    checker: "Find my route",
    demo: "Book a free demo class",
    wa: "WhatsApp a mentor",
    callback: "Ask for a call back",
    handover: "Talk to a mentor",
    compare: "Compare",
    resource: "Resource",
  },
  ml: {
    open: "സഹായ അസിസ്റ്റന്റിനോട് ചോദിക്കാം",
    title: "സഹായ അസിസ്റ്റന്റ്",
    note: "ഇതൊരു ലളിതമായ സഹായിയാണ്; വ്യക്തിയോ AI-യോ അല്ല. അക്കാദമി പരിശോധിച്ച പേജുകളിൽ നിന്ന് മറുപടി നൽകും; മറ്റു കാര്യങ്ങൾക്ക് കൗൺസിലറിലേക്ക്. ടൈപ്പ് ചെയ്യുന്നതൊന്നും സൂക്ഷിക്കുന്നില്ല. ഐഡി, കാർഡ്, ബാങ്ക് നമ്പറുകൾ പങ്കുവയ്ക്കരുത്.",
    placeholder: "കോഴ്സ്, ഫീസ്, യോഗ്യത എന്നിവയെക്കുറിച്ച് ചോദിക്കാം",
    send: "അയക്കുക",
    close: "അടയ്ക്കുക",
    thinking: "നോക്കുന്നു…",
    suggestions: ["ഇടവേളയ്ക്ക് ശേഷം പത്താം ക്ലാസ് പൂർത്തിയാക്കാമോ?", "ഞാൻ ഗൾഫിലാണ്. ക്ലാസ് സമയം എപ്പോഴാണ്?", "ഫീസ് എങ്ങനെ അടയ്ക്കാം?"],
    sources: "ഉറവിടം",
    checked: "പരിശോധിച്ചത്",
    open_: "തുറക്കാം",
    fees: "ഫീസ്",
    noFees: "ഫീസ് കൗൺസിലർ വിശദീകരിക്കും. മുഴുവൻ തുകയ്ക്കായി വിളിക്കുകയോ WhatsApp ചെയ്യുകയോ ചെയ്യുക.",
    checker: "എന്റെ വഴി കണ്ടെത്താം",
    demo: "സൗജന്യ ഡെമോ ക്ലാസ് ബുക്ക് ചെയ്യാം",
    wa: "WhatsApp-ൽ മെന്ററോട്",
    callback: "തിരികെ വിളിക്കാൻ",
    handover: "ഒരു മെന്ററോട് സംസാരിക്കാം",
    compare: "താരതമ്യം",
    resource: "പഠന സഹായി",
  },
};
