import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { initializeApp, getApps } from '@angular/fire/app';
import { provideFirebaseApp } from '@angular/fire/app';
import { provideDatabase, getDatabase } from '@angular/fire/database';


const firebaseConfig = {
  apiKey: "AIzaSyBGsF_U0MprQrPgvohXD8lK0_dqmBNVjLc",
  authDomain: "borrar1-ba0c2.firebaseapp.com",
  databaseURL: "https://borrar1-ba0c2-default-rtdb.firebaseio.com",
  projectId: "borrar1-ba0c2",
  storageBucket: "borrar1-ba0c2.firebasestorage.app",
  messagingSenderId: "970402156337",
  appId: "1:970402156337:web:9ba8ad28fdb14e05412a10"
};

const firebaseApp = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideFirebaseApp(() => firebaseApp),
    provideDatabase(() => getDatabase())
  ]
};
