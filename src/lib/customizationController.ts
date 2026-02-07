import { doc, getDoc } from 'firebase/firestore';
import { db } from './firebase';

export type CustomOption = {
  id: string; // unique id for the option
  labelEn: string;
  labelAr?: string;
  price?: number; // additional price for this option in EGP
  metadata?: Record<string, any>;
};

export interface Customizations {
  shapes: CustomOption[];
  colors: CustomOption[];
  scents: CustomOption[];
}

/**
 * Fetch global customization options stored under collection `customizations`.
 * Expects documents with ids: `shapes`, `colors`, `scents` each containing
 * an `options` array of objects matching CustomOption (without `id`), or
 * a map where each key is option id and value is data.
 */
export async function getAllCustomizations(): Promise<Customizations> {
  try {
    const shapesSnap = await getDoc(doc(db, 'customizations', 'shapes'));
    const colorsSnap = await getDoc(doc(db, 'customizations', 'colors'));
    const scentsSnap = await getDoc(doc(db, 'customizations', 'scents'));

    const mapSnapToOptions = (snap: any, defaultIdPrefix = ''): CustomOption[] => {
      if (!snap.exists()) return [];
      const data = snap.data();
      if (!data) return [];
      if (Array.isArray(data.options)) {
        return data.options.map((o: any, i: number) => ({ id: o.id || `${defaultIdPrefix}${i}`, labelEn: o.labelEn || o.name || '', labelAr: o.labelAr || o.nameAr || '', price: o.price || 0, metadata: o.metadata || {} }));
      }
      // fallback: object map
      return Object.keys(data).map((k) => {
        const o = (data as any)[k];
        return { id: k, labelEn: o.labelEn || o.name || '', labelAr: o.labelAr || o.nameAr || '', price: o.price || 0, metadata: o.metadata || {} };
      });
    };
    const colorsMapSnapToOptions = (snap: any, defaultIdPrefix = ''): CustomOption[] => {
      if (!snap.exists()) return [];
      const data = snap.data();
      if (!data) return [];
      if (Array.isArray(data.options)) {
        return data.options.map((o: any, i: number) => ({ id: o.id || `${defaultIdPrefix}${i}`, labelEn: o.labelEn || o.name || '', labelAr: o.labelAr || o.nameAr || '', price: o.price || 0, metadata: o.metadata || {} }));
      }
      // fallback: object map
      return Object.keys(data).map((k) => {
        const o = (data as any)[k];
        return { id: k, labelEn: o.labelEn || o.name || '', labelAr: o.labelAr || o.nameAr || '', price: o.price || 0, metadata: o.metadata || {} };
      });
    };

    return {
      shapes: mapSnapToOptions(shapesSnap, 'shape-'),
      colors: mapSnapToOptions(colorsSnap, 'color-'),
      scents: mapSnapToOptions(scentsSnap, 'scent-'),
    };
  } catch (err) {
    console.error('getAllCustomizations error:', err);
    return { shapes: [], colors: [], scents: [] };
  }
}

/**
 * Fetch customization availability for a specific product.
 * Expects a collection `product_customizations` with document id = productId
 * that contains arrays: `shapes`, `colors`, `scents` listing allowed option ids
 */
export async function getProductCustomizations(productId: string): Promise<{ shapes: string[]; colors: string[]; scents: string[] } | null> {
  try {
    const snap = await getDoc(doc(db, 'product_customizations', productId));
    if (!snap.exists()) return null;
    const data = snap.data() || {};
    return {
      shapes: Array.isArray(data.shapes) ? data.shapes : [],
      colors: Array.isArray(data.colors) ? data.colors : [],
      scents: Array.isArray(data.scents) ? data.scents : [],
    };
  } catch (err) {
    console.error('getProductCustomizations error:', err);
    return null;
  }
}

export default {
  getAllCustomizations,
  getProductCustomizations,
};
