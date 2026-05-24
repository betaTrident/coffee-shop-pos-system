# Firebase and shadcn/ui Migration Strategy

## Purpose

This document defines a clean, low-risk plan for migrating Coffito POS Web from MongoDB/Mongoose to Firebase while introducing shadcn/ui as the long-term component foundation.

The target is not just to swap databases. The migration should improve authentication, data access structure, UI consistency, testability, and future maintainability without breaking the current POS workflow.

## Current Project Snapshot

- Frontend: Vite, React 18, JavaScript, Tailwind CSS 3.
- Backend: Express API under `server/`.
- Database: MongoDB through Mongoose.
- Current models:
  - `User`: `user_id`, `username`, `password`.
  - `Product`: `prod_name`, `prod_price`, `prod_category`, `createdAt`.
- Current API surface:
  - `POST /api/users` for login.
  - `GET /api/users/:user_id`.
  - `PUT /api/users/:user_id`.
  - `GET /api/products`.
  - `GET /api/products/:id`.
  - `POST /api/products`.
  - `PUT /api/products/:id`.
  - `DELETE /api/products/:id`.
- Frontend uses Axios calls against `/api/...`.

## Recommended Architecture

Use Firebase with a backend-first migration:

- Firebase Authentication for real user identity and password handling.
- Cloud Firestore as the primary application database.
- Firebase Admin SDK inside the existing Express backend.
- Keep the Express API during migration so the frontend can continue using `/api/users` and `/api/products`.
- Move database logic out of route handlers into repository/service modules.
- Later, selectively move simple reads to the client SDK only if Firestore Security Rules are mature and the workflow benefits from realtime updates.

This approach is the safest fit for this project because the frontend already depends on an API layer, and the backend can protect privileged operations without exposing service credentials.

## Target Firebase Services

### Firebase Authentication

Use Firebase Auth instead of storing passwords in Firestore.

Target behavior:

- Login uses Firebase Auth.
- Passwords are never stored in project code or Firestore.
- Admin/account roles are stored as Firebase custom claims or a protected `users` profile document.
- Express verifies Firebase ID tokens before allowing protected API operations.

Recommended user shape:

```txt
Firebase Auth user
- uid
- email or username-derived email
- displayName
- disabled
- customClaims.role

Firestore users/{uid}
- user_id
- username
- role
- createdAt
- updatedAt
```

### Cloud Firestore

Use Firestore collections with explicit schemas documented in code.

Recommended collections:

```txt
products/{productId}
- prod_name: string
- prod_price: number
- prod_category: string
- createdAt: timestamp
- updatedAt: timestamp
- active: boolean

users/{uid}
- user_id: number
- username: string
- role: "admin" | "cashier"
- createdAt: timestamp
- updatedAt: timestamp
```

Future collections should be planned for POS reporting:

```txt
transactions/{transactionId}
- cashierUid
- items
- subtotal
- total
- paymentMethod
- createdAt

transactions/{transactionId}/items/{itemId}
- productId
- prod_name
- quantity
- unitPrice
- lineTotal
```

## Key Design Decisions

### Keep Express During Phase 1

Do not remove the backend immediately. Replace Mongoose with Firebase Admin SDK behind the same API routes first.

Benefits:

- Smaller frontend changes.
- Easier rollback.
- Service account stays server-side.
- Validation, authorization, and logging remain centralized.

### Introduce a Repository Layer

Current route handlers call Mongoose directly. Before or during migration, create repository modules:

```txt
server/repositories/productRepository.js
server/repositories/userRepository.js
server/services/authService.js
server/config/firebaseAdmin.js
```

Routes should call repositories instead of Firestore directly. This keeps route files readable and makes database behavior easier to test.

### Preserve API Response Compatibility Temporarily

The frontend currently expects Mongo-style `_id` values for products. During migration, return both:

```js
{
  _id: productId,
  id: productId,
  prod_name,
  prod_price,
  prod_category,
  createdAt
}
```

After the frontend is updated, standardize on `id`.

### Replace Plain Password Logic

The current login compares plaintext passwords. Firebase Auth should replace that completely.

Migration rule:

- Do not copy existing password values into Firestore.
- Create Firebase Auth accounts for users.
- Require password reset or temporary password rotation during rollout.

## Migration Phases

### Phase 1: Preparation

1. Create a Firebase project for development and production.
2. Enable Firebase Authentication.
3. Enable Cloud Firestore.
4. Add local environment variables:

```txt
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
FIREBASE_STORAGE_BUCKET=
```

