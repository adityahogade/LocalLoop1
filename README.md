# ServiceHub -- Local Service Booking & Subscription Platform

```{=html}
<p align="center">
```
`<b>`{=html}One Platform. Multiple Services. Simplified
Living.`</b>`{=html}
```{=html}
</p>
```
```{=html}
<p align="center">
```
A web-based service marketplace connecting customers with local service
providers for service discovery, bookings, recurring subscriptions,
online payments, and delivery tracking.
```{=html}
</p>
```

------------------------------------------------------------------------

## 🚀 Overview

**ServiceHub** is a centralized digital platform designed to simplify
finding, booking, and managing local services.

The platform connects three primary stakeholders:

-   **Customers:** Discover services, book providers, subscribe to
    recurring services, make payments, and track service progress.
-   **Service Providers:** Manage profiles and services, handle
    bookings, update service and delivery statuses, and submit KYC
    documents.
-   **Administrators:** Manage platform users and operations, review
    provider KYC submissions, and approve or reject verification
    requests.

### Problem Statement

Finding reliable local service providers and managing recurring services
can involve fragmented discovery, manual booking and communication,
limited status visibility, and difficult verification.

### Solution

ServiceHub provides a unified platform for service discovery, booking,
subscription management, payment processing, delivery-status tracking,
and provider verification.

------------------------------------------------------------------------

## ✨ Key Features

### Customer Module

-   Customer registration and login.
-   Browse available services and provider information.
-   Book services and manage bookings.
-   Subscribe to recurring services.
-   View subscription details and delivery progress.
-   Online payment integration.
-   Profile and account management.

### Service Provider Module

-   Provider registration, login, and profile management.
-   Create and manage service listings.
-   View and manage customer bookings.
-   Update booking and service statuses.
-   Manage subscription-related deliveries.
-   Update delivery statuses, including **Out for Delivery**.
-   Submit KYC documents for verification.

### Admin Module

-   Administrator authentication.
-   Manage customers and service providers.
-   Monitor platform activities.
-   View provider KYC submissions.
-   Review KYC documents and approve or reject verification requests.

### Booking and Subscription Management

-   Service discovery and booking workflows.
-   Booking request and status management.
-   Recurring service subscriptions.
-   Subscription delivery generation and tracking.
-   Individual delivery-status updates.

### Payments

-   Razorpay payment gateway integration.
-   Backend payment operations.
-   Payment-related workflows for supported booking/subscription flows.

> Exact payment methods, webhook events, and transaction lifecycle
> should be confirmed against the current implementation.

### KYC Verification

-   Provider document submission and upload.
-   Admin-side KYC review.
-   Approval and rejection workflow.
-   Protected access to verification documents.

------------------------------------------------------------------------

## 👥 User Roles

  -----------------------------------------------------------------------
  Role                                Responsibilities
  ----------------------------------- -----------------------------------
  Customer                            Browse services, book providers,
                                      subscribe, pay, and track
                                      deliveries.

  Service Provider                    Manage services, bookings,
                                      subscriptions, and delivery
                                      statuses.

  Admin                               Manage platform operations, users,
                                      and provider KYC verification.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 🛠️ Technology Stack

  -----------------------------------------------------------------------
  Layer                   Technologies            Purpose
  ----------------------- ----------------------- -----------------------
  Frontend                React.js, JavaScript,   User interface and
                          HTML5, CSS3             dashboards

  Backend                 Node.js, Express.js,    REST API and business
                          JavaScript              logic

  Database                MySQL, Aiven            Relational data storage
                                                  and managed hosting

  Payments                Razorpay                Online payment gateway

  API Testing             Postman                 API request and
                                                  response testing

  Version Control         Git, GitHub             Source control and
                                                  collaboration

  Development             Visual Studio Code,     Development, package
                          npm, Antigravity        management, and
                                                  AI-assisted debugging

  Deployment              Azure Static Web Apps,  Frontend, backend, and
                          Render, Aiven           database hosting
  -----------------------------------------------------------------------

