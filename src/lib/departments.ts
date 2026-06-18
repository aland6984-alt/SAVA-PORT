export const DEPARTMENTS = [
  "Nursing",
  "Pharmacy",
  "Medical Laboratory Technology",
  "Dental Technology",
  "Aesthetic Clinic",
  "English",
  "Hospital Administration",
  "Marketing",
  "Network Services",
] as const;

export type Department = (typeof DEPARTMENTS)[number];

export const DEPARTMENT_THEME: Record<Department, { color: string; emoji: string }> = {
  Nursing: { color: "#10B981", emoji: "➕" },
  Pharmacy: { color: "#06B6D4", emoji: "💊" },
  "Medical Laboratory Technology": { color: "#8B5CF6", emoji: "🧪" },
  "Dental Technology": { color: "#38BDF8", emoji: "🦷" },
  "Aesthetic Clinic": { color: "#EC4899", emoji: "✨" },
  English: { color: "#F59E0B", emoji: "📘" },
  "Hospital Administration": { color: "#6366F1", emoji: "🏥" },
  Marketing: { color: "#F97316", emoji: "📈" },
  "Network Services": { color: "#22C55E", emoji: "🌐" },
};
