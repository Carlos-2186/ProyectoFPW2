import { Injectable, inject } from '@angular/core';
import { Database, get, onValue, ref, remove, set, update } from '@angular/fire/database';
import { Observable } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, Auth, UserCredential } from 'firebase/auth';

export enum PATHFireBase {
  Usuarios = 'usuarios',
  Agentes = 'agentes',
  Salones = 'salones',
  Mobiliario = 'combos',
  Clientes = 'clientes',
}

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private db = inject(Database);
  private auth: Auth;

  constructor() {
    this.auth = getAuth(); // Inicializa Firebase Auth
  }

  // ------------------- AUTH -------------------

  async login({ email, password }: { email: string; password: string }): Promise<UserCredential> {
    try {
      return await signInWithEmailAndPassword(this.auth, email, password);
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  async register({ email, password }: { email: string; password: string }): Promise<UserCredential> {
    try {
      return await createUserWithEmailAndPassword(this.auth, email, password);
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  async logout(): Promise<void> {
    try {
      await signOut(this.auth);
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  getCurrentUser() {
    return this.auth.currentUser;
  }

  // ------------------- CRUD Realtime Database -------------------

  async getAll(path: PATHFireBase) {
    const dbref = ref(this.db, path);
    const snapshot = await get(dbref);
    return snapshot.exists() ? snapshot.val() : [];
  }

  createResource(path: PATHFireBase) {
    return rxResource({
      stream: () => {
        return new Observable<{ data: any; error: string }>(observer => {
          const dbref = ref(this.db, path);
          const unsubscribe = onValue(
            dbref,
            snapshot => {
              if (snapshot.exists()) {
                const data_ = snapshot.val();
                const array_ = Object.keys(data_).map(key => ({ id: key, ...data_[key] }));
                observer.next({ data: array_, error: '' });
              } else {
                observer.next({ data: [], error: '' });
              }
            },
            error => observer.error(error)
          );
          return () => unsubscribe();
        });
      }
    });
  }

  async add(path: PATHFireBase, id: string, data: any) {
    const dbref = ref(this.db, path + '/' + id);
    return set(dbref, data);
  }

  async edit(path: PATHFireBase, id: string, data: any) {
    const dbref = ref(this.db, path + '/' + id);
    return update(dbref, data);
  }

  async delete(path: PATHFireBase, id: string) {
    const dbref = ref(this.db, path + '/' + id);
    return remove(dbref);
  }
}
