export interface DiagnosisResult {
  diagnosis: string;
  cause: string;
  solution: string[];
  prevention: string[];
}

export interface HistoryItem {
  id: string;
  input: string;
  result: DiagnosisResult;
  timestamp: string;
  language: 'en' | 'sw';
}

export type Language = 'en' | 'sw';

export const TRANSLATIONS = {
  en: {
    title: "AgriSense AI",
    subtitle: "Smart Farming Assistant",
    inputPlaceholder: "Describe your crop problem (e.g., 'Maize leaves turning yellow')",
    diagnoseBtn: "Diagnose Problem",
    diagnosing: "Diagnosing...",
    history: "Recent Queries",
    diagnosis: "Diagnosis",
    cause: "Possible Cause",
    solution: "Step-by-Step Solution",
    prevention: "Preventive Measures",
    examples: "Try these examples:",
    noHistory: "No recent queries yet.",
    error: "Something went wrong. Please try again.",
    swahili: "Kiswahili",
    english: "English",
    heroTitle: "Grow Smarter.",
    heroSubtitle: "Empowering smallholder farmers with instant, AI-driven agricultural intelligence to secure the world's food future.",
    startDiagnosis: "Start Diagnosis",
    futureAgri: "The Future of Agriculture",
    accuracyRate: "Accuracy Rate",
    demoQueries: [
      "Maize leaves turning yellow",
      "Tomato plants have dark spots on leaves",
      "Best planting time for beans in East Africa"
    ]
  },
  sw: {
    title: "AgriSense AI",
    subtitle: "Msaidizi wa Kilimo Bora",
    inputPlaceholder: "Eleza tatizo la mazao yako (mfano, 'Majani ya mahindi yanageuka manjano')",
    diagnoseBtn: "Gundua Tatizo",
    diagnosing: "Inachunguza...",
    history: "Historia ya Maswali",
    diagnosis: "Utambuzi",
    cause: "Chanzo Kinachowezekana",
    solution: "Suluhisho la Hatua kwa Hatua",
    prevention: "Hatua za Kuzuia",
    examples: "Jaribu mifano hii:",
    noHistory: "Hakuna maswali ya hivi karibuni bado.",
    error: "Kuna kitu kimeenda vibaya. Tafadhali jaribu tena.",
    swahili: "Kiswahili",
    english: "Kiingereza",
    heroTitle: "Lima kwa Akili.",
    heroSubtitle: "Kuwezesha wakulima wadogo kwa akili ya kilimo ya papo hapo inayoendeshwa na AI ili kulinda mustakabali wa chakula duniani.",
    startDiagnosis: "Anza Utambuzi",
    futureAgri: "Mustakabali wa Kilimo",
    accuracyRate: "Kiwango cha Usahihi",
    demoQueries: [
      "Majani ya mahindi yanageuka manjano",
      "Mimea ya nyanya ina madoa meusi kwenye majani",
      "Wakati mzuri wa kupanda maharagwe Afrika Mashariki"
    ]
  }
};
