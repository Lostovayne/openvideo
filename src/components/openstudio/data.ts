export type PresetTone =
  | "general"
  | "dolly"
  | "neon"
  | "crash"
  | "fpv"
  | "dark"
  | "bullet"
  | "orbit"
  | "cgi"
  | "handheld"
  | "gold"
  | "ocean"
  | "ruby"
  | "slate"
  | "lime"
  | "frost"
  | "ember"
  | "cobalt"
  | "velvet"
  | "sunlit";

export const PRESET_GRADIENTS: Record<PresetTone, string> = {
  general: "linear-gradient(150deg, #454b55, #17181d 55%, #3d3222)",
  dolly: "linear-gradient(170deg, #e8b48f, #8a5a44 55%, #2a1712)",
  neon: "linear-gradient(150deg, #5b1160, #d81b74 55%, #17252e)",
  crash: "linear-gradient(170deg, #aebfd2, #43536a 55%, #10161f)",
  fpv: "linear-gradient(180deg, #bfe3f5, #d9c27a 55%, #33331f)",
  dark: "linear-gradient(160deg, #23262d, #0c0d10 75%)",
  bullet: "linear-gradient(150deg, #0d7a52, #35b06f 60%, #0a2e22)",
  orbit: "linear-gradient(170deg, #f5a623, #e2541e 55%, #33100a)",
  cgi: "linear-gradient(180deg, #e8ebef, #9aa3ad 55%, #3c4249)",
  handheld: "linear-gradient(160deg, #8b6fe8, #5b3bb8 55%, #1c1038)",
  gold: "linear-gradient(160deg, #f0d492, #b98a3e 70%)",
  ocean: "linear-gradient(160deg, #2f7fa8, #12455e 70%)",
  ruby: "linear-gradient(160deg, #e5484d, #7a1020 70%)",
  slate: "linear-gradient(160deg, #4a5058, #22252b 70%)",
  lime: "linear-gradient(160deg, #e6f5a0, #9ec22e 70%)",
  frost: "linear-gradient(160deg, #d8ecf7, #7fb4d6 60%, #1f3a52)",
  ember: "linear-gradient(160deg, #f7b267, #d95d2a 60%, #3a120a)",
  cobalt: "linear-gradient(160deg, #5b7cfa, #2a3fa8 65%, #101530)",
  velvet: "linear-gradient(160deg, #b06ab3, #5b1d6e 65%, #1a0a24)",
  sunlit: "linear-gradient(160deg, #ffe2a8, #e0a34e 65%, #6b3f12)",
};

export interface PresetItem {
  tone: PresetTone;
  label: string;
  models: string[];
}

export const ALL_PRESETS: PresetItem[] = [
  { tone: "general", label: "General", models: ["Aurora 2.0", "Aurora 2.0 Turbo", "Drift 1.5 Fast", "Drift 1.5", "Lumen Pro"] },
  { tone: "dolly", label: "Dolly Zoom", models: ["Aurora 2.0", "Aurora 2.0 Turbo", "Drift 1.5", "Lumen Pro"] },
  { tone: "neon", label: "Neon City", models: ["Aurora 2.0", "Aurora 2.0 Turbo", "Drift 1.5 Fast"] },
  { tone: "crash", label: "Crash Zoom", models: ["Aurora 2.0", "Drift 1.5 Fast", "Drift 1.5"] },
  { tone: "fpv", label: "FPV Drone", models: ["Aurora 2.0", "Aurora 2.0 Turbo", "Lumen Pro"] },
  { tone: "dark", label: "In the Dark", models: ["Aurora 2.0", "Drift 1.5", "Lumen Pro"] },
  { tone: "bullet", label: "Bullet Time", models: ["Aurora 2.0", "Aurora 2.0 Turbo", "Drift 1.5 Fast"] },
  { tone: "orbit", label: "360 Orbit", models: ["Aurora 2.0", "Drift 1.5", "Lumen Pro"] },
  { tone: "cgi", label: "CGI Breakdown", models: ["Aurora 2.0", "Lumen Pro"] },
  { tone: "handheld", label: "Handheld", models: ["Aurora 2.0", "Aurora 2.0 Turbo", "Drift 1.5 Fast", "Drift 1.5"] },
  { tone: "gold", label: "Golden Hour", models: ["Aurora 2.0", "Drift 1.5", "Lumen Pro"] },
  { tone: "ocean", label: "Deep Sea", models: ["Aurora 2.0", "Lumen Pro"] },
  { tone: "ruby", label: "Ruby Pulse", models: ["Aurora 2.0", "Aurora 2.0 Turbo"] },
  { tone: "slate", label: "Steel Veil", models: ["Aurora 2.0", "Drift 1.5 Fast", "Drift 1.5"] },
  { tone: "lime", label: "Acid Lime", models: ["Aurora 2.0", "Aurora 2.0 Turbo"] },
  { tone: "frost", label: "Frost Bloom", models: ["Aurora 2.0", "Aurora 2.0 Turbo", "Lumen Pro"] },
  { tone: "ember", label: "Ember Drift", models: ["Aurora 2.0", "Drift 1.5 Fast", "Drift 1.5"] },
  { tone: "cobalt", label: "Cobalt Dust", models: ["Aurora 2.0", "Aurora 2.0 Turbo"] },
  { tone: "velvet", label: "Velvet Fog", models: ["Aurora 2.0", "Lumen Pro"] },
  { tone: "sunlit", label: "Sunlit Grain", models: ["Aurora 2.0", "Drift 1.5", "Lumen Pro"] },
];

export const TRENDING_PRESETS = [
  { tone: "dolly" as PresetTone, label: "Dolly Zoom" },
  { tone: "neon" as PresetTone, label: "Neon City" },
  { tone: "fpv" as PresetTone, label: "FPV Drone" },
  { tone: "bullet" as PresetTone, label: "Bullet Time" },
  { tone: "orbit" as PresetTone, label: "360 Orbit" },
  { tone: "handheld" as PresetTone, label: "Handheld" },
];

export const MODEL_TABS = [
  { name: "Aurora 2.0", isNew: true },
  { name: "Aurora 2.0 Turbo", isNew: true },
  { name: "Drift 1.5 Fast", isNew: false },
  { name: "Drift 1.5", isNew: false },
  { name: "Lumen Pro", isNew: false },
];

export const VIDEO_DETAILS_SAMPLE = {
  id: "drift-sailboat",
  author: "mayaokafor",
  role: "Author",
  prompt:
    "A lone sailboat drifts across a still bay at sunset, the sky fading from apricot to deep indigo. Slow aerial pull-back, soft haze on the horizon.",
  model: "Drift 1.5",
  preset: "General",
  duration: "7.0s",
  resolution: "720p · 16:9",
  created: "Nov 26, 2026",
  timeLabel: "0:03 / 0:07",
  progress: 42,
};

export const HISTORY_PROMPT =
  "A lighthouse keeper climbs a spiral staircase at dusk, storm clouds rolling in over the sea. Slow push-in, warm lantern light.";

export const CREATE_PROMPT_PLACEHOLDER =
  "Describe your video, like “A woman walking through a neon-lit city”. Add elements using @";
