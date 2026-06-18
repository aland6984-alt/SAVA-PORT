export type AppRole = "super_admin" | "admin" | "teacher" | "student";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          department: string | null;
          year: "1" | "2" | null;
          phone: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          department?: string | null;
          year?: "1" | "2" | null;
          phone?: string | null;
          avatar_url?: string | null;
        };
        Update: Partial<{
          full_name: string;
          department: string | null;
          year: "1" | "2" | null;
          phone: string | null;
          avatar_url: string | null;
        }>;
        Relationships: [];
      };
      user_roles: {
        Row: {
          user_id: string;
          role: AppRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          role?: AppRole;
        };
        Update: Partial<{
          role: AppRole;
        }>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
}
