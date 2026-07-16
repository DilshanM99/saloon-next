# SaloonNext: Project Overview & Migration Plan

Welcome to **SaloonNext**! This project serves as a step-by-step learning journey to port key features of the Saloon application from a client-rendered Vite React application into a modern, server-optimized Next.js architecture using the App Router.

## Project Goal
Migrate and optimize the following features of the Saloon platform under a structured learning path:
1. **Interactive Booking Wizard**: A multi-step flow for selecting services, staff, date/time, and completing a booking. We will refactor this to balance server-rendered lists with client-side wizard state.
2. **Dynamic Tooltips**: Lightweight, accessible information triggers for services and staff details.
3. **Client Reviews List**: A search-engine-optimized, fast-loading reviews directory. We will use React Server Components (RSC) to fetch and render reviews on the server while keeping interactive rating filters client-side.

---

## Target Architecture

Our Next.js application will leverage:
- **Next.js App Router (`/app`)**: Using directory-based routing, nested layouts, and server-first defaults.
- **React Server Components (RSC)**: Fetching data directly in async components to reduce bundle sizes and client-side JavaScript.
- **Client Components (`"use client"`)**: Explicitly opted-in components for handling user interactions, state, and browser-specific APIs.
- **Server Actions**: Secure, server-side functions invoked directly from forms or buttons, removing the need for boilerplate fetch endpoints for data mutations.
- **API Routes (`route.ts`)**: Custom backend endpoints for third-party integrations or programmatic access.

---

## Migration Strategy

| Feature | Vite React Approach (Old) | Next.js Server-Optimized Approach (New) |
| :--- | :--- | :--- |
| **Data Fetching** | Client-side `useEffect` or React Query calling external API. | Server-side data fetching using native `fetch` directly in Server Components with automatic caching. |
| **Booking Wizard** | Heavy client-side state machine. Services and staff fetched on mount. | Initial services/staff loaded server-side. Wizard steps tracked via URL search parameters or lightweight client state. |
| **Reviews List** | Rendered entirely on the client, resulting in poor SEO and layout shift. | Server-rendered for initial page load (excellent SEO) with client-side interactive filters. |
| **Tooltips** | Component libraries or custom client-side overlay hooks. | Highly optimized, CSS-backed layout elements to prevent unnecessary hydration overhead. |
| **Styles** | Vanilla CSS / CSS Modules. | Unified styling framework (Tailwind CSS or Vanilla CSS Modules) mapped to our original design system tokens. |

---

## How to Use This Workspace
As your learning guide and architectural advisor:
1. **You Write the Pages & Components**: You will implement the files under `src/app` and `src/components`. I will not write the page code directly, giving you complete control over your learning.
2. **I Provide Step-by-Step Guidance**: I will specify the file paths, structural boilerplates, architectural diagrams, and reference code snippets within the tracking plan.
3. **Use the Build Plan**: Refer to [.ai/build-plan.md](file:///c:/Projects/SaloonNext/.ai/build-plan.md) to track your progress. Check off milestones as you successfully implement and verify them.
