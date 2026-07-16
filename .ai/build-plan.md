# SaloonNext: Learning & Build Plan

This file tracks your step-by-step progress as you port features from the Vite React app to the Next.js App Router architecture. 

Mark milestones as completed by checking the boxes `[x]` as you implement and verify each step.

---

## Phase 1: Next.js Foundations (Routing & Pages)

### [x] Milestone 1: App Router File-System Routing
Understand how Next.js routes pages using folders, nested layouts, and links.
- **Goal**: Create the initial routing shell for SaloonNext, including a home page, booking page, and reviews page, linked together via a common layout header.

<details>
<summary>💡 Code Reference Snippets & Explanation</summary>

#### Folder Structure
Next.js uses a directory-based routing system inside the `src/app` (or `app`) directory:
- `app/layout.tsx`: Root Layout (applies to all routes, contains `<html>` and `<body>`).
- `app/page.tsx`: Home Page (`/`).
- `app/booking/page.tsx`: Booking Wizard Page (`/booking`).
- `app/reviews/page.tsx`: Reviews Page (`/reviews`).

#### 1. Root Layout Reference (`src/app/layout.tsx`)
Layouts wrap pages and preserve state when navigating. They must accept a `children` prop.
```tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css'; // Global styles loaded here

export const metadata: Metadata = {
  title: 'SaloonNext - Premium Styling',
  description: 'Book your next styling appointment',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="navbar">
          <nav>
            <Link href="/">Home</Link>
            <Link href="/booking">Book Appointment</Link>
            <Link href="/reviews">Reviews</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="footer">© 2026 SaloonNext</footer>
      </body>
    </html>
  );
}
```

#### 2. Page Component Reference (`src/app/page.tsx`)
Pages are the leaf nodes of the file system.
```tsx
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="hero-section">
      <h1>Welcome to SaloonNext</h1>
      <p>Experience server-optimized scheduling and premium styling services.</p>
      <Link href="/booking" className="btn-primary">
        Book Now
      </Link>
    </div>
  );
}
```

#### Key Takeaways
- **No React Router**: Routing is fully automated by directories. Any folder with a `page.tsx` file becomes a public route.
- **`<Link>` vs `<a>`**: Always use `<Link>` from `next/link` for internal navigation. It pre-fetches page data in the background and enables client-side transition without a full page reload.
</details>

---

### [x] Milestone 2: Server Components vs Client Components
Learn when to run code on the server and when to run it on the client.
- **Goal**: Build a dynamic, interactive `Tooltip` component and integrate it into a static service detail display.

<details>
<summary>💡 Code Reference Snippets & Explanation</summary>

#### Server Components (Default)
By default, all components inside the `app` directory are React Server Components (RSC). They run *only* on the server, have access to server-side resources, and send zero client-side JavaScript to the browser.
- **Do**: Fetch data, access database, write secure logic.
- **Don't**: Use hooks (`useState`, `useEffect`), browser APIs (`window`), or event listeners (`onClick`).

#### Client Components
Opt-in by placing the `"use client"` directive at the very top of the file. They hydrate on the client to allow interactions.
- **Do**: Use state, effects, event listeners, and interactive UI components.
- **Don't**: Access databases directly or put secret API keys here.

#### 1. Interactive Tooltip (Client Component: `src/components/Tooltip.tsx`)
```tsx
'use client'; // This directive triggers client-side hydration

import { useState } from 'react';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
}

export default function Tooltip({ text, children }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div 
      className="tooltip-container"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className="tooltip-bubble" role="tooltip">
          {text}
        </div>
      )}
    </div>
  );
}
```

#### 2. Incorporating in a Server Page (`src/app/booking/page.tsx`)
You can import and render Client Components directly inside Server Components.
```tsx
import Tooltip from '@/components/Tooltip';

export default function BookingPage() {
  return (
    <div className="booking-page">
      <h1>Select a Styling Service</h1>
      
      <div className="service-card">
        <h3>
          Signature Haircut
          <Tooltip text="Includes professional shampoo, customized cut, and signature blow-dry finish.">
            <span className="info-icon">ℹ️</span>
          </Tooltip>
        </h3>
        <p>Duration: 45 mins | Price: $65</p>
      </div>
    </div>
  );
}
```

