// lib/auth.ts
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import { auth } from "./firebase";
import axios from "axios";

// ✅ Backend Base URL
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "https://blackoutvaults-backend.onrender.com";

// ================================
// 🔹 REGISTER USER
// ================================
export async function registerUser(email: string, password: string) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Send user info to backend
    await axios.post(`${API_BASE}/auth/register`, { email });

    return user;
  } catch (error: any) {
    console.error("Register Error:", error.message);
    throw new Error(error.message);
  }
}

// ================================
// 🔹 LOGIN USER
// ================================
export async function loginUser(email: string, password: string) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const token = await userCredential.user.getIdToken();

    // Sync JWT token with backend
    await axios.post(`${API_BASE}/auth/sync`, { email, token });

    return userCredential.user;
  } catch (error: any) {
    console.error("Login Error:", error.message);
    throw new Error(error.message);
  }
}

// ================================
// 🔹 LOGOUT USER
// ================================
export async function logoutUser() {
  try {
    await signOut(auth);
  } catch (error: any) {
    console.error("Logout Error:", error.message);
    throw new Error("Logout failed");
  }
}

// ================================
// 🔹 WATCH USER STATE
// ================================
export function watchAuthState(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

// ================================
// 🔹 GET AUTH TOKEN
// ================================
export async function getAuthToken(): Promise<string | null> {
  const user = auth.currentUser;
  return user ? await user.getIdToken() : null;
}

// ✅ Example usage
/*
import { registerUser, loginUser, logoutUser, getAuthToken } from "@/lib/auth";

await registerUser("test@example.com", "password123");
await loginUser("test@example.com", "password123");
await logoutUser();
*/
