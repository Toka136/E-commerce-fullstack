# Full-Stack Bookstore E-Commerce Platform

A full-stack online bookstore application built with a **Node.js / Express 5 / TypeScript** REST API, **PostgreSQL** with **Prisma ORM v7**, **Upstash Redis** caching, **Fawaterak** online payment integration, and a **Next.js 16 (App Router) / React 19** storefront and admin dashboard.

---

## Overview

This platform provides an end-to-end e-commerce workflow for browsing, searching, reviewing, and purchasing books, alongside an administrative back office for managing inventory, categories, coupons, orders, and revenue analytics.

### Key Objectives

- Provide a modular, layered backend API (`routes → controller → service → repository`) with strict input validation (`zod`) and transactional database operations (`Prisma`).
- Support secure, cookie-based JWT authentication with automatic access token refresh on both client and server (via Next.js middleware and Axios interceptors).
- Handle reliable checkout and order creation using **idempotency keys**, atomic stock decrements, coupon usage tracking, and online payments via **Fawaterak** webhooks.
- Optimize read-heavy catalog queries with **Upstash Redis** caching and targeted cache invalidation on writes.
- Deliver a responsive customer storefront and role-restricted admin dashboard using **Next.js App Router**, **TanStack Query**, **Zustand**, **Tailwind CSS v4**, and **Material UI**.

---

## Features

### Storefront & Customer Features

- **Catalog Browsing**: Paginated book listing with filtering, sorting, and category browsing (`GET /api/books/getBooks`, `GET /api/category/getCategories`).
- **Book Details & Reviews**: View book metadata, ratings (`BookRate`), and customer reviews (`BookReview`). Authenticated users can add, edit, and delete their own reviews.
- **Wishlist**: Save books to a personal wishlist, remove items, or move items directly to the cart.
- **Shopping Cart**: Add, update, and remove cart items with real-time subtotal calculation and coupon application/removal.
- **Checkout & Orders**: Idempotent order placement inside a Prisma database transaction, supporting **Cash on Delivery (`COD`)** and **Online Payment (`ONLINE`)**. Includes shipping address selection and fixed shipping cost calculation (`50`).
- **Online Payments (Fawaterak)**: Fetches available payment methods, initiates payment charges, displays QR codes/reference numbers/payment URLs, prevents duplicate active pending payments per order, and processes paid/failed webhooks with signature verification.
- **User Profile & Addresses**: View and update profile information (including avatar upload via Cloudinary) and manage multiple shipping addresses with default address selection.

### Authentication & Account Security

- **Registration & Login**: Password hashing with `bcrypt`, optional profile image upload on registration, and role assignment (`USER` / `ADMIN`).
- **Email Verification**: Hashed verification token sent via Nodemailer (Gmail SMTP) and verified via `POST /api/auth/verify`.
- **Password Reset**: Request reset link and update password via `/api/password/resetLink` and `/api/password/resetPassword`.
- **Session Management**: `httpOnly`, `secure`, `sameSite: "none"` JWT cookies (`accessToken` with 15 min cookie TTL; `refreshToken` with 7 day cookie TTL) with silent refresh handled in Next.js `middleware.ts` and Axios interceptors.

### Admin Dashboard

