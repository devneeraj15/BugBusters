import { createContext, useContext } from "react";

// Consent controls and tab names only; staff views stay in English. Hindi and Kannada are first drafts for review.
export const STR = {
  en: {
    tab_consent: "Consent", tab_data: "Data and deletion", tab_incidents: "Incidents", tab_readiness: "DPDP readiness",
    title: u => "Consent choices for " + u, intro: "Each choice is separate. The same button gives and takes back permission, and either takes one click.",
    allow: "Allow", stop: "Stop", granted: "Allowed", withdrawn: "Stopped", not_recorded: "No choice recorded",
    controls: "What it controls", tryit: "Try it: send a test message", draft: "",
  },
  hi: {
    tab_consent: "सहमति", tab_data: "डेटा और मिटाना", tab_incidents: "घटनाएँ", tab_readiness: "DPDP तैयारी",
    title: u => u + " की सहमति के विकल्प", intro: "हर विकल्प अलग है। अनुमति देने और वापस लेने के लिए एक ही बटन है, और दोनों एक क्लिक में होते हैं।",
    allow: "अनुमति दें", stop: "रोकें", granted: "अनुमति दी गई", withdrawn: "रोका गया", not_recorded: "कोई विकल्प दर्ज नहीं",
    controls: "यह क्या नियंत्रित करता है", tryit: "आज़माएँ: एक परीक्षण संदेश भेजें",
    draft: "हिंदी पाठ पहला मसौदा है और समीक्षा के लिए है। कर्मचारी वाले पन्ने अंग्रेज़ी में रहते हैं।",
  },
  kn: {
    tab_consent: "ಒಪ್ಪಿಗೆ", tab_data: "ಡೇಟಾ ಮತ್ತು ಅಳಿಸುವಿಕೆ", tab_incidents: "ಘಟನೆಗಳು", tab_readiness: "DPDP ಸಿದ್ಧತೆ",
    title: u => u + " ಅವರ ಒಪ್ಪಿಗೆಯ ಆಯ್ಕೆಗಳು", intro: "ಪ್ರತಿ ಆಯ್ಕೆ ಪ್ರತ್ಯೇಕವಾಗಿದೆ. ಅನುಮತಿ ನೀಡಲು ಮತ್ತು ಹಿಂಪಡೆಯಲು ಒಂದೇ ಬಟನ್ ಇದೆ, ಎರಡೂ ಒಂದೇ ಕ್ಲಿಕ್‌ನಲ್ಲಿ ಆಗುತ್ತವೆ.",
    allow: "ಅನುಮತಿಸಿ", stop: "ನಿಲ್ಲಿಸಿ", granted: "ಅನುಮತಿ ನೀಡಲಾಗಿದೆ", withdrawn: "ನಿಲ್ಲಿಸಲಾಗಿದೆ", not_recorded: "ಯಾವುದೇ ಆಯ್ಕೆ ದಾಖಲಾಗಿಲ್ಲ",
    controls: "ಇದು ಏನನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ", tryit: "ಪ್ರಯತ್ನಿಸಿ: ಪರೀಕ್ಷಾ ಸಂದೇಶ ಕಳುಹಿಸಿ",
    draft: "ಕನ್ನಡ ಪಠ್ಯ ಮೊದಲ ಕರಡು, ಪರಿಶೀಲನೆಗಾಗಿ. ಸಿಬ್ಬಂದಿ ಪುಟಗಳು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿವೆ.",
  },
};
export const PURPOSE_NAMES = {
  marketing_sms: { en: "Marketing text messages", hi: "मार्केटिंग टेक्स्ट संदेश", kn: "ಮಾರ್ಕೆಟಿಂಗ್ ಪಠ್ಯ ಸಂದೇಶಗಳು" },
  marketing_email: { en: "Marketing emails", hi: "मार्केटिंग ईमेल", kn: "ಮಾರ್ಕೆಟಿಂಗ್ ಇಮೇಲ್‌ಗಳು" },
  analytics: { en: "Usage analytics", hi: "उपयोग एनालिटिक्स", kn: "ಬಳಕೆಯ ಅನಾಲಿಟಿಕ್ಸ್" },
};
export const LangContext = createContext({ lang: "en", setLang: () => {} });
export function useT() {
  const { lang } = useContext(LangContext);
  const t = k => (STR[lang] && STR[lang][k] != null ? STR[lang][k] : STR.en[k]);
  const purposeName = p => (PURPOSE_NAMES[p] && PURPOSE_NAMES[p][lang]) || p;
  return { t, lang, purposeName };
}