5. Add Firebase Admin SDK to the backend:

```bash
npm install firebase-admin
```

6. Keep `.env` private and confirm service account values are never committed.
7. Add Firebase Emulator Suite for local development before production migration.

### Phase 2: Backend Refactor

1. Add `server/config/firebaseAdmin.js`.
2. Add repositories for products and users.
3. Refactor `productRoutes.js` to call `productRepository`.
4. Refactor `userRoutes.js` to call `userRepository` and `authService`.
5. Add request validation before writing to Firestore.
6. Normalize timestamps with Firebase server timestamps.
7. Standardize API errors:

```js
{
  message: "Product not found",
  code: "PRODUCT_NOT_FOUND"
}
```

### Phase 3: Authentication Upgrade

1. Install Firebase client SDK in the frontend:

```bash
npm install firebase
```

2. Add `src/lib/firebase.js`.
3. Replace `localStorage.isAuthenticated` with Firebase Auth session state.
4. Store only safe user profile data in local state.
5. Send Firebase ID tokens to Express for protected API requests:

```txt
Authorization: Bearer <firebase-id-token>
```

6. Add Express auth middleware:

```txt
server/middleware/requireAuth.js
server/middleware/requireRole.js
```

7. Protect product/account mutation routes.

### Phase 4: Data Migration

1. Export MongoDB data from the current database.
2. Validate and clean product names, categories, prices, and user records.
3. Write a one-time migration script:

```txt
server/scripts/migrateMongoToFirestore.js
```

4. Migration script responsibilities:

- Connect to MongoDB read-only.
- Read products and users.
- Create Firestore documents in batches.
- Preserve old Mongo `_id` in `legacyMongoId`.
- Create Firebase Auth users with temporary passwords or invite/reset flow.
- Write a migration report.

5. Run migration against a Firebase development project first.
6. Compare record counts and sample records.
7. Run final migration during a planned downtime window.

### Phase 5: Firestore Rules and Indexes

Even if Express remains the main API, Firestore Security Rules should be configured defensively.

Baseline:

- Deny client writes by default.
- Allow only authenticated reads/writes required by the frontend.
- Require admin role for account management.
- Require admin role for product deletes.
- Add indexes only for real query needs.

Recommended starting posture:

```txt
Default deny.
Allow reads only for authenticated users.
Allow writes only through trusted server or carefully scoped role rules.
```

### Phase 6: Frontend API Cleanup

1. Add a shared Axios client:

```txt
src/lib/api.js
```

2. Attach Firebase ID token automatically.
3. Replace scattered Axios imports with the shared client.
4. Standardize loading, empty, and error states.
5. Replace `_id` usage with `id`.
6. Add clear user feedback for product creation, update, and delete failures.

## shadcn/ui Strategy

### Current Constraint

The app currently uses Tailwind CSS 3 and JavaScript. The current shadcn/ui Vite setup is optimized for Tailwind CSS 4 and TypeScript, while older shadcn setup guidance is better aligned with Tailwind 3.

Recommended path:

- Short term: introduce shadcn/ui incrementally and avoid a full UI rewrite.
- Medium term: migrate the frontend to TypeScript.
- Long term: upgrade Tailwind/shadcn setup to the current recommended Vite stack.

### Installation Direction

Recommended clean path for this project:

1. Add path alias support for `@`.
2. Add `components.json`.
3. Add shadcn dependencies:

```bash
npm install class-variance-authority clsx tailwind-merge lucide-react
```

4. Use the shadcn CLI version compatible with the current Tailwind setup, or upgrade Tailwind first in a dedicated branch.
5. Place generated components in:

```txt
src/components/ui
```

6. Add project utilities:

```txt
src/lib/utils.js
```

7. Start with only the components the POS actually needs.

### First shadcn Components to Adopt

Prioritize high-value operational UI components:

- `Button` for primary actions, icon actions, and destructive actions.
- `Input` for login, search, and forms.
- `Dialog` for add/update/delete confirmation modals.
- `Table` for product and report pages.
- `Select` for category filters.
- `DropdownMenu` for account/user menus.
- `AlertDialog` for destructive confirmations.
- `Toast` or `Sonner` for success/error feedback.
- `Card` only for repeated dashboard metric items, not for every page section.

### UI Migration Rules

- Do not rewrite every page at once.
- Replace existing common modals first.
- Then replace product management controls.
- Then replace login/account forms.
- Then replace report tables.
- Keep domain-specific Coffito branding: logo, orange accent, clean POS layout.
- Prefer compact, operational screens over marketing-style layouts.
- Keep table-heavy workflows dense, readable, and keyboard-friendly.