#### Key Takeaways
- Keep the leaf nodes client-side: Import dynamic parts (like `Tooltip` or a form modal) into static, server-rendered layouts or pages to keep bundles minimal.
</details>

---

## Phase 2: Data Fetching & Rendering

### [x] Milestone 3: Server-side Fetching
Learn how to load data inside Server Components.
- **Goal**: Fetch a list of client reviews from a database mock or API and render them server-side for SEO and instant loading.

<details>
<summary>💡 Code Reference Snippets & Explanation</summary>

#### Fetching in async Components
Because Server Components run only on the server, they can be `async` functions. You can use standard `await` to fetch data directly inside the component function.

#### 1. Data Fetching Example (`src/app/reviews/page.tsx`)
```tsx
interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

// Simulated data fetch (e.g. database query or external API call)
async function getReviews(): Promise<Review[]> {
  // In Next.js, fetch is extended to support automatic caching and revalidation
  const res = await fetch('https://api.example.com/reviews', {
    next: { revalidate: 3600 } // Cache review data for 1 hour
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch reviews');
  }
  
  return res.json();
}

export default async function ReviewsPage() {
  const reviews = await getReviews();

  return (
    <div className="reviews-container">
      <h1>Client Reviews</h1>
      <div className="reviews-grid">
        {reviews.map((review) => (
          <div key={review.id} className="review-card">
            <div className="review-rating">{"★".repeat(review.rating)}</div>
            <p className="review-comment">"{review.comment}"</p>
            <span className="review-author">- {review.author}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
```

#### Key Takeaways
- **No `useEffect` boilerplate**: You don't need `useState` for loading state, `useEffect` for fetching, or client-side loading spinners.
- **Data Caching**: Next.js extends the global `fetch` API to provide fine-grained control over caching.
  - `{ cache: 'no-store' }`: Dynamic rendering (fetch on every request).
  - `{ next: { revalidate: 3600 } }`: Incremental Static Regeneration (ISR).
</details>

---

### [x] Milestone 4: Dynamic Routing & Media Optimizations
Learn dynamic folder routes (e.g., `[id]`) and Next.js built-in optimizations (`next/image` and `next/font`).
- **Goal**: Build a dynamic detail page for each salon service (`/services/[id]`) showing a service image, formatted text using optimized typography, and reading routing params.

<details>
<summary>💡 Code Reference Snippets & Explanation</summary>

#### Dynamic Routes
Creating a directory named `[id]` (with square brackets) acts as a wildcard parameter. Next.js passes this parameter into the page props under `params`.

#### 1. Dynamic Service Details Page (`src/app/services/[id]/page.tsx`)
*(Note: In Next.js 15+, `params` is a Promise, so it should be awaited. The code below illustrates dynamic param retrieval).*
```tsx
import Image from 'next/image';
import { notFound } from 'next/navigation';

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

// Mock fetch by ID
async function getServiceById(id: string): Promise<Service | null> {
  // In a real application, you might do a db call or API fetch:
  // const service = await db.service.findUnique({ where: { id } });
  if (id !== 'signature-cut') return null;
  return {
    id: 'signature-cut',
    name: 'Signature Haircut & Style',
    description: 'A customized haircut tailoring to your features, complete with blow-dry styling.',
    price: 65,
    imageUrl: '/images/haircut.jpg', // Placed in public/images/
  };
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ServiceDetailPage({ params }: PageProps) {
  // Await params in modern Next.js versions
  const { id } = await params;
  const service = await getServiceById(id);

  if (!service) {
    notFound(); // Triggers the default 404 page (or local error.tsx / not-found.tsx)
  }

  return (
    <div className="service-detail-container">
      <h1>{service.name}</h1>
      <div className="service-hero">
        {/* Next.js Image component prevents Layout Shift (CLS) and auto-optimizes formats */}
        <Image
          src={service.imageUrl}
          alt={service.name}
          width={600}
          height={400}
          priority // Loads this image immediately, preventing paint delays
          className="service-image"
        />
      </div>
      <p className="description">{service.description}</p>
      <div className="price-tag">${service.price}</div>
    </div>
  );
}
```

