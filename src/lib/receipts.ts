import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Receipt {
  id: string;
  amount: number;
  fund: string;
  frequency: 'once' | 'payday';
  method: string;
  feeCovered: boolean;
  createdAt: string;
}

const RECEIPTS_KEY = 'rail-receipts';

export async function readReceipts(): Promise<Receipt[]> {
  let raw: string | null = null;
  try {
    raw = await AsyncStorage.getItem(RECEIPTS_KEY);
  } catch {
    throw new Error('This device will not let Rail read local records.');
  }
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error('bad shape');
    return parsed.filter((item): item is Receipt => {
      if (!item || typeof item !== 'object') return false;
      const candidate = item as Partial<Receipt>;
      return typeof candidate.id === 'string'
        && typeof candidate.amount === 'number'
        && Number.isFinite(candidate.amount)
        && typeof candidate.fund === 'string'
        && (candidate.frequency === 'once' || candidate.frequency === 'payday')
        && typeof candidate.createdAt === 'string';
    });
  } catch {
    throw new Error('Local records could not be read.');
  }
}

export async function writeReceipt(receipt: Receipt): Promise<void> {
  const current = await readReceipts();
  try {
    await AsyncStorage.setItem(RECEIPTS_KEY, JSON.stringify([receipt, ...current]));
  } catch {
    throw new Error('This device will not let Rail save the record.');
  }
}

export function formatGhs(amount: number): string {
  const fixed = amount.toFixed(2);
  const [whole, fraction] = fixed.split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return fraction === '00' ? `GH₵ ${grouped}` : `GH₵ ${grouped}.${fraction}`;
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Date unavailable';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = String(date.getDate()).padStart(2, '0');
  return `${day} ${months[date.getMonth()]} ${date.getFullYear()}`;
}
