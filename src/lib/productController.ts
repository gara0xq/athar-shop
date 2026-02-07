import {
  collection,
  getDocs,
  query,
  where,
  Query,
  QueryConstraint,
} from 'firebase/firestore';
import { db } from './firebase';

export interface Product {
  id: string;
  name: string;
  nameAr: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  deliveryDays: number;
  description?: string;
  descriptionAr?: string;
}

// Fetch all products from Firestore
export const fetchAllProducts = async (): Promise<Product[]> => {
  try {
    const productsCollection = collection(db, 'products');
    const snapshot = await getDocs(productsCollection);
    
    const products: Product[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.name || '',
        nameAr: data.nameAr || '',
        price: data.price || 0,
        image: data.image || '',
        category: data.category || '',
        stock: data.stock || 0,
        deliveryDays: data.deliveryDays || 2,
        description: data.description || '',
        descriptionAr: data.descriptionAr || '',
      };
    });
    
    return products;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

// Fetch products by category
export const fetchProductsByCategory = async (
  category: string
): Promise<Product[]> => {
  try {
    const productsCollection = collection(db, 'products');
    const q = query(productsCollection, where('category', '==', category));
    const snapshot = await getDocs(q);
    
    const products: Product[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.name || '',
        nameAr: data.nameAr || '',
        price: data.price || 0,
        image: data.image || '',
        category: data.category || '',
        stock: data.stock || 0,
        deliveryDays: data.deliveryDays || 2,
        description: data.description || '',
        descriptionAr: data.descriptionAr || '',
      };
    });
    
    return products;
  } catch (error) {
    console.error(`Error fetching products in category ${category}:`, error);
    throw error;
  }
};

// Fetch featured products (limited number)
export const fetchFeaturedProducts = async (limit: number = 3): Promise<Product[]> => {
  try {
    const products = await fetchAllProducts();
    return products.slice(0, limit);
  } catch (error) {
    console.error('Error fetching featured products:', error);
    throw error;
  }
};

// Fetch a single product by ID
export const fetchProductById = async (productId: string): Promise<Product | null> => {
  try {
    const productsCollection = collection(db, 'products');
    const q = query(productsCollection, where('__name__', '==', productId));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      return null;
    }
    
    const doc = snapshot.docs[0];
    const data = doc.data();
    return {
      id: doc.id,
      name: data.name || '',
      nameAr: data.nameAr || '',
      price: data.price || 0,
      image: data.image || '',
      category: data.category || '',
      stock: data.stock || 0,
      deliveryDays: data.deliveryDays || 2,
      description: data.description || '',
      descriptionAr: data.descriptionAr || '',
    };
  } catch (error) {
    console.error(`Error fetching product ${productId}:`, error);
    throw error;
  }
};

// Fetch products in stock
export const fetchInStockProducts = async (): Promise<Product[]> => {
  try {
    const productsCollection = collection(db, 'products');
    const q = query(productsCollection, where('stock', '>', 0));
    const snapshot = await getDocs(q);
    
    const products: Product[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.name || '',
        nameAr: data.nameAr || '',
        price: data.price || 0,
        image: data.image || '',
        category: data.category || '',
        stock: data.stock || 0,
        deliveryDays: data.deliveryDays || 2,
        description: data.description || '',
        descriptionAr: data.descriptionAr || '',
      };
    });
    
    return products;
  } catch (error) {
    console.error('Error fetching in-stock products:', error);
    throw error;
  }
};
