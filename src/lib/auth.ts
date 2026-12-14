/**
 * Browser-only stand-in for Bookd's account backend.
 *
 * The Figma Make prototype ran on a Next.js + Payload server. This web app has
 * no server yet, so accounts and sessions live in localStorage. It mirrors the
 * prototype's API contract (signup -> passkey verification -> workspace) so
 * the UI behaves the same, and can be swapped for real API calls later.
 *
 * Not secure: anything in localStorage is readable by the user and by scripts
 * on this origin. Do not ship this as production auth.
 */
import { startRegistration } from "@simplewebauthn/browser";

export type AccountType = "individual" | "venue";

export type AppUser = {
  id: string;
  accountType: AccountType;
  email: string;
  firstName: string;
  lastName?: string;
  businessName?: string;
  businessType?: string;
  businessEmailDomain?: string;
  einLast4?: string;
  discipline?: string;
  verificationStatus: "pending" | "verified";
  verifiedAt?: string;
};

type StoredUser = AppUser & { passwordHash: string; salt: string };

type Result<T = object> = ({ ok: true } & T) | { ok: false; error: string };

const USERS_KEY = "bookd.users";
const SESSION_KEY = "bookd.session";

export const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.uk",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
]);

const text = (value: unknown, max = 160) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const loadUsers = (): StoredUser[] => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
};

const saveUsers = (users: StoredUser[]) => localStorage.setItem(USERS_KEY, JSON.stringify(users));

const toBase64Url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

const randomId = (length = 16) => toBase64Url(crypto.getRandomValues(new Uint8Array(length)));

async function hashPassword(password: string, salt: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}:${password}`));
  return toBase64Url(new Uint8Array(digest));
}

const publicUser = ({ passwordHash: _hash, salt: _salt, ...user }: StoredUser): AppUser => user;

function currentStoredUser() {
  const id = localStorage.getItem(SESSION_KEY);
  return id ? loadUsers().find((user) => user.id === id) ?? null : null;
}

export const authApi = {
  currentUser(): AppUser | null {
    const user = currentStoredUser();
    return user ? publicUser(user) : null;
  },

  async signup(body: Record<string, FormDataEntryValue | null | string>): Promise<Result<{ accountType: AccountType }>> {
    const accountType = body.accountType === "venue" ? "venue" : body.accountType === "individual" ? "individual" : null;
    const email = text(body.email, 254).toLowerCase();
    const password = text(body.password, 128);
    const firstName = text(body.firstName, 80);
    const lastName = text(body.lastName, 80);

    if (!accountType || !firstName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
      return { ok: false, error: "Complete all required account fields." };
    }

    const emailDomain = email.split("@")[1];
    const businessName = text(body.businessName, 140);
    const businessType = text(body.businessType, 100);
    const normalizedEIN = text(body.ein, 12).replace(/\D/g, "");

    if (accountType === "venue") {
      if (!emailDomain || FREE_EMAIL_DOMAINS.has(emailDomain)) {
        return { ok: false, error: "Use an email address on your venue or business domain." };
      }
      if (!businessName || !businessType || !/^\d{9}$/.test(normalizedEIN)) {
        return { ok: false, error: "Enter your business name, business type, and a valid 9-digit EIN." };
      }
    }

    const users = loadUsers();
    if (users.some((user) => user.email === email)) {
      return { ok: false, error: "An account with this email already exists." };
    }

    const salt = randomId();
    const user: StoredUser = {
      id: randomId(),
      accountType,
      email,
      firstName,
      lastName: accountType === "individual" ? lastName : undefined,
      discipline: accountType === "individual" ? text(body.discipline, 100) : undefined,
      businessName: accountType === "venue" ? businessName : undefined,
      businessType: accountType === "venue" ? businessType : undefined,
      businessEmailDomain: accountType === "venue" ? emailDomain : undefined,
      einLast4: accountType === "venue" ? normalizedEIN.slice(-4) : undefined,
      verificationStatus: "pending",
      salt,
      passwordHash: await hashPassword(password, salt),
    };
    saveUsers([...users, user]);
    localStorage.setItem(SESSION_KEY, user.id);
    return { ok: true, accountType };
  },

  async login(emailInput: unknown, passwordInput: unknown): Promise<Result<{ user: AppUser }>> {
    const email = text(emailInput, 254).toLowerCase();
    const password = typeof passwordInput === "string" ? passwordInput : "";
    const user = loadUsers().find((item) => item.email === email);
    if (!user || (await hashPassword(password, user.salt)) !== user.passwordHash) {
      return { ok: false, error: "Incorrect email or password." };
    }
    localStorage.setItem(SESSION_KEY, user.id);
    return { ok: true, user: publicUser(user) };
  },

  /**
   * Prompts the device's passkey (Face ID, Touch ID, Android biometrics, ...).
   * Without a server the credential is not verified cryptographically; a
   * completed prompt marks the account verified.
   */
  async verifyPasskey(): Promise<Result<{ accountType: AccountType }>> {
    const user = currentStoredUser();
    if (!user) return { ok: false, error: "Sign in again to finish verification." };

    try {
      await startRegistration({
        optionsJSON: {
          challenge: randomId(32),
          rp: { name: "Bookd", id: window.location.hostname },
          user: {
            id: toBase64Url(new TextEncoder().encode(user.id)),
            name: user.email,
            displayName: user.businessName || `${user.firstName} ${user.lastName ?? ""}`.trim(),
          },
          pubKeyCredParams: [
            { type: "public-key", alg: -7 },
            { type: "public-key", alg: -257 },
          ],
          timeout: 60000,
          attestation: "none",
          authenticatorSelection: { residentKey: "preferred", userVerification: "required" },
        },
      });
    } catch (error) {
      return { ok: false, error: error instanceof Error ? error.message : "Verification was not completed." };
    }

    const users = loadUsers().map((item) =>
      item.id === user.id ? { ...item, verificationStatus: "verified" as const, verifiedAt: new Date().toISOString() } : item,
    );
    saveUsers(users);
    return { ok: true, accountType: user.accountType };
  },

  async logout(): Promise<Result> {
    localStorage.removeItem(SESSION_KEY);
    return { ok: true };
  },
};
