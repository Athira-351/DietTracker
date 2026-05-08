import { AppData, UserProfile, DailyData, Reminder } from '@/types';

const DB_NAME = 'DietTrackerDB';
const DB_VERSION = 1;
const STORE_NAME = 'appData';

let db: IDBDatabase | null = null;

// Initialize IndexedDB
export const initDB = async (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = (event.target as IDBOpenDBRequest).result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
  });
};

// Get DB instance
const getDB = async (): Promise<IDBDatabase> => {
  if (db) return db;
  return initDB();
};

// Save app data to IndexedDB
export const saveAppData = async (data: AppData): Promise<void> => {
  const database = await getDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.put({ id: 'appData', ...data });

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve();
  });
};

// Load app data from IndexedDB
export const loadAppData = async (): Promise<AppData | null> => {
  const database = await getDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORE_NAME], 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get('appData');

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const result = request.result;
      if (result) {
        const { id, ...data } = result;
        resolve(data as AppData);
      } else {
        resolve(null);
      }
    };
  });
};

// LocalStorage fallback methods
export const saveToLocalStorage = (data: AppData): void => {
  try {
    localStorage.setItem('dietTrackerData', JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
};

export const loadFromLocalStorage = (): AppData | null => {
  try {
    const data = localStorage.getItem('dietTrackerData');
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return null;
  }
};

// Get or create app data
export const getOrCreateAppData = async (): Promise<AppData> => {
  const appData = await loadAppData().catch(() => null);
  
  if (appData) {
    return appData;
  }

  const fallbackData = loadFromLocalStorage();
  if (fallbackData) {
    return fallbackData;
  }

  const newData: AppData = {
    user: null,
    dietHistory: {},
    reminders: [],
    waterIntake: {},
  };

  await saveAppData(newData);
  saveToLocalStorage(newData);
  return newData;
};

// Clear all data
export const clearAllData = async (): Promise<void> => {
  const database = await getDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction([STORE_NAME], 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.clear();

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      localStorage.removeItem('dietTrackerData');
      resolve();
    };
  });
};

// Export data as JSON
export const exportDataAsJSON = (data: AppData): string => {
  return JSON.stringify(data, null, 2);
};

// Import data from JSON
export const importDataFromJSON = async (jsonString: string): Promise<AppData> => {
  const data = JSON.parse(jsonString) as AppData;
  await saveAppData(data);
  saveToLocalStorage(data);
  return data;
};
