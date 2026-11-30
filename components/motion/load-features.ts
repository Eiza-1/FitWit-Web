// Loaded after hydration so animation code never competes with first paint.
export const loadFeatures = () => import("./features").then((module) => module.default);
