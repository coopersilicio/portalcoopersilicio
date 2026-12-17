# Security Specification — Portal Coopersilício

## 1. Data Invariants
1. **LGPD Consent Enforcement**: A `Lead` document can only be created when `lgpdConsent == true` and `status == 'new'` and `crmSynced == false` and `createdAt == request.time`.
2. **PII Isolation**: No unauthenticated or non-admin user can `get`, `list`, `update`, or `delete` documents in `/leads/{leadId}` or `/optOuts/{optOutId}`.
3. **Strict Schema & No Ghost Fields**: Every `create` and `update` enforces `keys().hasAll(...)` and `keys().hasOnly(...)` with explicit string length bounds (`size() <= ...`).
4. **Admin Verification**: `isAdmin()` requires `request.auth != null && request.auth.token.email_verified == true` and either `request.auth.token.email == 'contatocoopersilicio@gmail.com'` or an existing `/admins/{uid}` document.
5. **Immutable Audit Fields**: `createdAt` cannot be modified after creation.
6. **Path Variable Hardening**: Every single-document target rule validates `isValidId(id)`.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Public `get` or `list` on `/leads` without admin auth -> DENIED.
2. Public `create` on `/leads` with `lgpdConsent: false` -> DENIED.
3. Public `create` on `/leads` with `status: 'converted'` (state shortcutting) -> DENIED.
4. Public `create` on `/leads` with `crmSynced: true` -> DENIED.
5. Public `create` on `/leads` with shadow field `isAdmin: true` -> DENIED.
6. Public `create` on `/leads` with forged client `createdAt` (`!= request.time`) -> DENIED.
7. Public `create` on `/leads` with 1MB `message` string (Denial of Wallet) -> DENIED.
8. Public `create` on `/leads/invalid$id!` with invalid path ID -> DENIED.
9. Public `get` or `list` on `/optOuts` without admin auth -> DENIED.
10. Public `create` on `/optOuts` with `status: 'processed'` -> DENIED.
11. Unverified-email admin spoof (`email_verified: false`, `email: 'contatocoopersilicio@gmail.com'`) reading `/leads` -> DENIED.
12. Non-admin signed-in user writing to `/materials`, `/blogPosts`, `/crmSettings`, or `/admins` -> DENIED.
