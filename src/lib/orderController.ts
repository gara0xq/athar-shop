import {
  collection,
  addDoc,
  doc,
  getDoc,
  getDocs,
  query,
  orderBy,
  limit as limitFn,
  updateDoc,
  deleteDoc,
  DocumentData,
} from 'firebase/firestore';
import { db } from './firebase';
import { serverTimestamp } from 'firebase/firestore';
import { getDeliveryPrice } from '@/components/ui/EgyptGovernorateSelect';

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  id: string;
  name: string;
  nameAr?: string;
  price: number;
  quantity: number;
  isCustom?: boolean;
  customDetails?: Record<string, any> | null;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  address?: string;
  governorate?: { id: string; nameEn: string; nameAr: string } | null;
}

export interface OrderModel {
  id?: string;
  customer: OrderCustomer;
  payment: string;
  items: OrderItem[];
  subtotal: number;
  delivery: number;
  total: number;
  status?: OrderStatus;
  createdAt?: any; // Firestore timestamp
}

/**
 * Create a new order in Firestore and return the generated document id, or null on error.
 */
export async function createOrder(order: Omit<OrderModel, 'createdAt' | 'id'>): Promise<string | null> {
  try {
    const ordersRef = collection(db, 'orders');
    const payload: DocumentData = {
      ...order,
      createdAt: serverTimestamp(),
    };
    const res = await addDoc(ordersRef, payload);
    return res.id;
  } catch (err) {
    console.error('createOrder error:', err);
    return null;
  }
}

/**
 * Retrieve an order by id. Returns OrderModel or null if not found/error.
 */
export async function getOrder(id: string): Promise<OrderModel | null> {
  try {
    const ref = doc(db, 'orders', id);
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data() as OrderModel;
    return { id: snap.id, ...data } as OrderModel;
  } catch (err) {
    console.error('getOrder error:', err);
    return null;
  }
}

/**
 * List recent orders. By default returns up to `limit` orders ordered by creation time descending.
 */
export async function listOrders(limit = 50): Promise<OrderModel[]> {
  try {
    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'), limitFn(limit));
    const snaps = await getDocs(q);
    const out: OrderModel[] = [];
    snaps.forEach(s => {
      out.push({ id: s.id, ...(s.data() as OrderModel) });
    });
    return out;
  } catch (err) {
    console.error('listOrders error:', err);
    return [];
  }
}

/**
 * Update an order document with a partial update object.
 */
export async function updateOrder(id: string, updates: Partial<OrderModel>): Promise<boolean> {
  try {
    const ref = doc(db, 'orders', id);
    await updateDoc(ref, updates as DocumentData);
    return true;
  } catch (err) {
    console.error('updateOrder error:', err);
    return false;
  }
}

/**
 * Delete an order by id.
 */
export async function deleteOrder(id: string): Promise<boolean> {
  try {
    const ref = doc(db, 'orders', id);
    await deleteDoc(ref);
    return true;
  } catch (err) {
    console.error('deleteOrder error:', err);
    return false;
  }
}

/**
 * Helper: compute delivery price based on governorate id (delegates to UI list helper).
 */
export function computeDeliveryPrice(governorateId?: string | null): number {
  return getDeliveryPrice(governorateId);
}
