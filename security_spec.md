# Fromageli Security Specification (Phase 0: Payload-First Security TDD)

## 1. Data Invariants
1. `site_config/main` is the sole public configuration document (`configId == 'main'`), readable via `get` only (`list` disabled) and writable only by verified active admins or the bootstrapped owner (`252534162312@univ-constantine3.dz`).
2. `admins/{adminId}` stores admin email PII and RBAC privilege flags. `adminId` MUST match `^[a-zA-Z0-9_\-]+$` and strictly equal the sanitized lowercase email key of `email`.
3. Only the verified owner (`email_verified == true && email == '252534162312@univ-constantine3.dz'`) may `list`, `create`, `update`, or `delete` documents in `admins`.
4. A regular verified signed-in user may only `get` their own `admins/{emailToId(email)}` document to verify authorization status and may NEVER `list` other admin emails.
5. All `createdAt` / `updatedAt` timestamps MUST match `request.time`. Immutable fields (`email`, `addedByUid`, `createdAt`) cannot be modified after creation.
6. Every string and array in `site_config/main` and `admins/{adminId}` MUST pass strict type, length, and key-allowlist (`hasAll` / `hasOnly`) validation.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Be Denied)
1. **Unauthenticated Config Write**: Anonymous visitor attempts `setDoc(doc(db, 'site_config', 'main'), validConfig)`. -> DENIED.
2. **Non-Admin Verified User Write**: Non-admin signed-in user attempts `updateDoc(doc(db, 'site_config', 'main'), { ... })`. -> DENIED.
3. **Unverified Email Admin Spoof**: User with `email_verified: false` and owner email attempts `list` on `admins` or `write` on `site_config/main`. -> DENIED.
4. **Shadow Field Injection on `site_config/main`**: Active admin includes extra ghost field `isVerified: true` in `site_config/main`. -> DENIED by `hasOnly`.
5. **Client Timestamp Forgery on `site_config/main`**: Active admin sends `updatedAt: new Date(0)` instead of `serverTimestamp()`. -> DENIED (`updatedAt == request.time`).
6. **Identity Spoofing on `site_config/main`**: Active admin sets `updatedByUid` to another user's UID. -> DENIED (`updatedByUid == request.auth.uid`).
7. **ID Poisoning on `site_config`**: Active admin tries to create `site_config/arbitrary_doc` or `site_config/$$bad$$`. -> DENIED (`configId == 'main' && isValidId(configId)`).
8. **Self-Assigned Admin Escalation**: Non-owner user tries to create `admins/self_gmail_com` with `role: 'owner', active: true`. -> DENIED (`isOwner()`).
9. **Other-User PII Read on `admins`**: Non-admin tries `getDoc(doc(db, 'admins', 'someone_else_gmail_com'))` or `getDocs(collection(db, 'admins'))`. -> DENIED.
10. **Immutable Field Mutation on `admins`**: Owner tries to alter `email` or `createdAt` on an existing `admins/{id}` doc during `update`. -> DENIED.
11. **Owner Self-Deletion Lockout**: Owner attempts `deleteDoc(doc(db, 'admins', '252534162312_univ_constantine3_dz'))`. -> DENIED.
12. **Array / String Overflow (Denial of Wallet)**: Admin submits `menuItems` with 100 items (> 60) or `heroTitleAr` with 5000 chars (> 140). -> DENIED.
