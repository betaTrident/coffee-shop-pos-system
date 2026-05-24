import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db, ensureFirebaseSession } from "@/lib/firebase";

const productsCollection = collection(db, "products");

const normalizeProduct = (snapshot) => {
  const data = snapshot.data();

  return {
    _id: snapshot.id,
    id: snapshot.id,
    prod_name: data.prod_name,
    prod_price: data.prod_price,
    prod_category: data.prod_category,
    createdAt: data.createdAt?.toDate?.().toISOString() || null,
    updatedAt: data.updatedAt?.toDate?.().toISOString() || null,
  };
};

const normalizePayload = ({ prod_name, prod_price, prod_category }) => ({
  prod_name: prod_name.trim(),
  prod_price: Number(prod_price),
  prod_category,
});

const assertValidProduct = (product) => {
  if (!product.prod_name || !product.prod_category || Number.isNaN(product.prod_price)) {
    throw new Error("Invalid product data");
  }
};

export const getProducts = async () => {
  await ensureFirebaseSession();

  const productQuery = query(productsCollection, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(productQuery);

  return snapshot.docs.map(normalizeProduct);
};

export const createProduct = async (payload) => {
  await ensureFirebaseSession();

  const product = normalizePayload(payload);
  assertValidProduct(product);

  const duplicateQuery = query(productsCollection, where("prod_name", "==", product.prod_name));
  const duplicateSnapshot = await getDocs(duplicateQuery);

  if (!duplicateSnapshot.empty) {
    const error = new Error("Product name already exists");
    error.code = "PRODUCT_NAME_EXISTS";
    throw error;
  }

  const createdProduct = {
    ...product,
    active: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const productRef = await addDoc(productsCollection, createdProduct);

  return {
    _id: productRef.id,
    id: productRef.id,
    ...product,
  };
};

export const updateProduct = async (productId, payload) => {
  await ensureFirebaseSession();

  const product = normalizePayload(payload);
  assertValidProduct(product);

  const productRef = doc(db, "products", productId);

  await updateDoc(productRef, {
    ...product,
    updatedAt: serverTimestamp(),
  });

  return {
    _id: productId,
    id: productId,
    ...product,
  };
};

export const deleteProduct = async (productId) => {
  await ensureFirebaseSession();

  await deleteDoc(doc(db, "products", productId));
};
