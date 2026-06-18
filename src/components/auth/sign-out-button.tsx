import { signOut } from "@/app/actions/auth";

export function SignOutButton({ label }: { label: string }) {
  return (
    <form action={signOut}>
      <button type="submit" className="btn-ghost">
        {label}
      </button>
    </form>
  );
}
