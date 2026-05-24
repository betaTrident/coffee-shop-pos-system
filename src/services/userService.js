import {
  collection,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db, ensureFirebaseSession } from "@/lib/firebase";

const usersCollection = collection(db, "users");

const normalizeUser = (snapshot) => {
  const data = snapshot.data();

  return {
    id: snapshot.id,
    user_id: data.user_id,
    username: data.username,
    role: data.role || "staff",
    createdAt: data.createdAt?.toDate?.().toISOString() || null,
    updatedAt: data.updatedAt?.toDate?.().toISOString() || null,
  };
};

export const getUserByUserId = async (userId) => {
  await ensureFirebaseSession();

  const userQuery = query(usersCollection, where("user_id", "==", Number(userId)));
  const snapshot = await getDocs(userQuery);

  if (snapshot.empty) {
    return null;
  }

  return normalizeUser(snapshot.docs[0]);
};

export const updateUserProfile = async (userId, { username }) => {
  await ensureFirebaseSession();

  const user = await getUserByUserId(userId);

  if (!user) {
    throw new Error("User not found");
  }

  await updateDoc(doc(db, "users", user.id), {
    username: username.trim(),
    updatedAt: serverTimestamp(),
  });

  return {
    ...user,
    username: username.trim(),
  };
};