## Proposed Implementation Order

1. Add Firebase project configuration and emulator setup.
2. Add Firebase Admin SDK backend config.
3. Create repository layer while MongoDB is still active.
4. Add Firestore repository implementation.
5. Migrate product API to Firestore behind the same route contract.
6. Migrate user profile reads to Firestore.
7. Replace login with Firebase Auth.
8. Add auth middleware and route protection.
9. Create and test Mongo-to-Firestore migration script.
10. Run migration in development.
11. Run migration in production.
12. Remove Mongoose and MongoDB config after verification.
13. Introduce shared Axios client with Firebase token handling.
14. Add shadcn/ui foundation.
15. Migrate common modals and product screens to shadcn components.
16. Migrate remaining screens gradually.

## Suggested File Structure

```txt
server/
  config/
    firebaseAdmin.js
  middleware/
    requireAuth.js
    requireRole.js
  repositories/
    productRepository.js
    userRepository.js
  services/
    authService.js
  scripts/
    migrateMongoToFirestore.js

src/
  components/
    ui/
    common/
    layout/
  lib/
    api.js
    firebase.js
    utils.js
  hooks/
    useAuth.js
```

## Testing Strategy

Backend:

- Unit test repositories with Firebase Emulator.
- Test route validation and error responses.
- Test auth middleware with mocked Firebase tokens.
- Test migration script against sample Mongo export data.

Frontend:

- Test login/logout state.
- Test protected screens after refresh.
- Test product CRUD flows.
- Test modal behavior after shadcn migration.
- Test empty/error/loading states.

Manual QA checklist:

- Login works with Firebase user.
- Refresh keeps authenticated session.
- Product list loads from Firestore.
- Product create/update/delete works.
- Duplicate product names are blocked.
- Non-admin users cannot update accounts.
- Reports still render expected data.
- UI remains responsive on POS-sized screens.

## Deployment Strategy

1. Create separate Firebase projects for development and production.
2. Use environment-specific service accounts.
3. Deploy backend with Firebase Admin credentials stored as environment variables.
4. Run Firestore indexes and rules deployment before production traffic.
5. Run migration during low-traffic hours.
6. Keep MongoDB read-only backup until the Firebase version is verified.
7. Monitor backend logs, Firestore usage, auth errors, and failed API requests.
8. Remove MongoDB dependencies only after successful production verification.

## Rollback Strategy

Before final cutover:

- Keep MongoDB connection code available in the previous release.
- Keep a MongoDB backup/export.
- Keep migration reports with document counts and IDs.
- Use feature flags or branch-based deployment to switch product API data sources if needed.

After final cutover:

- Do not delete MongoDB data immediately.
- Keep backup for an agreed retention period.
- Remove Mongoose only after product, account, and report workflows pass QA.

## Risks and Mitigations

| Risk | Mitigation |
| --- | --- |
| Existing plaintext passwords cannot be safely migrated | Force reset or temporary password flow through Firebase Auth |
| Firestore query model differs from MongoDB | Design collections around screen queries and add indexes intentionally |
| Frontend depends on Mongo `_id` | Temporarily return `_id` and `id`, then migrate UI to `id` |
| shadcn setup conflicts with Tailwind 3 | Use a dedicated branch and either pin compatible tooling or upgrade Tailwind first |
| Overwriting the UI too quickly | Migrate shared components first, then page-by-page |
| Service account leakage | Store credentials only in environment variables and never commit `.env` |
| Direct client writes bypass backend rules | Default-deny Firestore rules and enforce writes through Express initially |

## Definition of Done

- MongoDB is no longer required for normal app operation.
- Firebase Auth handles all login sessions.
- Firestore stores product and user profile data.
- Express verifies Firebase ID tokens for protected APIs.
- Product and account screens work after refresh.
- Migration script and migration report are committed.
- Firestore rules are deployed and documented.
- Mongoose dependencies and Mongo config are removed after verification.
- shadcn/ui foundation exists under `src/components/ui`.
- At least product modals and core buttons/inputs use shadcn components.

## Reference Links

- Firebase Admin SDK for Node.js: https://firebase.google.com/docs/reference/admin/node
- Cloud Firestore quickstart: https://firebase.google.com/docs/firestore/quickstart
- shadcn/ui Vite installation: https://v3.shadcn.com/docs/installation/vite
- shadcn/ui CLI: https://ui.shadcn.com/docs/cli
