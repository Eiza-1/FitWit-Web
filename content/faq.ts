import type { Region } from "@/lib/region";

export const faq = [
  {
    q: "What is FitWit?",
    a: "FitWit is a fitness app in development for iOS and Android. It is being built to bring workouts, nutrition, coaching and progress into one place, so you no longer piece them together from several apps.",
  },
  {
    q: "When will FitWit launch?",
    a: "We have not announced a date, and we will not publish one until we are confident in it. People on the waitlist will hear first.",
  },
  {
    q: "Will FitWit support Android and iOS?",
    a: "Yes. FitWit is being developed for both platforms, and neither is an afterthought. There are no App Store or Google Play listings yet.",
  },
  {
    q: "Will FitWit be available in my country?",
    a: "Launch countries have not been confirmed. FitWit starts from an African-first point of view and is intended for people everywhere. Telling us your country on the waitlist helps us plan.",
  },
  {
    q: "Will FitWit support Nigerian meals?",
    a: "That is the plan. Dishes such as jollof rice, suya, egusi soup and moi moi are central to how nutrition in FitWit is being designed. Coverage will grow over time and has not been finalised.",
  },
  {
    q: "Can I use FitWit without internet access?",
    a: "FitWit is being designed offline-first, so recording a workout or a meal should not need a signal. Anything that depends on a server, including cloud AI and messaging people remotely, will need a connection.",
  },
  {
    q: "How will AI coaching work?",
    a: "The intended coach uses what you choose to log to offer guidance on training and habits. It is planned, not available. It will not diagnose, treat or replace a doctor, dietitian or qualified trainer.",
  },
  {
    q: "Will FitWit connect to wearables?",
    a: "Wearable and health-platform integrations are planned. No specific device or platform has been confirmed.",
  },
  {
    q: "Will FitWit be free?",
    a: "Pricing has not been decided. Joining the waitlist is free and does not commit you to anything.",
  },
  {
    q: "How can I join the beta?",
    a: "Join the waitlist with your email address and preferred platform. When early access opens, invitations will go out by email. Joining does not guarantee a place in the beta.",
  },
  {
    q: "How will FitWit handle my data?",
    a: "The product is being designed to be private by default: records belong to you, sharing is a choice you make, and processing happens on your device where practical. This website only collects what you type into the waitlist and contact forms.",
  },
] as const;

const globalAnswers: Record<string, { q: string; a: string }> = {
  "Will FitWit be available in my country?": {
    q: "Will FitWit be available in my country?",
    a: "Launch countries have not been confirmed. FitWit is intended for people everywhere. Telling us your country on the waitlist helps us plan.",
  },
  "Will FitWit support Nigerian meals?": {
    q: "Will FitWit support the food I eat?",
    a: "That is the plan. Everyday meals and local dishes, with portions in familiar units, are central to how nutrition in FitWit is being designed. Coverage will grow over time and has not been finalised.",
  },
};

export function faqFor(region: Region): readonly { q: string; a: string }[] {
  return region === "west-africa" ? faq : faq.map((item) => globalAnswers[item.q] ?? item);
}
