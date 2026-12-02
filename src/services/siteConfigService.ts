import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { AdminMember, AdminRole, SITE_CONFIG_LIMITS, SiteConfig } from '../types/menu';
import {
  emailToAdminId,
  isOwnerEmail,
  mergeRemoteSiteConfig,
  normalizeEmail,
  sanitizeSiteConfigForFirestore,
} from '../utils/siteConfigLogic';

const SITE_CONFIG_DOC_PATH = 'site_config/main';
const ADMINS_COLLECTION = 'admins';

export interface AdminAccessResult {
  isAuthorized: boolean;
  isOwner: boolean;
  role: AdminRole | null;
  member: AdminMember | null;
}

export function subscribeToSiteConfig(
  onUpdate: (config: SiteConfig) => void,
  onError?: (err: Error) => void
): () => void {
  const ref = doc(db, 'site_config', 'main');
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        onUpdate(mergeRemoteSiteConfig(snap.data() as Partial<SiteConfig>));
      } else {
        onUpdate(mergeRemoteSiteConfig(null));
      }
    },
    (error) => {
      if (onError) {
        onError(error);
        return;
      }
      handleFirestoreError(error, OperationType.GET, SITE_CONFIG_DOC_PATH);
    }
  );
}

export async function saveSiteConfig(config: SiteConfig, user: User): Promise<void> {
  if (!user.email) {
    throw new Error('Missing verified admin email');
  }
  const ref = doc(db, 'site_config', 'main');
  const sanitized = sanitizeSiteConfigForFirestore(config, user.uid, user.email);

  try {
    await setDoc(ref, {
      ...sanitized,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, SITE_CONFIG_DOC_PATH);
  }
}

export async function checkUserAdminAccess(user: User | null): Promise<AdminAccessResult> {
  if (!user || !user.email || !user.emailVerified) {
    return { isAuthorized: false, isOwner: false, role: null, member: null };
  }

  const owner = isOwnerEmail(user.email);
  if (owner) {
    return {
      isAuthorized: true,
      isOwner: true,
      role: 'owner',
      member: {
        id: emailToAdminId(user.email),
        email: normalizeEmail(user.email),
        displayName: user.displayName || 'مالك فرمجلي',
        role: 'owner',
        active: true,
        addedByUid: user.uid,
        addedByEmail: normalizeEmail(user.email),
      },
    };
  }

  const adminId = emailToAdminId(user.email);
  const adminPath = `${ADMINS_COLLECTION}/${adminId}`;
  try {
    const snap = await getDoc(doc(db, ADMINS_COLLECTION, adminId));
    if (!snap.exists()) {
      return { isAuthorized: false, isOwner: false, role: null, member: null };
    }
    const data = snap.data() as Omit<AdminMember, 'id'>;
    if (!data.active) {
      return { isAuthorized: false, isOwner: false, role: null, member: null };
    }
    return {
      isAuthorized: true,
      isOwner: false,
      role: data.role,
      member: { id: snap.id, ...data },
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, adminPath);
  }
}

export function subscribeToAdminMembers(
  onUpdate: (members: AdminMember[]) => void
): () => void {
  return onSnapshot(
    collection(db, ADMINS_COLLECTION),
    (snapshot) => {
      const members: AdminMember[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data() as Omit<AdminMember, 'id'>;
        return { id: docSnap.id, ...data };
      });
      onUpdate(members);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, ADMINS_COLLECTION);
    }
  );
}

export async function addAdminMember(
  email: string,
  displayName: string,
  role: AdminRole,
  ownerUser: User
): Promise<void> {
  if (!ownerUser.email) {
    throw new Error('Owner email missing');
  }
  const cleanEmail = normalizeEmail(email).slice(0, SITE_CONFIG_LIMITS.adminEmailMax);
  const cleanName = (displayName.trim() || cleanEmail.split('@')[0]).slice(
    0,
    SITE_CONFIG_LIMITS.adminDisplayNameMax
  );
  const adminId = emailToAdminId(cleanEmail);
  const docPath = `${ADMINS_COLLECTION}/${adminId}`;
  const docRef = doc(db, ADMINS_COLLECTION, adminId);

  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      await updateDoc(docRef, {
        displayName: cleanName,
        role,
        active: true,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        email: cleanEmail,
        displayName: cleanName,
        role,
        active: true,
        addedByUid: ownerUser.uid,
        addedByEmail: normalizeEmail(ownerUser.email).slice(
          0,
          SITE_CONFIG_LIMITS.adminEmailMax
        ),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export async function updateAdminMember(
  adminId: string,
  updates: { displayName?: string; role?: AdminRole; active?: boolean }
): Promise<void> {
  const docPath = `${ADMINS_COLLECTION}/${adminId}`;
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };
  if (typeof updates.displayName === 'string') {
    payload.displayName = updates.displayName
      .trim()
      .slice(0, SITE_CONFIG_LIMITS.adminDisplayNameMax);
  }
  if (updates.role) {
    payload.role = updates.role;
  }
  if (typeof updates.active === 'boolean') {
    payload.active = updates.active;
  }

  try {
    await updateDoc(doc(db, ADMINS_COLLECTION, adminId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function deleteAdminMember(adminId: string): Promise<void> {
  const docPath = `${ADMINS_COLLECTION}/${adminId}`;
  try {
    await deleteDoc(doc(db, ADMINS_COLLECTION, adminId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
