import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@customers/v1';

const seed = [
  { id: 'seed-1', name: 'Acme Corp',         region: 'North',  status: 'Lead',
    email: 'sales@acme.example', phone: '555-0001', notes: 'Renewal Q3',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 5 },
  { id: 'seed-2', name: 'Globex',            region: 'North',  status: 'Customer',
    email: 'jane@globex.example',  phone: '555-0002', notes: 'Upsell candidate',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 9 },
  { id: 'seed-3', name: 'Initech',           region: 'South',  status: 'Customer',
    email: 'peter@initech.example', phone: '555-0003', notes: '',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 12 },
  { id: 'seed-4', name: 'Hooli',             region: 'West',   status: 'Lead',
    email: 'gavin@hooli.example',  phone: '555-0004', notes: 'Met at conference',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2 },
  { id: 'seed-5', name: 'Pied Piper',        region: 'West',   status: 'Customer',
    email: 'richard@piedpiper.example', phone: '555-0005', notes: '',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 21 },
  { id: 'seed-6', name: 'Vandelay Industries', region: 'East', status: 'Lead',
    email: 'art@vandelay.example', phone: '555-0006', notes: '',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 1 },
];

export async function loadCustomers() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw == null) {
      // first launch: seed and persist
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw);
  } catch (e) {
    // Surface to saga so the screen can decide
    throw e;
  }
}

export async function saveCustomers(list) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export async function clearStorage() {
  await AsyncStorage.removeItem(STORAGE_KEY);
}
