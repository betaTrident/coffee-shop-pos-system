# Coffito POS Web

A Point-of-Sale web application for Coffito Cafe built with React + Vite (frontend) and Express + MongoDB (backend).

## Project Structure

```
Coffito-POS-Web/
├── .env                        # Environment variables
├── .gitignore
├── package.json                # Unified dependencies & scripts
├── index.html                  # Vite entry HTML
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
├── eslint.config.js            # ESLint configuration
├── start_pm2.bat               # PM2 startup script
│
├── src/                        # React frontend
│   ├── main.jsx                # App entry point
│   ├── App.jsx                 # Root component
│   ├── index.css               # Global styles (Tailwind)
│   ├── assets/                 # Static assets (images, logos)
│   ├── components/
│   │   ├── layout/             # Layout components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── DateTime.jsx
│   │   │   └── TopbarSalesReport.jsx
│   │   └── common/             # Reusable components
│   │       ├── GrandTotal.jsx
│   │       ├── AddProductModal.jsx
│   │       ├── ConfirmModal.jsx
│   │       ├── ExportedModal.jsx
│   │       ├── Successfully.jsx
│   │       ├── UpdateAccModal.jsx
│   │       └── UpdateProdModal.jsx
│   └── pages/                  # Page components
│       ├── Login.jsx
│       ├── AdminInterface.jsx
│       ├── Dashboard.jsx
│       ├── Product.jsx
│       ├── Accounts.jsx
│       ├── Transaction.jsx
│       ├── ItemSold.jsx
│       ├── SalesReportDaily.jsx
│       ├── SalesReportMonthly.jsx
│       └── SalesReportYearly.jsx
│
└── server/                     # Express backend
    ├── index.js                # Server entry point
    ├── config/
    │   └── db.js               # MongoDB connection
    ├── models/
    │   ├── Product.js          # Product schema
    │   └── User.js             # User schema
    └── routes/
        ├── productRoutes.js    # Product API routes
        └── userRoutes.js       # User API routes
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB running locally

### Installation

```bash
npm install
```

### Development

```bash
# Start frontend only
npm run dev

# Start backend only
npm run server

# Start both frontend and backend
npm run dev:all
```

### Production Build

```bash
npm run build
npm run preview
```
