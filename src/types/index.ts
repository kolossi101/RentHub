import { Timestamp, FieldValue } from 'firebase/firestore';

// User types
export interface User {
  id: string;
  displayName: string;
  role: 'landlord' | 'tenant';
  profileImage?: string;
  createdAt: Timestamp;
}

// Shortlist types
export interface Shortlist {
  id: string;
  tenantId: string;
  propertyId: string;
  createdAt: Timestamp | FieldValue;
}
