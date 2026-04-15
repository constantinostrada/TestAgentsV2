# Security Audit Report — TestAgentsV2

**Date:** 2025-04-15  
**Scope:** `src/` directory (full), `package.json`, `.env.example`, `next.config.js`  
**Auditor:** Automated + manual review  
**Next.js version audited:** 14.0.4  

---

## Executive Summary

The codebase is a minimal Next.js 14 boilerplate. The source code itself is clean — no hardcoded secrets, no unsanitized inputs, and no direct XSS vectors were found. However, **the installed version of Next.js (14.0.4) carries 1 Critical and multiple High-severity CVEs** that affect production deployments. Additionally, several low-to-medium code quality and configuration issues were found that represent a security posture risk as the application grows.

| Severity | Count |
|----------|-------|
| 🔴 Critical | 1 |
| 🟠 High | 6 |
| 🟡 Medium | 4 |
| 🔵 Low / Info | 4 |
| **Total** | **15** |

---

## Findings

---

### FIND-001 · 🔴 Critical — Authorization Bypass in Next.js Middleware

**Severity:** Critical (CVSS 9.1 — AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N)  
**Source:** `npm audit` — [GHSA-f82v-jwr5-mffw](https://github.com/advisories/GHSA-f82v-jwr5-mffw)  
**Affected package:** `next@14.0.4`  
**Affected range:** `>=14.0.0 <14.2.25`  
**CWE:** CWE-285, CWE-863 (Improper Authorization)

**Description:**  
A critical authorization bypass exists in Next.js Middleware. An attacker can craft a request that bypasses authentication middleware checks, gaining unauthorized access to protected routes without valid credentials.

**Impact:**  
Any route protected exclusively by Next.js middleware (e.g., `/dashboard` if a middleware-based auth guard is added in the future) could be accessed by unauthenticated attackers.

**Remediation:**  
Upgrade `next` to `>=14.2.25` (non-breaking within the 14.x line):
```bash
npm install next@14.2.35
```
The fix available via `npm audit fix` targets `14.2.35`.

---

### FIND-002 · 🟠 High — Next.js SSRF via Server Actions

**Severity:** High (CVSS 7.5 — AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N)  
**Source:** `npm audit` — [GHSA-fr5h-rqp8-mj6g](https://github.com/advisories/GHSA-fr5h-rqp8-mj6g)  
**Affected package:** `next@14.0.4`  
**Affected range:** `>=13.4.0 <14.1.1`  
**CWE:** CWE-918 (Server-Side Request Forgery)

**Description:**  
Server Actions in Next.js can be abused to perform Server-Side Request Forgery, allowing an attacker to make the server issue requests to internal resources.

**Remediation:** Upgrade `next` to `>=14.2.35` (resolves this and all other `next` CVEs in this report).

---

### FIND-003 · 🟠 High — Next.js Cache Poisoning

**Severity:** High (CVSS 7.5 — AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H)  
**Source:** `npm audit` — [GHSA-gp8f-8m3g-qvj9](https://github.com/advisories/GHSA-gp8f-8m3g-qvj9)  
**Affected package:** `next@14.0.4`  
**Affected range:** `>=14.0.0 <14.2.10`  
**CWE:** CWE-349, CWE-639

**Description:**  
Next.js is vulnerable to cache poisoning via specially crafted requests that can corrupt response caches, enabling denial-of-service or serving malicious content to users.

**Remediation:** Upgrade `next` to `>=14.2.35`.

---

### FIND-004 · 🟠 High — Next.js Authorization Bypass via Middleware (Second Vector)

**Severity:** High (CVSS 7.5 — AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N)  
**Source:** `npm audit` — [GHSA-7gfc-8cq8-jh5f](https://github.com/advisories/GHSA-7gfc-8cq8-jh5f)  
**Affected package:** `next@14.0.4`  
**Affected range:** `>=9.5.5 <14.2.15`  
**CWE:** CWE-285, CWE-863

**Description:**  
A second authorization bypass vector in Next.js middleware. An unauthenticated attacker can bypass route protection checks.

**Remediation:** Upgrade `next` to `>=14.2.35`.

---

### FIND-005 · 🟠 High — Next.js DoS via Deserialization of Server Components

**Severity:** High (CVSS 7.5 — AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H)  
**Source:** `npm audit` — [GHSA-h25m-26qc-wcjf](https://github.com/advisories/GHSA-h25m-26qc-wcjf), [GHSA-mwv6-3258-q52c](https://github.com/advisories/GHSA-mwv6-3258-q52c), [GHSA-5j59-xgg2-r9c4](https://github.com/advisories/GHSA-5j59-xgg2-r9c4), [GHSA-q4gf-8mx6-v5v3](https://github.com/advisories/GHSA-q4gf-8mx6-v5v3)  
**Affected package:** `next@14.0.4`  
**CWE:** CWE-400, CWE-502 (Uncontrolled Resource Consumption / Deserialization)

**Description:**  
Multiple vulnerabilities in Next.js React Server Components handling allow an attacker to trigger Denial of Service by sending crafted HTTP requests that exhaust server resources.

**Remediation:** Upgrade `next` to `>=14.2.35`.

---

### FIND-006 · 🟠 High — minimatch ReDoS (via @typescript-eslint)

**Severity:** High (CVSS 7.5 — AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H)  
**Source:** `npm audit` — [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26), [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj), [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74)  
**Affected package:** `minimatch@9.0.0–9.0.6` (transitive, via `@typescript-eslint/typescript-estree`)  
**CWE:** CWE-1333, CWE-407 (Inefficient Regular Expression Complexity)

**Description:**  
Three ReDoS (Regular Expression Denial of Service) vulnerabilities in `minimatch` via crafted glob patterns with repeated wildcards, multiple non-adjacent GLOBSTAR segments, and nested `*()` extglobs. These are **devDependency** vulnerabilities and only exploitable during development/build steps (not in the production runtime).

**Impact (development/CI):** Crafted inputs in lint or build pipelines could hang the process.

**Remediation:**
```bash
npm audit fix
```
This updates `@typescript-eslint/eslint-plugin` and `@typescript-eslint/parser` to versions that pull `minimatch >=9.0.7`.

---

### FIND-007 · 🟡 Medium — Error Message Leaks Internal Details to Users

**Severity:** Medium  
**File:** `src/app/error.tsx`, line 22  
**CWE:** CWE-209 (Generation of Error Message Containing Sensitive Information)

**Description:**  
The error boundary renders `error.message` directly from the caught `Error` object to the user interface:

```tsx
// src/app/error.tsx:22
{error.message || 'An unexpected error occurred. Please try again.'}
```

In production, `Error` objects thrown by internal server code (database errors, file system paths, internal service URLs, stack traces passed as messages) can inadvertently reach end users, leaking system internals and aiding attackers in reconnaissance.

**Impact:** Potential disclosure of internal infrastructure details, file paths, third-party service names, or database schema information.

**Remediation:**  
Display only a generic message in production. Preserve the original message for server-side logging:

```tsx
// src/app/error.tsx
const displayMessage =
  process.env.NODE_ENV === 'development'
    ? error.message
    : 'An unexpected error occurred. Please try again.';

// In JSX:
<p className="text-gray-600 mb-6">{displayMessage}</p>
```

---

### FIND-008 · 🟡 Medium — No HTTP Security Headers Configured

**Severity:** Medium  
**File:** `next.config.js`  
**CWE:** CWE-16 (Configuration), OWASP A05:2021

**Description:**  
The `next.config.js` file does not define any HTTP security headers. The application is missing the following recommended headers:

| Header | Risk if absent |
|--------|---------------|
| `Content-Security-Policy` | XSS via injected scripts |
| `X-Frame-Options` | Clickjacking |
| `X-Content-Type-Options` | MIME-type sniffing |
| `Referrer-Policy` | Referrer leakage |
| `Permissions-Policy` | Unnecessary browser API access |
| `Strict-Transport-Security` | SSL stripping (production) |

**Remediation:**  
Add a `headers()` function to `next.config.js`:

```js
// next.config.js
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'", // tighten once app matures
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      "connect-src 'self'",
      "frame-ancestors 'none'",
    ].join('; '),
  },
];

const nextConfig = {
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  // ... rest of config
};
```

---

### FIND-009 · 🟡 Medium — `generateId()` Uses Cryptographically Weak PRNG

**Severity:** Medium  
**File:** `src/lib/utils.ts`, lines 36–39  
**CWE:** CWE-338 (Use of Cryptographically Weak PRNG)

**Description:**  
The `generateId()` utility uses `Math.random()`, which is not cryptographically secure:

```ts
// src/lib/utils.ts:36-39
export function generateId(length: number = 8): string {
  return Math.random()
    .toString(36)
    .substring(2, 2 + length);
}
```

If this function is used to generate session tokens, CSRF tokens, password reset links, or any security-sensitive identifiers, the values can be predicted by an attacker.

**Impact:** Predictable IDs enable session hijacking, CSRF bypass, or account takeover if used in security contexts.

**Remediation:**  
Replace with the Web Crypto API (available in Node.js 18+ and Edge Runtime):

```ts
export function generateId(length: number = 8): string {
  const bytes = crypto.getRandomValues(new Uint8Array(Math.ceil(length * 0.75)));
  return Buffer.from(bytes).toString('base64url').slice(0, length);
}
```

Or for URL-safe hex IDs:
```ts
export function generateId(length: number = 16): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(length / 2)))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}
```

---

### FIND-010 · 🟡 Medium — Sitemap Defaults to HTTP in `NEXT_PUBLIC_APP_URL`

**Severity:** Medium  
**File:** `src/app/sitemap.ts`, line 4  
**CWE:** CWE-319 (Cleartext Transmission of Sensitive Information)

**Description:**  
The sitemap base URL defaults to `http://` if `NEXT_PUBLIC_APP_URL` is not set:

```ts
const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
```

If this environment variable is not configured in a production deployment, search engines and crawlers will receive `http://` URLs, potentially directing users to the insecure version of the site. Additionally, the `.env.example` also defines this variable as `http://localhost:3000`.

**Remediation:**  
Add a runtime guard to enforce HTTPS in production:

```ts
const rawUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
const baseUrl =
  process.env.NODE_ENV === 'production' && rawUrl.startsWith('http://')
    ? rawUrl.replace('http://', 'https://')
    : rawUrl;
```

Also update `.env.example` to document HTTPS:
```
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

---

### FIND-011 · 🔵 Low — Loose `any` Types in Shared Type Definitions

**Severity:** Low / Info  
**File:** `src/types/index.ts`, lines 6, 15, 38, 56; `src/lib/utils.ts`, lines 45, 65  
**CWE:** CWE-20 (Improper Input Validation — type safety bypass)

**Description:**  
Several shared types use `any` explicitly, which disables TypeScript's type safety:

```ts
// src/types/index.ts
export interface ApiResponse<T = any> { ... }    // line 6
details?: any;                                    // line 15
icon?: React.ComponentType<any>;                 // line 38
data: Record<string, any>;                       // line 56

// src/lib/utils.ts
export function debounce<T extends (...args: any[]) => any>  // line 45
export function isEmpty(value: any): boolean { ... }         // line 65
```

While some uses are pragmatic (e.g., debounce generics), `ApiError.details` and `FormState.data` being `any` means that API error payloads and form data bypass all type checking, which can mask injection or type-confusion bugs.

**Remediation:**  
Replace `any` with `unknown` where values originate externally (e.g., API responses, user input):

```ts
export interface ApiError {
  message: string;
  code?: string;
  details?: unknown; // use unknown, narrow before use
}

export interface FormState {
  isLoading: boolean;
  errors: Record<string, string>;
  data: Record<string, unknown>; // require runtime narrowing
}

export function isEmpty(value: unknown): boolean { ... }
```

---

### FIND-012 · 🔵 Low — No `Content-Type` Validation Pattern for Future API Routes

**Severity:** Low / Info  
**File:** N/A (architectural gap)  
**CWE:** CWE-20 (Improper Input Validation)

**Description:**  
The project currently has no API routes in `src/`. However, the `ApiResponse` and `ApiError` types and `FormState` patterns in `src/types/index.ts` indicate that API routes are planned. There is no established middleware or utility for validating `Content-Type: application/json` on incoming requests, which can lead to content-type confusion attacks (e.g., sending `text/plain` bodies to JSON-parsing endpoints).

**Remediation:**  
When API routes are added, include a content-type check:

```ts
// Example for route handlers
if (!request.headers.get('content-type')?.includes('application/json')) {
  return Response.json({ error: 'Unsupported Media Type' }, { status: 415 });
}
```

---

### FIND-013 · 🔵 Low — ESLint Configuration References Non-Existent Package

**Severity:** Low / Info  
**File:** `.eslintrc.json`, line 3  
**CWE:** CWE-1104 (Use of Unmaintained Third-Party Components)

**Description:**  
The ESLint configuration extends `"@typescript-eslint/recommended"`, but this config name does not exist in `@typescript-eslint/eslint-plugin@^6.x`. The correct name is `"plugin:@typescript-eslint/recommended"`. This means the TypeScript ESLint rules are silently not applied, potentially allowing insecure TypeScript patterns to go undetected by linting.

**Remediation:**  
Fix `.eslintrc.json`:
```json
"extends": [
  "next/core-web-vitals",
  "plugin:@typescript-eslint/recommended",
  "prettier"
]
```

---

### FIND-014 · 🔵 Low — No `robots.txt` Disallow for Internal Routes

**Severity:** Low / Info  
**CWE:** CWE-200 (Exposure of Sensitive Information to Unauthorized Actor)

**Description:**  
There is no `robots.txt` file or `robots()` Next.js metadata route. As the application grows and adds internal pages (e.g., admin dashboards, API documentation), search engines may inadvertently index pages that should remain private or unlisted.

**Remediation:**  
Add `src/app/robots.ts`:

```ts
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/dashboard/'],
      },
    ],
    sitemap: `${process.env.NEXT_PUBLIC_APP_URL}/sitemap.xml`,
  };
}
```

---

### FIND-015 · 🔵 Info — No Rate Limiting or Bot Protection

**Severity:** Info  
**CWE:** CWE-770 (Allocation of Resources Without Limits)

**Description:**  
The application does not implement any rate limiting at the Next.js layer (no middleware throttling). While this is a boilerplate, if forms or API endpoints are added, they will be unprotected against brute-force and automated abuse.

**Remediation:**  
Consider adding rate-limiting middleware (e.g., `next-rate-limit` or via an edge middleware with a distributed counter) before shipping any authentication or data-submission endpoints.

---

## Dependency Vulnerability Summary (`npm audit`)

```
┌───────────────────────────────────┬──────────┬─────────────────────────────────────────────────────┐
│ Package                           │ Severity │ CVE / Advisory                                      │
├───────────────────────────────────┼──────────┼─────────────────────────────────────────────────────┤
│ next@14.0.4                       │ CRITICAL │ GHSA-f82v-jwr5-mffw (Auth bypass in middleware)     │
│ next@14.0.4                       │ HIGH     │ GHSA-fr5h-rqp8-mj6g (SSRF in Server Actions)        │
│ next@14.0.4                       │ HIGH     │ GHSA-gp8f-8m3g-qvj9 (Cache Poisoning)               │
│ next@14.0.4                       │ HIGH     │ GHSA-7gfc-8cq8-jh5f (Auth bypass)                   │
│ next@14.0.4                       │ HIGH     │ GHSA-mwv6-3258-q52c (DoS in Server Components)      │
│ next@14.0.4                       │ HIGH     │ GHSA-5j59-xgg2-r9c4 (DoS — incomplete fix)          │
│ next@14.0.4                       │ HIGH     │ GHSA-q4gf-8mx6-v5v3 (DoS in Server Components)      │
│ next@14.0.4                       │ HIGH     │ GHSA-h25m-26qc-wcjf (DoS via HTTP deserialization)  │
│ next@14.0.4                       │ MODERATE │ GHSA-g77x-44xx-532m (DoS in image optimization)     │
│ next@14.0.4                       │ MODERATE │ GHSA-7m27-7ghc-44w9 (DoS via Server Actions)        │
│ next@14.0.4                       │ MODERATE │ GHSA-g5qg-72qw-gw5v (Cache key confusion)           │
│ next@14.0.4                       │ MODERATE │ GHSA-4342-x723-ch2f (SSRF via middleware redirects) │
│ next@14.0.4                       │ MODERATE │ GHSA-xv57-4mr9-wg8v (Content injection in images)   │
│ next@14.0.4                       │ MODERATE │ GHSA-9g9p-9gw9-jx7f (DoS via image remotePatterns)  │
│ next@14.0.4                       │ MODERATE │ GHSA-ggv3-7p47-pfv8 (HTTP request smuggling)        │
│ next@14.0.4                       │ MODERATE │ GHSA-3x4c-7xq6-9pq8 (Unbounded image disk cache)    │
│ minimatch@9.0.0–9.0.6 (dev)       │ HIGH     │ GHSA-3ppc-4f35-3m26, GHSA-7r86-cg39-jmmj (ReDoS)   │
│ @typescript-eslint/* (dev)        │ HIGH     │ Transitive via minimatch ReDoS                      │
└───────────────────────────────────┴──────────┴─────────────────────────────────────────────────────┘
```

**Note:** The `minimatch` and `@typescript-eslint` vulnerabilities are **devDependencies** — they do not affect the production runtime bundle.

---

## Hardcoded Secrets Scan

| Pattern Checked | Result |
|-----------------|--------|
| API keys (`sk-`, `pk_`, `AAAA`, `ghp_`, `glpat`) | ✅ None found |
| JWT secrets / tokens hardcoded | ✅ None found |
| Database connection strings | ✅ None found |
| Passwords in source code | ✅ None found |
| OAuth credentials | ✅ None found |
| `.env` files committed to repo | ✅ None found (`.env*.local` is gitignored) |

`.env.example` contains only placeholder comments, no real credentials. ✅

---

## Input Sanitization Review

| Surface | Status | Notes |
|---------|--------|-------|
| User-facing forms | ✅ No forms in current `src/` | No form inputs in scope |
| URL parameters | ✅ Not consumed in current `src/` | No dynamic route params |
| `dangerouslySetInnerHTML` | ✅ Not used | Full codebase scan: 0 matches |
| `innerHTML` direct writes | ✅ Not used | Full codebase scan: 0 matches |
| `eval()` usage | ✅ Not used | Full codebase scan: 0 matches |
| External links (`target=_blank`) | ✅ Protected | `rel="noopener noreferrer"` applied in `Button.tsx:53` |
| Error message reflection | ⚠️ See FIND-007 | `error.message` rendered without filtering |

---

## Prioritized Remediation Roadmap

| Priority | Action | Effort |
|----------|--------|--------|
| 🔴 **Immediate** | Upgrade `next` to `>=14.2.35` (`npm install next@14.2.35`) | Low |
| 🔴 **Immediate** | Run `npm audit fix` for devDependency ReDoS fixes | Low |
| 🟠 **Short-term** | Fix error.tsx to not leak `error.message` in production (FIND-007) | Low |
| 🟠 **Short-term** | Add HTTP security headers in `next.config.js` (FIND-008) | Low |
| 🟡 **Medium-term** | Replace `Math.random()` in `generateId()` with `crypto.getRandomValues` (FIND-009) | Low |
| 🟡 **Medium-term** | Fix ESLint config to use `plugin:@typescript-eslint/recommended` (FIND-013) | Low |
| 🟡 **Medium-term** | Replace `any` with `unknown` in shared types (FIND-011) | Medium |
| 🟡 **Medium-term** | Add HTTPS enforcement for sitemap base URL (FIND-010) | Low |
| 🔵 **Backlog** | Add `robots.ts` to prevent unintended indexing (FIND-014) | Low |
| 🔵 **Backlog** | Design rate-limiting strategy for future API routes (FIND-015) | Medium |

---

## Scope Limitations

- **No backend API routes** exist in the current `src/` — SQL injection, authentication bypass, and API-level IDOR checks are not applicable at this time but **must be revisited** when API routes are added.
- **No authentication system** in scope — session fixation, JWT misuse, and cookie security analysis deferred.
- **No database** in scope — ORM injection patterns not evaluated.
- Active penetration testing was **not performed** — this is a static code analysis and dependency audit only.
