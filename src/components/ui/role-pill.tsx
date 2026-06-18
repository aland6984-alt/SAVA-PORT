import { ROLE_META } from "@/lib/roles";
import type { AppRole } from "@/types/database.types";

export function RolePill({ role }: { role: AppRole }) {
  const meta = ROLE_META[role];

  return (
    <span
      className="role-pill"
      style={{
        color: meta.color,
        background: meta.color + "1a",
        borderColor: meta.color + "55",
      }}
    >
      {meta.emoji} {meta.label}
    </span>
  );
}
