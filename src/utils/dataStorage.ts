/**
 * Enhanced data storage utilities for user registration data
 */

export interface StoredUserData {
  id: string;
  timestamp: string;
  email?: string;
  phone?: string;
  username: string;
  birthday: string;
  registrationMethod: 'email' | 'phone';
  loginHistory: Array<{
    timestamp: string;
    action: 'login' | 'register';
  }>;
}

/**
 * Save user registration data to browser storage
 */
export const saveUserRegistration = (userData: any): void => {
  try {
    const storageKey = 'bikbok_registrations';
    const existingData = localStorage.getItem(storageKey);
    const registrations: StoredUserData[] = existingData ? JSON.parse(existingData) : [];
    
    const newRegistration: StoredUserData = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      email: userData.email,
      phone: userData.phone,
      username: userData.username,
      birthday: userData.birthday,
      registrationMethod: userData.email ? 'email' : 'phone',
      loginHistory: [{
        timestamp: new Date().toISOString(),
        action: 'register'
      }]
    };
    
    registrations.push(newRegistration);
    localStorage.setItem(storageKey, JSON.stringify(registrations));
    
    // Also save to IndexedDB for more persistent storage
    saveToIndexedDB(newRegistration);
    
    console.log('✅ Registration saved successfully:', newRegistration);
  } catch (error) {
    console.error('❌ Error saving registration:', error);
  }
};

/**
 * Get all stored registrations
 */
export const getAllRegistrations = (): StoredUserData[] => {
  try {
    const storageKey = 'bikbok_registrations';
    const data = localStorage.getItem(storageKey);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error retrieving registrations:', error);
    return [];
  }
};

/**
 * Export registration data as downloadable file
 */
export const exportRegistrationData = (): void => {
  try {
    const registrations = getAllRegistrations();
    const dataStr = JSON.stringify(registrations, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `bikbok_registrations_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log('📥 Registration data exported successfully');
  } catch (error) {
    console.error('Error exporting data:', error);
  }
};

/**
 * Save to IndexedDB for more persistent storage
 */
const saveToIndexedDB = (userData: StoredUserData): void => {
  const request = indexedDB.open('BikBokDB', 1);
  
  request.onupgradeneeded = (event) => {
    const db = (event.target as IDBOpenDBRequest).result;
    if (!db.objectStoreNames.contains('registrations')) {
      db.createObjectStore('registrations', { keyPath: 'id' });
    }
  };
  
  request.onsuccess = (event) => {
    const db = (event.target as IDBOpenDBRequest).result;
    const transaction = db.transaction(['registrations'], 'readwrite');
    const store = transaction.objectStore('registrations');
    store.add(userData);
  };
};

/**
 * Clear all stored registration data
 */
export const clearAllRegistrations = (): void => {
  localStorage.removeItem('bikbok_registrations');
  console.log('🗑️ All registration data cleared');
};