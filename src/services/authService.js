import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

const toLoginEmail = (usernameOrEmail) => {
  const value = usernameOrEmail.trim();

  if (value.includes("@")) {
    return value;
  }

  return `${value}@coffito-cafe-pos.local`;
};

export const loginWithPassword = ({ username, password }) =>
  signInWithEmailAndPassword(auth, toLoginEmail(username), password);

export const logout = () => signOut(auth);

export const subscribeToAuthState = (callback) =>
  onAuthStateChanged(auth, callback);
