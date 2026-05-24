# Firebase Console, Collections & Authentication Guide

This guide explains how to view your data in the Firebase Console, how user authentication is handled, and how to perform the initial setup in the Firebase Console to log in to the POS system.

---

## 1. How and Where to See Your Data (Collections & Hosting)

You can manage all your database records, user credentials, and hosting settings inside the **Firebase Console**.

### 🗄️ Firestore Database (Collections & Data)
To view your Firestore collections and the documents stored within them:
1. Go to the [Cloud Firestore Console](https://console.firebase.google.com/project/coffito-cafe-pos/firestore).
2. You will see two primary collections:
   - **`products`**: Contains documents for each product. When you add products from the Product screen in the POS, they will automatically appear here.
   - **`users`**: Contains user profiles linking a user's internal `user_id` to their Firebase credentials and POS `role`.

*Inside each collection, you can select any document to inspect its fields (e.g., `prod_name`, `prod_price`, `role`, `createdAt`).*

### 🔑 Authentication (User Accounts)
To manage who can log in to your application:
1. Go to the [Firebase Authentication Console](https://console.firebase.google.com/project/coffito-cafe-pos/authentication/users).
2. Here you can see all registered email addresses, their unique `User UID`, creation dates, and when they last signed in. You can also manually add new users, change passwords, or disable accounts here.

### 🌐 Hosting (Deploys & Releases)
To view your active deployments, traffic, and release history:
1. Go to the [Firebase Hosting Console](https://console.firebase.google.com/project/coffito-cafe-pos/hosting).
2. You can see the domains associated with your site, including your primary live URL: [https://coffito-cafe-pos.web.app](https://coffito-cafe-pos.web.app).

---

## 2. How to Set Up Authentication & Log In

Because your POS system is built around defined operational roles (Admin and Staff), you need to configure both the login credentials (in **Authentication**) and their matching profiles (in **Firestore**) before logging in for the first time.

### Step 1: Enable Email/Password Sign-In
1. Navigate to the **Authentication** section in the Firebase Console.
2. Select the **Sign-in method** tab.
3. Click **Add new provider** and select **Email/Password**.
4. Toggle **Enable** and click **Save**.

### Step 2: Create the Login Accounts (Credentials)
Go to the **Users** tab inside the **Authentication** section, click **Add user**, and create two users:

1.  **Admin Account**:
    -   **Email:** `admin@coffito-cafe-pos.local`
    -   **Password:** *Create a password of your choice (minimum 6 characters)*
2.  **Staff Account**:
    -   **Email:** `staff@coffito-cafe-pos.local`
    -   **Password:** *Create a password of your choice (minimum 6 characters)*

> [!TIP]
> The POS login form accepts either a full email address or just a username. If you type `admin`, the app automatically appends `@coffito-cafe-pos.local` for you.

---

### Step 3: Map Accounts to Firestore (Roles & Profiles)
To tell the POS system what role and permissions each login possesses, we need to create their profiles in the Firestore Database.

1. Navigate to the [Firestore Console](https://console.firebase.google.com/project/coffito-cafe-pos/firestore).
2. If the `users` collection doesn't exist yet, click **Start collection** and name it `users`.
3. Add the following two documents (use **Auto ID** for the Document IDs):

#### 💼 Admin User Profile Document:
-   **Document ID:** *(Click "Auto ID")*
-   **Fields:**
    -   `user_id` (Number): `12134`
    -   `username` (String): `admin`
    -   `role` (String): `admin`
    -   `createdAt` (Timestamp): *Current date/time*
    -   `updatedAt` (Timestamp): *Current date/time*

#### 👥 Staff User Profile Document:
-   **Document ID:** *(Click "Auto ID")*
-   **Fields:**
    -   `user_id` (Number): `14563`
    -   `username` (String): `staff`
    -   `role` (String): `staff`
    -   `createdAt` (Timestamp): *Current date/time*
    -   `updatedAt` (Timestamp): *Current date/time*

---

## 3. Logging In to the POS
Once you have created the accounts in both sections:
1. Open your live site: [https://coffito-cafe-pos.web.app](https://coffito-cafe-pos.web.app) (or your local build at `http://localhost:5173`).
2. In the login fields, type:
   - **Username:** `admin` (or `admin@coffito-cafe-pos.local`)
   - **Password:** *The password you set in Step 2*
3. Click **Log In**. You will be successfully authenticated and taken directly to the POS dashboard!