#### 2. Next.js Font Optimization (`src/app/layout.tsx`)
Fonts are automatically self-hosted and loaded locally to avoid external network requests.
```tsx
import { Playfair_Display, Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
```

#### Key Takeaways
- **`<Image>`**: Requires explicit width/height (or `fill` with relative wrapper) to reserve layout space and prevent Cumulative Layout Shift (CLS).
- **`next/font`**: Downloads fonts at build time and serves them from your same-origin domain.
</details>

---

## Phase 3: Server Interaction & Mutations

### [x] Milestone 5: Server Actions
Handle form submissions and database updates securely on the server.
- **Goal**: Create the booking submission step in the wizard. The booking form will submit data directly to a Server Action.

<details>
<summary>💡 Code Reference Snippets & Explanation</summary>

#### What are Server Actions?
Server Actions are asynchronous functions that run on the server. They are called directly from form elements or buttons inside React, reducing standard API route/fetch client code.

#### 1. Server Actions File (`src/app/booking/actions.ts`)
```ts
'use server'; // Marks all exported functions in this file as server-side entry points

import { redirect } from 'next/navigation';

export async function createBooking(formData: FormData) {
  // Retrieve form values
  const serviceId = formData.get('serviceId');
  const staffId = formData.get('staffId');
  const date = formData.get('date');
  const email = formData.get('email');

  // Perform backend validation
  if (!serviceId || !staffId || !date || !email) {
    throw new Error('All fields are required');
  }

  // Insert into database (Mock database insert)
  console.log('Saving booking:', { serviceId, staffId, date, email });

  // Redirect client to confirmation page
  redirect('/booking/success');
}
```

#### 2. Interactive Form Component (`src/components/BookingForm.tsx`)
You can pass the action directly to the HTML `<form>` element.
```tsx
'use client';

import { createBooking } from '@/app/booking/actions';

export default function BookingForm() {
  return (
    <form action={createBooking} className="booking-form">
      <input type="hidden" name="serviceId" value="signature-cut" />
      <input type="hidden" name="staffId" value="stylist-alex" />
      
      <label htmlFor="date">Date & Time:</label>
      <input type="datetime-local" id="date" name="date" required />

      <label htmlFor="email">Your Email:</label>
      <input type="email" id="email" name="email" required />

      <button type="submit">Complete Booking</button>
    </form>
  );
}
```

#### Key Takeaways
- **Action Prop**: Passing a function to `<form action={...}>` executes the code on the server, even if JavaScript is disabled in the browser!
- **Progressive Enhancement**: Server actions allow forms to remain interactive before the full client JavaScript bundles finish downloading.
</details>

---

### [x] Milestone 6: Next.js API Routes
Learn how to create standard HTTP API endpoints when actions are not suitable (e.g. integrations, webhooks, or public APIs).
- **Goal**: Create an API route at `/api/services` that returns our list of services as JSON.

<details>
<summary>💡 Code Reference Snippets & Explanation</summary>

#### Route Handlers
API routes are defined by creating a file named `route.ts` inside a directory.

#### 1. API Endpoint Handler (`src/app/api/services/route.ts`)
```ts
import { NextResponse } from 'next/server';

const MOCK_SERVICES = [
  { id: '1', name: 'Signature Haircut', price: 65 },
  { id: '2', name: 'Balayage & Color', price: 180 },
  { id: '3', name: 'Blowout & Style', price: 45 },
];

// Handles HTTP GET requests
export async function GET() {
  return NextResponse.json(MOCK_SERVICES);
}

// Handles HTTP POST requests
export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Validate or add to database
    return NextResponse.json({ success: true, received: body }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
}
```

