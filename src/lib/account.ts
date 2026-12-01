import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Member {
  name: string;
  email: string;
  remember: boolean;
  reminders: boolean;
}

export type ThemeChoice = 'system' | 'light' | 'dark';

const ACCOUNT_KEY = 'rail-account';
const THEME_KEY = 'rail-theme-pref';
const LEGACY_THEME_KEY = 'rail-mode';
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function newMember(): Member {
  return { name: '', email: '', remember: true, reminders: false };
}

export async function loadMember(): Promise<Member | null> {
  try {
    const raw = await AsyncStorage.getItem(ACCOUNT_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const candidate = parsed as Partial<Member>;
    if (typeof candidate.name !== 'string' || typeof candidate.email !== 'string') return null;
    return {
      name: candidate.name.slice(0, 80),
      email: candidate.email.slice(0, 254),
      remember: true,
      reminders: candidate.reminders === true,
    };
  } catch {
    return null;
  }
}

export async function saveMember(member: Member): Promise<void> {
  try {
    if (!member.remember) {
      await AsyncStorage.removeItem(ACCOUNT_KEY);
      return;
    }
    const stored: Member = {
      ...member,
      name: member.name.trim(),
      email: member.email.trim(),
    };
    await AsyncStorage.setItem(ACCOUNT_KEY, JSON.stringify(stored));
  } catch {
    // Storage is optional; the in-memory profile still works.
  }
}

export async function clearMember(): Promise<void> {
  try {
    await AsyncStorage.removeItem(ACCOUNT_KEY);
  } catch {
    // Storage is optional.
  }
}

export function validateName(value: string): string {
  const name = value.trim();
  if (name.length < 2) return 'Enter a name of at least 2 characters.';
  if (name.length > 80) return 'Keep the name under 80 characters.';
  return '';
}

export function validateEmail(value: string): string {
  const email = value.trim();
  if (!email) return 'Enter an email address.';
  if (!emailPattern.test(email)) return 'Enter an email address in the form name@example.com.';
  if (email.length > 254) return 'Keep the email address under 254 characters.';
  return '';
}

export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();
}

export async function loadThemeChoice(): Promise<ThemeChoice> {
  try {
    const saved = await AsyncStorage.getItem(THEME_KEY);
    if (saved === 'system' || saved === 'light' || saved === 'dark') return saved;
    const legacy = await AsyncStorage.getItem(LEGACY_THEME_KEY);
    if (legacy === 'light' || legacy === 'dark') return legacy;
  } catch {
    // Storage is optional.
  }
  return 'system';
}

export async function saveThemeChoice(choice: ThemeChoice): Promise<void> {
  try {
    await AsyncStorage.setItem(THEME_KEY, choice);
  } catch {
    // Storage is optional.
  }
}
