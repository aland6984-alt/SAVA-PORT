"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { DEPARTMENTS } from "@/lib/departments";

type SignupRole = "student" | "teacher";

export function SignupForm({ dict }: { dict: Dictionary }) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<SignupRole>("student");
  const [department, setDepartment] = useState<string>(DEPARTMENTS[0]);
  const [year, setYear] = useState<"1" | "2">("1");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);

    const supabase = createClient();
    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role,
          department,
          year: role === "student" ? year : null,
        },
      },
    });

    setLoading(false);

    if (signUpError) {
      setError(signUpError.message || dict.err_generic);
      return;
    }

    if (data.session) {
      router.push("/dashboard");
    } else {
      setInfo(dict.checkEmail);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <label className="field">
        <span>{dict.fullName}</span>
        <input
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="input"
        />
      </label>
      <label className="field">
        <span>{dict.email}</span>
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input"
        />
      </label>
      <label className="field">
        <span>{dict.password}</span>
        <input
          type="password"
          required
          minLength={6}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input"
        />
      </label>

      <div className="seg-group">
        <button
          type="button"
          className={"seg" + (role === "student" ? " on" : "")}
          onClick={() => setRole("student")}
        >
          🎓 {dict.role_student}
        </button>
        <button
          type="button"
          className={"seg" + (role === "teacher" ? " on" : "")}
          onClick={() => setRole("teacher")}
        >
          🧑‍🏫 {dict.role_teacher}
        </button>
      </div>

      <label className="field">
        <span>{dict.department}</span>
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="input"
        >
          {DEPARTMENTS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </label>

      {role === "student" && (
        <label className="field">
          <span>{dict.year}</span>
          <select value={year} onChange={(e) => setYear(e.target.value as "1" | "2")} className="input">
            <option value="1">{dict.year1}</option>
            <option value="2">{dict.year2}</option>
          </select>
        </label>
      )}

      {error && <p className="error-text">{error}</p>}
      {info && <p className="info-text">{info}</p>}

      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? "…" : dict.btn_create}
      </button>
    </form>
  );
}
