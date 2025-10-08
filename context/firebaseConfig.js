
import { initializeApp, getApps } from 'firebase/app';
import { initializeAuth, getReactNativePersistence, getAuth } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyD6kGiBlMy5BUD49e9-YtvlZ7q51oLSKWE",
  authDomain: "test2-web-22814.firebaseapp.com",
  projectId: "test2-web-22814",
  storageBucket: "test2-web-22814.appspot.com", 
  messagingSenderId: "978460701443",
  appId: "1:978460701443:web:c02b724d552a2b96e96f36",
  measurementId: "G-MY5J56KQRJ"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (e) {
 
  auth = getAuth(app);
}

export { app, auth };