- **Analytics Cards**: Gross revenue, pending revenue, monthly revenue growth, total catalog inventory, monthly inventory growth, and out-of-stock book count (`GET /api/adminDashboard/Cards`).
- **Books Management**: Add, update, and delete books with cover image upload/cleanup on Cloudinary and automatic Redis cache invalidation.
- **Categories Management**: Create, update, and delete book categories with slug generation.
- **Coupons Management**: Create, edit, delete, activate, and deactivate `FIXED` or `PERCENTAGE` discount coupons with date windows, minimum/maximum amounts, global usage limits, and per-user usage limits.
- **Orders Management**: View all orders with status filtering and pagination, update order status (`PENDING`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED`), and cancel orders with transactional stock restoration and coupon usage rollback.

### Partially Implemented / Legacy Areas

- **Dedicated Reviews List Endpoint**: `GET /api/review/getReviews` is commented out in `BackEnd/src/modules/Reviews/review.routes.ts`; book reviews are currently returned through `GET /api/books/getBook/:id`.
- **Book Route Validation Middleware**: `validationSchema` and `addBookSchema` are imported in `BackEnd/src/modules/Books/book.routes.ts` but are not yet attached to the add/update routes.
- **Legacy Dependencies**: Some files still contain unused `mongodb`/`mongoose` imports (e.g., `review.modal.ts`, `WishList.model.ts`, and `ObjectId` type imports) and an unused Stripe snippet in `BackEnd/src/modules/Orders/payment.ts`. The active persistence and payment layers are **PostgreSQL (Prisma)** and **Fawaterak**.
- **Automated Testing**: Unit tests exist for the backend (Vitest); there is no automated test suite configured for the frontend, and no CI/CD workflow (`.github/workflows`) is present.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | Next.js `16.2.9` (App Router, Turbopack), React `19.2.4`, TypeScript `5` |
| **UI & Styling** | Tailwind CSS `4.3.1`, Material UI (`@mui/material` `9.1.2`), Emotion, Lucide React, Swiper, React Toastify, `qrcode` |
| **State & Data Fetching** | TanStack React Query `5.101.4`, Zustand `5.0.14`, Axios `1.19.0`, Formik `2.4.9`, Yup `1.7.1` |
| **Backend** | Node.js (Docker: `node:22-alpine`), Express `5.2.1`, TypeScript `6.0.3`, `ts-node`, `nodemon` |
| **Database & ORM** | PostgreSQL `17` (Docker: `postgres:17-alpine`), Prisma `7.10.0` with `@prisma/adapter-pg` and `pg` `8.23.0` |
| **Caching** | Upstash Redis (`@upstash/redis` `1.38.4`) |
| **Auth & Validation** | JWT (`jsonwebtoken`), `bcrypt`, `cookie-parser`, `cors`, Zod `4.4.3` |
| **Media & Email** | Cloudinary `2.11.0`, Multer `2.2.0`, Nodemailer `10.0.10` |
| **Payments** | Fawaterak payment gateway API & signed webhooks |
| **Testing** | Vitest `5.0.5`, `@vitest/coverage-v8` (backend unit tests) |
| **DevOps & Containerization** | Docker, Docker Compose |

> **Note:** `BackEnd/package.json` still lists `mongodb`, `mongoose`, and `stripe`, and `front_end/package.json` lists `toastify` alongside `react-toastify`. These are not part of the active runtime architecture.

---

## Project Architecture

The repository is structured as a two-service monorepo (`BackEnd/` and `front_end/`) orchestrated locally with `docker-compose.yaml`.

### High-Level Architecture

```mermaid
flowchart LR
    Browser["Browser (Customer / Admin)"]
    Next["Next.js 16 Frontend<br/>(App Router + Middleware)<br/>Port 3000"]
    API["Express 5 REST API<br/>(TypeScript)<br/>Port 4000"]
    DB[("PostgreSQL 17<br/>(Prisma v7)")]
    Redis[("Upstash Redis<br/>(Cache)")]
    Cloud["Cloudinary<br/>(Image Storage)"]
    Mail["Nodemailer<br/>(Gmail SMTP)"]
    Fawaterak["Fawaterak<br/>(Payment Gateway)"]

    Browser -->|"Pages / SSR"| Next
    Browser -->|"API Requests (/api/* rewrite)"| Next
    Next -->|"apiServer / Rewrites"| API
    API --> DB
    API --> Redis
    API --> Cloud
    API --> Mail
    API -->|"Create Charge / Methods"| Fawaterak
    Fawaterak -->|"Paid / Failed Webhooks"| API
```

### Backend Layering

Each feature module under `BackEnd/src/modules/` follows a consistent layered separation:

1. **Routes (`*.routes.ts`)**: Define HTTP endpoints and attach middleware (`authenticationMiddleware`, `adminPermision`, `validationSchema`, `imageUpload`, `Wrapper`).
2. **Controllers (`*.controller.ts`)**: Extract request params/body/cookies/user context and return standardized JSON responses.
3. **Services (`*.service.ts`)**: Implement business rules, Redis caching/invalidation, transactional orchestration, and external service calls.
4. **Repositories (`*.repo.ts`)**: Encapsulate all Prisma database queries and accept optional `Prisma.TransactionClient` instances for atomic operations.
5. **Validation & Types (`*.validation.ts`, `*.types.ts`)**: Zod schemas and TypeScript interfaces.

### Request & Auth Flow

1. Client requests hit Next.js on `/api/:path*`, which rewrites them to `${API_URL}:path*` (configured in `front_end/next.config.ts`).
2. Protected pages pass through `front_end/middleware.ts`, which inspects the `accessToken` JWT expiry and silently calls `auth/refreshToken` if expired while a `refreshToken` cookie is present.
3. Client-side Axios (`front_end/axios/api.ts`) and server-side Axios (`front_end/axios/apiServer.ts`) both attach cookies and retry once on `401` responses after refreshing tokens.
4. Backend `authenticationMiddleware` validates `req.cookies.accessToken`, loads the user context, and attaches `req.user`. Admin routes check `role === "ADMIN"` via `adminPermision`.
5. Async route handlers are wrapped with `Wrapper` so thrown `appError` instances flow to the centralized Express error handler in `BackEnd/src/app.ts`.

---

## Project Structure

```text
E-commerce-SQL-Back/
├── docker-compose.yaml            # Orchestrates web, api, and postgres-db services
├── BackEnd/
│   ├── Dockerfile                 # Node 22 Alpine build for Express API
│   ├── prisma/
│   │   ├── schema.prisma          # PostgreSQL schema (17 models, 6 enums)
│   │   └── migrations/            # 35+ Prisma SQL migration folders
│   ├── prisma7.config.ts          # Prisma v7 datasource & migration config
│   ├── package.json
│   └── src/
│       ├── index.ts               # Server entry point (reads PORT, defaults to 3000)
│       ├── app.ts                 # Express app, CORS, parsers, routes, error handler
│       ├── config/                # Prisma, Upstash Redis, Cloudinary, Nodemailer clients
│       ├── MiddleWares/           # Auth, role/ownership guards, Zod validation, Wrapper
│       ├── modules/               # Feature modules (Address, Admin, Auth, Books, Cart,
│       │                          # Categories, Coupon, CouponUsage, EmailVerification,
│       │                          # Orders, Payment, Profile, ResetPassword, Reviews, Wishlist)
│       ├── services/
│       │   └── fawaterak/         # Fawaterak API client, refund service, webhook handlers
│       ├── Types/                 # Shared Express/middleware and Fawaterak types
│       ├── utils/                 # JWT, cache invalidation, image storage, email, errors
│       └── test/unit/             # 35 Vitest unit test files
└── front_end/
    ├── Dockerfile                 # Node 22 Alpine build for Next.js app
    ├── next.config.ts             # Image remotePatterns, / -> /dashboard redirect, /api rewrites
    ├── middleware.ts              # Automatic server-side JWT access token refresh
    ├── package.json
    ├── app/
    │   ├── (Auth)/                # login, register, forgot-password, reset-password, verify-email
    │   └── (main)/                # dashboard, books, cart, checkout, orders, order-success,
    │                              # payment (pay/details/success/pending/failed), profile,
    │                              # wishlist, admin (dashboard/inventory/categories/coupons/orders)
    ├── axios/                     # api.ts (client) and apiServer.ts (server) Axios instances
    ├── features/                  # Domain-driven UI, hooks, API calls, stores, schemas, types
    ├── providers/                 # AuthProvider and TanStack QueryProvider
    └── UI/                        # Shared layout components, headers, navbars, sidebars
```

---

## Getting Started

### Prerequisites

- **Node.js** 22+ (matches the `node:22-alpine` Docker images)
- **npm**
- **PostgreSQL** 17 (or Docker Desktop / Docker Engine)
- External service accounts for full functionality:
  - **Upstash Redis** (for book catalog caching)
  - **Cloudinary** (for book covers and user avatars)
  - **Gmail SMTP** (for verification and password reset emails)
  - **Fawaterak** (for online payment processing and webhooks)

### Option 1: Run with Docker Compose

1. Create `BackEnd/.env.docker` populated with the backend environment variables documented in the [Environment Variables](#environment-variables) section (pointing `DATABASE_URL` to the Compose database service `db:5432`).
2. Start the stack:

```bash
docker compose up --build
```

3. Apply Prisma migrations against the running database:

```bash
docker compose exec api npx prisma migrate deploy
```

Services will be available at:
- **Frontend**: `http://localhost:3000` (redirects `/` to `/dashboard`)
- **Backend API**: `http://localhost:4000` (health check: `GET http://localhost:4000/test`)
- **PostgreSQL**: `localhost:5432`

### Option 2: Run Locally Without Docker

#### 1. Backend Setup

```bash
cd BackEnd
npm install
```

Create `BackEnd/.env` using the variables in the [Environment Variables](#environment-variables) section (set `PORT=4000` to match the frontend default).

Generate the Prisma client and apply migrations:

```bash
npx prisma generate
npx prisma migrate deploy
```

Start the development server:

```bash
npm run dev
```

#### 2. Frontend Setup

In a separate terminal:

```bash
cd front_end
npm install
```

Create `front_end/.env.local`:

```env
API_URL=http://localhost:4000/api/
NEXT_PUBLIC_API_URL=/api/
```

Start the Next.js development server:

```bash
npm run dev
```

<!-- > **Note:** In `BackEnd/src/app.ts`, CORS currently allows `http://localhost:3000`, `http://localhost:3000/`, and `https://e-commerce-fullstack-8tow.vercel.app`. Update `corsOptions` in code if you host the frontend on another origin. -->

---

## Environment Variables

### Backend (`BackEnd/.env` or `BackEnd/.env.docker`)

| Variable | Description | Example / Placeholder |
| --- | --- | --- |
| `PORT` | HTTP port for the Express server (falls back to `3000` if unset; use `4000` with the frontend/Docker setup). | `4000` |
| `NODE_ENV` | Runtime environment (`development` / `production`). Controls Prisma singleton caching. | `development` |
| `DATABASE_URL` | PostgreSQL connection string used by Prisma v7 (`@prisma/adapter-pg` and `prisma7.config.ts`). | `postgresql://user:password@localhost:5432/bookstore` |
| `JWT_SECRET_KEY` | Secret key used to sign and verify JWT access and refresh tokens. | `your_jwt_secret_key` |
| `SALT_ROUNDS` | Present in `BackEnd/.env.docker` for password hashing configuration (verify usage before changing). | `10` |
| `FRONTEND_URL` | Base URL of the frontend app (used in email verification/reset links). | `http://localhost:3000` |
| `UPSTASH_REDIS_REST_URL` | REST URL for Upstash Redis caching. | `https://your-instance.upstash.io` |
| `UPSTASH_REDIS_REST_TOKEN` | REST authentication token for Upstash Redis. | `your_upstash_redis_token` |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name for image uploads. | `your_cloud_name` |
| `CLOUDINARY_API_KEY` | Cloudinary API key. | `your_cloudinary_api_key` |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret. | `your_cloudinary_api_secret` |
| `EMAIL` | Gmail address used by Nodemailer to send transactional emails. | `your_email@gmail.com` |
| `PASSWORD` | Gmail app password used by Nodemailer SMTP auth. | `your_gmail_app_password` |
| `FAWATERAK_BASE_URL` | Base URL for the Fawaterak API. | `https://staging.fawaterk.com/api/v2` |
| `FAWATERAK_TOKEN_URL` | Fawaterak OAuth/token endpoint URL. | `https://staging.fawaterk.com/api/v2/token` |
| `FAWATERAK_CLIENT_ID` | Fawaterak client ID. | `your_fawaterak_client_id` |
| `FAWATERAK_CLIENT_SECRET` | Fawaterak client secret. | `your_fawaterak_client_secret` |
| `FAWATERAK_VENDOR_KEY` | Fawaterak vendor key used for API auth / webhook verification. | `your_fawaterak_vendor_key` |
| `FAWATERAK_BACK_URL` | Backend base URL used by Fawaterak callbacks. | `https://your-backend-url` |
| `FAWATERAK_WEBHOOK_URL` | Webhook endpoint URL registered for Fawaterak notifications. | `https://your-backend-url/api/webhooks/fawaterak` |
| `FAWATERAK_SUCCESS_URL` | Frontend redirect URL after successful payment. | `http://localhost:3000/payment/success` |
| `FAWATERAK_PENDING_URL` | Frontend redirect URL for pending payment. | `http://localhost:3000/payment/pending` |
| `FAWATERAK_FAIL_URL` | Frontend redirect URL after failed payment. | `http://localhost:3000/payment/failed` |

### Frontend (`front_end/.env.local` / Docker Build Args)

| Variable | Description | Example / Placeholder |
| --- | --- | --- |
| `API_URL` | Server-side backend API base URL (trailing slash required; used in `next.config.ts` rewrites and `apiServer.ts`). | `http://localhost:4000/api/` |
| `NEXT_PUBLIC_API_URL` | Client-side API base URL (trailing slash required; used in `axios/api.ts` and `middleware.ts`). | `/api/` |

> **Security Note:** Never commit `.env` or `.env.docker` files containing real credentials, tokens, or passwords.

---

## Available Scripts

### Backend (`BackEnd/package.json`)

| Command | Action |
| --- | --- |
| `npm run dev` | Runs `nodemon --exec ts-node src/index.ts` for local development with auto-reload. |
| `npm run build` | Compiles TypeScript (`tsc`) into `BackEnd/dist/`. |
| `npm start` | Starts the compiled production server (`node dist/index.js`). |
| `npm run postinstall` | Runs `prisma generate` automatically after installing dependencies. |
| `npm test` | Runs Vitest in interactive/watch mode. |
| `npm run test:run` | Runs the Vitest unit test suite once and exits. |

### Frontend (`front_end/package.json`)

| Command | Action |
| --- | --- |
| `npm run dev` | Starts the Next.js development server (`next dev`). |
| `npm run build` | Creates an optimized production build (`next build`). |
| `npm start` | Starts the Next.js production server (`next start`). |
| `npm run lint` | Runs ESLint (`eslint`). |

---

## API Documentation

All API routes are mounted under `/api` in `BackEnd/src/app.ts` (plus a health check at `GET /test`).

### Authentication Requirements

- **Public**: No cookie required.
- **Auth (`User`)**: Requires a valid `accessToken` `httpOnly` cookie (`authenticationMiddleware`).
- **Admin**: Requires a valid `accessToken` cookie with `role === "ADMIN"` (`adminPermision`).

### Endpoints by Module

#### Auth (`/api/auth`) & Password (`/api/password`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a user (`multipart/form-data`, optional `image` file; Zod `registerSchema`). |
| `POST` | `/api/auth/login` | Public | Authenticate user and set `accessToken` & `refreshToken` cookies. |
| `POST` | `/api/auth/logout` | Public | Clear authentication cookies. |
| `POST` | `/api/auth/refreshToken` | Public | Rotate auth cookies using `refreshToken` cookie. |
| `GET` | `/api/auth/authMe` | User | Return the currently authenticated user. |
| `POST` | `/api/auth/verify` | Public | Verify email using verification token. |
| `POST` | `/api/password/resetLink` | Public | Send password reset email link. |
| `POST` | `/api/password/resetPassword` | Public | Reset password with token. |

#### Books (`/api/books`) & Categories (`/api/category`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/books/getBooks` | Public | Paginated, filtered, and sorted book list (cached in Redis, 60s TTL). |
| `GET` | `/api/books/getBook/:id` | Public | Get book details and its reviews (cached in Redis, 300s TTL). |
| `POST` | `/api/books/addBook` | Admin | Create a book with `coverImage` upload (`multipart/form-data`). |
| `PATCH` | `/api/books/updateBook` | Admin | Update book details and optionally replace `coverImage`. |
| `DELETE` | `/api/books/deleteBook/:id` | Admin | Delete a book and its Cloudinary image. |
| `GET` | `/api/category/getCategories` | Public | List all categories. |
| `GET` | `/api/category/getCategory/:slug` | Public | Get a category by slug. |
| `POST` | `/api/category/addCategory` | Admin | Create a new category. |
| `PATCH` | `/api/category/updateCategory/:slug` | Admin | Update a category by slug. |
| `DELETE` | `/api/category/deleteCategory/:id` | Admin | Delete a category by ID. |

#### Cart (`/api/cart`) & Wishlist (`/api/wishlist`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/cart/getCart` | User | Retrieve the authenticated user's cart. |
| `POST` | `/api/cart/addProductIntoCart` | User | Add a book to the cart. |
| `POST` | `/api/cart/updateCart` | User | Update item quantity in the cart. |
| `PATCH` | `/api/cart/removeProductFromCart` | User | Remove a book from the cart. |
| `PATCH` | `/api/cart/applyCoupon` | User | Apply a coupon code to the cart. |
| `PATCH` | `/api/cart/removeCoupon` | User | Remove the applied coupon from the cart. |
| `GET` | `/api/wishlist/getWishList` | User | Retrieve the user's wishlist. |
| `POST` | `/api/wishlist/addBook` | User | Add a book to the wishlist. |
| `DELETE` | `/api/wishlist/deleteBook` | User | Remove a book from the wishlist. |
| `POST` | `/api/wishlist/moveToCart` | User | Move a book from wishlist to cart. |

#### Orders (`/api/order`), Payments (`/api/payment`) & Webhooks (`/api/webhooks/fawaterak`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/order/createOrder` | User | Create an order from the cart inside a DB transaction (supports `idempotencyKey`). |
| `POST` | `/api/order/payOrder/:id` | User | Initiate a Fawaterak payment attempt for an order (one active pending attempt per order). |
| `GET` | `/api/order/getOrders` | User | List user's orders (or all orders if `ADMIN`), with status filter & pagination. |
| `GET` | `/api/order/getOrder/:id` | User | Get order details (returns `{ order, payment }` for users, order for admins). |
| `PATCH` | `/api/order/changeOrderStatus/:id` | Admin | Update order status (`pending`, `processing`, `shipped`, `delivered`, `cancelled`). |
| `PATCH` | `/api/order/cancelOrder/:id` | Admin | Cancel order, restore book stock, and roll back coupon usage. |
| `GET` | `/api/payment/getPaymentMethods` | User | Fetch available Fawaterak payment methods. |
| `GET` | `/api/payment/getPaymenDetails/:id` | User | Fetch payment record details by ID *(note exact route spelling without `t`)*. |
| `POST` | `/api/webhooks/fawaterak/paid` | Webhook | Fawaterak paid notification webhook (signature-verified). |
| `POST` | `/api/webhooks/fawaterak/failed` | Webhook | Fawaterak failed notification webhook (signature-verified). |

#### Reviews (`/api/review`), Address (`/api/address`), Profile (`/api/profile`), Coupons (`/api/coupon`) & Admin (`/api/adminDashboard`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/review/addReview` | User | Add a review (`userPermission` + `reviewSchema`). |
| `PATCH` | `/api/review/editReview` | Owner | Edit own review (`reviewPermision` + `editReviewSchema`). |
| `DELETE` | `/api/review/deleteReview` | Owner/Admin | Delete review (`deleteReviewPermision` + `editReviewSchema`). |
| `POST` | `/api/address/addAddress` | User | Add a shipping address (`addSchema`). |
| `GET` | `/api/address/getAddresses` | User | List user's saved addresses. |
| `GET` | `/api/address/getAddress/:addressId` | Owner | Get a single saved address. |
| `PATCH` | `/api/address/updateAddress/:addressId` | Owner | Update a saved address (`updateSchema`). |
| `DELETE` | `/api/address/deleteAddress/:addressId` | Owner | Delete a saved address. |
| `PATCH` | `/api/address/setDefault/:addressId` | Owner | Set an address as default. |
| `GET` | `/api/profile/getProfile` | User | Retrieve authenticated user's profile. |
| `PATCH` | `/api/profile/updateProfile` | User | Update profile details and optional avatar `image`. |
| `GET` | `/api/coupon/getCoupons` | Admin | List all coupons. |
| `GET` | `/api/coupon/getCoupon/:code` | Admin | Retrieve a coupon by code. |
| `POST` | `/api/coupon/addCoupon` | Admin | Create a coupon (`addCouponSchema`). |
| `PATCH` | `/api/coupon/editCoupon/:id` | Admin | Update a coupon (`editCouponSchema`). |
| `DELETE` | `/api/coupon/deleteCoupon/:id` | Admin | Delete a coupon. |
| `PATCH` | `/api/coupon/activateCoupon/:id` | Admin | Activate a coupon. |
| `PATCH` | `/api/coupon/deactivateCoupon/:id` | Admin | Deactivate a coupon. |
| `GET` | `/api/adminDashboard/Cards` | Admin | Get inventory and revenue dashboard statistics. |

### Example Request & Error Format

**Create Order (`POST /api/order/createOrder`)**

```json
{
  "paymentMethod": "ONLINE",
  "address": {
    "addressLine1": "123 Nile Street",
    "addressLine2": "Apt 4B",
    "city": "Cairo",
    "state": "Cairo",
    "country": "Egypt",
    "postalCode": "11511",
    "mobile": "01012345678"
  }
}
```

**Error Response Format**

```json
{
  "status": "failed",
  "statusCode": 400,
  "message": "Cart is empty"
}
```

---

## Database Design

The database schema is defined in `BackEnd/prisma/schema.prisma` using PostgreSQL and Prisma v7 (generated client outputs to `BackEnd/src/generated/prisma`).

### Core Entities & Relationships

```mermaid
erDiagram
    User ||--o{ Address : "has"
    User ||--o| emailVerification : "verifies"
    User ||--o| resetPassword : "resets"
    User ||--o| wishList : "owns"
    User ||--o| Cart : "owns"
    User ||--o{ BookReview : "writes"
    User ||--o{ CouponUsage : "tracks"
    User ||--o{ Order : "places"

    Category ||--o{ Book : "categorizes"
    Book ||--o| BookRate : "rated by"
    Book ||--o{ BookReview : "receives"
    Book ||--o{ CartItem : "in cart"
    Book ||--o{ OrderItem : "ordered in"

    wishList }o--o{ Book : "saves"

    Cart ||--o{ CartItem : "contains"
    Coupon ||--o{ Cart : "applied to"
    Coupon ||--o{ CouponUsage : "used in"
    Coupon ||--o{ Order : "discounted"

    Order ||--o{ OrderItem : "contains"
    Order ||--o| OrderShippingAddress : "ships to"
    Order ||--o{ Payment : "paid via"
```

### Enums

- **`userRole`**: `ADMIN`, `USER`
- **`couponType`**: `FIXED`, `PERCENTAGE`
- **`paymentMethod`**: `COD`, `ONLINE`
- **`paymentStatus`**: `PENDING`, `COMPLETED`, `FAILED`
- **`paymentFawaterakStatus`**: `PENDING`, `COMPLETED`, `FAILED`, `EXPIRED`, `REFUND_PENDING`, `REFUND_REQUESTED`, `REFUNDED`, `REFUND_FAILED`
- **`orderStatus`**: `PENDING`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED`

### Notable Constraints

- `BookReview`: unique composite `[userId, bookId]` (one review per user per book).
- `CartItem`: unique composite `[cartId, bookId]`.
- `CouponUsage`: unique composite `[couponId, userId]`.
- `Order`: unique `idempotencyKey` and composite `[userId, idempotencyKey]`.
- `Payment`: unique `intentKey`, linking each charge attempt to its `Order`.

---

## Testing

Backend unit tests are implemented using **Vitest** (`BackEnd/src/test/unit/`) and cover **35 test files** across controllers, services, and repositories for:

- `Address`, `Admin`, `Auth`, `Book`, `Cart`, `Category`, `Coupon` / `CouponCart`, `EmailVerification`, `Order`, `Profile`, `Rate`, `ResetPassword`, and `Wishlist`.

Run the tests from `BackEnd/`:

```bash
# Single run
npm run test:run

# Watch mode
npm test
```

Coverage reporting is configured via `@vitest/coverage-v8` (existing coverage output resides in `BackEnd/coverage/`).

No automated test runner is currently configured in `front_end/`.

---

## Deployment

### Docker Compose

`docker-compose.yaml` defines three services:
- `web`: Builds `./front_end` with build args `API_URL=http://api:4000/api/` and `NEXT_PUBLIC_API_URL=/api/`, exposing port `3000`.
- `api`: Builds `./BackEnd`, loads environment variables from `./BackEnd/.env.docker`, and exposes port `4000`.
- `db`: Runs `postgres:17-alpine` with a persistent named volume (`postgres_data`) on port `5432`.

> **Important:** `docker-compose.yaml` includes hardcoded local development PostgreSQL credentials (`POSTGRES_USER` / `POSTGRES_PASSWORD`). Replace them with secure environment variables or secrets before deploying outside local development.

### Production Notes

- **Backend**: Runs `npx prisma generate` and `npm run build` during Docker image build, then starts with `npm start` (`node dist/index.js`). Run `npx prisma migrate deploy` after starting/updating the database.
- **Frontend**: `API_URL` and `NEXT_PUBLIC_API_URL` are passed as build arguments (`ENV` in `front_end/Dockerfile`) and baked into the Next.js build (`next.config.ts` rewrites).
- **External Hosting**: `BackEnd/src/app.ts` references a deployed Vercel frontend origin (`https://e-commerce-fullstack-8tow.vercel.app`) in its CORS allowlist. No CI/CD workflow files are present in the repository.

---

## Future Improvements

The following items are directly identifiable from the current codebase:

- **Attach Zod validation to book routes**: Wire `addBookSchema` (and an update schema) into `BackEnd/src/modules/Books/book.routes.ts`.
- **Fix early return in `adminPermision`**: Add `return` after calling `Next(new appError(...))` in `BackEnd/src/MiddleWares/adminPermision.ts` so unauthorized requests do not fall through to `Next()`.
- **Clean up legacy MongoDB/Stripe artifacts**: Remove unused `mongodb`, `mongoose`, and `stripe` packages and legacy model/type files (`review.modal.ts`, `WishList.model.ts`, `Orders/payment.ts`) after confirming nothing depends on them.
- **Rename frontend error boundary**: Rename `front_end/app/(main)/erro.tsx` to `error.tsx` so Next.js recognizes it as a route error boundary.
- **Expand test coverage**: Add unit tests for the `Payment`, `Reviews`, and `Fawaterak` webhook modules, plus integration/E2E tests and a frontend test suite.
- **Add CI/CD**: Add automated lint, build, and test workflows (e.g., GitHub Actions).
- **Externalize CORS & shipping config**: Move allowed CORS origins and the fixed shipping cost (`50` in `order.service.ts`) into environment/database configuration.
- **Remove empty/unused files**: Populate or remove `front_end/constant/api.ts` and duplicate toast package (`toastify` in `front_end/package.json`).

---

## Contributing

1. Fork the repository and create a feature branch:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Follow the existing module structure (`routes → controller → service → repo → validation/types` on the backend; domain folders under `front_end/features/` on the frontend).
3. Run backend tests and frontend linting before opening a pull request:
   ```bash
   cd BackEnd && npm run test:run && npm run build
   cd ../front_end && npm run lint && npm run build
   ```
4. Never commit `.env` files, secrets, or generated credentials.
5. Open a pull request with a clear description of the change and any schema/environment updates required.
