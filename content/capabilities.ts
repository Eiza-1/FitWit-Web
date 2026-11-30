export type Status = "available" | "in-development" | "planned" | "experimental";

export const statusLabel: Record<Status, string> = {
  available: "Available",
  "in-development": "In development",
  planned: "Planned",
  experimental: "Experimental",
};

export const statusMeaning: Record<Status, string> = {
  available: "You can use it today. Nothing carries this label before launch.",
  "in-development": "Being designed or built now.",
  planned: "On the roadmap. Work has not been confirmed as started.",
  experimental: "Being explored. It may change shape or never ship.",
};

export type Capability = { name: string; detail: string; status: Status };

// Single source of truth for every status label on the site.
export const capabilities = {
  workoutLogging: {
    name: "Workout logging",
    detail: "Record sets, reps, load and rest as you train.",
    status: "in-development",
  },
  routines: {
    name: "Custom routines",
    detail: "Build sessions once and repeat them.",
    status: "in-development",
  },
  exerciseLibrary: {
    name: "Exercise library",
    detail: "Find movements by muscle, equipment and goal.",
    status: "in-development",
  },
  trainingHistory: {
    name: "Training history",
    detail: "Look back at every session you logged.",
    status: "in-development",
  },
  programmes: {
    name: "Personalised programmes",
    detail: "Multi-week plans shaped around your goal and schedule.",
    status: "planned",
  },
  mealLogging: {
    name: "Meal and macro logging",
    detail: "Keep a record of meals, energy and macronutrients.",
    status: "in-development",
  },
  mealRecognition: {
    name: "AI meal recognition",
    detail: "A suggested meal from a photo, which you confirm or correct.",
    status: "planned",
  },
  regionalFood: {
    name: "Nigerian and African foods",
    detail: "Local dishes and portions treated as first-class entries.",
    status: "planned",
  },
  aiCoach: {
    name: "AI coaching",
    detail: "Guidance that draws on what you have logged.",
    status: "planned",
  },
  formAnalysis: {
    name: "Exercise form analysis",
    detail: "Pose landmarks and joint angles from your camera.",
    status: "planned",
  },
  repCounting: {
    name: "Automatic rep counting",
    detail: "Repetitions counted from movement.",
    status: "planned",
  },
  progressAnalytics: {
    name: "Progress analytics",
    detail: "Consistency, volume, records and measurements.",
    status: "in-development",
  },
  gamification: {
    name: "Streaks and milestones",
    detail: "Recognition for showing up.",
    status: "planned",
  },
  challenges: {
    name: "Challenges",
    detail: "Shared goals with a start, an end and a group.",
    status: "planned",
  },
  buddyMessaging: {
    name: "Buddy messaging",
    detail: "Private messages with people you train with.",
    status: "planned",
  },
  realtimeMessaging: {
    name: "Real-time messaging",
    detail: "Live delivery over WebSockets.",
    status: "planned",
  },
  bluetooth: {
    name: "Bluetooth communication",
    detail: "Nearby, device-to-device fitness communication.",
    status: "experimental",
  },
  wearables: {
    name: "Wearables and health platforms",
    detail: "Bring in activity you already record elsewhere.",
    status: "planned",
  },
  offlineFirst: {
    name: "Offline-first logging",
    detail: "Log without a signal and sync later.",
    status: "in-development",
  },
} as const satisfies Record<string, Capability>;

export const roadmap: { group: string; href: string; items: Capability[] }[] = [
  {
    group: "Train",
    href: "/train",
    items: [
      capabilities.workoutLogging,
      capabilities.routines,
      capabilities.exerciseLibrary,
      capabilities.trainingHistory,
      capabilities.programmes,
    ],
  },
  {
    group: "Nutrition",
    href: "/nutrition",
    items: [capabilities.mealLogging, capabilities.mealRecognition, capabilities.regionalFood],
  },
  {
    group: "AI Coach",
    href: "/coach",
    items: [capabilities.aiCoach, capabilities.formAnalysis, capabilities.repCounting],
  },
  {
    group: "Progress",
    href: "/progress",
    items: [
      capabilities.progressAnalytics,
      capabilities.gamification,
      capabilities.wearables,
      capabilities.offlineFirst,
    ],
  },
  {
    group: "Community",
    href: "/community",
    items: [
      capabilities.challenges,
      capabilities.buddyMessaging,
      capabilities.realtimeMessaging,
      capabilities.bluetooth,
    ],
  },
];