> Confirm frontend libraries, routing, state-management packages, and
> other dependencies from the current `package.json` files.

------------------------------------------------------------------------

## 🏗️ System Architecture

ServiceHub follows a frontend--backend--database architecture.

``` text
                   CUSTOMER / PROVIDER / ADMIN
                               |
                               v
                     REACT FRONTEND
                  Customer / Provider / Admin
                               |
                         HTTPS / REST API
                               |
                               v
                     NODE.JS + EXPRESS
                Routes / Middleware / Controllers
                     Business Logic / Services
                               |
                  +------------+-------------+
                  |                          |
                  v                          v
              MYSQL DATABASE             RAZORPAY
                (Aiven)               Payment Gateway
                  |
                  v
            KYC DOCUMENT STORAGE
          (Actual storage provider: verify)
```

### Deployment Architecture

``` text
Users
  |
  v
Azure Static Web Apps
(React frontend)
  |
  | HTTPS / REST API
  v
Render
(Node.js / Express backend)
  |
  v
Aiven
(MySQL database)

Backend payment integration ---> Razorpay
KYC upload and viewing ---------> Configured document storage
```

------------------------------------------------------------------------

## 📁 Project Folder Structure

The following is a representative structure based on files and folders
discussed during development. Confirm it against the current repository
before treating it as exhaustive.

``` text
ServiceHub/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── routes/
│   │   └── App.js / main.jsx
│   ├── package.json
│   └── .env.example
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── env.js
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   └── kyc.controller.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── kycUpload.js
│   │   ├── routes/
│   │   │   └── adminKyc.routes.js
│   │   ├── services/
│   │   │   ├── subscription.service.js
│   │   │   └── provider.service.js
│   │   └── app.js
│   ├── package.json
│   ├── .env.example
│   └── .env
│
├── README.md
└── .gitignore
```

> The project discussions referenced `backend/src/midleware/` in one Git
> status output, while later file references used
> `backend/src/middleware/`. Use the actual spelling and casing present
> in the repository.

------------------------------------------------------------------------

## ⚙️ Environment Variables

Create local environment files using the repository's `.env.example`
files as the source of truth. The names below are illustrative
placeholders; verify exact names in `backend/src/config/env.js` and the
frontend configuration.

### Backend `.env` template

``` env
# Server
PORT=[INSERT_BACKEND_PORT]
NODE_ENV=development

# MySQL / Aiven
DB_HOST=[INSERT_AIVEN_HOST]
DB_PORT=[INSERT_DATABASE_PORT]
DB_USER=[INSERT_DATABASE_USERNAME]
DB_PASSWORD=[INSERT_DATABASE_PASSWORD]
DB_NAME=[INSERT_DATABASE_NAME]

# Authentication
JWT_SECRET=[INSERT_JWT_SECRET]

# Frontend / CORS
FRONTEND_URL=[INSERT_FRONTEND_URL]

# Razorpay
RAZORPAY_KEY_ID=[INSERT_RAZORPAY_KEY_ID]
RAZORPAY_KEY_SECRET=[INSERT_RAZORPAY_KEY_SECRET]

# File / KYC storage
[INSERT_FILE_STORAGE_VARIABLES_USED_BY_PROJECT]
```

### Frontend `.env` template

``` env
VITE_API_BASE_URL=[INSERT_BACKEND_API_URL]
VITE_RAZORPAY_KEY_ID=[INSERT_RAZORPAY_PUBLIC_KEY]
```

**Security notes** - Never commit real `.env` files, passwords, JWT
secrets, or Razorpay secret keys. - Keep `.env` in `.gitignore`. - Use
the exact variable names expected by the application; the examples above
are not a verified copy of the project's environment schema. - Configure
production values in the relevant hosting dashboards.

------------------------------------------------------------------------

## 💻 Installation and Local Setup

### Prerequisites

