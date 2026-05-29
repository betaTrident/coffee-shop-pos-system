# Firebase Runtime Setup

The app is now wired to Firebase Auth and Cloud Firestore.

## Environment Variables

Firebase web config should be stored in `.env`, not hardcoded in source files.

Copy `.env.example` to `.env` and fill in:

```txt
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

Vite variables prefixed with `VITE_` are included in the browser build. Firebase web API keys are not private server secrets, so real security must come from Firebase Auth, Firestore Security Rules, authorized domains, API key restrictions, and App Check.

## Required Firebase Console Setup

### Authentication

Enable Email/Password sign-in in Firebase Authentication.

Create users for the POS login accounts. The login form accepts either a full email address or a username. If you type a username, the app converts it to:

```txt
<username>@coffito-cafe-pos.local
```

Example:

```txt
admin -> admin@coffito-cafe-pos.local
staff -> staff@coffito-cafe-pos.local
```

### Firestore Collections

Create a `users` collection with profile documents.

Admin example:

```txt
collection: users
document id: any auto id

user_id: 12134
username: admin
role: admin
createdAt: current timestamp
updatedAt: current timestamp
```

Staff example:

```txt
collection: users
document id: any auto id

user_id: 14563
username: staff
role: staff
createdAt: current timestamp
updatedAt: current timestamp
```

The app creates `products` documents automatically when products are added from the Product screen.

## Local Development

```bash
npm run dev
```

Open:

```txt
http://127.0.0.1:5173
```

## Deploy

If the Firebase CLI token is stale, re-authenticate first:

```bash
firebase login --reauth
```

Then build and deploy:

```bash
npm run build
firebase deploy --only hosting,firestore
```