#### Key Takeaways
- **No Express required**: Routing is file-system based (just like pages).
- **Function names match HTTP methods**: Export functions named `GET`, `POST`, `PUT`, `DELETE`, `PATCH`, etc.
- **`NextResponse`**: Simplifies sending standard JSON, status codes, and custom headers.
</details>

---

## Phase 4: Authentication (JWT & OAuth)

### [x] Milestone 7: JSON Web Token (JWT) Authentication
Understand stateless token authentication: how to issue, sign, verify, and store JWTs inside secure HTTP-only cookies, and protect routes using Next.js Middleware.
- **Goal**: Implement a credentials login page (`/login`) that issues a signed JWT cookie, and a protected dashboard page (`/admin`) guarded by a `middleware.ts` verification layer.

<details>
<summary>💡 Code Reference Snippets & Explanation</summary>

#### JWT Anatomy
A JSON Web Token consists of three parts separated by dots (`.`):
1.  **Header**: Specifies the token type (JWT) and signing algorithm (e.g. HS256).
2.  **Payload**: Contains claims (user ID, username, email, expiration time).
3.  **Signature**: Generated by hashing the encoded Header and Payload with a secret key. It proves the token has not been tampered with.

#### 1. Signing & Verifying JWTs (`src/lib/auth.ts`)
We will use the lightweight, browser/edge-compatible library `jose` (standard in Next.js) to manage tokens.
*(First, install jose: `npm install jose`)*
```typescript
import { SignJWT, jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "fallback-secret-key-at-least-32-chars-long"
);

export async function signToken(payload: { email: string; role: string }) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("2h") // Token expires in 2 hours
    .sign(JWT_SECRET);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch (error) {
    return null;
  }
}
```

#### 2. Protecting Routes with Next.js Middleware (`src/middleware.ts`)
Middleware runs *before* a request is completed, allowing you to intercept requests and redirect unauthorized users. It runs in the edge runtime, so it must be lightweight.
```typescript
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "fallback-secret-key-at-least-32-chars-long"
);

export async function middleware(request: NextRequest) {
  // Retrieve token from cookies
  const token = request.cookies.get("auth-token")?.value;

  // If visiting a protected route (e.g. /admin) without a token, redirect to login
  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    try {
      // Verify token authenticity
      await jwtVerify(token, JWT_SECRET);
      return NextResponse.next(); // Proceed to route
    } catch (err) {
      // Token is invalid/expired
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete("auth-token"); // Clean up corrupt cookie
      return response;
    }
  }

  return NextResponse.next();
}

// Config determines which routes trigger this middleware
export const config = {
  matcher: ["/admin/:path*"],
};
```

#### Key Takeaways
- **HttpOnly Cookies**: Storing JWTs in `httpOnly; Secure; SameSite=Strict` cookies protects them from Cross-Site Scripting (XSS) attacks because JavaScript cannot read them.
- **Edge Compatibility**: Next.js Middleware runs on the Vercel Edge Runtime. Node.js native libraries like `jsonwebtoken` or `crypto` will fail in middleware. Use `jose` or the Web Crypto API.
</details>

---

### [ ] Milestone 8: OAuth 2.0 Integration with Auth.js (NextAuth)
Learn how delegated authorization works, enabling users to log in securely using third-party identity providers (e.g., GitHub, Google) without you managing passwords.
- **Goal**: Integrate **Auth.js** (formerly NextAuth) and add a "Sign in with GitHub" option to SaloonNext, rendering authenticated user profiles server-side and client-side.

<details>
<summary>💡 Code Reference Snippets & Explanation</summary>

#### What is OAuth 2.0?
OAuth is an authorization protocol that delegates authentication. Rather than storing user passwords:
1.  Your application redirects the user to the Provider (e.g. GitHub).
2.  The user authenticates with GitHub and grants permission to your app.
3.  GitHub redirects the user back to your app with an **Authorization Code**.
4.  Your server exchanges this code for an **Access Token** and retrieves the user profile.
5.  Your server signs a session token (JWT) to keep the user logged in.

