import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  preferences: string[];
  intent?: "order" | "reserve" | "explore";
  isAdmin?: boolean;
}

interface AuthState {
  user: User | null;
  signup: (name: string, email: string, phone: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (patch: Partial<User>) => void;
  setPreferences: (cuisines: string[], intent?: User["intent"]) => void;
}

// Demo in-memory user db (persisted via zustand)
interface StoredUser extends User { password: string }

interface AuthStateInternal extends AuthState {
  _users: StoredUser[];
}

export const useAuth = create<AuthStateInternal>()(
  persist(
    (set, get) => ({
      user: null,
      _users: [
        {
          id: "admin",
          name: "Admin",
          email: "admin@gmail.com",
          phone: "+91 99999 99999",
          password: "password1",
          preferences: [],
          isAdmin: true,
        },
      ],
      signup: async (name, email, phone, password) => {
        const existing = get()._users.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (existing) throw new Error("Email already registered");
        const newUser: StoredUser = {
          id: crypto.randomUUID(),
          name, email, phone, password, preferences: [],
        };
        const { password: _p, ...publicUser } = newUser;
        set({ _users: [...get()._users, newUser], user: publicUser });
      },
      login: async (email, password) => {
        const found = get()._users.find(
          (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );
        if (!found) throw new Error("Invalid email or password");
        const { password: _p, ...publicUser } = found;
        set({ user: publicUser });
      },
      logout: () => set({ user: null }),
      updateProfile: (patch) => {
        const u = get().user;
        if (!u) return;
        const updated = { ...u, ...patch };
        set({
          user: updated,
          _users: get()._users.map((x) => (x.id === u.id ? { ...x, ...patch } : x)),
        });
      },
      setPreferences: (cuisines, intent) => {
        const u = get().user;
        if (!u) return;
        const updated = { ...u, preferences: cuisines, intent: intent ?? u.intent };
        set({
          user: updated,
          _users: get()._users.map((x) => (x.id === u.id ? { ...x, preferences: cuisines, intent: intent ?? x.intent } : x)),
        });
      },
    }),
    { name: "nashik-bites-auth" }
  )
);
