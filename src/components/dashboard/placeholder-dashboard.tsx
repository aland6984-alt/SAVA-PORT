import { ROLE_META } from "@/lib/roles";
import type { AppRole } from "@/types/database.types";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export function PlaceholderDashboard({
  role,
  fullName,
  dict,
}: {
  role: AppRole;
  fullName: string;
  dict: Dictionary;
}) {
  const meta = ROLE_META[role];

  return (
    <div className="card">
      <h1 className="h1">
        {meta.emoji} {dict.welcomeBack}, {fullName}
      </h1>
      <p className="muted">{dict.comingSoon}</p>
    </div>
  );
}
