<p align="center">
  <img src="https://img.shields.io/badge/Project-ServiceHub-2563EB?style=for-the-badge" alt="ServiceHub" />
  <img src="https://img.shields.io/badge/Frontend-React%2019-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/API-Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/Database-MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
</p>

<h1 align="center">ServiceHub</h1>

<p align="center">
  <strong>One Platform. Multiple Services. Simplified Living.</strong>
  <br />
  A local service marketplace for discovering providers, booking services, managing subscriptions, and tracking service delivery.
</p>

<p align="center">
  <a href="https://ambitious-beach-0d88a1600.5.azurestaticapps.net/">Live Application</a> |
  <a href="https://github.com/adityahogade/LocalLoop1">GitHub Repository</a> |
  <a href="https://localloop1-vhcl.onrender.com/api/v1/health">Backend Health API</a>
</p>

---

## Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Features](#features)
- [User Roles](#user-roles)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Repository Structure](#repository-structure)
- [Environment Configuration](#environment-configuration)
- [Local Installation](#local-installation)
- [Deployment](#deployment)
- [API Overview](#api-overview)
- [Database](#database)
- [Security](#security)
- [Development Notes](#development-notes)
- [Postman Testing](#postman-testing)
- [Contributors](#contributors)
- [License](#license)

---

## Overview

**ServiceHub** is a web-based platform that brings customers and local service providers together. Customers can discover services, place one-time orders, subscribe to recurring services, make payments, and follow delivery progress. Providers can manage their services, bookings, schedules, deliveries, and business operations. Administrators manage platform operations and provider verification.

The application is maintained in the `LocalLoop1` GitHub repository and is deployed using Azure Static Web Apps, Render, and Aiven MySQL.

## Problem Statement

Finding reliable local service providers and coordinating recurring services can involve fragmented discovery, manual communication, limited booking visibility, and inconsistent service tracking. Providers also need a central way to manage service listings, customer requests, deliveries, and business information.

ServiceHub addresses these challenges through a centralized marketplace and role-based web application.

## Features

### Customer

- Register, sign in, and manage an account.
- Browse the service catalog and provider offerings.
- Manage addresses.
- Place and review service orders.
- Subscribe to recurring services.
- View subscription deliveries and delivery statuses.
- Make and review payments.
- Use supported wallet, coupon, invoice, and review features.

### Service Provider

- Manage provider profile and business information.
- Create and manage service listings and service plans.
- Configure availability and service areas.
- View and manage customer orders.
- Manage subscription deliveries and update delivery statuses.
- Submit KYC documents for verification.
- Manage bank-account information, expenses, accounting, and settlement-related workflows where enabled.

### Administrator

- Access administrative platform operations.
- Manage platform users and provider-related information.
- Review provider KYC submissions and documents.
- Approve or reject KYC requests.
- Manage platform-level configuration and operational workflows.

### Platform Capabilities

- Role-based authentication and protected routes.
- One-time orders and recurring subscriptions.
- Scheduled subscription delivery generation.
- Delivery status management.
- Payment integration configuration.
- Notifications, reviews, invoices, coupons, and support workflows.
- Provider financial records, earnings, and settlements.
- KYC document upload and protected document viewing.

> The availability of a feature in the database schema or API route structure does not necessarily mean every workflow is enabled in the deployed frontend. Refer to the current application implementation.

## User Roles

| Role | Main responsibilities |
|---|---|
| Customer | Discover services, manage addresses, place orders, subscribe, pay, and track deliveries. |
| Service Provider | Manage services, plans, availability, orders, deliveries, KYC, and business operations. |
| Admin | Manage platform operations, users, provider verification, and administrative workflows. |

## Technology Stack

### Frontend

| Technology | Usage |
|---|---|
| React 19 | Component-based user interface |
| Vite 8 | Development server and build tooling |
| JavaScript | Application logic |
| React Router 7 | Client-side routing |
| Axios | HTTP requests |
| Tailwind CSS 4 | Utility-first styling |
| i18next / react-i18next | Internationalization |
| Recharts | Charts and data visualization |
| React Icons | Icon library |

### Backend

| Technology | Usage |
|---|---|
| Node.js | JavaScript runtime |
| Express 5 | REST API server |
| Sequelize 6 | ORM and database access |
| MySQL2 | MySQL driver |
| JSON Web Token | Token-based authentication |
| bcrypt | Password hashing |
| Multer | File upload handling |
| Joi | Request validation |
| Helmet | HTTP security headers |
| CORS | Cross-origin request configuration |
| express-rate-limit | API rate limiting |
| node-cron | Scheduled jobs |
| Winston | Application logging |
| PDFKit | PDF generation |

### Database, Payments, and Hosting

| Technology / Platform | Usage |
|---|---|
| MySQL | Relational database |
| Aiven | Managed MySQL hosting |
| Razorpay | Backend payment gateway configuration |
| Azure Static Web Apps | Frontend hosting |
| Render | Backend hosting |

### Development Tools

- Visual Studio Code
- Git and GitHub
- Postman
- npm
- Antigravity (AI-assisted development)

---

## Architecture

ServiceHub uses a React frontend connected to a Node.js and Express REST API. The backend uses Sequelize to communicate with MySQL. External integrations include the configured payment gateway and persistent storage for private KYC uploads.

```text
                 CUSTOMER / PROVIDER / ADMIN
                              |
                              v
                  AZURE STATIC WEB APPS
                      React + Vite
                              |
                         HTTPS / REST
                              |
                              v
                    RENDER - NODE.JS API
                       Express 5
                              |
              +---------------+----------------+
              |               |                |
              v               v                v
         AIVEN MYSQL       RAZORPAY       KYC FILE STORAGE
          Sequelize       Payments       Configured upload
                                           directory / disk
```

### Request Flow

1. A user interacts with the React application.
2. The frontend sends HTTP requests to the backend API.
3. Express middleware handles security headers, CORS, rate limiting, parsing, authentication, and error handling.
4. Route modules pass requests to controllers and services.
5. Sequelize reads or updates MySQL records.
6. The API returns a JSON response to the frontend.

---

## Repository Structure

The repository is organized into frontend and backend applications, with the database schema maintained at the repository root.

```text
LocalLoop1/
├── .github/
│   └── workflows/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── jobs/
│   │   ├── midleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   ├── .env.example
│   └── package.json
├── tablesStr.sql
└── README.md
```

**Note:** The backend directory is named `midleware` in the current source code. Preserve this spelling when referring to or navigating the existing directory.

---

## Environment Configuration

Create local environment files from the committed example files. Never commit real credentials.

### Backend: `backend/.env`

The following keys are defined in `backend/.env.example`:

```env
NODE_ENV=development
PORT=5000

# Frontend origin allowed by CORS
CLIENT_URL=http://localhost:5173

# Public backend URL
APP_URL=http://localhost:5000

# Private KYC upload directory
KYC_UPLOAD_DIR=

# Application timezone
TZ=Asia/Kolkata

# Aiven / MySQL connection
DB_HOST=[YOUR_AIVEN_MYSQL_HOST]
DB_PORT=[YOUR_AIVEN_MYSQL_PORT]
DB_NAME=localLoop
DB_USER=[YOUR_DATABASE_USERNAME]
DB_PASSWORD=[YOUR_DATABASE_PASSWORD]
DB_DIALECT=mysql
DB_SSL=false
DB_SSL_CA=

# Authentication
JWT_SECRET=[GENERATE_A_STRONG_SECRET]
JWT_EXPIRES_IN=1d

# Logging
LOG_LEVEL=info

# Razorpay
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=
```

The application also supports optional database connection-pool settings:

```env
DB_POOL_MAX=10
DB_POOL_MIN=0
DB_POOL_ACQUIRE=30000
DB_POOL_IDLE=10000
```

Use the actual Aiven connection values from the database service dashboard. Enable and configure SSL according to the database provider's connection instructions.

### Frontend: `frontend/.env`

The current frontend example defines:

```env
# Local development:
VITE_API_BASE_URL=http://localhost:5000/api

# Production:
# VITE_API_BASE_URL=https://localloop1-vhcl.onrender.com/api

VITE_PAYMENT_PROVIDER=mock
```

The checked-in frontend example currently selects the `mock` payment provider. Do not assume that the deployed frontend is using live Razorpay checkout unless its deployment environment and implementation are configured accordingly.

### Environment Variable Notes

- `PORT` defaults to `5000`.
- `CLIENT_URL` defaults to `http://localhost:5173`.
- `APP_URL` can use `RENDER_EXTERNAL_URL` as a production fallback.
- `KYC_UPLOAD_DIR` can point to a persistent storage directory for uploaded KYC documents.
- `DB_SSL` controls the database SSL setting.
- `JWT_SECRET`, database credentials, and Razorpay secrets must remain private.
- Frontend variables prefixed with `VITE_` are exposed to the browser bundle. Never put private secrets in frontend environment variables.

---

## Local Installation

### Prerequisites

- Node.js and npm
- Git
- Access to a MySQL database (the configured Aiven database can be used)
- Postman for API testing

### 1. Clone the repository

```bash
git clone https://github.com/adityahogade/LocalLoop1.git
cd LocalLoop1
```

### 2. Configure and start the backend

```bash
cd backend
npm install
```

Create `backend/.env` using the variables in `.env.example`. Add your database credentials and a strong JWT secret.

Start the development server:

```bash
npm run dev
```

Or start it using the production start script:

```bash
npm start
```

The backend runs locally at:

```text
http://localhost:5000
```

Health endpoint:

```text
http://localhost:5000/api/v1/health
```

### 3. Configure and start the frontend

Open a second terminal from the repository root:

```bash
cd frontend
npm install
```

Create `frontend/.env` and configure the local API base URL:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_PAYMENT_PROVIDER=mock
```

Start the Vite development server:

```bash
npm run dev
```

The frontend runs locally at:

```text
http://localhost:5173
```

### 4. Build the frontend

From the `frontend` directory:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Deployment

The project deployment uses the following services:

| Component | Hosting platform | Address |
|---|---|---|
| Frontend | Azure Static Web Apps | [Open ServiceHub](https://ambitious-beach-0d88a1600.5.azurestaticapps.net/) |
| Backend | Render | [https://localloop1-vhcl.onrender.com](https://localloop1-vhcl.onrender.com) |
| Database | Aiven | Managed MySQL instance |

### Production API

Frontend API base URL:

```text
https://localloop1-vhcl.onrender.com/api
```

Backend health endpoint:

[https://localloop1-vhcl.onrender.com/api/v1/health](https://localloop1-vhcl.onrender.com/api/v1/health)

Production deployment settings are managed through the respective Azure, Render, and Aiven dashboards. Keep secrets in hosting environment settings rather than in source control.

---

## API Overview

The Express application mounts route modules under the following API prefixes. These are the **verified mount prefixes** from `backend/src/app.js`; individual HTTP methods and endpoint paths are defined inside the corresponding route files.

Base URL:

```text
Local:      http://localhost:5000
Production: https://localloop1-vhcl.onrender.com
```

| Module | Base path | Route module |
|---|---|---|
| Health | `/api/v1/health` | `health.routes.js` |
| Authentication | `/api/auth` | `auth.routes.js` |
| Users | `/api/users` | `user.routes.js` |
| Providers | `/api/providers` | `provider.routes.js` |
| Provider availability | `/api/providers` | `availability.routes.js` |
| Provider KYC submission | `/api/providers/kyc` | `kyc.routes.js` |
| Admin platform | `/api/admin` | `adminPlatform.routes.js` |
| Admin KYC | `/api/admin/kyc` | `adminKyc.routes.js` |
| Provider services | `/api/v1/provider/services` | `service.routes.js` |
| Service plans | `/api/v1/provider/services` | `servicePlan.routes.js` |
| Service areas | `/api/v1/provider/service-areas` | `serviceArea.routes.js` |
| Orders | `/api/orders` | `order.routes.js` |
| Payments | `/api/payments` | `payment.routes.js` |
| Provider deliveries | `/api/providers/deliveries` | `delivery.routes.js` |
| Subscriptions | `/api/subscriptions` | `subscription.routes.js` |
| Subscription scheduler | `/api/v1/subscriptions` | `scheduler.routes.js` |
| Customers | `/api/customers` | `customer.routes.js` |
| Wallet | `/api/customers/wallet` | `wallet.routes.js` |
| Addresses | `/api/addresses` | `address.routes.js` |
| Reviews | `/api/reviews` | `review.routes.js` |
| Notifications | `/api/notifications` | `notification.routes.js` |
| Invoices | `/api/invoices` | `invoice.routes.js` |
| Coupons | `/api/coupons` | `coupon.routes.js` |
| Support | `/api/support` | `support.routes.js` |
| Catalog | `/api/catalog` | `catalog.routes.js` |
| Provider expenses | `/api/providers/expenses` | `expense.routes.js` |
| Provider bank account | `/api/providers/bank-account` | `bankAccount.routes.js` |
| Provider accounting | `/api/providers/accounting` | `accounting.routes.js` |
| Provider settlements | `/api/providers/settlements` | `providerSettlement.routes.js` |

### KYC Document Access

The application also registers authenticated KYC document access routes:

```text
GET /api/kyc/documents/:filename/view-token
GET /api/kyc/documents/:filename
GET /private-uploads/kyc/:filename
```

These routes use authentication middleware.

### API Testing

Use Postman with the local or production base URL. Authenticate with the appropriate account and provide the required authorization token for protected routes.

The route prefixes above are taken from the Express application registration. For exact request paths, HTTP methods, request bodies, and response examples, refer to the matching files under `backend/src/routes/` and the team's Postman collection.

---

## Database

ServiceHub uses MySQL with Sequelize. The repository includes the SQL schema at [`tablesStr.sql`](./tablesStr.sql).

The schema covers the following data areas:

- **Authentication and users:** `roles`, `users`
- **Customer data:** `customers`, `addresses`, `wallets`, `wallet_transactions`
- **Provider data:** `providers`, `provider_bank_accounts`, `provider_availability`, `provider_expenses`
- **KYC:** `kyc_documents`
- **Catalog:** `categories`, `services`, `service_plans`, `service_areas`
- **Subscriptions:** `customer_subscriptions`, `subscription_deliveries`, `skipped_deliveries`, `subscription_payments`
- **Orders and payments:** `orders`, `order_items`, `payments`, `refunds`
- **Provider financials:** `provider_settlements`, `provider_earnings`
- **Billing:** `coupons`, `coupon_usage`, `invoices`
- **Communication:** `reviews`, `notifications`, `support_tickets`, `support_messages`
- **Security and configuration:** `audit_logs`, `commission_rules`, `platform_settings`

The SQL file is the source of truth for table definitions, columns, constraints, indexes, and relationships. Review it before applying schema changes to a database.

---

## Security

Security mechanisms configured in the backend include:

- Helmet security headers.
- CORS restricted to the configured frontend origin.
- API rate limiting.
- JWT-based authentication middleware.
- Password hashing with bcrypt.
- Request validation using Joi.
- Protected KYC document routes.
- Environment-based storage of credentials.

Operational recommendations:

- Never commit `.env` files or production secrets.
- Use a strong, unique JWT secret.
- Configure database SSL as required by Aiven.
- Use persistent storage for KYC files in production.
- Restrict access to administrative and provider-only endpoints.
- Keep dependencies updated and review security advisories.

---

## Development Notes

The following issues were investigated during development:

### Subscription first-delivery status

A bug was investigated in which the first delivery generated after a customer subscribed could be shown as already delivered. The subscription and delivery generation logic was reviewed, including `getSubscriptions` and `ensureDeliveriesForSubscription` in the subscription service.

### Delivery status update performance

The provider-side **Out for Delivery** operation was reported to take approximately 5–10 seconds in the discussed deployment environment. Investigation considered frontend request handling, backend processing, Render hosting, and Aiven database communication.

### KYC document viewing

KYC document access and viewing were debugged across the KYC controller, authentication middleware, upload middleware, admin KYC routes, and Express application registration.

### Change-scope discipline

Bug-fix work emphasized keeping changes limited to the affected workflow and avoiding unrelated frontend, backend, or database modules.

---

## Postman Testing

Postman is used to test the backend APIs independently of the frontend.

Suggested collection organization:

```text
ServiceHub API
├── Health
├── Authentication
├── Users
├── Customer
├── Provider
│   ├── Profile
│   ├── Services
│   ├── Availability
│   ├── Bookings / Orders
│   ├── Subscriptions / Deliveries
│   ├── KYC
│   ├── Bank Account
│   ├── Expenses
│   └── Accounting / Settlements
├── Admin
│   ├── Platform
│   └── KYC
├── Catalog
├── Orders
├── Payments
├── Subscriptions
├── Wallet
├── Addresses
├── Reviews
├── Notifications
├── Invoices
├── Coupons
└── Support
```

Testing workflow:

1. Start the backend or use the production API.
2. Set the Postman base URL.
3. Authenticate using the appropriate user role.
4. Add the access token to protected requests as required by the API.
5. Send requests and inspect status codes and JSON responses.
6. Verify expected database changes for create/update operations.
7. Test invalid input and unauthorized access.

A public Postman collection URL is not listed because one has not been confirmed for this repository.

---

## Contributors

Developed collaboratively by Team ServiceHub.

| No. | Contributor | Student ID |
|---|---|---|
| 1 | Mr. Jayraj Jagdish Deshmukh | 23UAD014 |
| 2 | Mr. Shravan Kishor Shinde | 23UAD065 |
| 3 | Mr. Aditya Vinayak Hogade | 24UAD302 |
| 4 | Mr. Sarvesh Rajendra Kharoshe | 24UAD303 |

The team collaborated across frontend development, backend APIs, database integration, API testing, authentication, payment workflows, subscription and delivery management, KYC verification, debugging, and deployment.

---

## License

No repository-level `LICENSE` file is currently identified. Unless a license is added to the repository, all rights remain with the copyright holder and reuse, redistribution, and modification are not granted by an open-source license.

---

## Project Links

- **GitHub Repository:** [adityahogade/LocalLoop1](https://github.com/adityahogade/LocalLoop1)
- **Live Frontend:** [ServiceHub – Azure Static Web Apps](https://ambitious-beach-0d88a1600.5.azurestaticapps.net/)
- **Backend API:** [ServiceHub – Render](https://localloop1-vhcl.onrender.com)
- **Backend Health Check:** [API Health](https://localloop1-vhcl.onrender.com/api/v1/health)
- **Database Schema:** [tablesStr.sql](https://github.com/adityahogade/LocalLoop1/blob/main/tablesStr.sql)

<p align="center">
  <strong>ServiceHub — Connecting Customers with Local Service Providers.</strong>
  <br />
  Built by Team ServiceHub.
</p>