-   Node.js and npm
-   Git
-   MySQL database access (local MySQL or configured Aiven instance)
-   Postman (for API testing)

### 1. Clone the repository

``` bash
git clone [INSERT_REPO_URL]
cd [INSERT_REPOSITORY_DIRECTORY]
```

### 2. Install and configure the backend

``` bash
cd backend
npm install
```

Create `backend/.env` using the required variables from `.env.example`
and configure the database connection.

Start the backend using the script defined in `backend/package.json`:

``` bash
npm start
```

For projects with a development script:

``` bash
npm run dev
```

### 3. Install and configure the frontend

Open another terminal:

``` bash
cd frontend
npm install
```

Create the frontend environment file and set the backend API URL.

Start the frontend using the script defined in `frontend/package.json`:

``` bash
npm run dev
```

### 4. Open the application

``` text
Frontend: [INSERT_FRONTEND_LOCAL_URL]
Backend:  [INSERT_BACKEND_LOCAL_URL]
```

> Ports, scripts, build commands, and output directories were not
> established in the available project discussion. Check the package
> files and deployment settings rather than assuming defaults.

------------------------------------------------------------------------

## 🔌 API Documentation

The backend exposes REST APIs consumed by the frontend. The project
discussions covered authentication, customer, provider, admin, booking,
subscription, delivery, payment, and KYC workflows.

**Important:** The exact Postman collection export, route declarations,
and full response payloads are not present in the currently available
project context. Therefore, endpoint paths below are explicit
placeholders rather than guessed routes. Replace them with the exact
method and path from the current Express route files or exported Postman
collection before publishing.

### API Module Summary

  -----------------------------------------------------------------------
  Module                              Main operations
  ----------------------------------- -----------------------------------
  Authentication                      Registration, login, identity and
                                      profile access

  Customer                            Customer profile, service
                                      discovery, bookings

  Provider                            Provider profile, service
                                      management, bookings

  Admin                               User/provider administration and
                                      KYC review

  Services                            Service listing and management

  Bookings                            Create, retrieve, update, and
                                      cancel bookings

  Subscriptions                       Create and retrieve subscriptions;
                                      manage subscription lifecycle

  Deliveries                          Retrieve subscription deliveries
                                      and update delivery status

  Payments                            Create payment order, verify
                                      payment, retrieve payment status

  KYC                                 Submit documents, retrieve KYC
                                      requests, review documents,
                                      approve/reject
  -----------------------------------------------------------------------