#### 1. Configuring Auth.js Handler (`src/app/api/auth/[...nextauth]/route.ts`)
NextAuth uses a catch-all route handler to manage logins, redirects, and session checks.
*(First, install next-auth: `npm install next-auth@5.0.0-beta.25` or latest beta for Next.js 15)*
```typescript
import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET,
    }),
  ],
  pages: {
    signIn: "/login",
  },
});

// NextAuth creates GET and POST handlers automatically
export const { GET, POST } = handlers;
```

#### 2. Accessing the Session Server-Side (`src/app/admin/page.tsx`)
```tsx
import { auth, signOut } from "@/app/api/auth/[...nextauth]/route";
import Image from "next/image";

export default async function AdminDashboard() {
  const session = await auth(); // Fetches server-side OAuth session

  if (!session?.user) {
    return <p>Access Denied. Please log in.</p>;
  }

  return (
    <div className="flex flex-col gap-6 max-w-md mx-auto py-8">
      <h1>Admin Dashboard</h1>
      <div className="flex items-center gap-4 bg-zinc-900 p-6 rounded-xl">
        {session.user.image && (
          <Image
            src={session.user.image}
            alt="Profile pic"
            width={48}
            height={48}
            className="rounded-full"
          />
        )}
        <div>
          <h3 className="font-bold">{session.user.name}</h3>
          <p className="text-sm text-zinc-500">{session.user.email}</p>
        </div>
      </div>

      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}
      >
        <button type="submit" className="bg-red-500 text-white px-4 py-2 rounded-full">
          Sign Out
        </button>
      </form>
    </div>
  );
}
```

#### Key Takeaways
- **No Passwords**: You never handle user credentials directly, reducing security liabilities.
- **Provider Secrets**: OAuth requires a client ID and secret from the provider's developer console, stored in `.env.local`.
</details>

---

## Phase 5: DevOps & CI/CD Pipelines

### [ ] Milestone 9: Continuous Integration (CI) with GitHub Actions
Set up automated checks to run linting, type safety checks, and builds on every push or Pull Request to ensure buggy code never gets merged.
- **Goal**: Create a GitHub Actions workflow configuration file at `.github/workflows/ci.yml` that validates the Next.js build.

<details>
<summary>💡 Code Reference Snippets & Explanation</summary>

#### What is CI (Continuous Integration)?
Continuous Integration is the practice of automating the integration of code changes from multiple contributors into a single software project.
*   **Runners**: Temporary cloud virtual machines (usually Ubuntu) provided by GitHub to execute your build scripts.
*   **Workflow**: A configurable automated process made of one or more jobs, defined by a YAML file in your repo.
*   **Actions**: Pre-made steps (e.g. checking out code, setting up Node) shared in the GitHub Marketplace.

#### 1. CI Workflow File (`.github/workflows/ci.yml`)
Create this file in your project to instruct GitHub what to do when code is updated.
```yaml
name: SaloonNext CI

# Triggers: Run checks on push or pull requests targeting main
on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  validate:
    runs-on: ubuntu-latest

    steps:
      # 1. Checkout the source code from GitHub to the Runner VM
      - name: Checkout Repository
        uses: actions/checkout@v4

      # 2. Setup Node.js on the runner environment
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm' # Auto-caches node_modules between builds for speed

      # 3. Clean-install all package dependencies
      - name: Install Dependencies
        run: npm ci

      # 4. Check for code syntax and styling problems
      - name: Run ESLint
        run: npm run lint

      # 5. Compile and build the Next.js production build (performs TypeScript checks)
      - name: Build Next.js Application
        run: npm run build
```

#### Key Takeaways
- **npm ci**: Use `npm ci` (clean install) instead of `npm install` in automated environments. It installs package locks exactly as written, ensuring consistent builds and failing if the lockfile is out of sync.
- **Node Caching**: The `cache: 'npm'` option ensures dependency packages are cached on GitHub's servers, cutting down build times significantly.
</details>

---

### [ ] Milestone 10: Continuous Deployment (CD) to Vercel
Set up continuous cloud deployments so that any code merged to the production branch goes live automatically, and pull requests generate dynamic staging previews.
- **Goal**: Connect your repository to Vercel and configure secure secret environment variables.

