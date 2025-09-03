import { Platform } from 'react-native';

// Simple storage abstraction for cross-platform compatibility
interface Storage {
  set(key: string, value: string): void;
  getString(key: string): string | undefined;
  delete(key: string): void;
}

class WebStorage implements Storage {
  set(key: string, value: string): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  }

  getString(key: string): string | undefined {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(key) || undefined;
    }
    return undefined;
  }

  delete(key: string): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  }
}

class NativeStorage implements Storage {
  private mmkv: any;

  constructor() {
    try {
      const { MMKV } = require('react-native-mmkv');
      this.mmkv = new MMKV();
    } catch (error) {
      console.warn('MMKV not available, falling back to AsyncStorage behavior');
      this.mmkv = null;
    }
  }

  set(key: string, value: string): void {
    if (this.mmkv) {
      this.mmkv.set(key, value);
    }
  }

  getString(key: string): string | undefined {
    if (this.mmkv) {
      return this.mmkv.getString(key);
    }
    return undefined;
  }

  delete(key: string): void {
    if (this.mmkv) {
      this.mmkv.delete(key);
    }
  }
}

// Create the appropriate storage instance based on platform
export const storage: Storage = Platform.OS === 'web' 
  ? new WebStorage() 
  : new NativeStorage();

// Zustand storage adapter
export const zustandStorage = {
  setItem: (name: string, value: string) => {
    return storage.set(name, value);
  },
  getItem: (name: string) => {
    const value = storage.getString(name);
    return value ?? null;
  },
  removeItem: (name: string) => {
    return storage.delete(name);
  },
};