### Authentication APIs

  --------------------------------------------------------------------------------------------------------------------------------------------
  Operation               Method                  Endpoint
  ----------------------- ----------------------- --------------------------------------------------------------------------------------------
  Register                POST                    `[INSERT_AUTH_REGISTER_ROUTE]`

  Login                   POST                    `[INSERT_AUTH_LOGIN_ROUTE]`

  Get profile             GET                     `[INSERT_PROFILE_ROUTE] | | Update profile | PUT/PATCH |`\[INSERT_PROFILE_UPDATE_ROUTE\]\`
  --------------------------------------------------------------------------------------------------------------------------------------------

### Customer APIs

  ------------------------------------------------------------------------------------
  Operation               Method                  Endpoint
  ----------------------- ----------------------- ------------------------------------
  Get customer details    GET                     `[INSERT_CUSTOMER_DETAILS_ROUTE]`

  Update customer profile PUT/PATCH               `[INSERT_CUSTOMER_UPDATE_ROUTE]`

  Browse services         GET                     `[INSERT_SERVICE_LIST_ROUTE]`

  Create booking          POST                    `[INSERT_BOOKING_CREATE_ROUTE]`

  View customer bookings  GET                     `[INSERT_CUSTOMER_BOOKINGS_ROUTE]`
  ------------------------------------------------------------------------------------

### Service Provider APIs

  ------------------------------------------------------------------------------------
  Operation               Method                  Endpoint
  ----------------------- ----------------------- ------------------------------------
  Get provider profile    GET                     `[INSERT_PROVIDER_PROFILE_ROUTE]`

  Update provider profile PUT/PATCH               `[INSERT_PROVIDER_UPDATE_ROUTE]`

  Create/manage service   POST/PUT/PATCH          `[INSERT_PROVIDER_SERVICE_ROUTE]`

  View provider bookings  GET                     `[INSERT_PROVIDER_BOOKINGS_ROUTE]`

  Update booking status   PUT/PATCH               `[INSERT_BOOKING_STATUS_ROUTE]`
  ------------------------------------------------------------------------------------

### Admin APIs

  -------------------------------------------------------------------------------------
  Operation               Method                  Endpoint
  ----------------------- ----------------------- -------------------------------------
  Admin login             POST                    `[INSERT_ADMIN_LOGIN_ROUTE]`

  View users              GET                     `[INSERT_ADMIN_USERS_ROUTE]`

  Manage providers        GET/PUT/PATCH           `[INSERT_ADMIN_PROVIDERS_ROUTE]`

  Manage services         GET/POST/PUT/PATCH      `[INSERT_ADMIN_SERVICES_ROUTE]`

  View KYC requests       GET                     `[INSERT_ADMIN_KYC_LIST_ROUTE]`

  Review KYC              PUT/PATCH               `[INSERT_ADMIN_KYC_REVIEW_ROUTE]`

  View KYC document       GET                     `[INSERT_ADMIN_KYC_DOCUMENT_ROUTE]`
  -------------------------------------------------------------------------------------

Known KYC-related backend files discussed:

``` text
backend/src/controllers/kyc.controller.js
backend/src/routes/adminKyc.routes.js
backend/src/middleware/auth.js
backend/src/middleware/kycUpload.js
```

### Booking APIs

  Operation             Method      Endpoint
  --------------------- ----------- ----------------------------------
  Create booking        POST        `[INSERT_BOOKING_CREATE_ROUTE]`
  Get booking details   GET         `[INSERT_BOOKING_DETAILS_ROUTE]`
  List bookings         GET         `[INSERT_BOOKING_LIST_ROUTE]`
  Update booking        PUT/PATCH   `[INSERT_BOOKING_UPDATE_ROUTE]`
  Cancel booking        PUT/PATCH   `[INSERT_BOOKING_CANCEL_ROUTE]`

### Subscription APIs

  ---------------------------------------------------------------------------------------
  Operation               Method                  Endpoint
  ----------------------- ----------------------- ---------------------------------------
  Create subscription     POST                    `[INSERT_SUBSCRIPTION_CREATE_ROUTE]`

  Get subscriptions       GET                     `[INSERT_SUBSCRIPTION_LIST_ROUTE]`

  Get subscription        GET                     `[INSERT_SUBSCRIPTION_DETAILS_ROUTE]`
  details                                         

  Update/manage           PUT/PATCH               `[INSERT_SUBSCRIPTION_UPDATE_ROUTE]`
  subscription                                    
  ---------------------------------------------------------------------------------------

Known implementation file:

``` text
backend/src/services/subscription.service.js
```

The project discussions specifically covered subscription retrieval and
delivery generation, including `getSubscriptions` and
`ensureDeliveriesForSubscription`.

### Delivery APIs

  ------------------------------------------------------------------------------------
  Operation               Method                  Endpoint
  ----------------------- ----------------------- ------------------------------------
  Get subscription        GET                     `[INSERT_DELIVERY_LIST_ROUTE]`
  deliveries                                      

  Update delivery status  PUT/PATCH               `[INSERT_DELIVERY_STATUS_ROUTE]`

  Track delivery          GET                     `[INSERT_DELIVERY_TRACKING_ROUTE]`
  ------------------------------------------------------------------------------------

Known development topics: - Generating deliveries for subscriptions. -
Ensuring the first delivery is not incorrectly marked as delivered. -
Provider-side delivery-status updates. - The **Out for Delivery**
workflow and its response-time investigation.

### Payment APIs

  Operation              Method   Endpoint
  ---------------------- -------- ----------------------------------
  Create payment order   POST     `[INSERT_PAYMENT_ORDER_ROUTE]`
  Verify payment         POST     `[INSERT_PAYMENT_VERIFY_ROUTE]`
  Get payment status     GET      `[INSERT_PAYMENT_STATUS_ROUTE]`
  Payment webhook        POST     `[INSERT_PAYMENT_WEBHOOK_ROUTE]`

Razorpay is the payment gateway discussed for the project. Include only
endpoints and webhook flows that exist in the current backend.

------------------------------------------------------------------------

## 📮 Postman Testing

Postman is used to test backend endpoints independently of the frontend.
The project discussions referenced role-based collections and API
testing for customer, provider, admin, subscription, delivery, payment,
and KYC workflows.

### Suggested Collection Organization

``` text
ServiceHub API Testing
├── Authentication
│   ├── Register
│   └── Login
├── Customer
│   ├── Customer Profile
│   ├── Browse Services
│   ├── Create Booking
│   └── View Bookings
├── Provider
│   ├── Provider Profile
│   ├── Manage Services
│   ├── View Bookings
│   ├── Update Booking Status
│   └── Update Delivery Status
├── Admin
│   ├── Admin Login
│   ├── Manage Users
│   ├── Manage Providers
│   └── Manage KYC
├── Subscription
│   ├── Create Subscription
│   ├── Get Subscriptions
│   └── Subscription Deliveries
├── Payment
│   ├── Create Payment Order
│   ├── Verify Payment
│   └── Payment Status
└── KYC
    ├── Submit KYC
    ├── View KYC Requests
    └── Approve / Reject KYC