<details>
<summary>💡 Code Reference Snippets & Explanation</summary>

#### What is CD (Continuous Delivery/Deployment)?
CD picks up where CI leaves off: it takes your built and validated codebase and deploys it to a production hosting environment.
*   **Staging / Preview**: Vercel automatically deploys every pull request to a unique, isolated URL. You can test your changes live in a production-identical setup before merging.
*   **Production**: Merging code into the `main` branch triggers the production build, which automatically updates the live website.

#### How to Deploy to Vercel (Step-by-Step)
1.  **Commit and Push your project to GitHub**:
    *   Create a repository on GitHub (e.g. `saloon-next`).
    *   Push your local repo:
        ```bash
        git init
        git add .
        git commit -m "initial commit"
        git branch -M main
        git remote add origin https://github.com/your-username/saloon-next.git
        git push -u origin main
        ```
2.  **Import to Vercel**:
    *   Log in to [Vercel](https://vercel.com) using your GitHub account.
    *   Click **Add New...** -> **Project**.
    *   Select your `saloon-next` repository.
3.  **Configure Environment Variables**:
    *   Under the **Environment Variables** accordion, add secrets that shouldn't be hardcoded:
        *   `JWT_SECRET`: (Set a long random secure string for your production token signing).
    *   Click **Deploy**.
4.  **Verify Automatic Builds**:
    *   From now on, any push to `main` will automatically trigger a build on Vercel. If the build fails (e.g., due to a TypeScript or ESLint check error), Vercel will block the deployment and flag it!

#### Key Takeaways
- **Atomic Deploys**: Vercel utilizes immutable deployments. If a build fails or you want to rollback, you can switch back to a previous deploy instantly with zero downtime.
- **Secrets Management**: Never push secrets (like database strings or API tokens) in your git repository. Always set them as Environment Variables in the Vercel console.
</details>

---

## Phase 6: Unit Testing (Vitest)

### [x] Milestone 11: Unit Testing with Vitest
Understand the basics of unit testing: structuring test cases, asserting returns, and validating cryptographic helpers like our JWT token utility.
- **Goal**: Write a suite of unit tests inside `src/lib/auth.test.ts` to verify token generation, validation, and rejection.

<details>
<summary>💡 Code Reference Snippets & Explanation</summary>

#### What is Unit Testing?
Unit testing focuses on validating that individual, isolated blocks of code (functions, helper algorithms) operate correctly under various inputs.
*   **describe**: Groups related test suites together.
*   **test / it**: Defines an individual test case.
*   **expect / assertions**: Verifies that the actual output matches the expected behavior (e.g. `expect(value).toBe(true)`).

#### 1. Unit Test Implementation (`src/lib/auth.test.ts`)
Write this test file to check your token signing and verification logic.
```typescript
import { describe, test, expect } from "vitest";
import { signToken, verifyToken } from "./auth";

describe("Authentication Utility Tests", () => {
  const testPayload = {
    email: "admin@saloonnext.com",
    role: "admin",
  };

  test("should generate a valid signed JWT", async () => {
    const token = await signToken(testPayload);
    expect(token).toBeDefined();
    expect(typeof token).toBe("string");
    // JWT format consists of three base64 parts separated by dots
    expect(token.split(".").length).toBe(3);
  });

  test("should successfully verify a valid JWT and return payload details", async () => {
    const token = await signToken(testPayload);
    const decoded = await verifyToken(token);
    
    expect(decoded).not.toBeNull();
    expect(decoded?.email).toBe(testPayload.email);
    expect(decoded?.role).toBe(testPayload.role);
  });

  test("should reject and return null for invalid or tampered JWTs", async () => {
    const tamperedToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.invalidpayload.invalidsignature";
    const decoded = await verifyToken(tamperedToken);
    
    expect(decoded).toBeNull();
  });
});
```

#### Key Takeaways
- **Isolation**: Good unit tests don't fetch real network databases. They test logic locally.
- **Assertion syntax**: We use `expect(result).toBe(expected)` for assertions.
</details>


