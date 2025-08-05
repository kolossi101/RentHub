import {
  doc,
  serverTimestamp,
  Timestamp,
  collection,
  addDoc,
  query,
  getDocs,
  where,
  deleteDoc,
  orderBy,
} from 'firebase/firestore';
import { firebaseDB } from '../config/FirebaseConfig';

import { Shortlist } from '../types/index';

export const addToShortlist = async (
  tenantId: string,
  propertyId: string
): Promise<string> => {
  try {
    // Check if property is already in shortlist
    const existingShortlist = await getShortlistItem(tenantId, propertyId);
    if (existingShortlist) {
      throw new Error('Property is already in your shortlist');
    }

    const shortlistItem: Omit<Shortlist, 'id'> = {
      tenantId,
      propertyId,
      createdAt: serverTimestamp(),
    };

    const docRef = await addDoc(
      collection(firebaseDB, 'shortlists'),
      shortlistItem
    );

    return docRef.id;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to add to shortlist');
  }
};

const getShortlistItem = async (
  tenantId: string,
  propertyId: string
): Promise<Shortlist | null> => {
  try {
    const q = query(
      collection(firebaseDB, 'shortlists'),
      where('tenantId', '==', tenantId),
      where('propertyId', '==', propertyId)
    );

    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      return null;
    }

    const doc = querySnapshot.docs[0];

    const data = doc.data();

    return {
      id: doc.id,
      tenantId: data.tenantId,
      propertyId: data.propertyId,
      createdAt: data.createdAt,
    };
  } catch (error: any) {
    console.error('Error getting shortlist item:', error);
    return null;
  }
};

export const removeFromShortlist = async (
  tenantId: string,
  propertyId: string
): Promise<void> => {
  try {
    const shortlistItem = await getShortlistItem(tenantId, propertyId);

    if (!shortlistItem) {
      throw new Error('Property not found in shortlist');
    }

    await deleteDoc(doc(firebaseDB, 'shortlists', shortlistItem.id));
  } catch (error: any) {
    throw new Error(error.message || 'Failed to remove from shortlist');
  }
};

export const getShortlistByTenant = async (
  tenantId: string
): Promise<Shortlist[]> => {
  try {
    const q = query(
      collection(firebaseDB, 'shortlists'),
      where('tenantId', '==', tenantId),
      orderBy('createdAt', 'desc')
    );

    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map((doc) => {
      const data = doc.data();

      return {
        id: doc.id,
        tenantId: data.tenantId,
        propertyId: data.propertyId,
        createdAt: data.createdAt,
      };
    });
  } catch (error: any) {
    throw new Error(error.message || 'Failed to get shortlist');
  }
};

export const clearShortlist = async (tenantId: string): Promise<void> => {
  try {
    const shortlist = await getShortlistByTenant(tenantId);

    const deletePromises = shortlist.map((item) =>
      deleteDoc(doc(firebaseDB, 'shortlists', item.id))
    );

    await Promise.all(deletePromises);
  } catch (error: any) {
    throw new Error(error.message || 'Failed to clear shortlist');
  }
};