```

### Suggested Testing Workflow

1.  Start the backend server.
2.  Import the project's actual Postman collection, if available.
3.  Configure the base URL and required environment variables.
4.  Authenticate with the appropriate role.
5.  Set authorization tokens where required.
6.  Execute requests and validate status codes and JSON responses.
7.  Verify database changes for relevant workflows.
8.  Test authorization, validation, and error responses.

> The folder layout above is a suggested organization based on the
> modules discussed. It is not a verified export of the original Postman
> collection or its saved response examples.

------------------------------------------------------------------------

## 🗄️ Database

ServiceHub uses **MySQL**, with **Aiven** discussed as the managed
database hosting provider.

The application's logical data areas include:

  Data area       Purpose
  --------------- -------------------------------------------------------
  Users           Customer and account information
  Providers       Service provider information
  Services        Service listings
  Bookings        Customer booking records
  Subscriptions   Recurring service subscriptions
  Deliveries      Individual subscription delivery records and statuses
  Payments        Payment-related records
  KYC             Provider verification information

These are logical entities inferred from the discussed modules, not
confirmed physical table names. Confirm actual table names, columns,
indexes, and relationships from the current database schema.

------------------------------------------------------------------------

## 🔐 Security

Security-related implementation and design areas include:

-   Environment-based configuration for secrets.
-   Authentication middleware for protected routes.
-   Role-based authorization for customer, provider, and admin
    operations.
-   Restricted access to administrative functions.
-   Protected KYC document access.
-   Request validation and controlled file uploads.
-   HTTPS for production communication.
-   Secure handling of Razorpay credentials.

Review the actual implementation and deployment configuration before
making security or compliance claims.

------------------------------------------------------------------------

## 🧰 Development, Debugging, and Fixes

The following development issues were specifically discussed during the
project:

### Subscription First-Delivery Status

A bug was investigated where the first delivery generated after
subscription activation could appear as already delivered. Work focused
on subscription creation, delivery generation, and initial delivery
status.

Related file:

``` text
backend/src/services/subscription.service.js
```

### Delivery Status Update Performance

The **Out for Delivery** action was reported to take approximately 5--10
seconds in the discussed environment. Investigation considered: -
Frontend API request handling. - Backend processing. - Render free-tier
performance. - Aiven MySQL communication. - API response time.

### KYC Document Viewing

KYC document access and viewing functionality was investigated. Related
files discussed:

``` text
backend/src/controllers/kyc.controller.js
backend/src/middleware/auth.js
backend/src/middleware/kycUpload.js
backend/src/routes/adminKyc.routes.js
backend/src/app.js
```

### Frontend and Backend Integration

Development discussions emphasized reusing the existing backend APIs,
avoiding unrelated module changes, and limiting bug fixes to the
affected functionality.

------------------------------------------------------------------------

## 🚀 Deployment

The deployment platforms discussed for ServiceHub are:

  Component   Platform                Purpose
  ----------- ----------------------- -------------------------------
  Frontend    Azure Static Web Apps   React application hosting
  Backend     Render                  Node.js / Express API hosting
  Database    Aiven                   Managed MySQL database

Deployment details to complete from the live configuration:

``` text
Frontend URL: [INSERT_FRONTEND_URL]
Backend URL:  [INSERT_RENDER_BACKEND_URL]
Database:     Aiven MySQL
Repository:   [INSERT_REPO_URL]
```

Before deployment, configure environment variables, database
connectivity, CORS, frontend API URL, payment credentials, and
document-storage settings. Test critical customer, provider, admin,
booking, subscription, delivery, payment, and KYC workflows after
deployment.

------------------------------------------------------------------------

## 👨‍💻 Contributors

ServiceHub was developed collaboratively by the following team members:

  Sr. No.   Team Member                     Student ID
  --------- ------------------------------- ------------
  1         Mr. Jayraj Jagdish Deshmukh     23UAD014
  2         Mr. Shravan Kishor Shinde       23UAD065
  3         Mr. Aditya Vinayak Hogade       24UAD302
  4         Mr. Sarvesh Rajendra Kharoshe   24UAD303

The project involved collaborative work across frontend development,
backend APIs, database integration, Postman testing, authentication,
payment integration, subscription and delivery workflows, KYC
verification, debugging, and deployment. Add individual module ownership
only after confirming the team's final contribution records.

------------------------------------------------------------------------

## 🔮 Future Enhancements

Potential future improvements include: - Real-time booking and delivery
notifications. - Live delivery tracking. - Advanced service search and
filters. - Customer ratings and reviews. - Provider performance
analytics. - Enhanced admin dashboard and reporting. - Improved
recurring subscription automation. - Expanded payment and transaction
reporting. - Mobile application support.

------------------------------------------------------------------------

## 🎯 Project Objectives

1.  Digitize local service discovery and booking.
2.  Connect customers with service providers through one platform.
3.  Simplify recurring service subscriptions.
4.  Provide visibility into booking and delivery progress.
5.  Support online payments.
6.  Improve provider verification through KYC.
7.  Centralize platform administration.
8.  Maintain a modular and maintainable application architecture.

------------------------------------------------------------------------

## 📜 License

License: \[INSERT_LICENSE_TYPE\]

If no license has been selected, specify the intended license before
publishing or leave this section marked as pending.

------------------------------------------------------------------------

## 📞 Project Links

-   **GitHub Repository:** \[INSERT_REPO_URL\]
-   **Live Frontend:** [ServiceHub](https://ambitious-beach-0d88a1600.5.azurestaticapps.net/)
-   **Backend API:** \[INSERT_BACKEND_URL\]
-   **Postman Collection:** \[INSERT_POSTMAN_COLLECTION_LINK\]

------------------------------------------------------------------------

```{=html}
<p align="center">
```
`<b>`{=html}ServiceHub -- Connecting Customers with Trusted Local
Services.`</b>`{=html} `<br />`{=html} Developed with dedication by Team
ServiceHub.
```{=html}
</p>
```
